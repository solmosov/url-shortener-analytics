package com.example.backend.analytics;

import com.example.backend.analytics.dto.response.AnalyticsTotalsResponse;
import com.example.backend.analytics.dto.response.AnalyticsVisitorsByBrowsers;
import com.example.backend.analytics.dto.response.AnalyticsVisitorsByDeviceType;
import com.example.backend.analytics.dto.response.AnalyticsVisitorsStats;

import java.time.ZoneId;
import java.util.List;

public interface AnalyticsService {
    AnalyticsTotalsResponse totals();

    AnalyticsVisitorsStats visitorsStats(ZoneId zoneId);

    List<AnalyticsVisitorsByDeviceType> visitorsByDeviceType();

    List<AnalyticsVisitorsByBrowsers> visitorsByBrowser();
}
