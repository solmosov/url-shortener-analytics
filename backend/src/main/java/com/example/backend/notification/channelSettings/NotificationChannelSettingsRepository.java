package com.example.backend.notification.channelSettings;

import com.example.backend.notification.preference.NotificationChannel;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface NotificationChannelSettingsRepository extends JpaRepository<NotificationChannelSetting, UUID> {
    List<NotificationChannelSetting> findByUserId(UUID userId);
    Optional<NotificationChannelSetting> findByUserIdAndChannel(UUID userId, NotificationChannel channel);
}
