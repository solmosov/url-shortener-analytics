package com.example.backend.notification.preference;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;

public interface NotificationPreferenceRepository extends JpaRepository<NotificationPreference, UUID> {
    List<NotificationPreference> findAllByUser(UUID userId);
    List<NotificationPreference> findByUserIdAndTypeAndEnabledTrue(UUID userId, NotificationPreferenceType type);

    List<NotificationPreference> findByUserId(UUID userId);

    List<NotificationPreference> findByUserIdAndChannel(UUID userId, NotificationChannel channel);
}
