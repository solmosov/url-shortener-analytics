import { apiRequest } from "@/api/client";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type {
  AnalyticsRange,
  AnalyticsTotals,
  VisitorsByBrowser,
  VisitorsByDeviceType,
  VisitorsByHourOfDay,
  VisitorsByOs,
  VisitorsBySource,
  VisitorsStats,
} from "../types";

export const analyticsKeys = {
  all: ["analytics"] as const,
  totals: ["analytics", "totals"] as const,
  visitorsStats: (range: AnalyticsRange, timezone: string) =>
    ["analytics", "visitors-stats", range, timezone] as const,
  visitorsByDeviceType: ["analytics", "visitors-by-device-type"] as const,
  visitorsByBrowsers: ["analytics", "visitors-by-browsers"] as const,
  visitorsByOs: ["analytics", "visitors-by-os"] as const,
  visitorsBySource: ["analytics", "visitors-by-source"] as const,
  visitorsByHourOfDay: (timezone: string) =>
    ["analytics", "visitors-by-hour-of-day", timezone] as const,
};

export const analyticsApi = {
  getTotals: () => apiRequest<AnalyticsTotals>("/analytics/totals"),
  getVisitorsStats: (range: AnalyticsRange, timezone: string) =>
    apiRequest<VisitorsStats>(`/analytics/visitors-stats?range=${range}`, {
      headers: { "X-Timezone": timezone },
    }),
  getVisitorsByDeviceType: () =>
    apiRequest<VisitorsByDeviceType[]>("/analytics/visitors-by-device-type"),
  getVisitorsByBrowsers: () =>
    apiRequest<VisitorsByBrowser[]>("/analytics/visitors-by-browsers"),
  getVisitorsByOs: () => apiRequest<VisitorsByOs[]>("/analytics/visitors-by-os"),
  getVisitorsBySource: () =>
    apiRequest<VisitorsBySource[]>("/analytics/visitors-by-source"),
  getVisitorsByHourOfDay: (timezone: string) =>
    apiRequest<VisitorsByHourOfDay[]>("/analytics/visitors-by-hour-of-day", {
      headers: { "X-Timezone": timezone },
    }),
};

export function useAnalyticsTotalsQuery() {
  return useQuery({
    queryKey: analyticsKeys.totals,
    queryFn: analyticsApi.getTotals,
  });
}

export function useVisitorsStatsQuery(range: AnalyticsRange) {
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  return useQuery({
    queryKey: analyticsKeys.visitorsStats(range, timezone),
    queryFn: () => analyticsApi.getVisitorsStats(range, timezone),
    placeholderData: keepPreviousData,
  });
}

export function useVisitorsByDeviceTypeQuery() {
  return useQuery({
    queryKey: analyticsKeys.visitorsByDeviceType,
    queryFn: analyticsApi.getVisitorsByDeviceType,
  });
}

export function useVisitorsByBrowsersQuery() {
  return useQuery({
    queryKey: analyticsKeys.visitorsByBrowsers,
    queryFn: analyticsApi.getVisitorsByBrowsers,
  });
}

export function useVisitorsByOsQuery() {
  return useQuery({
    queryKey: analyticsKeys.visitorsByOs,
    queryFn: analyticsApi.getVisitorsByOs,
  });
}

export function useVisitorsBySourceQuery() {
  return useQuery({
    queryKey: analyticsKeys.visitorsBySource,
    queryFn: analyticsApi.getVisitorsBySource,
  });
}

export function useVisitorsByHourOfDayQuery() {
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  return useQuery({
    queryKey: analyticsKeys.visitorsByHourOfDay(timezone),
    queryFn: () => analyticsApi.getVisitorsByHourOfDay(timezone),
  });
}