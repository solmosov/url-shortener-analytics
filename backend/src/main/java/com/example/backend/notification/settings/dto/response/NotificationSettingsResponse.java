package com.example.backend.notification.settings.dto.response;

import java.util.Map;

public record NotificationSettingsResponse(
        Map<String, ChannelState> channels,
        Map<String, Map<String, Boolean>> events
) {
    public record ChannelState(boolean enabled) {
    }
}
