package com.example.backend.telegram;

import com.example.backend.telegram.dto.internal.TelegramLinkTokenResult;

import java.util.UUID;

public interface TelegramLinkTokenService {

    TelegramLinkTokenResult create(UUID userId);

    boolean connect(String token, Long chatId);
}
