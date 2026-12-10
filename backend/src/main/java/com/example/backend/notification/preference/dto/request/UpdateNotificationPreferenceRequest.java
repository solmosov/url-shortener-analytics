package com.example.backend.notification.preference.dto.request;

import com.example.backend.notification.preference.NotificationPreferenceType;

import java.util.UUID;

public record UpdateNotificationPreferenceRequest(
        UUID channelId,
        NotificationPreferenceType type,
        Boolean enabled
) {
}
