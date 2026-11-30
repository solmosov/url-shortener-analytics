package com.example.backend.click.projection;

import com.example.backend.click.DeviceType;

public interface VisitorsCountByDeviceTypeProjection {
    DeviceType getDeviceType();
    Long getTotal();
}
