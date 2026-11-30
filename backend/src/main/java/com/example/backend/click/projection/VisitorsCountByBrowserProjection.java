package com.example.backend.click.projection;

import com.example.backend.click.ClickBrowser;

public interface VisitorsCountByBrowserProjection {
    ClickBrowser getBrowser();
    Long getTotal();
}