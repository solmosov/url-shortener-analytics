package com.example.backend.notification.settings;

import com.example.backend.notification.settings.dto.response.NotificationSettingsResponse;
import com.example.backend.security.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/notification-settings")
@RequiredArgsConstructor
public class NotificationSettingsController {

    private final NotificationSettingsService service;

    @GetMapping
    public ResponseEntity<NotificationSettingsResponse> get(){
        return ResponseEntity.ok(service.get(SecurityUtil.getCurrentUserId()));
    }
}
