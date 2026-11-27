package com.example.backend.link;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;
import java.util.UUID;

public interface LinkRepository extends JpaRepository<Link, UUID> {
    Optional<Link> findByIdAndUserId(UUID id, UUID currentUserId);
    Optional<Link> findByShortCode(String code);

    @Modifying
    @Transactional
    @Query("update Link s set s.totalClick = s.totalClick + 1 where s.shortCode = :code")
    void incrementClickByCode(@Param("code") String code);
}
