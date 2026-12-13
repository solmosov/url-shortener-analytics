package com.example.backend.auth.dto.response;

import lombok.Builder;

@Builder
public record AuthTokens(
        String accessToken,
        String refreshToken
) {
}
