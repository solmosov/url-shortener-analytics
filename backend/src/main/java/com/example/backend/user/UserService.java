package com.example.backend.user;

import com.example.backend.user.dto.response.UserResponse;
import org.springframework.security.core.userdetails.UserDetailsService;

import java.util.UUID;

public interface UserService extends UserDetailsService {
    UserResponse getMe(UUID currentUserId);
}
