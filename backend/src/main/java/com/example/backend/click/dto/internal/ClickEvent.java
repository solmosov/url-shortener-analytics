package com.example.backend.click.dto.internal;

import java.time.Instant;
import java.util.UUID;

public record ClickEvent(UUID ownerId, UUID linkId, ClickContext context, Instant clickAt) {
}
