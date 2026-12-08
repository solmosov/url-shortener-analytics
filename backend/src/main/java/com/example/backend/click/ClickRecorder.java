package com.example.backend.click;

import com.example.backend.click.dto.internal.ClickContext;
import com.example.backend.click.factory.ClickFactory;
import com.example.backend.link.LinkRepository;
import com.example.backend.click.dto.internal.ClickRecorderDto;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ClickRecorder {

    private final LinkRepository linkRepo;
    private final ClickRepository clickRepo;
    private final ClickFactory clickFactory;
    private final ClickCounterService clickCounterService;

    @Async
    @Transactional
    public void record(UUID ownerId, UUID linkId, ClickContext ctx){
        Click click =  clickFactory.create(linkRepo.getReferenceById(linkId), ctx);

        if(!click.isBot()){
            clickRepo.save(click);
            clickCounterService.registerClick(ownerId, linkId);
        }
    }
}
