package com.example.backend.notification.setting.imp;

import com.example.backend.notification.channelSettings.NotificationChannelSetting;
import com.example.backend.notification.channelSettings.NotificationChannelSettingsRepository;
import com.example.backend.notification.preference.NotificationChannel;
import com.example.backend.notification.preference.NotificationPreference;
import com.example.backend.notification.preference.NotificationPreferenceRepository;
import com.example.backend.notification.preference.NotificationPreferenceType;
import com.example.backend.notification.setting.NotificationSettingService;
import com.example.backend.notification.setting.dto.response.NotificationSettingResponse;
import com.example.backend.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class NotificationSettingServiceImp implements NotificationSettingService {

    private final NotificationPreferenceRepository preferenceRepo;
    private final NotificationChannelSettingsRepository channelSettingsRepo;
    private final UserRepository userRepo;

    @Override
    public NotificationSettingResponse get(UUID userId) {
        return build(userId);
    }

    @Override
    @Transactional
    public void toggleChannelState(UUID userId, NotificationChannel channel) {
        NotificationChannelSetting setting = channelSettingsRepo.findByUserIdAndChannel(userId, channel)
                .orElseGet(() -> NotificationChannelSetting.builder()
                        .user(userRepo.getReferenceById(userId))
                        .channel(channel)
                        .enabled(false)
                        .build());

        setting.setEnabled(!setting.isEnabled());
        channelSettingsRepo.save(setting);

        if(setting.isEnabled()){
            fillMissingPreference(userId, channel);
        }
    }

    private void fillMissingPreference(UUID userId, NotificationChannel channel) {
        Set<NotificationPreferenceType> existing = preferenceRepo.findByUserIdAndChannel(userId, channel).stream()
                .map(NotificationPreference::getType)
                .collect(Collectors.toSet());

        List<NotificationPreference> toCreate = Arrays.stream(NotificationPreferenceType.values())
                .filter(type -> !existing.contains(type))
                .map(type -> NotificationPreference.builder()
                        .user(userRepo.getReferenceById(userId))
                        .type(type)
                        .channel(channel)
                        .enabled(true)
                        .build())
                .toList();

        if(!toCreate.isEmpty()){
            preferenceRepo.saveAll(toCreate);
        }
    }

    private NotificationSettingResponse build(UUID userId) {
        Map<String, NotificationSettingResponse.ChannelState> channels = new LinkedHashMap<>();
        for (NotificationChannel channel : NotificationChannel.values()) {
            channels.put(key(channel), new NotificationSettingResponse.ChannelState(false));
        }
        channelSettingsRepo.findByUserId(userId)
                .forEach(s -> channels.put(key(s.getChannel()), new NotificationSettingResponse.ChannelState(s.isEnabled())));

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

        return new NotificationSettingResponse(channels, events);
    }

    private String key(Enum<?> value) {
        return value.name().toLowerCase(Locale.ROOT);
    }
}
