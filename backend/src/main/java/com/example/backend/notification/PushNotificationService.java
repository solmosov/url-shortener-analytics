package com.example.backend.notification;

import com.example.backend.notification.device.Device;
import com.example.backend.notification.device.DevicePlatform;
import com.example.backend.notification.device.DeviceRepository;
import com.example.backend.user.UserRepository;
import com.google.firebase.messaging.*;
import com.google.firebase.messaging.Notification;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class PushNotificationService {

    private final DeviceRepository deviceRepo;
    private final UserRepository userRepo;

    public void register(UUID userId, String token, DevicePlatform platform) {
        Device device = deviceRepo.findByPushToken(token)
                .orElseGet(Device::new);
        device.setUser(userRepo.getReferenceById(userId));
        device.setPushToken(token);
        device.setPlatform(platform);
        device.setActive(true);

        deviceRepo.save(device);
    }

    @Transactional
    public int sendToAll(UUID userId, String title, String body) {
        int sent = 0;

        List<String> invalidTokens = new ArrayList<>();

        List<String> tokens = deviceRepo.findAllDevicePushTokensByUserId(userId);

        for (String token : tokens) {
            Message message = Message.builder()
                    .setToken(token)
                    .setNotification(Notification.builder()
                            .setTitle(title)
                            .setBody(body)
                            .build())
                    .build();

            try {
                FirebaseMessaging.getInstance().send(message);
                sent++;
            } catch (FirebaseMessagingException ex) {
                if (ex.getMessagingErrorCode() == MessagingErrorCode.UNREGISTERED || ex.getMessagingErrorCode() == MessagingErrorCode.INVALID_ARGUMENT) {
                    invalidTokens.add(token);
                } else {
                    log.error("FCM error", ex);
                }
            }
        }

        invalidTokens.forEach(token -> deviceRepo.removeByUserIdAndPushToken(userId, token));

        return sent;
    }

    @Transactional
    public void unregister(UUID userId, String token) {
        deviceRepo.removeByUserIdAndPushToken(userId, token);
    }
}
