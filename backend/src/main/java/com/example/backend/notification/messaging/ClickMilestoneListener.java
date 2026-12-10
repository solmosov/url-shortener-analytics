package com.example.backend.notification.messaging;

import com.example.backend.config.RabbitConfig;
import com.example.backend.notification.dispatch.NotificationDispatcher;
import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class ClickMilestoneListener {

    private final NotificationDispatcher dispatcher;

    @RabbitListener(queues = RabbitConfig.QUEUE)
    public void onMilestone(ClickMilestoneEvent event){
//        dispatcher.dis
    }

}
