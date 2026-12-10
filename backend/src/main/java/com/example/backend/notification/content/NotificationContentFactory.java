package com.example.backend.notification.content;

import com.example.backend.notification.preference.NotificationPreferenceType;
import org.springframework.stereotype.Component;

import java.util.Map;

@Component
public class NotificationContentFactory {

    public NotificationContent create(NotificationPreferenceType type, Map<String, Object> params){
        return switch (type){
            case CLICK_MILESTONE -> new NotificationContent(
                    "Milestone reached",
                    "Your link reached " + params.get("total") + " clicks"
            );
            case LINK_EXPIRING -> new NotificationContent(
                    "Link expiring soon",
                    "Your link expire on " + params.get("expiresAt")
            );
            case LINK_EXPIRED -> new NotificationContent(
                    "Link expired",
                    "Your link has expired"
            );
            case WEEKLY_SUMMARY -> new NotificationContent(
                    "Weekly summary",
                    "You got " + params.get("clicks") + " clicks this week"
            );
        };
    }
}
