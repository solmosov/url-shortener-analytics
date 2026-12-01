package com.example.backend.click.projection;

import com.example.backend.click.ClickBrowser;
import com.example.backend.click.ClickOs;

public interface VisitorsCountByOsProjection {
    ClickOs getOs();
    Long getTotal();
}