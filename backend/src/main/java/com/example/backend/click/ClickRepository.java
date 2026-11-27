package com.example.backend.click;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface ClickRepository extends JpaRepository<Click, UUID> {
}
