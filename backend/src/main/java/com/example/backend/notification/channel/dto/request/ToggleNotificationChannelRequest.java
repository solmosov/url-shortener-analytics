package com.example.backend.notification.channel.dto.request;

import com.example.backend.notification.channel.NotificationChannelName;

public record ToggleNotificationChannelRequest(
        NotificationChannelName name
) {
}
