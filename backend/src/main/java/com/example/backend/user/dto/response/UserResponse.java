package com.example.backend.user.dto.response;

import lombok.Builder;

import java.time.Instant;
import java.util.UUID;

@Builder
public record UserResponse(
        UUID id,
        String fullName,
        String username,
        Instant createdAt,
        Instant updatedAt
) {
}
