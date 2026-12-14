package com.example.backend.config;

import com.example.backend.realtime.AnalyticsSocketHandler;
import com.example.backend.realtime.TicketHandshakeInterceptor;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.socket.config.annotation.EnableWebSocket;
import org.springframework.web.socket.config.annotation.WebSocketConfigurer;
import org.springframework.web.socket.config.annotation.WebSocketHandlerRegistry;

@Configuration
@EnableWebSocket
@RequiredArgsConstructor
public class WebSocketConfig implements WebSocketConfigurer {

    private final AnalyticsSocketHandler socketHandler;
    private final TicketHandshakeInterceptor interceptor;

    @Value("${app.websocket.origins}")
    private String[] origins;

    @Override
    public void registerWebSocketHandlers(WebSocketHandlerRegistry registry) {
        registry
                .addHandler(socketHandler, "/ws/analytics")
                .addInterceptors(interceptor)
                .setAllowedOrigins(origins);
    }
}
