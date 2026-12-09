package com.example.backend.notification.channel;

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
@Table(name = "notification_channels")
public class NotificationChannel extends BaseEntity {

    private User user;
    private NotificationChannelName channel;
    private boolean enabled = true;
}
