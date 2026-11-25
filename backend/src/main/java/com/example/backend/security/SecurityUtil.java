package com.example.backend.security;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.server.ResponseStatusException;

import java.util.UUID;

public class SecurityUtil {

    private SecurityUtil(){

    }

    public static String getCurrentUsername(){
        return getPrincipal().getUsername();
    }

    public static UUID getCurrentUserId(){
        return getPrincipal().getUserId();
    }

    private static CustomUserPrincipal getPrincipal(){
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        if(auth == null || !auth.isAuthenticated()){
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        }

        Object principal = auth.getPrincipal();

        if(principal instanceof CustomUserPrincipal customUserPrincipal){
            return customUserPrincipal;
        }

        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
    }
}
