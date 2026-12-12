package com.example.backend.notification.device.imp;

import com.example.backend.notification.device.Device;
import com.example.backend.notification.device.DevicePlatform;
import com.example.backend.notification.device.DeviceRepository;
import com.example.backend.notification.device.DeviceService;
import com.example.backend.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DeviceServiceImp implements DeviceService {

    private final DeviceRepository deviceRepo;
    private final UserRepository userRepo;

    @Override
    public void register(UUID userId, String token, DevicePlatform platform) {
        Device device = deviceRepo.findByUserIdAndPushToken(userId, token)
                .orElseGet(() -> Device.builder()
                        .user(userRepo.getReferenceById(userId))
                        .pushToken(token)
                        .build());

        device.setPlatform(platform);
        device.setActive(true);

        deviceRepo.save(device);
    }

    @Override
    public void unregister(UUID userId, String token) {
        deviceRepo.findByUserIdAndPushToken(userId, token)
                .ifPresent(d -> d.setActive(false));
    }
}
