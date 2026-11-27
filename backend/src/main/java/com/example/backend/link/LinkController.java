package com.example.backend.link;

import com.example.backend.link.dto.request.CreateLinkRequest;
import com.example.backend.link.dto.response.LinkResponse;
import com.example.backend.security.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/links")
@RequiredArgsConstructor
public class LinkController {

    private final LinkService linkService;

    @GetMapping
    public ResponseEntity<List<LinkResponse>> getAll(){
        return ResponseEntity.ok(linkService.getAll());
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
