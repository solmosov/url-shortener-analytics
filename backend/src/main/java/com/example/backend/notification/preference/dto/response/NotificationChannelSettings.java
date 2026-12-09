package com.example.backend.notification.preference.dto.response;

import lombok.Builder;

import java.util.UUID;

@Builder
public record NotificationChannelSettings(
        UUID id,
        boolean enabled,
        Boolean connected,
        String username,
        String address
) {
}
