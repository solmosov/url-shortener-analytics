package com.example.backend.notification.preference.dto.response;

import com.example.backend.notification.channel.dto.response.NotificationChannelResponse;
import lombok.Builder;

import java.util.List;

@Builder
public record NotificationPreferenceAllResponse(
        List<NotificationChannelResponse> channels,
        List<NotificationPreferenceResponse> preferences
) {
}
