package com.example.backend.notification.settings;

import com.example.backend.notification.settings.dto.response.NotificationSettingsResponse;

import java.util.UUID;

public interface NotificationSettingsService {
    NotificationSettingsResponse get(UUID userId);
}
