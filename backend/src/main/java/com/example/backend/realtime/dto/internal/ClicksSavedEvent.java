package com.example.backend.realtime.dto.internal;

import java.util.Set;
import java.util.UUID;

public record ClicksSavedEvent(
        Set<UUID> ownerIds
) {
}
