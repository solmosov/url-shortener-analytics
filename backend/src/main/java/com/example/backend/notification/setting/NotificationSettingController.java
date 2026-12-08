package com.example.backend.notification.setting;

import com.example.backend.notification.setting.dto.request.ToggleChannelStateRequest;
import com.example.backend.notification.setting.dto.response.NotificationSettingResponse;
import com.example.backend.security.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/notification-settings")
@RequiredArgsConstructor
public class NotificationSettingController {

    private final NotificationSettingService service;

    @GetMapping
    public ResponseEntity<NotificationSettingResponse> get() {
        return ResponseEntity.ok(service.get(SecurityUtil.getCurrentUserId()));
    }

    @PatchMapping
    public void toggleChannelState(
            @RequestBody ToggleChannelStateRequest request
    ) {
        service.toggleChannelState(SecurityUtil.getCurrentUserId(), request.channel());
    }
}
