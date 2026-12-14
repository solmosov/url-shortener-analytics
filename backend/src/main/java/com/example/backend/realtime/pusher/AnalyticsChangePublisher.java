package com.example.backend.realtime.pusher;

import com.example.backend.realtime.AnalyticsSocketHandler;
import com.example.backend.realtime.dto.internal.ClicksSavedEvent;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.DataAccessException;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.event.TransactionPhase;
import org.springframework.transaction.event.TransactionalEventListener;

import java.util.List;
import java.util.UUID;

@Slf4j
@Component
@RequiredArgsConstructor
public class AnalyticsChangePublisher {

    private static final String DIRTY_USERS = "realtime:dirty-users";
    private static final int FLUSH_SIZE = 1000;
    private static final List<String> CLICK_RESOURCES = List.of(
            "totals",
            "visitors-stats",
            "visitors-by-device-type",
            "visitors-by-browsers",
            "visitors-by-os",
            "visitors-by-hour-of-day",
            "visitors-by-source",
            "links"
    );

    private final StringRedisTemplate redis;
    private final AnalyticsSocketHandler socketHandler;

    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    public void onClicksSaved(ClicksSavedEvent event) {
        try {
            String[] ids = event.ownerIds().stream().map(UUID::toString).toArray(String[]::new);
            redis.opsForSet().add(DIRTY_USERS, ids);
        } catch (DataAccessException ex) {
            log.warn("Failed to mark analytics as changed", ex);
        }
    }

    @Scheduled(fixedDelay = 5000)
    void flush() {
        List<String> userIds = redis.opsForSet().pop(DIRTY_USERS, FLUSH_SIZE);
        if (userIds == null) {
            return;
        }
        userIds.forEach(id -> socketHandler.send(UUID.fromString(id), CLICK_RESOURCES));
    }

    @Scheduled(fixedDelay = 30000)
    void heartbeat() {
        socketHandler.pingAll();
    }
}
