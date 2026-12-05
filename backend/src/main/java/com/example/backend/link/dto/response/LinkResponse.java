package com.example.backend.link.dto.response;

import lombok.Builder;

import java.time.Instant;
import java.util.UUID;

@Builder
public record LinkResponse(
        UUID id,
        String originalUrl,
        String title,
        String shortCode,
        Instant expiresAt,
        boolean isActive,
        int totalClicks,
        Instant createdAt,
        Instant updatedAt
) {
}
