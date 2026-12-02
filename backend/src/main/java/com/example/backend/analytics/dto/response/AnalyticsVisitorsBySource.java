package com.example.backend.analytics.dto.response;

import com.example.backend.click.TrafficSource;
import lombok.Builder;

@Builder
public record AnalyticsVisitorsBySource(
        TrafficSource source,
        Long total
) {
}
