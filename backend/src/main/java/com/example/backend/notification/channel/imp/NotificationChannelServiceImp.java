package com.example.backend.notification.channel.imp;

import com.example.backend.notification.channel.NotificationChannel;
import com.example.backend.notification.channel.NotificationChannelName;
import com.example.backend.notification.channel.NotificationChannelRepository;
import com.example.backend.notification.channel.NotificationChannelService;
import com.example.backend.notification.channel.dto.response.NotificationChannelResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class NotificationChannelServiceImp implements NotificationChannelService {

    private final NotificationChannelRepository repository;


    @Override
    public List<NotificationChannelResponse> getAll(UUID userId) {
        Map<NotificationChannelName, Boolean> enabledByChannel = repository.findAllByUserId(userId).stream()
                .collect(Collectors.toMap(
                        NotificationChannel::getChannel,
                        NotificationChannel::isEnabled,
                        (first, second) -> first || second
                ));

        return Arrays.stream(NotificationChannelName.values())
                .map(name -> new NotificationChannelResponse(
                        name,
                        enabledByChannel.getOrDefault(name, false)
                ))
                .toList();
    }
}
