package com.example.backend.link.scheduler;

import com.example.backend.config.RabbitConfig;
import com.example.backend.link.LinkRepository;
import com.example.backend.link.dto.internal.ExpiringLinkView;
import com.example.backend.notification.messaging.LinkExpiringEvent;
import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.Duration;
import java.time.Instant;
import java.util.List;

@Component
@RequiredArgsConstructor
public class LinkExpirationScheduler {

    private final LinkRepository linkRepo;
    private final RabbitTemplate rabbitTemplate;

    @Scheduled(cron = "*/5 * * * * *")
    public void notifyExpiring(){
        Instant now = Instant.now();
        List<ExpiringLinkView> links = linkRepo.findExpiringNotNotified(now, now.plus(Duration.ofHours(24)));
        links.forEach(l -> publish(new LinkExpiringEvent(l.ownerId(), l.id(), l.expiresAt())));
        linkRepo.markExpiringNotified(links.stream().map(ExpiringLinkView::id).toList(), now);
    }

    private void publish(Object event){
        rabbitTemplate.convertAndSend(RabbitConfig.EXCHANGE, RabbitConfig.ROUTING_KEY, event);
    }
}
