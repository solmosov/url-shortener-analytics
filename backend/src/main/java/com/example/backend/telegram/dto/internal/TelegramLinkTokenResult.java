package com.example.backend.telegram.dto.internal;

import java.time.Instant;

public record TelegramLinkTokenResult(
        String token,
        Instant expiresAt
) {
}
