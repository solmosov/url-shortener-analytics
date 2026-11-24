package com.example.backend.user;

import com.example.backend.common.entity.BaseEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
@Entity
@Table(name = "users")
public class User extends BaseEntity {

    @Column(name = "full_name", length = 80)
    private String fullName;

    @Column(name = "username", length = 80)
    private String username;

    @Column(name = "password")
    private String password;
}
