package com.example.backend.auth.refresh;

import com.example.backend.auth.refresh.dto.Rotation;
import com.example.backend.user.User;

public interface RefreshTokenService {
    String issue(User user);
    Rotation rotate(String refreshToken);
    void revoke(String rawToken);
}
