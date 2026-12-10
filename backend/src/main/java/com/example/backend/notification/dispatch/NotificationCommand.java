package com.example.backend.notification.dispatch;

import com.example.backend.notification.preference.NotificationPreferenceType;

import java.util.Map;
import java.util.UUID;

public record NotificationCommand(
        UUID userId,
        NotificationPreferenceType type,
        Map<String, Object> params
) {
}
