package com.example.backend.analytics;

import com.example.backend.analytics.dto.response.AnalyticsTotalsResponse;
import com.example.backend.analytics.dto.response.AnalyticsVisitorsStats;

import java.time.ZoneId;

public interface AnalyticsService {
    AnalyticsTotalsResponse totals();

    AnalyticsVisitorsStats visitorsStats(ZoneId zoneId);
}
