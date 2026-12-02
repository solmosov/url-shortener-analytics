package com.example.backend.click.projection;

import com.example.backend.click.TrafficSource;

public interface VisitorsCountByHourOfSourceProjection {
    TrafficSource getSource();
    Long getTotal();
}