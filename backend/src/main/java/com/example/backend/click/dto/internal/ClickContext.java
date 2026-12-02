package com.example.backend.click.dto.internal;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpHeaders;


public record ClickContext(
        String ip,
        String userAgent,
        String referrer,
        String sourceParam
) {

    public static ClickContext from(HttpServletRequest request){
        String src = request.getParameter("src");

        if(src == null || src.isBlank()){
            src = request.getParameter("utm_source");
        }

        return new ClickContext(
                request.getRemoteAddr(),
                request.getHeader(HttpHeaders.USER_AGENT),
                request.getHeader(HttpHeaders.REFERER),
                src
        );
    }
}
