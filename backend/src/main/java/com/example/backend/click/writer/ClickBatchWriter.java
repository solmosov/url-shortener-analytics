package com.example.backend.click.writer;

import com.example.backend.click.Click;
import com.example.backend.click.ClickCounterService;
import com.example.backend.click.ClickRepository;
import com.example.backend.click.dto.internal.ClickEvent;
import com.example.backend.click.factory.ClickFactory;
import com.example.backend.link.Link;
import com.example.backend.link.LinkRepository;
import com.example.backend.realtime.dto.internal.ClicksSavedEvent;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ClickBatchWriter {

    private final LinkRepository linkRepo;
    private final ClickRepository clickRepo;
    private final ClickFactory clickFactory;
    private final ClickCounterService clickCounterService;
    private final ApplicationEventPublisher eventPublisher;

    @Transactional
    public void write(Map<String, ClickEvent> events) {
        if (events.isEmpty()) {
            return;
        }

        Set<String> saved = clickRepo.findExistingStreamIds(events.keySet());
        Set<UUID> linkIds = events.values().stream().map(ClickEvent::linkId).collect(Collectors.toSet());
        Map<UUID, Link> links = linkRepo.findAllById(linkIds).stream()
                .collect(Collectors.toMap(Link::getId, Function.identity()));

        List<Click> clicks = new ArrayList<>();
        Map<UUID, Integer> counts = new TreeMap<>();
        Map<UUID, UUID> owners = new HashMap<>();

        events.forEach((streamId, event) -> {
            Link link = links.get(event.linkId());
            if (link == null || saved.contains(streamId)) {
                return;
            }

            Click click = clickFactory.create(link, event.context());
            if (click.isBot()) {
                return;
            }

            click.setStreamId(streamId);
            click.setClickedAt(event.clickAt());
            clicks.add(click);
            counts.merge(event.linkId(), 1, Integer::sum);
            owners.put(event.linkId(), event.ownerId());
        });

        clickRepo.saveAll(clicks);
        counts.forEach((linkId, delta) -> clickCounterService.registerClick(owners.get(linkId), linkId, delta));

        if (!owners.isEmpty()) {
            eventPublisher.publishEvent(new ClicksSavedEvent(Set.copyOf(owners.values())));
        }
    }
}
