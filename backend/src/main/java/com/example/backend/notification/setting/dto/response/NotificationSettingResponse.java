package com.example.backend.notification.setting.dto.response;

import java.util.Map;

public record NotificationSettingResponse(
        Map<String, ChannelState> channels,
        Map<String, Map<String, Boolean>> events
) {
    public record ChannelState(boolean enabled) {
    }
}
