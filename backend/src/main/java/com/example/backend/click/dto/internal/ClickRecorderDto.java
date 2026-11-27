package com.example.backend.click.dto.internal;

import lombok.Builder;

import java.util.UUID;

@Builder
public record ClickRecorderDto(
        UUID linkId,
        String shortCode,
        String ip,
        String userAgent
) {
}
