package com.example.backend.analytics.imp;

import com.example.backend.analytics.AnalyticsService;
import com.example.backend.analytics.dto.response.AnalyticsTotalsResponse;
import com.example.backend.analytics.dto.response.AnalyticsVisitorsStats;
import com.example.backend.click.ClickRepository;
import com.example.backend.click.projection.DailyClickStatsProjection;
import com.example.backend.click.projection.VisitorCountProjection;
import com.example.backend.link.LinkRepository;
import com.example.backend.link.projection.LinkStatusCountProjection;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.List;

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

    @Override
    public AnalyticsVisitorsStats visitorsStats(ZoneId zoneId) {
        List<DailyClickStatsProjection> rows = clickRepo.findWeeklyStats(zoneId.getId());

        List<Instant> labels = new ArrayList<>(rows.size());
        List<Long> allVisitors = new ArrayList<>(rows.size());
        List<Long> uniqueVisitors = new ArrayList<>(rows.size());

        for (DailyClickStatsProjection row : rows) {
            labels.add(row.getDate());
            allVisitors.add(row.getAllVisitors());
            uniqueVisitors.add(row.getUniqueVisitors());
        }

        return AnalyticsVisitorsStats.builder()
                .labels(labels)
                .visitors(allVisitors)
                .uniqueVisitors(uniqueVisitors)
                .build();
    }
}
