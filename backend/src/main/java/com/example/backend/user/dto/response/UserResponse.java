package com.example.backend.user.dto.response;

import java.time.Instant;
import java.util.UUID;

public record UserResponse(
        UUID id,
        String fullName,
        String username,
        Instant createdAt,
        Instant updatedAt
) {
}
