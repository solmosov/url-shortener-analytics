package com.example.backend.link.dto.request;

import java.time.Instant;

public record CreateLinkRequest(
        String originalUrl,
        Instant expiresAt
) {
}
