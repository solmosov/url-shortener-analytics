package com.example.backend.telegram;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface TelegramLinkTokenRepository extends JpaRepository<TelegramLinkToken, UUID> {

    void deleteAllByUserIdAndUsedAtIsNull(UUID userId);
}
