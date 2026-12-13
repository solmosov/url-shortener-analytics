package com.example.backend.auth.refresh.dto;

import com.example.backend.user.User;

public record Rotation(
        User user,
        String refreshToken
) {
}
