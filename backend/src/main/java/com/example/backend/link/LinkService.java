package com.example.backend.link;

import com.example.backend.click.dto.response.ResolvedLink;
import com.example.backend.link.dto.request.CreateLinkRequest;
import com.example.backend.link.dto.response.LinkResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.UUID;

public interface LinkService {
    Page<LinkResponse> getAll(Pageable pageable);

    LinkResponse create(CreateLinkRequest request);

    LinkResponse findById(UUID id);

    void delete(UUID id);

    ResolvedLink resolve(String code);
}
