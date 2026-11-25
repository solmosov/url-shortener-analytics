package com.example.backend.auth.dto.request;

public record RegisterRequest(
        String fullName,
        String username,
        String password
) {
}
