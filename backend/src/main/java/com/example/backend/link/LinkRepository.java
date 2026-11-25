package com.example.backend.link;

import com.example.backend.link.dto.response.LinkResponse;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface LinkRepository extends JpaRepository<Link, UUID> {
    Optional<Link> findByIdAndUserId(UUID id, UUID currentUserId);
}
