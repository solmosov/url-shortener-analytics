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
@Table(name = "devices")
public class Device extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, updatable = false)
    private User user;

    @Enumerated(EnumType.STRING)
    @Column(name = "platform_id", nullable = false)
    private DevicePlatform platform;

    @Column(name = "push_token", nullable = false)
    private String pushToken;

    @Column(name = "is_active", nullable = false)
    private boolean isActive = true;
}
