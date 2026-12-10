package com.example.backend.notification.preference;

import com.example.backend.common.entity.BaseEntity;
import com.example.backend.notification.channel.NotificationChannel;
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
        name = "notification_preferences",
        uniqueConstraints = {
                @UniqueConstraint(name = "uk_notification_preferences_user_channel_type", columnNames = {"user_id", "channel_id", "type"})
        }
)
public class NotificationPreference extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, updatable = false)
    private User user;


    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "channel_id", nullable = false, updatable = false)
    private NotificationChannel channel;

    @Enumerated(EnumType.STRING)
    @Column(name = "type", nullable = false, length = 40)
    private NotificationPreferenceType type;

    @Builder.Default
    @Column(name = "enabled", nullable = false)
    private boolean enabled = true;
}
