package com.example.backend.click;

import com.example.backend.click.projection.VisitorCountProjection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.UUID;

public interface ClickRepository extends JpaRepository<Click, UUID> {

    @Query(value = """
        select
            count(*) as totalVisitors,
            count(distinct visitor_hash) as uniqueVisitors
        from clicks
        """, nativeQuery = true)
    VisitorCountProjection countVisitorsByLinkId();
}
