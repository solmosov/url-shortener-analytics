package com.example.backend.notification.device;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface DeviceRepository extends JpaRepository<Device, UUID> {
    Optional<Device> findByPushToken(String pushToken);

    @Query("""
    select d.pushToken
    from Device d
    where d.user.id = :userId
        and d.isActive = true
    """)
    List<String> findAllDevicePushTokensByUserId(@Param("userId") UUID userId);

    void removeByUserIdAndPushToken(UUID userId, String token);
}
