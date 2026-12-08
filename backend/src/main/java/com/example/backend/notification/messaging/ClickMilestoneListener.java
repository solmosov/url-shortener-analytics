package com.example.backend.notification.messaging;

import com.example.backend.config.RabbitConfig;
import com.example.backend.link.Link;
import com.example.backend.link.LinkRepository;
import com.example.backend.notification.Notification;
import com.example.backend.notification.NotificationRepository;
import com.example.backend.notification.NotificationService;
import com.example.backend.notification.PushNotificationService;
import com.example.backend.notification.preference.NotificationPreferenceType;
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

    private final LinkRepository linkRepo;
    private final NotificationService notificationService;

    @Transactional
    @RabbitListener(queues = RabbitConfig.QUEUE)
    public void handle(ClickMilestoneEvent event){
        log.info("Received click milestone event linkId: {}", event.linkId());

        Link link = linkRepo.findById(event.linkId()).orElse(null);
        if(link == null){
            return;
        }

        String title =  "Milestone reached";
        String content = "Your link /" + link.getShortCode() + " has reached " + event.total() + " clicks";

        notificationService.notify(event.ownerId(), NotificationPreferenceType.CLICK_MILESTONE, title, content);
    }
}
