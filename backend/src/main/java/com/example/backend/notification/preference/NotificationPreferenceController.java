package com.example.backend.notification.preference;

import com.example.backend.notification.preference.dto.request.UpdateNotificationPreferenceRequest;
import com.example.backend.notification.preference.dto.response.NotificationSettingsResponse;
import com.example.backend.security.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/notification-preferences")
@RequiredArgsConstructor
public class NotificationPreferenceController {

    private final NotificationPreferenceService service;

    @GetMapping
    public ResponseEntity<NotificationSettingsResponse> get(){
        return ResponseEntity.ok(service.get(SecurityUtil.getCurrentUserId()));
    }

    @PatchMapping
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void update(@RequestBody UpdateNotificationPreferenceRequest request) {
        service.update(SecurityUtil.getCurrentUserId(), request);
    }
}
