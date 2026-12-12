package com.example.backend.telegram;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Locale;
import java.util.Optional;
import java.util.UUID;

public interface TelegramLinkTokenRepository extends JpaRepository<TelegramLinkToken, UUID> {

    void deleteAllByUserIdAndUsedAtIsNull(UUID userId);

    Optional<TelegramLinkToken> findByTokenHash(String hash);
}
