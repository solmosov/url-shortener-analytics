package com.example.backend.link;

import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ClickRecorder {

    private final LinkRepository linkRepo;

    @Async
    @Transactional
    public void record(String code){
        linkRepo.incrementClickByCode(code);
    }
}
