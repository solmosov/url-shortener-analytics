package com.example.backend.notification.preference.dto.response;

import com.example.backend.notification.channel.NotificationChannelName;
import com.example.backend.notification.preference.NotificationPreferenceType;
import lombok.Builder;

import java.util.UUID;

@Builder
public record NotificationPreferenceResponse(
        NotificationChannelName channel,
        UUID channelId,
        NotificationPreferenceType type,
        boolean enabled
) {
}
