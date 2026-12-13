package com.example.backend.notification.dto.response;

import lombok.Builder;

import java.time.Instant;
import java.util.UUID;

@Builder
public record NotificationResponse(
        UUID id,
        String title,
        String content,
        Instant sentAt,
        Instant createdAt,
        Instant readAt
) {
}
