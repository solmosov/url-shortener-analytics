package com.example.backend.analytics.dto.response;

import lombok.Builder;

import java.math.BigDecimal;

@Builder
public record AnalyticsTotalsResponse(
        long totalVisitors,
        long uniqueVisitors,
        long totalLinks,
        long activeLinks,
        long inactiveLinks
) {
}
