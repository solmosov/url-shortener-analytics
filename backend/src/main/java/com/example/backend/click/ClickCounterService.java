package com.example.backend.click;

import com.example.backend.config.RabbitConfig;
import com.example.backend.link.LinkRepository;
import com.example.backend.notification.messaging.ClickMilestoneEvent;
import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.event.TransactionalEventListener;

import java.util.Set;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ClickCounterService {

    private static final Set<Integer> MILESTONES = Set.of(100, 1000, 10000);

    private final LinkRepository linkRepo;
    private final RabbitTemplate rabbitTemplate;
    private final ApplicationEventPublisher eventPublisher;

    public void registerClick(UUID ownerId, UUID linkId, int delta) {

        int total = linkRepo.addAndGetTotalClick(linkId, delta);
        int previous = total - delta;

        MILESTONES.stream()
                .filter(milestone -> previous < milestone && total >= milestone)
                .forEach(milestone -> eventPublisher.publishEvent(
                        new ClickMilestoneEvent(ownerId, linkId, milestone)
                ));
    }

    @TransactionalEventListener
    public void publishMilestone(ClickMilestoneEvent event) {
        rabbitTemplate.convertAndSend(RabbitConfig.EXCHANGE, RabbitConfig.ROUTING_KEY, event);
    }
}
