package com.example.backend.analytics.internal;


import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.Arrays;

public enum AnalyticsRange {
    D7("7d"),
    D30("30d"),
    M6("6m"),
    Y1("1y"),
    ALL("all");

    private final String value;

    AnalyticsRange(String value) {
        this.value = value;
    }

    public static AnalyticsRange from(String raw) {
        return Arrays.stream(values())
                .filter(r -> r.value.equalsIgnoreCase(raw))
                .findFirst()
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Invalid range. Allowed: 7d, 30d, 6m, 1y, all"
                ));
    }
}
