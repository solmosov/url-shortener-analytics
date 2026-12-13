package com.example.backend.click;

import com.example.backend.click.projection.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;
import java.util.UUID;

public interface ClickRepository extends JpaRepository<Click, UUID> {

    @Query(value = """
            select
                count(c) as totalVisitors,
                count(distinct c.visitor_hash) as uniqueVisitors
            from clicks c
            join links l on l.id = c.link_id
            where l.user_id = :ownerId
            """, nativeQuery = true)
    VisitorCountProjection countVisitorsByOwner(@Param("ownerId") UUID ownerId);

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
            left join (
                select c.id, c.visitor_hash, c.clicked_at
                from clicks c
                join links l on l.id = c.link_id
                where l.user_id = :ownerId
                  and c.is_bot = false
            ) c
                on c.clicked_at >= (d.day at time zone cast(:zoneId as text))
                and c.clicked_at < ((d.day + interval '1 day') at time zone cast(:zoneId as text))
            group by d.day
            order by d.day
            """, nativeQuery = true)
    List<DailyClickStatsProjection> findWeeklyStats(@Param("ownerId") UUID ownerId,
                                                    @Param("zoneId") String zoneId);

    @Query(value = """
        select
            c.device_type,
            count(c) as total
        from clicks c
        left join links l
            on l.id = c.link_id
        where l.user_id = :ownerId
            and c.is_bot = false
        group by c.device_type
        order by total desc
    """, nativeQuery = true)
    List<VisitorsCountByDeviceTypeProjection> countVisitorsByOwnerAndDeviceType(@Param("ownerId") UUID ownerId);

    @Query(value = """
        select
            c.browser,
            count(c) as total
        from clicks c
        left join links l
            on l.id = c.link_id
        where l.user_id = :ownerId
            and c.is_bot = false
        group by c.browser
        order by total desc
    """, nativeQuery = true)
    List<VisitorsCountByBrowserProjection> countVisitorsByOwnerAndBrowser(@Param("ownerId") UUID ownerId);

    @Query(value = """
        select
            c.os,
            count(c) as total
        from clicks c
        left join links l
            on l.id = c.link_id
        where l.user_id = :ownerId
            and c.is_bot = false
        group by c.os
        order by total desc
    """, nativeQuery = true)
    List<VisitorsCountByOsProjection> countVisitorsByOwnerAndOs(@Param("ownerId") UUID ownerId);

    @Query(value = """
        select
            h.hour_of_day as hour,
            coalesce(round(avg(t.clicks_count), 2), 0) as avg_visitors,
            coalesce(round(avg(t.unique_visitors), 2), 0) as avg_unique_visitors
        from generate_series(0, 23) as h(hour_of_day)
        left join (
            select
                cast(timezone(cast(:zoneId as text), c.clicked_at) as date) as click_date,
                cast(extract(hour from timezone(cast(:zoneId as text), c.clicked_at)) as integer) as hour_of_day,
                count(*) as clicks_count,
                count(distinct c.visitor_hash) as unique_visitors
            from clicks c
            join links l on l.id = c.link_id
            where c.is_bot = false
                and l.user_id = :ownerId
            group by click_date, hour_of_day
        ) t on t.hour_of_day = h.hour_of_day
        group by h.hour_of_day
        order by h.hour_of_day
    """, nativeQuery = true)
    List<VisitorsCountByHourOfDayProjection> countVisitorsByOwnerAndHourOfDay(
            @Param("ownerId") UUID ownerId,
            @Param("zoneId") String zoneId
    );

    @Query(value = """
    select
        c.source,
        count(*) as total
    from clicks c
    left join links l
        on l.id = c.link_id
        and l.user_id = :ownerId
    group by c.source
    order by total desc
    """, nativeQuery = true)
    List<VisitorsCountByHourOfSourceProjection> countVisitorsByOwnerAndSource(@Param("ownerId") UUID ownerId);

    @Query(value = """
        select
            (d.day at time zone cast(:zoneId as text)) as date,
            count(c.id) as all_visitors,
            count(distinct c.visitor_hash) as unique_visitors
        from generate_series(
            cast(:from as timestamp),
            cast(:to as timestamp),
            cast(:step as interval)
        ) as d(day)
        left join (
            select c.id, c.visitor_hash, c.clicked_at
            from clicks c
            join links l on l.id = c.link_id
            where l.user_id = :ownerId
              and c.is_bot = false
        ) c
            on c.clicked_at >= (d.day at time zone cast(:zoneId as text))
            and c.clicked_at < ((d.day + cast(:step as interval)) at time zone cast(:zoneId as text))
        group by d.day
        order by d.day
        """, nativeQuery = true)
    List<DailyClickStatsProjection> findStats(@Param("ownerId") UUID ownerId,
                                              @Param("zoneId") String zoneId,
                                              @Param("from") LocalDateTime from,
                                              @Param("to") LocalDateTime to,
                                              @Param("step") String step);

    @Query(value = """
        select min(c.clicked_at)
        from clicks c
        join links l on l.id = c.link_id
        where l.user_id = :ownerId
          and c.is_bot = false
        """, nativeQuery = true)
    Instant findFirstClickAt(@Param("ownerId") UUID ownerId);

    @Query("select c.streamId from Click c where c.streamId in :ids")
    Set<String> findExistingStreamIds(@Param("ids") Set<String> ids);
}
