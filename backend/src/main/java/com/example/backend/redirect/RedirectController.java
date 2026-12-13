package com.example.backend.redirect;

import com.example.backend.click.cache.ClickRecorder;
import com.example.backend.click.dto.internal.ClickContext;
import com.example.backend.click.dto.response.ResolvedLink;
import com.example.backend.link.LinkService;
import jakarta.servlet.http.HttpServletRequest;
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
    public ResponseEntity<Void> redirect(@PathVariable("code") String code, HttpServletRequest request) {
        ResolvedLink link = linkService.resolve(code);

        if (link == null || link.isExpired()) {
            return ResponseEntity.notFound().build();
        }

        clickRecorder.record(link.ownerId(), link.id(), ClickContext.from(request));
        return ResponseEntity.status(HttpStatus.FOUND)
                .location(URI.create(link.url()))
                .build();
    }
}
