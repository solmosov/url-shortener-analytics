package com.example.backend.notification.channelSettings;

import com.example.backend.common.entity.BaseEntity;
import com.example.backend.notification.preference.NotificationChannel;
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
        name = "notification_channel_settings",
        uniqueConstraints = {
                @UniqueConstraint(
                        name = "uk_notification_channel_settings_user_channel",
                        columnNames = {"user_id", "channel"}
                )
        }
)
public class NotificationChannelSettings extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, updatable = false)
    private User user;

    @Enumerated(EnumType.STRING)
    @Column(name = "channel", nullable = false, length = 40)
    private NotificationChannel channel;

    @Column(name = "enabled", nullable = false)
    private boolean enabled = true;
}
