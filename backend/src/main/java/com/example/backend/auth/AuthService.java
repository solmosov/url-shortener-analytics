package com.example.backend.auth;

import com.example.backend.auth.dto.request.LoginRequest;
import com.example.backend.auth.dto.request.RegisterRequest;
import com.example.backend.auth.dto.response.AuthResponse;
import com.example.backend.auth.dto.response.AuthTokens;

public interface AuthService {
    AuthTokens login(LoginRequest request);

    AuthTokens register(RegisterRequest request);

    AuthTokens refresh(String refreshToken);

    void logout(String refreshToken);
}
