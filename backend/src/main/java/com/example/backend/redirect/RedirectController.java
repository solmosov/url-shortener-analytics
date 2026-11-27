package com.example.backend.redirect;

import com.example.backend.link.ClickRecorder;
import com.example.backend.link.LinkService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;

@RestController
@RequiredArgsConstructor
public class RedirectController {

    private final LinkService linkService;
    private final ClickRecorder clickRecorder;

    @GetMapping("/{code:[a-zA-Z0-9]{6,16}}")
    public ResponseEntity<Void> redirect(@PathVariable("code") String code) {
        return linkService.resolve(code)
                .map(url -> {
                    clickRecorder.record(code);
                    return ResponseEntity.status(HttpStatus.FOUND)
                            .location(URI.create(url))
                            .<Void>build();
                })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}
