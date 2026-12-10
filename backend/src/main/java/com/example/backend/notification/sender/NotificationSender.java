package com.example.backend.notification.sender;

import com.example.backend.notification.channel.NotificationChannel;
import com.example.backend.notification.channel.NotificationChannelName;
import com.example.backend.notification.content.NotificationContent;

public interface NotificationSender {

    NotificationChannelName channel();

    void send(NotificationChannel channel, NotificationContent content);
}
