package com.example.backend.analytics.imp;

import com.example.backend.analytics.AnalyticsService;
import com.example.backend.analytics.dto.response.AnalyticsTotalsResponse;
import com.example.backend.click.ClickRepository;
import com.example.backend.click.projection.VisitorCountProjection;
import com.example.backend.link.LinkRepository;
import com.example.backend.link.projection.LinkStatusCountProjection;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AnalyticsServiceImp implements AnalyticsService {

    private final LinkRepository linkRepo;
    private final ClickRepository clickRepo;

    @Override
    public AnalyticsTotalsResponse totals() {
        LinkStatusCountProjection linkCount = linkRepo.countByStatus();

        long totalLinks = linkCount.getActive() + linkCount.getInactive();
        VisitorCountProjection totalClicks = clickRepo.countVisitorsByLinkId();


        return AnalyticsTotalsResponse.builder()
                .totalLinks(totalLinks)
                .activeLinks(linkCount.getActive())
                .inactiveLinks(linkCount.getInactive())
                .totalVisitors(totalClicks.getTotalVisitors())
                .uniqueVisitors(totalClicks.getUniqueVisitors())
                .build();
    }
}
