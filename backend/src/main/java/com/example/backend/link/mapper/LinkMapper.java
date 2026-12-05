package com.example.backend.link.mapper;

import com.example.backend.link.Link;
import com.example.backend.link.dto.response.LinkResponse;
import org.springframework.stereotype.Component;

@Component
public class LinkMapper {
    public LinkResponse toDto(Link link) {
        return LinkResponse.builder()
                .id(link.getId())
                .originalUrl(link.getOriginalUrl())
                .title(link.getTitle())
                .shortCode(link.getShortCode())
                .expiresAt(link.getExpiresAt())
                .isActive(link.isActive())
                .totalClicks(link.getTotalClick())
                .createdAt(link.getCreatedAt())
                .updatedAt(link.getUpdatedAt())
                .build();
    }
}
