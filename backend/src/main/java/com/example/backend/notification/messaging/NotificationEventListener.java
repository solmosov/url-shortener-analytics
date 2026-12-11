package com.example.backend.notification.messaging;

import com.example.backend.config.RabbitConfig;
import com.example.backend.notification.channel.NotificationChannel;
import com.example.backend.notification.dispatch.NotificationCommand;
import com.example.backend.notification.dispatch.NotificationDispatcher;
import com.example.backend.notification.preference.NotificationPreference;
import com.example.backend.notification.preference.NotificationPreferenceType;
import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.annotation.RabbitHandler;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

import java.util.Map;

@Component
@RequiredArgsConstructor
@RabbitListener(queues = RabbitConfig.QUEUE)
public class NotificationEventListener {

    private final NotificationDispatcher dispatcher;

    @RabbitHandler
    public void onMilestone(ClickMilestoneEvent event) {
        dispatcher.dispatch(new NotificationCommand(
                event.ownerId(),
                NotificationPreferenceType.CLICK_MILESTONE,
                Map.of("linkId", event.linkId(), "total", event.total())
        ));
    }

    @RabbitHandler
    public void onLinkExpiring(LinkExpiringEvent event) {
        dispatcher.dispatch(new NotificationCommand(
                event.ownerId(),
                NotificationPreferenceType.LINK_EXPIRING,
                Map.of("linkId", event.linkId(), "expiresAt", event.expiresAt())
        ));
    }

    @RabbitHandler
    public void onLinkExpired(LinkExpiredEvent event) {
        dispatcher.dispatch(new NotificationCommand(
                event.ownerId(),
                NotificationPreferenceType.LINK_EXPIRED,
                Map.of("linkId", event.linkId())
        ));
    }

}
