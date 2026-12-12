package com.example.backend.notification.channel.dto.response;

import lombok.Builder;

import java.time.Instant;

@Builder
public record TelegramConnectResponse(
        String url,
        Instant expiresAt
) {
}
