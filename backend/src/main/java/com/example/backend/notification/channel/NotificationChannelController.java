package com.example.backend.notification.channel;

import com.example.backend.common.entity.BaseEntity;
import com.example.backend.notification.channel.dto.request.EmailConnectRequest;
import com.example.backend.notification.channel.dto.request.ToggleNotificationChannelRequest;
import com.example.backend.notification.channel.dto.response.NotificationChannelResponse;
import com.example.backend.notification.channel.dto.response.TelegramConnectResponse;
import com.example.backend.security.SecurityUtil;
import com.google.monitoring.v3.UpdateNotificationChannelRequest;
import lombok.RequiredArgsConstructor;
import org.apache.coyote.Response;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/v1/notification-channels")
@RequiredArgsConstructor
public class NotificationChannelController extends BaseEntity {

    private final NotificationChannelService service;

    @GetMapping
    public ResponseEntity<List<NotificationChannelResponse>> getAll() {
        return ResponseEntity.ok(service.getAll(SecurityUtil.getCurrentUserId()));
    }

    @PatchMapping("{name}/toggle")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void toggle(
            @PathVariable("name") NotificationChannelName name
    ) {
        service.toggle(name, SecurityUtil.getCurrentUserId());
    }

    @PostMapping("/telegram")
    public ResponseEntity<TelegramConnectResponse> telegramConnect(){
        return ResponseEntity.ok(service.telegramConnect(SecurityUtil.getCurrentUserId()));
    }

    @DeleteMapping("/telegram")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void telegramDisconnect(){
        service.telegramDisConnect(SecurityUtil.getCurrentUserId());
    }

    @PostMapping("/email")
    public void emailConnect(
            @RequestBody EmailConnectRequest request
    ){
        service.emailConnect(SecurityUtil.getCurrentUserId(), request.email());
    }

    @DeleteMapping("/email")
    public void emailDisconnect(){
        service.emailDisconnect(SecurityUtil.getCurrentUserId());
    }
}
