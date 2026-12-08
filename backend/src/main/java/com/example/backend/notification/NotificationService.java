package com.example.backend.notification;

import com.example.backend.notification.notificationDeliveries.NotificationDelivery;
import com.example.backend.notification.notificationDeliveries.NotificationDeliveryRepository;
import com.example.backend.notification.notificationDeliveries.NotificationDeliveryStatus;
import com.example.backend.notification.preference.NotificationPreference;
import com.example.backend.notification.preference.NotificationPreferenceRepository;
import com.example.backend.notification.preference.NotificationPreferenceType;
import com.example.backend.notification.sender.NotificationDispatcher;
import com.example.backend.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationPreferenceRepository preferenceRepo;
    private final NotificationRepository notificationRepo;
    private final NotificationDeliveryRepository deliveryRepo;
    private final UserRepository userRepo;
    private final NotificationDispatcher dispatcher;

    @Transactional
    public void notify(UUID userId, NotificationPreferenceType type, String title, String content){
        List<NotificationPreference> enabled = preferenceRepo.findByUserIdAndTypeAndEnabledTrue(userId, type);

        if(enabled.isEmpty()){
            return;
        }

        Notification notification = Notification.builder()
                .user(userRepo.getReferenceById(userId))
                .title(title)
                .content(content)
                .build();

        notificationRepo.save(notification);

        List<NotificationDelivery> deliveries = new ArrayList<>();
        for(NotificationPreference preference : enabled){
            NotificationDelivery delivery = NotificationDelivery.builder()
                    .notification(notification)
                    .channel(preference.getChannel())
                    .status(NotificationDeliveryStatus.PENDING)
                    .build();

            // Dispatch event
            dispatcher.dispatch(delivery, userId, title, content);

            deliveries.add(delivery);
        }

        deliveryRepo.saveAll(deliveries);

        boolean anySent = deliveries.stream()
                .anyMatch(d -> d.getStatus() != NotificationDeliveryStatus.SENT);

        if(anySent){
            notification.setSentAt(Instant.now());
        }else {
            notification.setFailedAt(Instant.now());
            notification.setFailedReason("No channel delivered the notification");
        }
    }
}
