package com.example.backend.click;

import com.example.backend.common.entity.BaseEntity;
import com.example.backend.link.Link;
import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@Builder
@Entity
@Table(name = "clicks")
public class Click extends BaseEntity {

    private static final int MAX_USER_AGENT = 512;
    private static final int MAX_REFERRER = 2048;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "link_id", nullable = false, updatable = false)
    private Link link;

    @Column(name = "clicked_at", nullable = false, updatable = false)
    private Instant clickedAt;

    @Column(name = "visitor_hash", length = 80, nullable = false)
    private String visitorHash; // IP + user agent + day

    @Column(name = "ip_hash", length = 80, nullable = false)
    private String ipHash;

    @Enumerated(EnumType.STRING)
    @Column(name = "device_type", length = 40, nullable = false)
    private DeviceType deviceType;

    @Enumerated(EnumType.STRING)
    @Column(name = "os", length = 32)
    private ClickOs os;

    @Column(name = "os_version", length = 50)
    private String osVersion;

    @Enumerated(EnumType.STRING)
    @Column(name = "browser", length = 40, nullable = false)
    private ClickBrowser browser;

    @Column(name = "browser_version", length = 20)
    private String browserVersion;

    @Column(name = "referrer_url", length = MAX_REFERRER)
    private String referrerUrl;

    @Column(name = "referrer_domain", length = 128)
    private String referrerDomain;

    @Enumerated(EnumType.STRING)
    @Column(name = "source", length = 32, nullable = false)
    private TrafficSource source;

    @Column(name = "user_agent", length = MAX_USER_AGENT)
    private String userAgent;

    @Column(name = "is_bot", nullable = false)
    private boolean isBot;

    @Column(name = "stream_id", length = 64, unique = true, updatable = false)
    private String streamId;

    @PrePersist
    void prePersist(){
        if(clickedAt == null){
            clickedAt = Instant.now();
        }

        userAgent  = truncate(userAgent, 512);
        referrerUrl = truncate(referrerUrl, MAX_REFERRER);
        referrerDomain = truncate(referrerDomain, 128);
    }

    private static String truncate(String value, int max) {
        if(value == null || value.length() <= max){
            return value;
        }

        return value.substring(0, max);
    }
}
