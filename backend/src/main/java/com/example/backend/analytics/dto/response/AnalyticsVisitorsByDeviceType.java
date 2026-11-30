package com.example.backend.analytics.dto.response;

import com.example.backend.click.DeviceType;
import lombok.Builder;

@Builder
public record AnalyticsVisitorsByDeviceType(
        DeviceType deviceType,
        Long total
) {
}
