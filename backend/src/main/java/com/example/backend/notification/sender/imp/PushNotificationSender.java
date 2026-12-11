package com.example.backend.notification.sender.imp;

import com.example.backend.notification.channel.NotificationChannel;
import com.example.backend.notification.channel.NotificationChannelName;
import com.example.backend.notification.content.NotificationContent;
import com.example.backend.notification.device.Device;
import com.example.backend.notification.device.DeviceRepository;
import com.example.backend.notification.sender.NotificationSender;
import com.google.firebase.messaging.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class PushNotificationSender implements NotificationSender {

    private final DeviceRepository deviceRepo;
    private final FirebaseMessaging firebaseMessaging;

    @Override
    public NotificationChannelName channel() {
        return NotificationChannelName.PUSH;
    }

    @Override
    public void send(NotificationChannel channel, NotificationContent content) {
        for (Device device : deviceRepo.findAllByUserIdAndIsActiveTrue(channel.getUser().getId())) {
            Message message = Message.builder()
                    .setToken(device.getPushToken())
                    .setNotification(Notification.builder()
                            .setTitle(content.title())
                            .setBody(content.body())
                            .build())
                    .build();

            try {
                String messageId = firebaseMessaging.send(message);
                log.info("Sender firebase notification successfully messageId: {}", messageId);
            } catch (FirebaseMessagingException ex) {
                if (ex.getMessagingErrorCode() == MessagingErrorCode.UNREGISTERED) {
                    device.setActive(false);
                } else {
                    log.error("Push failed for device {}", device.getId(), ex);
                }
            }
        }
    }
}
