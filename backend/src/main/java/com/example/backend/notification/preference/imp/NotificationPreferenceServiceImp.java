package com.example.backend.notification.preference.imp;

import com.example.backend.notification.channel.NotificationChannelName;
import com.example.backend.notification.channel.NotificationChannelService;
import com.example.backend.notification.preference.dto.response.NotificationChannelSettings;
import com.example.backend.notification.channel.dto.response.NotificationChannelResponse;
import com.example.backend.notification.preference.NotificationPreference;
import com.example.backend.notification.preference.NotificationPreferenceRepository;
import com.example.backend.notification.preference.NotificationPreferenceService;
import com.example.backend.notification.preference.NotificationPreferenceType;
import com.example.backend.notification.preference.dto.response.NotificationSettingsResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.LinkedHashMap;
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
    public NotificationSettingsResponse get(UUID userId) {

        List<NotificationPreference> preferences = repository.findAllByUserId(userId);
        List<NotificationChannelResponse> channels = channelService.getAll(userId);

        Map<String, Boolean> existing = preferences.stream()
                .collect(Collectors.toMap(
                        p -> key(p.getChannel().getId(), p.getType()),
                        NotificationPreference::isEnabled,
                        (first, second) -> first));

        Map<String, NotificationChannelSettings> channelMap = new LinkedHashMap<>();
        for (NotificationChannelResponse channel : channels) {
            channelMap.put(channelKey(channel.channel()), toSettings(channel));
        }

        Map<String, Map<String, Boolean>> eventMap = new LinkedHashMap<>();
        for (NotificationPreferenceType type : NotificationPreferenceType.values()) {
            Map<String, Boolean> byChannel = new LinkedHashMap<>();
            for (NotificationChannelResponse channel : channels) {
                byChannel.put(
                        channelKey(channel.channel()),
                        existing.getOrDefault(key(channel.id(), type), false));
            }
            eventMap.put(type.getKey(), byChannel);
        }

        return NotificationSettingsResponse.builder()
                .channels(channelMap)
                .events(eventMap)
                .build();
    }

    private NotificationChannelSettings toSettings(NotificationChannelResponse channel) {
        var builder = NotificationChannelSettings.builder()
                .id(channel.id())
                .enabled(Boolean.TRUE.equals(channel.enabled()));

        return switch (channel.channel()) {
            case TELEGRAM -> builder.connected(false).username(null).build();
            case EMAIL -> builder.address("").build();
            default -> builder.build();
        };
    }

    private String channelKey(NotificationChannelName name) {
        return name.name().toLowerCase();
    }

    private String key(UUID channelId, NotificationPreferenceType type) {
        return channelId + ":" + type.name();
    }
}