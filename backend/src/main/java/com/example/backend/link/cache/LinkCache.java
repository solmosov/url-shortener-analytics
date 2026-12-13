package com.example.backend.link.cache;

import com.example.backend.click.dto.response.ResolvedLink;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.DataAccessException;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Component;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.json.JsonMapper;

import java.time.Duration;
import java.util.Optional;

@Slf4j
@Component
@RequiredArgsConstructor
public class LinkCache {

    private static final String PREFIX = "link:";
    private static final Duration TTL = Duration.ofHours(1);

    private final StringRedisTemplate redis;
    private final JsonMapper jsonMapper;

    public Optional<ResolvedLink> get(String code){
        try{
            String json = redis.opsForValue().get(PREFIX + code);
            return Optional.ofNullable(json)
                    .map(value -> jsonMapper.readValue(value, ResolvedLink.class));
        }catch (DataAccessException | JacksonException ex){
            log.warn("Cache read failed for code {}", code, ex);
            return Optional.empty();
        }
    }

    public void put(String code, ResolvedLink link){
        try{
            redis.opsForValue().set(PREFIX + code, jsonMapper.writeValueAsString(link), TTL);
        }catch (DataAccessException | JacksonException ex){
            log.warn("Cache write failed for code {}", code, ex);
        }
    }

    public void evict(String code){
        try{
            redis.delete(PREFIX + code);
        }catch (DataAccessException ex){
            log.error("Cache eviction failed for code {}", code, ex);
        }
    }
}
