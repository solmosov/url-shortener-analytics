package com.example.backend.notification.messaging;

import java.util.UUID;

public record ClickMilestoneEvent(
        UUID userId,
        UUID linkId,
        int total
) {
}
