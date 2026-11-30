package com.example.backend.click;

import com.example.backend.click.projection.DailyClickStatsProjection;
import com.example.backend.click.projection.VisitorCountProjection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.ZoneId;
import java.util.List;
import java.util.UUID;

public interface ClickRepository extends JpaRepository<Click, UUID> {

    @Query(value = """
            select
                count(*) as totalVisitors,
                count(distinct visitor_hash) as uniqueVisitors
            from clicks
            where user_id = :ownerId
            """, nativeQuery = true)
    VisitorCountProjection countVisitorsByOwnerAndLinkId(@Param("ownerId") UUID ownerId);

    @Query(value = """
              select
                  (d.day at time zone cast(:zoneId as text)) as date,
                  count(c.id) as all_visitors,
                  count(distinct c.visitor_hash) as unique_visitors
              from generate_series(
                  date_trunc('week', now() at time zone cast(:zoneId as text)),
                  date_trunc('week', now() at time zone cast(:zoneId as text)) + interval '6 days',
                  interval '1 day'
              ) as d(day)
              left join clicks c
                  on c.user_id = :ownerId
                  and c.is_bot = false
                  and c.clicked_at >= (d.day at time zone cast(:zoneId as text))
                  and c.clicked_at < ((d.day + interval '1 day') at time zone cast(:zoneId as text))
              group by d.day
              order by d.day
            """, nativeQuery = true)
    List<DailyClickStatsProjection> findWeeklyStats(@Param("ownerId") UUID ownerId, @Param("zoneId") String zoneId);
}
