package com.example.backend.auth.dto.response;

import lombok.Builder;

@Builder
public record AuthResponse(
        String tokenType,
        String accessToken
) {
}
