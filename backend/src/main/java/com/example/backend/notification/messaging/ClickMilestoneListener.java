package com.example.backend.notification.messaging;

import com.example.backend.config.RabbitConfig;
import com.example.backend.notification.dispatch.NotificationCommand;
import com.example.backend.notification.dispatch.NotificationDispatcher;
import com.example.backend.notification.preference.NotificationPreferenceType;
import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

import java.util.Map;

@Component
@RequiredArgsConstructor
public class ClickMilestoneListener {

    private final NotificationDispatcher dispatcher;

    @RabbitListener(queues = RabbitConfig.QUEUE)
    public void onMilestone(ClickMilestoneEvent event){
        dispatcher.dispatch(new NotificationCommand(
                event.ownerId(),
                NotificationPreferenceType.CLICK_MILESTONE,
                Map.of("linkId", event.linkId(), "total", event.total())
        ));
    }

}
