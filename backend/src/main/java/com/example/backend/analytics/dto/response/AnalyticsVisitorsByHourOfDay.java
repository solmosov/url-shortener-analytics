package com.example.backend.analytics.dto.response;

import lombok.Builder;

import java.math.BigDecimal;

@Builder
public record AnalyticsVisitorsByHourOfDay(
        Integer hour,
        BigDecimal avgCount
) {

}
