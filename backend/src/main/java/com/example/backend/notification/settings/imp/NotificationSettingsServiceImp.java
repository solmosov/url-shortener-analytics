package com.example.backend.notification.settings.imp;

import com.example.backend.notification.channelSettings.NotificationChannelSettingsRepository;
import com.example.backend.notification.preference.NotificationChannel;
import com.example.backend.notification.preference.NotificationPreferenceRepository;
import com.example.backend.notification.preference.NotificationPreferenceType;
import com.example.backend.notification.settings.NotificationSettingsService;
import com.example.backend.notification.settings.dto.response.NotificationSettingsResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class NotificationSettingsServiceImp implements NotificationSettingsService {

    private final NotificationPreferenceRepository preferenceRepo;
    private final NotificationChannelSettingsRepository channelSettingsRepo;

    @Override
    public NotificationSettingsResponse get(UUID userId) {
        return build(userId);
    }

    private NotificationSettingsResponse build(UUID userId) {
        Map<String, NotificationSettingsResponse.ChannelState> channels = new LinkedHashMap<>();
        for (NotificationChannel channel : NotificationChannel.values()) {
            channels.put(key(channel), new NotificationSettingsResponse.ChannelState(false));
        }
        channelSettingsRepo.findByUserId(userId)
                .forEach(s -> channels.put(key(s.getChannel()), new NotificationSettingsResponse.ChannelState(s.isEnabled())));

        Map<String, Map<String, Boolean>> events = new LinkedHashMap<>();
        for (NotificationPreferenceType type : NotificationPreferenceType.values()) {
            Map<String, Boolean> row = new LinkedHashMap<>();
            for (NotificationChannel channel : NotificationChannel.values()) {
                row.put(key(channel), false);
            }
            events.put(key(type), row);
        }
        preferenceRepo.findByUserId(userId)
                .forEach(p -> events.get(key(p.getType())).put(key(p.getChannel()), p.isEnabled()));

        return new NotificationSettingsResponse(channels, events);
    }

    private String key(Enum<?> value) {
        return value.name().toLowerCase(Locale.ROOT);
    }
}
