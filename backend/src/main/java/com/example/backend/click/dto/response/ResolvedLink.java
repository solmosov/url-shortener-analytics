package com.example.backend.click.dto.response;

import java.time.Instant;
import java.util.UUID;

public record ResolvedLink(
        UUID ownerId,
        UUID id,
        String url,
        Instant expiresAt
) {
    public boolean isExpired(){
        return expiresAt != null && expiresAt.isBefore(Instant.now());
    }
}
