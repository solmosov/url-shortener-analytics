package com.example.backend.notification.device;

import com.example.backend.common.entity.BaseEntity;
import com.example.backend.user.User;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.*;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@Builder
@Entity
@Table(name = "notification_devices")
public class Device extends BaseEntity {
    private User user;
    private NotificationDevicePlatform platform;
    private String pushToken;
    private boolean isActive;
}
