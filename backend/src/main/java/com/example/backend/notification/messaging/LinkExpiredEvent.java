package com.example.backend.notification.messaging;

import java.util.UUID;

public record LinkExpiredEvent(
        UUID ownerId,
        UUID linkId
) {
}
