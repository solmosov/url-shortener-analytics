package com.example.backend.link;

import com.example.backend.link.dto.request.CreateLinkRequest;
import com.example.backend.link.dto.response.LinkResponse;
import io.micrometer.observation.ObservationFilter;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface LinkService {
    List<LinkResponse> getAll();

    LinkResponse create(CreateLinkRequest request);

    LinkResponse findById(UUID id);

    void delete(UUID id);

    Optional<String> resolve(String code);
}
