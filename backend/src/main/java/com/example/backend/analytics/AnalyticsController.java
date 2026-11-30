package com.example.backend.analytics;

import com.example.backend.analytics.dto.response.AnalyticsTotalsResponse;
import com.example.backend.analytics.dto.response.AnalyticsVisitorsStats;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.ZoneId;

@RestController
@RequestMapping("/api/v1/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/totals")
    public ResponseEntity<AnalyticsTotalsResponse> totals(){
        return ResponseEntity.ok(analyticsService.totals());
    }

    @GetMapping("/visitors-stats")
    public ResponseEntity<AnalyticsVisitorsStats> visitorStats(
            @RequestHeader("X-Timezone") String timeZone
    ){
        return ResponseEntity.ok(analyticsService.visitorsStats(ZoneId.of(timeZone)));
    }
}
