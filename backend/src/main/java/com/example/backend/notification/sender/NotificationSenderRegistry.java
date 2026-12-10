package com.example.backend.notification.sender;

import com.example.backend.notification.channel.NotificationChannelName;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.function.Function;
import java.util.stream.Collectors;

@Component
public class NotificationSenderRegistry {

    private final Map<NotificationChannelName, NotificationSender> senders;

    public NotificationSenderRegistry(List<NotificationSender> senders){
        this.senders = senders.stream()
                .collect(Collectors.toMap(NotificationSender::channel, Function.identity()));
    }

    public Optional<NotificationSender> get(NotificationChannelName name){
        return Optional.ofNullable(senders.get(name));
    }
}
