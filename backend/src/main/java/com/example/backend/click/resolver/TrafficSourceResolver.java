package com.example.backend.click.resolver;

import com.example.backend.click.TrafficSource;
import org.springframework.stereotype.Component;

import javax.print.DocFlavor;
import java.time.Instant;
import java.util.Locale;
import java.util.Map;

import static com.example.backend.click.TrafficSource.*;

@Component
public class TrafficSourceResolver {

    private static final Map<String, TrafficSource> PARAM_ALIASES = Map.ofEntries(
            Map.entry("telegram", TELEGRAM),
            Map.entry("tg", TELEGRAM),
            Map.entry("google", GOOGLE),
            Map.entry("instagram", INSTAGRAM),
            Map.entry("ig", INSTAGRAM),
            Map.entry("x", X),
            Map.entry("twitter", X),
            Map.entry("linkedin", LINKEDIN),
            Map.entry("li", LINKEDIN),
            Map.entry("facebook", FACEBOOK),
            Map.entry("fb", FACEBOOK),
            Map.entry("whatsapp", WHATSAPP),
            Map.entry("wa", WHATSAPP),
            Map.entry("tiktok", TIKTOK),
            Map.entry("youtube", YOUTUBE),
            Map.entry("yt", YOUTUBE),
            Map.entry("reddit", REDDIT)
    );

    private static final Map<String, TrafficSource> DOMAINS = Map.ofEntries(
            Map.entry("t.me", TELEGRAM),
            Map.entry("telegram.me", TELEGRAM),
            Map.entry("telegram.org", TELEGRAM),
            Map.entry("instagram.com", INSTAGRAM),
            Map.entry("t.co", X),
            Map.entry("twitter.com", X),
            Map.entry("x.com", X),
            Map.entry("linkedin.com", LINKEDIN),
            Map.entry("lnkd.in", LINKEDIN),
            Map.entry("facebook.com", FACEBOOK),
            Map.entry("fb.com", FACEBOOK),
            Map.entry("fb.me", FACEBOOK),
            Map.entry("whatsapp.com", WHATSAPP),
            Map.entry("wa.me", WHATSAPP),
            Map.entry("tiktok.com", TIKTOK),
            Map.entry("youtube.com", YOUTUBE),
            Map.entry("youtu.be", YOUTUBE),
            Map.entry("reddit.com", REDDIT)
    );

    public TrafficSource resolve(String sourceParam, String userAgent, String referrerDomain) {
        TrafficSource fromParam = fromParam(sourceParam);
        if (fromParam != null) {
            return fromParam;
        }

        TrafficSource fromUserAgent = fromUserAgent(userAgent);
        if (fromUserAgent != null) {
            return fromUserAgent;
        }

        return fromReferrer(referrerDomain);
    }

    private TrafficSource fromParam(String sourceParam) {
        if (sourceParam == null || sourceParam.isBlank()) {
            return null;
        }

        TrafficSource source = PARAM_ALIASES.get(sourceParam.trim().toLowerCase(Locale.ROOT));
        return source != null ? source : OTHER;
    }


    private TrafficSource fromUserAgent(String userAgent) {
        if(userAgent == null || userAgent.isBlank()){
            return null;
        }

        if(userAgent.contains("Instagram")) return INSTAGRAM;
        if(userAgent.contains("FBAN") || userAgent.contains("FBAV") || userAgent.contains("FB_IAB")) return FACEBOOK;
        if (userAgent.contains("LinkedInApp")) return LINKEDIN;
        if (userAgent.contains("Twitter")) return X;
        if (userAgent.contains("TikTok") || userAgent.contains("musical_ly") || userAgent.contains("BytedanceWebview")) return TIKTOK;
        if (userAgent.contains("WhatsApp")) return WHATSAPP;
        if (userAgent.contains("Telegram")) return TELEGRAM;
        return null;
    }

    private TrafficSource fromReferrer(String referrerDomain) {
        if (referrerDomain == null || referrerDomain.isBlank()) {
            return DIRECT;
        }

        String host = referrerDomain.toLowerCase(Locale.ROOT);

        if(host.startsWith("google.") || host.contains(".google.")){
            return GOOGLE;
        }

        for(Map.Entry<String, TrafficSource> entry : DOMAINS.entrySet()){
            String domain = entry.getKey();
            if(host.equals(domain) || host.startsWith("."+domain)){
                return entry.getValue();
            }
        }

        return OTHER;
    }
}
