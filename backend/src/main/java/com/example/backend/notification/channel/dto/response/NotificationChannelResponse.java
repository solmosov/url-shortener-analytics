package com.example.backend.notification.channel.dto.response;

import com.example.backend.notification.channel.NotificationChannelName;

public record NotificationChannelResponse(
        NotificationChannelName channel,
        Boolean enabled
) {
}
