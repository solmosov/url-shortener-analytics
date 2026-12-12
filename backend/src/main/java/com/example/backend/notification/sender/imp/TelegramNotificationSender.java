package com.example.backend.notification.sender.imp;

import com.example.backend.notification.channel.NotificationChannel;
import com.example.backend.notification.channel.NotificationChannelName;
import com.example.backend.notification.content.NotificationContent;
import com.example.backend.notification.sender.NotificationSender;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestClientResponseException;
import org.springframework.web.util.HtmlUtils;

import java.time.Duration;
import java.util.Map;

@Slf4j
@Component
public class TelegramNotificationSender implements NotificationSender {

    private final RestClient restClient;

    public TelegramNotificationSender(@Value("${telegram.bot.token}") String botToken){
        SimpleClientHttpRequestFactory requestFactory = new SimpleClientHttpRequestFactory();
        requestFactory.setConnectTimeout(Duration.ofSeconds(5));
        requestFactory.setReadTimeout(Duration.ofSeconds(10));

        this.restClient = RestClient.builder()
                .baseUrl("https://api.telegram.org/bot" + botToken)
                .requestFactory(requestFactory)
                .build();
    }

    @Override
    public NotificationChannelName channel() {
        return NotificationChannelName.TELEGRAM;
    }

    @Override
    public void send(NotificationChannel channel, NotificationContent content) {
        Long telegramId = channel.getTelegramId();

        if(telegramId == null) return;



        String text = "<b>%s</b>\n\n%s".formatted(
                HtmlUtils.htmlEscape(content.title(), "UTF-8"),
                HtmlUtils.htmlEscape(content.body(), "UTF-8")
        );

        try{
            restClient.post()
                    .uri("/sendMessage")
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(Map.of(
                            "chat_id", telegramId,
                            "text", text,
                            "parse_mode", "HTML"
                    ))
                    .retrieve()
                    .toBodilessEntity();
        }catch (RestClientResponseException ex){
            log.warn("Telegram rejected message for chatId={}: status:{}, body={}", telegramId, ex.getStatusCode(), ex.getResponseBodyAsString());
        }catch (RestClientException ex){
            log.error("Telegram request failed for chatId={}: {}", telegramId, ex.getClass().getSimpleName());
        }
    }
}
