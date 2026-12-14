package com.example.backend.realtime;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.PingMessage;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.ConcurrentWebSocketSessionDecorator;
import org.springframework.web.socket.handler.TextWebSocketHandler;
import tools.jackson.databind.json.JsonMapper;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Slf4j
@Component
@RequiredArgsConstructor
public class AnalyticsSocketHandler extends TextWebSocketHandler {

    public static final String USER_ID = "userId";

    private final JsonMapper jsonMapper;
    private final Map<UUID, Map<String, WebSocketSession>> sessions = new ConcurrentHashMap<>();

    @Override
    public void afterConnectionEstablished(WebSocketSession session) throws Exception {
        sessions.compute(userId(session), (id, current) -> {
            var map = current == null ? new ConcurrentHashMap<String, WebSocketSession>() : current;

            map.put(session.getId(), new ConcurrentWebSocketSessionDecorator(session, 5000, 64 * 1024));

            return map;
        });
    }

    public void send(UUID userId, List<String> resources) {
        Map<String, WebSocketSession> userSessions = sessions.get(userId);
        if (userSessions == null) {
            return;
        }
        var message = new TextMessage(jsonMapper.writeValueAsString(
                Map.of("type", "ANALYTICS_UPDATED", "resources", resources)));
        userSessions.values().forEach(session -> deliver(session, message));
    }

    public void pingAll() {
        sessions.values().forEach(map -> map.values().forEach(session -> deliver(session, new PingMessage())));
    }

    private void deliver(WebSocketSession session, WebSocketMessage<?> message) {
        try {
            session.sendMessage(message);
        } catch (IOException | RuntimeException ex) {
            log.debug("Failed to send to session {}", session.getId(), ex);
        }
    }


    private UUID userId(WebSocketSession session) {
        return (UUID) session.getAttributes().get(USER_ID);
    }
}
