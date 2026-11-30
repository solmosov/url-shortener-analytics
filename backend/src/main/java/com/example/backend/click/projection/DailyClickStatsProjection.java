package com.example.backend.click.projection;

import java.time.Instant;

public interface DailyClickStatsProjection {
    Instant getDate();
    Long getAllVisitors();
    Long getUniqueVisitors();
}
