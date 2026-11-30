package com.example.backend.analytics.imp;

import com.example.backend.analytics.AnalyticsService;
import com.example.backend.analytics.dto.response.AnalyticsTotalsResponse;
import com.example.backend.analytics.dto.response.AnalyticsVisitorsByBrowsers;
import com.example.backend.analytics.dto.response.AnalyticsVisitorsByDeviceType;
import com.example.backend.analytics.dto.response.AnalyticsVisitorsStats;
import com.example.backend.click.ClickRepository;
import com.example.backend.click.projection.DailyClickStatsProjection;
import com.example.backend.click.projection.VisitorCountProjection;
import com.example.backend.click.projection.VisitorsCountByBrowserProjection;
import com.example.backend.click.projection.VisitorsCountByDeviceTypeProjection;
import com.example.backend.link.LinkRepository;
import com.example.backend.link.projection.LinkStatusCountProjection;
import com.example.backend.security.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AnalyticsServiceImp implements AnalyticsService {

    private final LinkRepository linkRepo;
    private final ClickRepository clickRepo;

    @Override
    public AnalyticsTotalsResponse totals() {
        UUID authUserId = SecurityUtil.getCurrentUserId();
        LinkStatusCountProjection linkCount = linkRepo.countByOwnerAndStatus(authUserId);

        long totalLinks = linkCount.getActive() + linkCount.getInactive();
        VisitorCountProjection totalClicks = clickRepo.countVisitorsByOwner(authUserId);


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
        UUID authUserId = SecurityUtil.getCurrentUserId();
        List<DailyClickStatsProjection> rows = clickRepo.findWeeklyStats(authUserId, zoneId.getId());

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

    @Override
    public List<AnalyticsVisitorsByDeviceType> visitorsByDeviceType() {
        UUID authUserId = SecurityUtil.getCurrentUserId();
        List<VisitorsCountByDeviceTypeProjection> rows = clickRepo.countVisitorsByOwnerAndDeviceType(authUserId);

        return rows.stream()
                .map(r -> AnalyticsVisitorsByDeviceType.builder()
                        .deviceType(r.getDeviceType())
                        .total(r.getTotal())
                        .build())
                .toList();
    }

    @Override
    public List<AnalyticsVisitorsByBrowsers> visitorsByBrowser() {
        UUID authUserId = SecurityUtil.getCurrentUserId();
        List<VisitorsCountByBrowserProjection> rows = clickRepo.countVisitorsByOwnerAndBrowser(authUserId);

        return rows.stream()
                .map(r -> AnalyticsVisitorsByBrowsers.builder()
                        .browser(r.getBrowser())
                        .total(r.getTotal())
                        .build())
                .toList();
    }
}
