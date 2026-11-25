package com.example.backend.auth.imp;

import com.example.backend.auth.AuthService;
import com.example.backend.auth.dto.request.LoginRequest;
import com.example.backend.auth.dto.response.AuthResponse;
import com.example.backend.security.jwt.JwtService;
import com.example.backend.user.User;
import com.example.backend.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class AuthServiceImp implements AuthService {

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    @Override
    public AuthResponse login(LoginRequest request) {
        final Authentication auth = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.username(),
                        request.password()
                )
        );

        var user = (User) auth.getPrincipal();

        if (user == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        }

        String tokenType = "Bearer";
        String accessToken = jwtService.generateAccessToken(user.getUsername());

        return AuthResponse.builder()
                .tokenType(tokenType)
                .accessToken(accessToken)
                .build();
    }
}
