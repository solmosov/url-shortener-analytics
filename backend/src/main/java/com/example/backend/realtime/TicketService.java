package com.example.backend.realtime;


import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TicketService {

    private static final String PREFIX = "realtime:ticket";
    private static final Duration TTL = Duration.ofSeconds(30);

    private final StringRedisTemplate redis;

    public String issue(UUID userId) {
        String ticket = UUID.randomUUID().toString();
        redis.opsForValue().set(PREFIX + ticket, userId.toString(), TTL);
        return ticket;
    }

    public Optional<UUID> consume(String ticket) {
        return Optional.ofNullable(redis.opsForValue().getAndDelete(PREFIX + ticket))
                .map(UUID::fromString);
    }
}
