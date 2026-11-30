package com.example.backend.analytics;

import com.example.backend.analytics.dto.response.AnalyticsTotalsResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/totals")
    public ResponseEntity<AnalyticsTotalsResponse> totals(){
        return ResponseEntity.ok(analyticsService.totals());
    }
}
