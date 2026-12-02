package com.example.backend.click.factory;

import com.example.backend.click.Click;
import com.example.backend.click.ClickBrowser;
import com.example.backend.click.ClickOs;
import com.example.backend.click.DeviceType;
import com.example.backend.click.dto.internal.ClickContext;
import com.example.backend.click.hash.Hasher;
import com.example.backend.click.resolver.TrafficSourceResolver;
import com.example.backend.link.Link;
import lombok.RequiredArgsConstructor;
import nl.basjes.parse.useragent.UserAgent;
import nl.basjes.parse.useragent.UserAgentAnalyzer;
import org.springframework.stereotype.Component;

import java.net.URI;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.Locale;

@Component
@RequiredArgsConstructor
public class ClickFactory {

    private final UserAgentAnalyzer analyzer;
    private final Hasher hasher;
    private final TrafficSourceResolver sourceResolver;

    public Click create(Link link, ClickContext ctx) {
        String ip = ctx.ip() == null ? "unknown" : ctx.ip();
        String userAgent = ctx.userAgent() == null ? "" : ctx.userAgent();

        UserAgent parsed = analyzer.parse(userAgent);
        String deviceClass = parsed.getValue(UserAgent.DEVICE_CLASS);
        boolean bot = isBot(deviceClass);

        String referrerDomain = domain(ctx.referrer());

        return Click.builder()
                .link(link)
                .clickedAt(Instant.now())
                .ipHash(hasher.hash(ip))
                .visitorHash(hasher.hash(ip + "|" + userAgent + "|" + LocalDate.now(ZoneOffset.UTC)))
                .deviceType(bot ? DeviceType.BOT : deviceType(deviceClass))
                .os(os(parsed.getValue(UserAgent.OPERATING_SYSTEM_NAME)))
                .osVersion(osVersion(parsed.getValue(UserAgent.OPERATING_SYSTEM_VERSION_MAJOR)))
                .browser(browser(parsed.getValue(UserAgent.AGENT_NAME)))
                .browserVersion(parsed.getValue(UserAgent.AGENT_VERSION_MAJOR))
                .referrerUrl(blankToNull(referrerDomain))
                .referrerDomain(domain(referrerDomain))
                .source(sourceResolver.resolve(ctx.sourceParam(), userAgent, referrerDomain))
                .userAgent(blankToNull(userAgent))
                .isBot(bot)
                .build();
    }

    private ClickOs os(String osName) {
        if (osName == null) {
            return ClickOs.OTHER;
        }

        String name = osName.toLowerCase();
        if (name.contains("windows")) return ClickOs.WINDOWS;
        if (name.contains("android")) return ClickOs.ANDROID;
        if (name.contains("ios")) return ClickOs.IOS;
        if (name.contains("mac")) return ClickOs.MACOS;
        if (name.contains("chrome os")) return ClickOs.CHROME_OS;
        if (name.contains("linux")) return ClickOs.LINUX;
        return ClickOs.OTHER;
    }

    private String osVersion(String version) {
        if (version == null || version.equals("??") || version.equals("Unknown")) {
            return null;
        }

        return version;
    }


    private boolean isBot(String deviceClass) {
        return deviceClass != null && (deviceClass.startsWith("Robot") || deviceClass.equals("Hacker"));
    }

    private DeviceType deviceType(String deviceClass) {
        if (deviceClass == null) {
            return DeviceType.OTHER;
        }

        return switch (deviceClass) {
            case "Desktop" -> DeviceType.DESKTOP;
            case "Phone", "Mobile" -> DeviceType.MOBILE;
            case "Tablet" -> DeviceType.TABLET;
            case "Tv", "Set-top box" -> DeviceType.TV;
            default -> DeviceType.OTHER;
        };
    }

    private ClickBrowser browser(String agentName) {
        if (agentName == null) {
            return ClickBrowser.OTHER;
        }

        String name = agentName.toLowerCase();
        if (name.contains("edge")) return ClickBrowser.EDGE;
        if (name.contains("opera")) return ClickBrowser.OPERA;
        if (name.contains("samsung")) return ClickBrowser.SAMSUNG;
        if (name.contains("yandex")) return ClickBrowser.YANDEX;
        if (name.contains("telegram")) return ClickBrowser.TELEGRAM;
        if (name.contains("chrome")) return ClickBrowser.CHROME;
        if (name.contains("firefox")) return ClickBrowser.FIREFOX;
        if (name.contains("safari")) return ClickBrowser.SAFARI;
        return ClickBrowser.OTHER;
    }


    private String domain(String referrer) {
        if (referrer == null || referrer.isBlank()) {
            return null;
        }

        try {
            return URI.create(referrer).getHost();
        } catch (IllegalArgumentException ex) {
            return null;
        }
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value;
    }

}
