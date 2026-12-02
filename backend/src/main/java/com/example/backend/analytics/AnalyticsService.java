package com.example.backend.analytics;

import com.example.backend.analytics.dto.response.*;

import java.time.ZoneId;
import java.util.List;

public interface AnalyticsService {
    AnalyticsTotalsResponse totals();

    AnalyticsVisitorsStats visitorsStats(ZoneId zoneId);

    List<AnalyticsVisitorsByDeviceType> visitorsByDeviceType();

    List<AnalyticsVisitorsByBrowsers> visitorsByBrowser();

    List<AnalyticsVisitorsByOs> visitorsByOs();

    List<AnalyticsVisitorsByHourOfDay> visitorsByHourOfDay(ZoneId zoneId);

    List<AnalyticsVisitorsBySource> visitorsBySource();
}
