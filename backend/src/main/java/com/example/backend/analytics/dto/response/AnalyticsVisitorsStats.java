package com.example.backend.analytics.dto.response;

import lombok.Builder;

import java.time.Instant;
import java.util.List;

@Builder
public record AnalyticsVisitorsStats(
        List<Instant> labels,
        List<Long> visitors,
        List<Long> uniqueVisitors
) {
}
