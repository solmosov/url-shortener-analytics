package com.example.backend.notification.preference;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class NotificationPreferenceService {
    private final NotificationPreferenceRepository repo;

    @Transactional(readOnly = true)
    public Map<NotificationChannel, Boolean> channelsStates(UUID userId){
        Map<NotificationChannel, Boolean> overrides = repo.findAllByUser(userId)
                .stream()
                .collect(Collectors.toMap(
                        NotificationPreference::getChannel,
                        NotificationPreference::isEnabled,
                        (first, second) -> second
                ));

        Map<NotificationChannel, Boolean> result = new EnumMap<>(NotificationChannel.class);
        Arrays.stream(NotificationChannel.values())
                .forEach(channel -> result.put(channel, overrides.getOrDefault(channel, false)));
        return result;
    }

}
