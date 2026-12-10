package com.example.backend.notification.preference;

import com.example.backend.notification.channel.NotificationChannel;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface NotificationPreferenceRepository extends JpaRepository<NotificationPreference, UUID> {

    @EntityGraph(attributePaths = {"channel"})
    List<NotificationPreference> findAllByUserId(UUID userId);

    Optional<NotificationPreference> findByUserIdAndChannelIdAndType(UUID userId, UUID id, NotificationPreferenceType type);

    @Query("""
            select c
            from NotificationPreference p
            join p.channel c
            where p.user.id = :userId
              and p.type = :type
              and p.enabled = true
              and c.enabled = true
            """)
    List<NotificationChannel> findEnabledChannels(UUID userId, NotificationPreferenceType type);
}
