package com.example.backend.telegram.imp;

import com.example.backend.notification.channel.NotificationChannel;
import com.example.backend.notification.channel.NotificationChannelName;
import com.example.backend.notification.channel.NotificationChannelRepository;
import com.example.backend.telegram.TelegramLinkToken;
import com.example.backend.telegram.TelegramLinkTokenRepository;
import com.example.backend.telegram.TelegramLinkTokenService;
import com.example.backend.telegram.dto.internal.TelegramLinkTokenResult;
import com.example.backend.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.Duration;
import java.time.Instant;
import java.util.Base64;
import java.util.HexFormat;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TelegramLinkTokenServiceImp implements TelegramLinkTokenService {

    private static final Duration TOKEN_TTL = Duration.ofMinutes(10);
    private static final int TOKEN_BYTES = 32;

    private final TelegramLinkTokenRepository repository;
    private final UserRepository userRepo;
    private final SecureRandom secureRandom = new SecureRandom();
    private final NotificationChannelRepository channelRepository;

    @Override
    @Transactional
    public TelegramLinkTokenResult create(UUID userId) {

        repository.deleteAllByUserIdAndUsedAtIsNull(userId);

        String token = generateToken();
        Instant expiresAt = Instant.now().plus(TOKEN_TTL);

        repository.save(TelegramLinkToken.builder()
                .user(userRepo.getReferenceById(userId))
                .tokenHash(hash(token))
                .expiresAt(expiresAt)
                .build());

        return new TelegramLinkTokenResult(token, expiresAt);
    }

    @Override
    @Transactional
    public boolean connect(String token, Long chatId) {

        if (token == null || token.isBlank()) {
            return false;
        }

        TelegramLinkToken linkToken = repository.findByTokenHash(hash(token))
                .filter(t -> t.getUsedAt() == null)
                .filter(t -> t.getExpiresAt().isAfter(Instant.now()))
                .orElse(null);

        if (linkToken == null) {
            return false;
        }

        UUID userId = linkToken.getUser().getId();

        NotificationChannel channel = channelRepository.findByChannelAndUserId(NotificationChannelName.TELEGRAM, userId)
                .orElseGet(() -> NotificationChannel.builder()
                        .user(linkToken.getUser())
                        .channel(NotificationChannelName.TELEGRAM)
                        .build());

        channel.setChatId(chatId);
        channel.setEnabled(true);
        channelRepository.save(channel);


        linkToken.setUsedAt(Instant.now());
        return true;
    }

    private String hash(String token) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            return HexFormat.of().formatHex(digest.digest(token.getBytes(StandardCharsets.UTF_8)));
        } catch (NoSuchAlgorithmException ex) {
            throw new IllegalStateException("SHA-256 is not available", ex);
        }
    }

    private String generateToken() {
        byte[] bytes = new byte[TOKEN_BYTES];
        secureRandom.nextBytes(bytes);
        ;
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }
}
