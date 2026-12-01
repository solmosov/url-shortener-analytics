package com.example.backend.click.projection;

import java.math.BigDecimal;

public interface VisitorsCountByHourOfDayProjection {
    Integer getHour();
    BigDecimal getAvgVisitors();
    BigDecimal getAvgUniqueVisitors();
}