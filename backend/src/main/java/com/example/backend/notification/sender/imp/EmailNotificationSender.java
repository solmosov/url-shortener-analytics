package com.example.backend.notification.sender.imp;

import com.example.backend.email.EmailService;
import com.example.backend.notification.channel.NotificationChannel;
import com.example.backend.notification.channel.NotificationChannelName;
import com.example.backend.notification.content.NotificationContent;
import com.example.backend.notification.sender.NotificationSender;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailNotificationSender implements NotificationSender {

    private final EmailService emailService;

    @Override
    public NotificationChannelName channel() {
        return NotificationChannelName.EMAIL;
    }

    @Override
    public void send(NotificationChannel channel, NotificationContent content) {
        emailService.send(
                channel.getEmail(),
                content.title(),
                content.body()
        );
    }
}
