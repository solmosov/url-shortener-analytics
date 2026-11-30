package com.example.backend.link;

import com.example.backend.link.dto.request.CreateLinkRequest;
import com.example.backend.link.dto.response.LinkResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/links")
@RequiredArgsConstructor
public class LinkController {

    private final LinkService linkService;

    @GetMapping
    public ResponseEntity<Page<LinkResponse>> getAll(
            @PageableDefault(size = 10, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable
    ) {
        return ResponseEntity.ok(linkService.getAll(pageable));
    }

    @PostMapping
    public ResponseEntity<LinkResponse> create(
            @RequestBody CreateLinkRequest request
    ){
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(linkService.create(request));
    }

    @GetMapping("{id}")
    public ResponseEntity<LinkResponse> findById(
            @PathVariable("id") UUID id
    ){
        return ResponseEntity.ok(linkService.findById(id));
    }

    @DeleteMapping("{id}")
    public void delete(
            @PathVariable("id") UUID id
    ){
        linkService.delete(id);
    }
}
