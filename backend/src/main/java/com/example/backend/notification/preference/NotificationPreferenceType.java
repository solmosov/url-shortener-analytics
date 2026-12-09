package com.example.backend.notification.preference;


import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum NotificationPreferenceType {
    LINK_EXPIRING("link_expiring"),
    LINK_EXPIRED("link_expired"),
    CLICK_MILESTONES("click_milestone"),
    WEEKLY_SUMMARY("weekly_summary");

    private final String key;
}
