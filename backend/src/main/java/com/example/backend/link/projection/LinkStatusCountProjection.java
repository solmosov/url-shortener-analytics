package com.example.backend.link.projection;

public interface LinkStatusCountProjection {
    long getActive();
    long getInactive();
}
