package com.example.backend.click;

import com.example.backend.config.RabbitConfig;
import com.example.backend.link.LinkRepository;
//import com.example.backend.notification.messaging.ClickMilestoneEvent;
import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Service;

import java.util.Set;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ClickCounterService {

    private static final Set<Integer> MILESTONES = Set.of(100, 1000, 10000);

    private final LinkRepository linkRepo;
    private final RabbitTemplate rabbitTemplate;

    public void registerClick(UUID ownerId, UUID linkId){

        int total = linkRepo.incrementAndGetTotalClick(linkId);

//        if(MILESTONES.contains(total)){
//            rabbitTemplate.convertAndSend(
//                    RabbitConfig.EXCHANGE,
//                    RabbitConfig.ROUTING_KEY,
//                    new ClickMilestoneEvent(ownerId, linkId, total)
//            );
//        }
    }
}
