package com.example.backend.analytics.imp;

import com.example.backend.analytics.AnalyticsService;
import com.example.backend.analytics.dto.response.*;
import com.example.backend.click.ClickRepository;
import com.example.backend.click.projection.*;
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

    @Override
    public List<AnalyticsVisitorsByOs> visitorsByOs() {
        UUID authUserId = SecurityUtil.getCurrentUserId();
        List<VisitorsCountByOsProjection> rows = clickRepo.countVisitorsByOwnerAndOs(authUserId);

        return rows.stream()
                .map(r -> AnalyticsVisitorsByOs.builder()
                        .os(r.getOs())
                        .total(r.getTotal())
                        .build())
                .toList();
    }

    @Override
    public List<AnalyticsVisitorsByHourOfDay> visitorsByHourOfDay(ZoneId zoneId) {
        UUID authUserId = SecurityUtil.getCurrentUserId();
        List<VisitorsCountByHourOfDayProjection> rows = clickRepo.countVisitorsByOwnerAndHourOfDay(authUserId, zoneId.getId());

        return rows.stream()
                .map(r -> AnalyticsVisitorsByHourOfDay.builder()
                        .hour(r.getHour())
                        .avgVisitors(r.getAvgVisitors())
                        .avgUniqueVisitors(r.getAvgUniqueVisitors())
                        .build())
                .toList();
    }

    @Override
    public List<AnalyticsVisitorsBySource> visitorsBySource() {
        UUID authUserId = SecurityUtil.getCurrentUserId();
        List<VisitorsCountByHourOfSourceProjection> rows = clickRepo.countVisitorsByOwnerAndSource(authUserId);

        return rows.stream()
                .map(r -> AnalyticsVisitorsBySource.builder()
                        .source(r.getSource())
                        .total(r.getTotal())
                        .build())
                .toList();
    }
}
