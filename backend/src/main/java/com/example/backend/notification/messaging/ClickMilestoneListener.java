package com.example.backend.notification.messaging;

import com.example.backend.config.RabbitConfig;
import com.example.backend.link.Link;
import com.example.backend.link.LinkRepository;
import com.example.backend.notification.Notification;
import com.example.backend.notification.NotificationRepository;
import com.example.backend.notification.PushNotificationService;
import com.example.backend.user.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

@Slf4j
@Component
@RequiredArgsConstructor
public class ClickMilestoneListener {

    private final PushNotificationService pushService;
    private final NotificationRepository notifRepo;
    private final LinkRepository linkRepo;
    private final UserRepository userRepo;

    @Transactional
    @RabbitListener(queues = RabbitConfig.QUEUE)
    public void handle(ClickMilestoneEvent event){
        log.info("Received click milestone event linkId: {}", event.linkId());
        Link link = linkRepo.findById(event.linkId()).orElse(null);
        if(link == null){
            return;
        }

        String title =  "Milestone reached";
        String content = "Your link /" + link.getShortCode() + " has reached " + event.milestone() + " clicks";

        int sent  = pushService.sendToAll(link.getUser().getId(), title, content);

        Notification notification = Notification.builder()
                .user(userRepo.getReferenceById(link.getUser().getId()))
                .title(title)
                .content(content)
                .build();

        if(sent > 0){
            notification.setSentAt(Instant.now());
        }else {
            notification.setFailedAt(Instant.now());
            notification.setFailedReason("No active devices or delivery failed");
        }

        notifRepo.save(notification);
    }
}
