package com.example.backend.notification.imp;

import com.example.backend.notification.Notification;
import com.example.backend.notification.NotificationRepository;
import com.example.backend.notification.NotificationService;
import com.example.backend.notification.dto.response.NotificationResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class NotificationServiceImp implements NotificationService {

    private final NotificationRepository notificationRepo;

    @Override
    public Page<NotificationResponse> getAll(UUID userId, Boolean read, Pageable pageable) {
        Page<Notification> notifications;

        if (read == null) {
            notifications = notificationRepo.findAllByUserId(userId, pageable);
        } else if (read) {
            notifications = notificationRepo.findAllByUserIdAndReadAtIsNotNull(userId, pageable);
        } else {
            notifications = notificationRepo.findAllByUserIdAndReadAtIsNull(userId, pageable);
        }

        return notifications
                .map(n -> NotificationResponse.builder()
                        .id(n.getId())
                        .title(n.getTitle())
                        .content(n.getContent())
                        .sentAt(n.getSentAt())
                        .createdAt(n.getCreatedAt())
                        .readAt(n.getReadAt())
                        .build());
    }

    @Override
    public long getUnreadCount(UUID userId) {
        return notificationRepo.countByUserIdAndReadAtIsNull(userId);
    }
}
