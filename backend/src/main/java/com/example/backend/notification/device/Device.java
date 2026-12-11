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
@Table(
        name = "notification_devices",
        uniqueConstraints = {
                @UniqueConstraint(name = "uk_notification_devices_user_push_token", columnNames = {"user_id", "push_token"})
        }
)
public class Device extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, updatable = false)
    private User user;

    @Enumerated(EnumType.STRING)
    @Column(name = "platform", nullable = false, length = 20)
    private DevicePlatform platform;

    @Column(name = "push_token", nullable = false, length = 255)
    private String pushToken;

    @Builder.Default
    @Column(name = "is_active", nullable = false)
    private boolean isActive = true;
}
