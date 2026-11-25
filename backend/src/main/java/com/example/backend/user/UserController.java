package com.example.backend.user;

import com.example.backend.security.SecurityUtil;
import com.example.backend.user.dto.response.UserResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("me")
    public ResponseEntity<UserResponse> me(){
        return ResponseEntity.ok(userService.getMe(SecurityUtil.getCurrentUserId()));
    }
}
