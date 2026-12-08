package com.example.backend.notification.sender.imp;

import com.example.backend.notification.PushNotificationService;
import com.example.backend.notification.preference.NotificationChannel;
import com.example.backend.notification.sender.NotificationSender;
import com.example.backend.notification.sender.dto.SendResult;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
@RequiredArgsConstructor
public class PushNotificationSender implements NotificationSender {

    private final PushNotificationService pushService;


    @Override
    public NotificationChannel channel() {
        return NotificationChannel.PUSH;
    }

    @Override
    public SendResult send(UUID userId, String title, String body) {
        int sent = pushService.sendToAll(userId, title, body);
        return sent > 0 ? SendResult.ok() : SendResult.fail("No active devices or delivery failed");
    }
}
