package com.example.backend.auth.imp;

import com.example.backend.auth.AuthService;
import com.example.backend.auth.dto.request.LoginRequest;
import com.example.backend.auth.dto.request.RegisterRequest;
import com.example.backend.auth.dto.response.AuthResponse;
import com.example.backend.role.Role;
import com.example.backend.role.RoleName;
import com.example.backend.role.RoleRepository;
import com.example.backend.security.jwt.JwtService;
import com.example.backend.user.User;
import com.example.backend.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AuthServiceImp implements AuthService {

    private final UserRepository userRepo;
    private final RoleRepository roleRepo;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final PasswordEncoder passwordEncoder;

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
        String accessToken = jwtService.generateAccessToken(user.getId(), user.getUsername());

        return AuthResponse.builder()
                .tokenType(tokenType)
                .accessToken(accessToken)
                .build();
    }

    @Transactional
    @Override
    public AuthResponse register(RegisterRequest request) {

        Role defaultRole = roleRepo.findByName(RoleName.USER)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR));

        User newUser = User.builder()
                .fullName(request.fullName())
                .username(request.username())
                .password(passwordEncoder.encode(request.password()))
                .roles(List.of(defaultRole))
                .build();

        var savedUser = userRepo.save(newUser);

        String tokenType = "Bearer";
        String accessToken = jwtService.generateAccessToken(savedUser.getId(), savedUser.getUsername());


        return AuthResponse.builder()
                .tokenType(tokenType)
                .accessToken(accessToken)
                .build();
    }
}
