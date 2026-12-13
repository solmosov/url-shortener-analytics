package com.example.backend.auth.refresh.imp;

import com.example.backend.auth.refresh.RefreshToken;
import com.example.backend.auth.refresh.RefreshTokenRepository;
import com.example.backend.auth.refresh.RefreshTokenService;
import com.example.backend.auth.refresh.dto.Rotation;
import com.example.backend.user.User;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.Instant;
import java.util.Base64;
import java.util.HexFormat;

@Service
@RequiredArgsConstructor
public class RefreshTokenServiceImp implements RefreshTokenService {

    private final RefreshTokenRepository refreshTokenRepo;
    private final SecureRandom secureRandom = new SecureRandom();

    @Value("${app.security.jwt.refresh-token-expiration}")
    private Long refreshTokenExpiration;

    @Override
    public String issue(User user) {
        byte[] bytes = new byte[64];
        secureRandom.nextBytes(bytes);
        String rawToken = Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);

        refreshTokenRepo.save(RefreshToken.builder()
                .user(user)
                .tokenHash(hash(rawToken))
                .expiresAt(Instant.now().plusMillis(refreshTokenExpiration))
                .revoked(false)
                .build());

        return rawToken;
    }


    @Override
    public Rotation rotate(String rawToken) {
        if (rawToken == null || rawToken.isBlank()) {
            throw unauthorized();
        }

        RefreshToken current = refreshTokenRepo.findByTokenHash(hash(rawToken))
                .orElseThrow(this::unauthorized);

        if (current.isRevoked()) {
            refreshTokenRepo.revokeAllByUserId(current.getUser().getId());
            throw unauthorized();
        }

        if (current.getExpiresAt().isBefore(Instant.now())) {
            throw unauthorized();
        }

        current.setRevoked(true);
        User user = current.getUser();

        return new Rotation(user, issue(user));
    }

    @Override
    public void revoke(String rawToken) {
        if (rawToken == null || rawToken.isBlank()) {
            return;
        }

        refreshTokenRepo.findByTokenHash(hash(rawToken))
                .ifPresent(token -> token.setRevoked(true));
    }

    private String hash(String rawToken) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            return HexFormat.of().formatHex(digest.digest(rawToken.getBytes(StandardCharsets.UTF_8)));
        } catch (NoSuchAlgorithmException ex) {
            throw new IllegalStateException(ex);
        }
    }

    private ResponseStatusException unauthorized() {
        return new ResponseStatusException(HttpStatus.UNAUTHORIZED);
    }

}
