package com.example.backend.user.mapper;

import com.example.backend.user.User;
import com.example.backend.user.dto.response.UserResponse;
import org.springframework.stereotype.Component;

@Component
public class UserMapper {


    public UserResponse toDto(User user) {
        return UserResponse.builder()
                .id(user.getId()).fullName(user.getFullName()).username(user.getUsername()).createdAt(user.getCreatedAt()).updatedAt(user.getUpdatedAt()).build();
    }
}
