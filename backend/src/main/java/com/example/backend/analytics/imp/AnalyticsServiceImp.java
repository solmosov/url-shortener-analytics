package com.example.backend.analytics.imp;

import com.example.backend.analytics.AnalyticsService;
import com.example.backend.analytics.dto.response.*;
import com.example.backend.analytics.internal.AnalyticsRange;
import com.example.backend.click.ClickRepository;
import com.example.backend.click.projection.*;
import com.example.backend.link.LinkRepository;
import com.example.backend.link.projection.LinkStatusCountProjection;
import com.example.backend.security.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.DayOfWeek;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.temporal.ChronoUnit;
import java.time.temporal.TemporalAdjusters;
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
    public AnalyticsVisitorsStats visitorsStats(ZoneId zoneId, AnalyticsRange range) {
        UUID authUserId = SecurityUtil.getCurrentUserId();
        LocalDate today = LocalDate.now(zoneId);

        LocalDate start;
        String step;

        switch (range) {
            case D7 -> {
                start = today.minusDays(6);
                step = "1 day";
            }
            case D30 -> {
                start = today.minusDays(29);
                step = "1 day";
            }
            case M6 -> {
                start = today.minusMonths(6).with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY));
                step = "1 week";
            }
            case Y1 -> {
                start = today.minusYears(1).withDayOfMonth(1);
                step = "1 month";
            }
            default -> {
                Instant first = clickRepo.findFirstClickAt(authUserId);
                LocalDate firstDate = first == null ? today.minusDays(29) : first.atZone(zoneId).toLocalDate();
                long days = ChronoUnit.DAYS.between(firstDate, today);
                if (days <= 90) {
                    start = firstDate;
                    step = "1 day";
                } else if (days <= 365) {
                    start = firstDate.with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY));
                    step = "1 week";
                } else {
                    start = firstDate.withDayOfMonth(1);
                    step = "1 month";
                }
            }
        }

        List<DailyClickStatsProjection> rows = clickRepo.findStats(
                authUserId,
                zoneId.getId(),
                start.atStartOfDay(),
                today.atStartOfDay(),
                step
        );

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
