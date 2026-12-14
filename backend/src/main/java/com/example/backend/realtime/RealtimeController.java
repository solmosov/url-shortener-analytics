package com.example.backend.realtime;

import com.example.backend.security.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/realtime")
@RequiredArgsConstructor
public class RealtimeController {

    private final TicketService ticketService;

    @PostMapping("/ticket")
    public Map<String, String> ticket(){
        return Map.of("ticket", ticketService.issue(SecurityUtil.getCurrentUserId()));
    }
}
