package com.example.backend.notification.messaging;

import java.time.Instant;
import java.util.UUID;

public record LinkExpiringEvent(
        UUID ownerId,
        UUID linkId,
        Instant expiresAt
) {
}
