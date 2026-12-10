package com.example.backend.notification.sender.imp;

import com.example.backend.notification.channel.NotificationChannel;
import com.example.backend.notification.channel.NotificationChannelName;
import com.example.backend.notification.content.NotificationContent;
import com.example.backend.notification.device.DeviceRepository;
import com.example.backend.notification.sender.NotificationSender;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class PushNotificationSender implements NotificationSender {

    private final DeviceRepository deviceRepo;
//    private final PushGateway

    @Override
    public NotificationChannelName channel() {
        return NotificationChannelName.PUSH;
    }

    @Override
    public void send(NotificationChannel channel, NotificationContent content) {
//        deviceRepo.findAllByUserIdAndIsActiveTrue(channel.getUser().getId())
//                .forEach(device -> push);
    }
}
