package com.example.backend.link;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface LinkRepository extends JpaRepository<Link, UUID> {
    Optional<Link> findByIdAndUserId(UUID id, UUID currentUserId);
    Optional<Link> findByShortCode(String code);
}
