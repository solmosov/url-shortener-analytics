package com.example.backend.click.cache;

import com.example.backend.click.dto.internal.ClickContext;
import com.example.backend.click.dto.internal.ClickEvent;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.DataAccessException;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.json.JsonMapper;

import java.time.Instant;
import java.util.Map;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class ClickRecorder {

    public static final String STREAM = "clicks:stream";
    public static final String DEAD_STREAM = "clicks:dead";
    public static final String FIELD = "payload";

    private final StringRedisTemplate redis;
    private final JsonMapper jsonMapper;

    public void record(UUID ownerId, UUID linkId, ClickContext ctx) {
        try {
            String json = jsonMapper.writeValueAsString(new ClickEvent(ownerId, linkId, ctx, Instant.now()));
            redis.opsForStream().add(STREAM, Map.of(FIELD, json));
        } catch (DataAccessException | JacksonException ex) {
            log.warn("Failed to publish click for link {}", linkId, ex);
        }
    }
}
