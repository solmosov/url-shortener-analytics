package com.example.backend.analytics.dto.response;

import com.example.backend.click.ClickOs;
import lombok.Builder;

@Builder
public record AnalyticsVisitorsByOs(
        ClickOs os,
        Long total
) {
}
