package com.example.backend.notification.device;

import com.example.backend.notification.device.dto.request.RegisterDeviceRequest;
import com.example.backend.notification.device.dto.request.UnregisterDeviceRequest;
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
    @ResponseStatus(HttpStatus.ACCEPTED)
    public void register(@RequestBody RegisterDeviceRequest request) {
        UUID authUserId = SecurityUtil.getCurrentUserId();

        service.register(
                authUserId,
                request.token(),
                DevicePlatform.WEB
        );
    }

    @PostMapping("/unregister")
    @ResponseStatus(HttpStatus.ACCEPTED)
    public void unregister(@RequestBody UnregisterDeviceRequest request) {
        UUID authUserId = SecurityUtil.getCurrentUserId();

        service.unregister(
                authUserId,
                request.token()
        );
    }
}
