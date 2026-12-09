package com.example.backend.notification.preference;

import com.example.backend.notification.preference.dto.response.NotificationSettingsResponse;
import com.example.backend.security.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/notification-preferences")
@RequiredArgsConstructor
public class NotificationPreferenceController {

    private final NotificationPreferenceService service;

    @GetMapping
    public ResponseEntity<NotificationSettingsResponse> get(){
        return ResponseEntity.ok(service.get(SecurityUtil.getCurrentUserId()));
    }
}
