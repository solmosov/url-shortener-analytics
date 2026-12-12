package com.example.backend.notification.device;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface DeviceRepository extends JpaRepository<Device, UUID> {
    List<Device> findAllByUserIdAndIsActiveTrue(UUID id);

    Optional<Device> findByUserIdAndPushToken(UUID userId, String token);
}
