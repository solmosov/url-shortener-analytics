package com.example.backend.config;

import io.github.solmosov.telegrambot.spring.boot.TelegramBotRegistration;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class TelegramConfig {

    @Value("${telegram.bot.token}")
    private String botToken;

    @Bean
    public TelegramBotRegistration botRegistration(){
        return TelegramBotRegistration.builder()
                .botName("url_shortener_bot")
                .token(botToken)
                .build();
    }
}
