package com.example.backend.telegram.bot;

import io.github.solmosov.telegrambot.annotation.BotHandler;
import io.github.solmosov.telegrambot.annotation.CommandHandler;
import io.github.solmosov.telegrambot.context.BotContext;
import org.springframework.stereotype.Component;

@BotHandler("url_shortener_bot")
@Component
public class MainBot {

    @CommandHandler("/start")
    public void start(BotContext context){

        String token = context.deepLinkParam();

        context.reply("Welcome to bot secret key: " + token)
                .send();
    }
}
