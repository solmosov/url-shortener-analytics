package com.example.backend.notification.sender;

import com.example.backend.notification.preference.NotificationChannel;
import com.example.backend.notification.sender.dto.SendResult;

import java.util.UUID;

public interface NotificationSender {
    NotificationChannel channel();
    SendResult send(UUID userId, String title, String body);
}
