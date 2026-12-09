package com.example.backend.notification;

import com.example.backend.common.entity.BaseEntity;
import com.example.backend.user.User;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.*;

import java.time.Instant;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@Builder
@Entity
@Table(name = "notifications")
public class Notification extends BaseEntity {

    private User user;
    private String title;
    private String content;
    private Instant sentAt;
}
