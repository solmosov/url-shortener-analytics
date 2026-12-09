package com.example.backend.notification.preference;

import com.example.backend.notification.preference.dto.response.NotificationPreferenceAllResponse;

import java.util.UUID;

public interface NotificationPreferenceService {
    NotificationPreferenceAllResponse get(UUID userId);
}
