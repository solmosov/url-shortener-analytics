package com.example.backend.notification.channel;

import com.example.backend.notification.channel.dto.response.NotificationChannelResponse;
import com.example.backend.notification.channel.dto.response.TelegramConnectResponse;

import java.util.List;
import java.util.UUID;

public interface NotificationChannelService {

    List<NotificationChannelResponse> getAll(UUID userId);

    void toggle(NotificationChannelName name, UUID userId);

    TelegramConnectResponse telegramConnect(UUID userId);

    void telegramDisConnect(UUID userId);

    void emailConnect(UUID userId, String email);

    void emailDisconnect(UUID userId);
}
