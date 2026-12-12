package com.example.backend.notification.device;

import java.util.UUID;

public interface DeviceService {
    void register(UUID userId, String token, DevicePlatform platform);

    void unregister(UUID authUserId, String token);
}
