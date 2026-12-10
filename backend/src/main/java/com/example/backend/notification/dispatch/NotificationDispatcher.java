package com.example.backend.notification.dispatch;

import com.example.backend.notification.Notification;
import com.example.backend.notification.NotificationRepository;
import com.example.backend.notification.channel.NotificationChannel;
import com.example.backend.notification.content.NotificationContent;
import com.example.backend.notification.content.NotificationContentFactory;
import com.example.backend.notification.preference.NotificationPreferenceRepository;
import com.example.backend.notification.sender.NotificationSender;
import com.example.backend.notification.sender.NotificationSenderRegistry;
import com.example.backend.user.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class NotificationDispatcher {

    private final UserRepository userRepo;
    private final NotificationRepository notificationRepo;
    private final NotificationPreferenceRepository preferenceRepo;
    private final NotificationContentFactory contentFactory;
    private final NotificationSenderRegistry senderRegistry;

    @Transactional
    public void dispatch(NotificationCommand command){
        List<NotificationChannel> channels = preferenceRepo.findEnabledChannels(command.userId(), command.type());

        if(channels.isEmpty()){
            return;
        }

        NotificationContent content = contentFactory.create(command.type(), command.params());

        Notification notification = notificationRepo.save(Notification.builder()
                .user(userRepo.getReferenceById(command.userId()))
                .title(content.title())
                .content(content.body())
                .sentAt(Instant.now())
                .build());

        for(NotificationChannel channel : channels){
            senderRegistry.get(channel.getChannel()).ifPresentOrElse(
                    sender -> sendSafely(sender, channel, content),
                    () -> log.warn("No sender for channel {}", channel.getChannel())
            );
        }
    }

    private void sendSafely(NotificationSender sender, NotificationChannel channel, NotificationContent content) {
        try{
            sender.send(channel, content);
        }catch (Exception ex){
            log.error("Failed to send via {}", channel.getChannel(), ex);
        }
    }
}
