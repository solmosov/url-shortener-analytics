package com.example.backend.notification.preference;

import com.example.backend.notification.preference.dto.response.NotificationSettingsResponse;

import java.util.UUID;

public interface NotificationPreferenceService {
    NotificationSettingsResponse get(UUID userId);
}
