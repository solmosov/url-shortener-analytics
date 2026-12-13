package com.example.backend.link;

import com.example.backend.link.dto.internal.ExpiringLinkView;
import com.example.backend.link.projection.LinkStatusCountProjection;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface LinkRepository extends JpaRepository<Link, UUID> {
    Optional<Link> findByIdAndUserId(UUID id, UUID currentUserId);

    @Query("""
            select distinct l
            from Link l
            where l.shortCode = :code
                and l.isActive = true
            """)
    Optional<Link> findByShortCode(@Param("code") String code);

    @Modifying
    @Transactional
    @Query("update Link s set s.totalClick = s.totalClick + 1 where s.id = :id")
    void incrementClicks(@Param("id") UUID id);

    @Query(value = """
        select 
            count(*) filter(where is_active is true) as active,
            count(*) filter(where is_active is false) as inactive
        from links
        where user_id = :ownerId
    """, nativeQuery = true)
    LinkStatusCountProjection countByOwnerAndStatus(@Param("ownerId") UUID ownerId);

    Page<Link> findAllByUserId(UUID userId, Pageable pageable);

    @Transactional
    @Query(value = """
        update links
        set total_click = total_click + 1
        where id = :id
        returning total_click
    """, nativeQuery = true)
    int incrementAndGetTotalClick(@Param("id") UUID id);

    @Query("""
            select l.id, l.user.id, l.expiresAt
            from Link l
            where l.expiresAt >= :now and l.expiresAt <= :util and l.expiredNotifiedAt is null
            """)
    List<ExpiringLinkView> findExpiringNotNotified(@Param("now") Instant now, @Param("util") Instant util);

    @Modifying
    @Transactional
    @Query("update Link l set l.expiredNotifiedAt = :at where l.id in :ids")
    void markExpiringNotified(@Param("ids") List<UUID> ids, @Param("at") Instant at);


    @Query(value = "update links set total_click = total_click + :delta where id = :id returning total_click", nativeQuery = true)
    int addAndGetTotalClick(@Param("id") UUID id, @Param("delta") int delta);
}
