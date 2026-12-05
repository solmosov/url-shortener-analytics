package com.example.backend.notification;

import com.example.backend.device.DevicePlatform;
import com.example.backend.notification.dto.request.TokenRequest;
import com.example.backend.security.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/push")
@RequiredArgsConstructor
public class PushController {

    private final PushNotificationService service;

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public void register(@RequestBody TokenRequest request) {
        UUID authUserId = SecurityUtil.getCurrentUserId();

        service.register(
                authUserId,
                request.token(),
                DevicePlatform.WEB
        );
    }

    @DeleteMapping("/unregister")
    @ResponseStatus(HttpStatus.ACCEPTED)
    public void unregister(
            @RequestBody TokenRequest request
    ) {
        UUID authUserId = SecurityUtil.getCurrentUserId();

        service.unregister(
                authUserId,
                request.token()
        );
    }

    @PostMapping("/send")
    public Map<String, Integer> send() {
        UUID authUserId = SecurityUtil.getCurrentUserId();

        int sent = service.sendToAll(
                authUserId,
                "Notification title",
                "Hello World"
        );
        return Map.of("sent", sent);
    }
}
