package com.example.backend.notification.sender;

import com.example.backend.notification.notificationDeliveries.NotificationDelivery;
import com.example.backend.notification.notificationDeliveries.NotificationDeliveryStatus;
import com.example.backend.notification.preference.NotificationChannel;
import com.example.backend.notification.sender.dto.SendResult;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.function.Function;
import java.util.stream.Collectors;

@Component
public class NotificationDispatcher {

    private final Map<NotificationChannel, NotificationSender> senders;

    public NotificationDispatcher(List<NotificationSender> senderList) {
        this.senders = senderList.stream()
                .collect(Collectors.toMap(NotificationSender::channel, Function.identity()));
    }

    public void dispatch(NotificationDelivery delivery, UUID userId, String title, String body) {
        NotificationSender sender = senders.get(delivery.getChannel());
        if (sender == null) {
            delivery.setStatus(NotificationDeliveryStatus.SKIPPED);
        }

        delivery.setAttempts(delivery.getAttempts() + 1);

        Instant now = Instant.now();

        try {
            SendResult result = sender.send(userId, title, body);

            if(result.success()){
                delivery.setStatus(NotificationDeliveryStatus.SENT);
                delivery.setSentAt(now);
            }else {
                markFailed(delivery, result.error(), now);
            }
        } catch (Exception ex) {
            markFailed(delivery, ex.getMessage(), now);
        }
    }

    private void markFailed(NotificationDelivery delivery, String reason, Instant now) {
        delivery.setStatus(NotificationDeliveryStatus.FAILED);
        delivery.setFailedAt(now);
        delivery.setFailedReason(truncate(reason));
        delivery.setNextRetryAt(now.plusSeconds(60L * delivery.getAttempts()));
    }

    private String truncate(String message) {
        if (message == null) {
            return "Unknown error";
        }
        return message.length() > 250 ? message.substring(0, 250) : message;
    }
}
