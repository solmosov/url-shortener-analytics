package com.example.backend.notification.device;

import com.example.backend.notification.device.dto.request.RegisterDeviceRequest;
import com.example.backend.security.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/notification-devices")
@RequiredArgsConstructor
public class DeviceController {

    private final DeviceService service;

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public void register(@RequestBody RegisterDeviceRequest request) {
        UUID authUserId = SecurityUtil.getCurrentUserId();

        service.register(
                authUserId,
                request.token(),
                DevicePlatform.WEB
        );
    }
}
