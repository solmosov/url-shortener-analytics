package com.example.backend.notification.channel.imp;

import com.example.backend.notification.channel.NotificationChannel;
import com.example.backend.notification.channel.NotificationChannelName;
import com.example.backend.notification.channel.NotificationChannelRepository;
import com.example.backend.notification.channel.NotificationChannelService;
import com.example.backend.notification.channel.dto.response.NotificationChannelResponse;
import com.example.backend.notification.channel.dto.response.TelegramConnectResponse;
import com.example.backend.telegram.TelegramLinkTokenService;
import com.example.backend.telegram.dto.internal.TelegramLinkTokenResult;
import com.example.backend.user.User;
import com.example.backend.user.UserRepository;
import jakarta.persistence.EntityManager;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class NotificationChannelServiceImp implements NotificationChannelService {

    private final NotificationChannelRepository repository;
    private final EntityManager entityManager;
    private final UserRepository userRepo;
    private final TelegramLinkTokenService linkTokenService;


    @Value("${telegram.bot.username}")
    private String MAIN_BOT_USERNAME;


    @Override
    @Transactional
    public List<NotificationChannelResponse> getAll(UUID userId) {
        Map<NotificationChannelName, NotificationChannel> existing = repository.findAllByUserId(userId).stream()
                .collect(Collectors.toMap(
                        NotificationChannel::getChannel,
                        Function.identity(),
                        (first, second) -> first
                ));

        User userRef = entityManager.getReference(User.class, userId);

        List<NotificationChannel> missing = Arrays.stream(NotificationChannelName.values())
                .filter(name -> !existing.containsKey(name))
                .map(name -> NotificationChannel.builder()
                        .user(userRef)
                        .channel(name)
                        .enabled(false)
                        .build())
                .toList();

        if (!missing.isEmpty()) {
            repository.saveAll(missing).forEach(c -> existing.put(c.getChannel(), c));
        }

        return Arrays.stream(NotificationChannelName.values())
                .map(existing::get)
                .map(c -> NotificationChannelResponse.builder()
                        .id(c.getId())
                        .channel(c.getChannel())
                        .chatId(c.getChatId())
                        .email(c.getEmail())
                        .enabled(c.isEnabled())
                        .telegramConnected(c.getChatId() != null)
                        .emailConnected(c.getEmail() != null)
                        .build())
                .toList();
    }

    @Override
    @Transactional
    public void toggle(NotificationChannelName name, UUID userId) {
        repository.findByChannelAndUserId(name, userId)
                .ifPresentOrElse(
                        channel -> channel.setEnabled(!channel.isEnabled()),
                        () -> repository.save(NotificationChannel.builder()
                                .user(userRepo.getReferenceById(userId))
                                .channel(name)
                                .enabled(true)
                                .build())
                );
    }

    @Override
    public TelegramConnectResponse telegramConnect(UUID userId) {
        TelegramLinkTokenResult linkToken = linkTokenService.create(userId);
        String url = "https://t.me/%s?start=%s".formatted(MAIN_BOT_USERNAME, linkToken.token());

        return TelegramConnectResponse.builder()
                .url(url)
                .expiresAt(linkToken.expiresAt())
                .build();
    }

    @Override
    @Transactional
    public void telegramDisConnect(UUID userId) {
        repository.findByChannelAndUserId(NotificationChannelName.TELEGRAM, userId)
                .ifPresent(channel -> {
                    channel.setChatId(null);
                    channel.setEnabled(false);
                });

    }

    @Override
    public void emailConnect(UUID userId, String email) {
        NotificationChannel channel = repository.findByChannelAndUserId(NotificationChannelName.EMAIL, userId)
                .orElse(NotificationChannel.builder()
                        .user(userRepo.getReferenceById(userId))
                        .channel(NotificationChannelName.EMAIL)
                        .build());

        channel.setEnabled(true);
        channel.setEmail(email);

        repository.save(channel);
    }

    @Override
    @Transactional
    public void emailDisconnect(UUID userId) {
        repository.findByChannelAndUserId(NotificationChannelName.EMAIL, userId)
                .ifPresent(channel -> {
                    channel.setEmail(null);
                    channel.setEnabled(false);
                });
    }
}
