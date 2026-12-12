package com.example.backend.notification.channel;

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
        name = "notification_channels",
        uniqueConstraints = {
                @UniqueConstraint(name = "uk_notification_channels_user_channel", columnNames = {"user_id", "channel"})
        }
)
public class NotificationChannel extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, updatable = false)
    private User user;

    @Enumerated(EnumType.STRING)
    @Column(name = "channel", nullable = false, length = 40)
    private NotificationChannelName channel;

    @Builder.Default
    @Column(name = "enabled", nullable = false)
    private boolean enabled = true;

    @Column(name = "chat_id")
    private Long chatId;

    @Column(name = "email", length = 80, unique = true)
    private String email;
}
