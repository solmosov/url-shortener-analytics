package com.example.backend.email;

public interface EmailService {
    void send(String to, String subject, String text);
}
