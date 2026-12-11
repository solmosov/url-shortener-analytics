package com.example.backend.notification.messaging;

import java.util.UUID;

public record ClickMilestoneEvent(
        UUID ownerId,
        UUID linkId,
        int total
) {
}
