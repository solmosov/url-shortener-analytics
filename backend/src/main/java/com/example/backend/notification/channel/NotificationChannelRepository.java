package com.example.backend.notification.channel;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface NotificationChannelRepository extends JpaRepository<NotificationChannel, UUID> {
    List<NotificationChannel> findAllByUserId(UUID userId);

    Optional<NotificationChannel> findByIdAndUserId(UUID id, UUID userId);

    Optional<NotificationChannel> findByChannelAndUserId(NotificationChannelName name, UUID userId);
}
