package com.example.backend.link.dto.internal;

import java.time.Instant;
import java.util.UUID;

public record ExpiringLinkView(UUID id, UUID ownerId, Instant expiresAt) {
}
