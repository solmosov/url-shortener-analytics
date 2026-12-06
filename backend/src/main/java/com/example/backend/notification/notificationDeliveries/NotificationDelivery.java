package com.example.backend.notification.notificationDeliveries;

import com.example.backend.common.entity.BaseEntity;
import com.example.backend.notification.Notification;
import com.example.backend.notification.device.Device;
import com.example.backend.notification.preference.NotificationPreferenceChannel;
import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@Builder
@Entity
@Table(name = "notification_deliveries")
public class NotificationDelivery extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "notification_id", nullable = false)
    private Notification notification;

    @Column(name = "channel", length = 40, nullable = false)
    private NotificationPreferenceChannel channel;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "device_id", nullable = false)
    private Device device;

    @Column(name = "recipient", length = 80, nullable = false)
    private String recipient;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private NotificationDeliveryStatus status;

    @Column(name = "attempts", nullable = false)
    private int attempts = 0;

    @Column(name = "provider_message_id", length = 255)
    private String providerMessageId;

    @Column(name = "sent_at")
    private Instant sentAt;

    @Column(name = "failed_at")
    private Instant failedAt;

    @Column(name = "failed_reason")
    private String failedReason;

    @Column(name = "next_retry_at")
    private Instant nextRetryAt;
}
