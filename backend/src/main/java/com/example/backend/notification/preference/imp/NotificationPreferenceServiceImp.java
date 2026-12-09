package com.example.backend.notification.preference.imp;

import com.example.backend.notification.channel.NotificationChannelService;
import com.example.backend.notification.channel.dto.response.NotificationChannelResponse;
import com.example.backend.notification.preference.NotificationPreference;
import com.example.backend.notification.preference.NotificationPreferenceRepository;
import com.example.backend.notification.preference.NotificationPreferenceService;
import com.example.backend.notification.preference.NotificationPreferenceType;
import com.example.backend.notification.preference.dto.response.NotificationPreferenceAllResponse;
import com.example.backend.notification.preference.dto.response.NotificationPreferenceResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class NotificationPreferenceServiceImp implements NotificationPreferenceService {

    private final NotificationPreferenceRepository repository;
    private final NotificationChannelService channelService;

    @Override
    public NotificationPreferenceAllResponse get(UUID userId) {

        var preferences = repository.findAllByUserId(userId);

        List<NotificationChannelResponse> channels = channelService.getAll(userId);

        Map<String, Boolean> existing = preferences.stream()
                .collect(Collectors.toMap(
                        p -> key(p.getChannel().getId(), p.getType()),
                        NotificationPreference::isEnabled,
                        (first, second) -> first));

        List<NotificationPreferenceResponse> preferenceResponse = channels.stream()
                .flatMap(channel -> Arrays.stream(NotificationPreferenceType.values())
                        .map(type -> NotificationPreferenceResponse.builder()
                                .channel(channel.channel())
                                .channelId(channel.id())
                                .type(type)
                                .enabled(existing.getOrDefault(key(channel.id(), type), false))
                                .build()))
                .toList();


        return NotificationPreferenceAllResponse.builder()
                .channels(channels)
                .preferences(preferenceResponse)
                .build();
    }

    private String key(UUID channelId, NotificationPreferenceType type) {
        return channelId + ":" + type.name();
    }
}
