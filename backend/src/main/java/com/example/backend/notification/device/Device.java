package com.example.backend.notification.device;

import com.example.backend.common.entity.BaseEntity;
import com.example.backend.user.User;
import jakarta.persistence.*;
import lombok.*;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@Builder
@Entity
@Table(name = "notification_devices")
public class Device extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, updatable = false)
    private User user;

    @Enumerated(EnumType.STRING)
    @JoinColumn(name = "platform", nullable = false)
    private NotificationDevicePlatform platform;

    @Column(name = "push_token", nullable = false, length = 255)
    private String pushToken;

    @Builder.Default
    @Column(name = "is_active", nullable = false)
    private boolean isActive = true;
}
