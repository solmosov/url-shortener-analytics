package com.example.backend.notification;

import com.example.backend.notification.dto.response.NotificationResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface NotificationService {

    Page<NotificationResponse> getAll(UUID userId, Boolean read, Pageable pageable);

    long getUnreadCount(UUID userId);

    void markRead(UUID id, UUID userId);

    void markAllRead(UUID userId);
}
