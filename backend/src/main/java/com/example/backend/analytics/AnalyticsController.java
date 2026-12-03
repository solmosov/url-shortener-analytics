package com.example.backend.analytics;

import com.example.backend.analytics.dto.response.*;
import com.example.backend.analytics.internal.AnalyticsRange;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.ZoneId;
import java.util.List;

@RestController
@RequestMapping("/api/v1/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/totals")
    public ResponseEntity<AnalyticsTotalsResponse> totals() {
        return ResponseEntity.ok(analyticsService.totals());
    }

    @GetMapping("/visitors-stats")
    public ResponseEntity<AnalyticsVisitorsStats> visitorStats(
            @RequestHeader("X-Timezone") String timeZone,
            @RequestParam(name = "range", defaultValue = "30d") String range
    ) {
        return ResponseEntity.ok(
                analyticsService.visitorsStats(ZoneId.of(timeZone), AnalyticsRange.from(range))
        );
    }

    @GetMapping("/visitors-by-device-type")
    public ResponseEntity<List<AnalyticsVisitorsByDeviceType>> visitorsByDeviceType() {
        return ResponseEntity.ok(analyticsService.visitorsByDeviceType());
    }

    @GetMapping("/visitors-by-browsers")
    public ResponseEntity<List<AnalyticsVisitorsByBrowsers>> visitorsByBrowsers() {
        return ResponseEntity.ok(analyticsService.visitorsByBrowser());
    }

    @GetMapping("/visitors-by-os")
    public ResponseEntity<List<AnalyticsVisitorsByOs>> visitorsByOs() {
        return ResponseEntity.ok(analyticsService.visitorsByOs());
    }

    @GetMapping("/visitors-by-hour-of-day")
    public ResponseEntity<List<AnalyticsVisitorsByHourOfDay>> visitorsByHourOfDay(
            @RequestHeader("X-Timezone") String timeZone
    ) {
        return ResponseEntity.ok(analyticsService.visitorsByHourOfDay(ZoneId.of(timeZone)));
    }

    @GetMapping("/visitors-by-source")
    public ResponseEntity<List<AnalyticsVisitorsBySource>> visitorsBySource() {
        return ResponseEntity.ok(analyticsService.visitorsBySource());
    }
}
