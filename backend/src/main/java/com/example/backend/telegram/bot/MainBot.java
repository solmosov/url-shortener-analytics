package com.example.backend.telegram.bot;

import com.example.backend.telegram.TelegramLinkTokenService;
import io.github.solmosov.telegrambot.annotation.BotHandler;
import io.github.solmosov.telegrambot.annotation.CommandHandler;
import io.github.solmosov.telegrambot.context.BotContext;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@BotHandler("url_shortener_bot")
@Component
@RequiredArgsConstructor
public class MainBot {

    private final TelegramLinkTokenService telegramLinkTokenService;

    @CommandHandler("/start")
    public void start(BotContext context) {
        boolean connected = telegramLinkTokenService.connect(
                context.deepLinkParam(),
                context.message().chatId()
        );

        String text = connected
                ? "Your Telegram account has been telegramConnected. You can return to the website."
                : "This link is invalid or has expired. Please get a new link from the website.";

        context.reply(text).send();
    }
}
