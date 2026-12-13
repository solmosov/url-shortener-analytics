package com.example.backend.click.cache;

import com.example.backend.click.dto.internal.ClickEvent;
import com.example.backend.click.writer.ClickBatchWriter;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.NestedExceptionUtils;
import org.springframework.dao.DataAccessException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Range;
import org.springframework.data.redis.connection.stream.*;
import org.springframework.data.redis.core.StreamOperations;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.json.JsonMapper;

import java.time.Duration;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Slf4j
@Component
@RequiredArgsConstructor
public class ClickStreamConsumer {

    private static final String GROUP = "click-writers";
    private static final int BATCH_SIZE = 500;
    private static final Duration STALE_AFTER = Duration.ofSeconds(30);

    private final StringRedisTemplate redis;
    private final JsonMapper jsonMapper;
    private final ClickBatchWriter writer;

    private final String consumerName = UUID.randomUUID().toString();

    @PostConstruct
    void ensureGroup() {
        try {
            stream().createGroup(ClickRecorder.STREAM, ReadOffset.from("0"), GROUP);
        } catch (DataAccessException ex) {
            String message = String.valueOf(NestedExceptionUtils.getMostSpecificCause(ex).getMessage());
            if (!message.contains("BUSYGROUP")) {
                log.warn("Failed to create consumer group", ex);
            }
        }
    }

    @Scheduled(fixedDelay = 1000)
    void consume() {
        try {
            List<MapRecord<String, String, String>> records;
            do {
                records = stream().read(
                        Consumer.from(GROUP, consumerName),
                        StreamReadOptions.empty().count(BATCH_SIZE),
                        StreamOffset.create(ClickRecorder.STREAM, ReadOffset.lastConsumed()));
                process(records);
            } while (records != null && records.size() == BATCH_SIZE);
        } catch (Exception ex) {
            log.error("Click batch failed", ex);
            ensureGroup();
        }
    }

    @Scheduled(fixedDelay = 10000)
    void retryStale() {
        try {
            PendingMessages pending = stream().pending(ClickRecorder.STREAM, GROUP, Range.unbounded(), BATCH_SIZE);
            RecordId[] ids = pending.stream()
                    .filter(m -> m.getElapsedTimeSinceLastDelivery().compareTo(STALE_AFTER) > 0)
                    .map(PendingMessage::getId)
                    .toArray(RecordId[]::new);

            if (ids.length > 0) {
                process(stream().claim(ClickRecorder.STREAM, GROUP, consumerName, STALE_AFTER, ids));
            }
        } catch (Exception ex) {
            log.error("Click retry failed", ex);
        }
    }

    private void process(List<MapRecord<String, String, String>> records) {
        if (records == null || records.isEmpty()) {
            return;
        }

        Map<String, ClickEvent> events = new LinkedHashMap<>();
        for (var record : records) {
            try {
                String json = record.getValue().get(ClickRecorder.FIELD);
                events.put(record.getId().getValue(), jsonMapper.readValue(json, ClickEvent.class));
            } catch (JacksonException | IllegalArgumentException ex) {
                moveToDead(record.getId().getValue(), record.getValue(), ex);
            }
        }

        try {
            writer.write(events);
        } catch (DataIntegrityViolationException ex) {
            writeOneByOne(events);
        }

        RecordId[] ids = records.stream().map(MapRecord::getId).toArray(RecordId[]::new);
        stream().acknowledge(ClickRecorder.STREAM, GROUP, ids);
        stream().delete(ClickRecorder.STREAM, ids);
    }

    private void writeOneByOne(Map<String, ClickEvent> events) {
        events.forEach((id, event) -> {
            try {
                writer.write(Map.of(id, event));
            } catch (DataIntegrityViolationException ex) {
                moveToDead(id, Map.of(ClickRecorder.FIELD, jsonMapper.writeValueAsString(event)), ex);
            }
        });
    }

    private void moveToDead(String id, Map<String, String> value, Exception cause) {
        log.error("Moving click {} to dead stream", id, cause);
        stream().add(ClickRecorder.DEAD_STREAM, value);
    }

    private StreamOperations<String, String, String> stream() {
        return redis.opsForStream();
    }
}