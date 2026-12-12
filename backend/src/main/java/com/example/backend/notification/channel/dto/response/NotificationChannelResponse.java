package com.example.backend.notification.channel.dto.response;

import com.example.backend.notification.channel.NotificationChannelName;
import lombok.Builder;

import java.util.UUID;

@Builder
public record NotificationChannelResponse(
        UUID id,
        NotificationChannelName channel,
        Long chatId,
        String email,
        boolean enabled,
        boolean telegramConnected,
        boolean emailConnected
) {
}
