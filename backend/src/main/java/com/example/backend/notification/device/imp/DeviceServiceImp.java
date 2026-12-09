package com.example.backend.notification.device.imp;

import com.example.backend.notification.device.Device;
import com.example.backend.notification.device.DevicePlatform;
import com.example.backend.notification.device.DeviceRepository;
import com.example.backend.notification.device.DeviceService;
import com.example.backend.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DeviceServiceImp implements DeviceService {

    private final DeviceRepository deviceRepo;
    private final UserRepository userRepo;

    @Override
    public void register(UUID userId, String token, DevicePlatform platform) {
        Device newDevice = Device.builder()
                .user(userRepo.getReferenceById(userId))
                .platform(platform)
                .pushToken(token)
                .isActive(true)
                .build();

        deviceRepo.save(newDevice);
    }
}
