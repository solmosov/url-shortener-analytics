package com.example.backend.notification.setting;

import com.example.backend.notification.preference.NotificationChannel;
import com.example.backend.notification.setting.dto.response.NotificationSettingResponse;

import java.util.UUID;

public interface NotificationSettingService {
    NotificationSettingResponse get(UUID userId);

    void toggleChannelState(UUID userId, NotificationChannel channel);
}
