package com.example.backend.notification.channel;

import com.example.backend.common.entity.BaseEntity;
import com.example.backend.notification.channel.dto.response.NotificationChannelResponse;
import com.example.backend.security.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;


@RestController
@RequestMapping("/api/v1/notification-channels")
@RequiredArgsConstructor
public class NotificationChannelController extends BaseEntity {

    private final NotificationChannelService service;

    @GetMapping
    public ResponseEntity<List<NotificationChannelResponse>> getAll(){
        return ResponseEntity.ok(service.getAll(SecurityUtil.getCurrentUserId()));
    }
}
