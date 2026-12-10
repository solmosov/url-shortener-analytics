package com.example.backend.notification.preference;

import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface NotificationPreferenceRepository extends JpaRepository<NotificationPreference, UUID> {

    @EntityGraph(attributePaths = {"channel"})
    List<NotificationPreference> findAllByUserId(UUID userId);

    Optional<NotificationPreference> findByUserIdAndChannelIdAndType(UUID userId, UUID id, NotificationPreferenceType type);
}
