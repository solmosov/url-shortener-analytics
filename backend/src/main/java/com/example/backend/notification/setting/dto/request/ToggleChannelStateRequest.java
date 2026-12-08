package com.example.backend.notification.setting.dto.request;

import com.example.backend.notification.preference.NotificationChannel;

public record ToggleChannelStateRequest(
        NotificationChannel channel
) {
}
