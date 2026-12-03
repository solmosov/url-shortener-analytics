package com.example.backend.notification;

import com.google.firebase.messaging.*;
import com.google.firebase.messaging.Notification;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class PushNotificationService {

    private List<String> tokens = new ArrayList<>();

    public void register(String token) {
        if (!tokens.contains(token)) {
            tokens.add(token);
        }
    }

    public int sendToAll(String title, String body) {
        int sent = 0;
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
                    tokens.remove(token);
                } else {
                    log.error("FCM error", ex);
                }
            }
        }

        return sent;
    }
}
