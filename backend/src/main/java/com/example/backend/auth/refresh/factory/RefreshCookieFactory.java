package com.example.backend.auth.refresh.factory;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseCookie;
import org.springframework.stereotype.Component;

import java.time.Duration;

@Component
public class RefreshCookieFactory {

    public static final String COOKIE_NAME = "refresh_token";

    @Value("${app.security.jwt.refresh-token-expiration}")
    private Long refreshTokenExpiration;

    @Value("${app.security.cookie.secure}")
    private boolean secure;

    @Value("${app.security.cookie.same-site}")
    private String sameSite;

    public ResponseCookie create(String refreshToken) {
        return build(refreshToken, Duration.ofMillis(refreshTokenExpiration));
    }

    public ResponseCookie clear() {
        return build("", Duration.ZERO);
    }

    private ResponseCookie build(String value, Duration maxAge) {
        return ResponseCookie.from(COOKIE_NAME, value)
                .httpOnly(true)
                .secure(secure)
                .sameSite(sameSite)
                .path("/api/v1/auth")
                .maxAge(maxAge)
                .build();
    }
}
