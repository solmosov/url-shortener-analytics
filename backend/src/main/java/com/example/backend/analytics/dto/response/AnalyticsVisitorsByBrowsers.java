package com.example.backend.analytics.dto.response;


import com.example.backend.click.ClickBrowser;
import lombok.Builder;

@Builder
public record AnalyticsVisitorsByBrowsers(
        ClickBrowser browser,
        Long total
) {
}
