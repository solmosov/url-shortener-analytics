package com.example.backend.notification.preference.dto.response;

import lombok.Builder;

import java.util.Map;

@Builder
public record NotificationSettingsResponse(
        Map<String, NotificationChannelSettings> channels,
        Map<String, Map<String, Boolean>> events
) {
}
