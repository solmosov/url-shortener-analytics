package com.example.backend.click.dto.internal;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpHeaders;


public record ClickContext(
        String ip,
        String userAgent,
        String referrer
) {

    public static ClickContext from(HttpServletRequest request){
        return new ClickContext(
                request.getRemoteAddr(),
                request.getHeader(HttpHeaders.USER_AGENT),
                request.getHeader(HttpHeaders.REFERER)
        );
    }
}
