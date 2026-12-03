package com.example.backend.notification;

import com.example.backend.notification.dto.request.TokenRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/push")
@RequiredArgsConstructor
public class PushController {

    private final PushNotificationService service;

    @PostMapping("/register")
    public ResponseEntity<Void> register(@RequestBody TokenRequest request) {
        service.register(request.token());
        return ResponseEntity.ok().build();
    }

    @PostMapping("/send")
    public Map<String, Integer> send() {
        int sent = service.sendToAll("Notification title", "Hello World");
        return Map.of("sent", sent);
    }
}
