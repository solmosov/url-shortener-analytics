import { apiRequest } from "@/api/client";
import { useQuery } from "@tanstack/react-query";
import type {
  AnalyticsTotals,
  VisitorsByDeviceType,
  VisitorsStats,
} from "../types";

export const analyticsKeys = {
  all: ["analytics"] as const,
  totals: ["analytics", "totals"] as const,
  visitorsStats: ["analytics", "visitors-stats"] as const,
  visitorsByDeviceType: ["analytics", "visitors-by-device-type"] as const,
};

export const analyticsApi = {
  getTotals: () => apiRequest<AnalyticsTotals>("/analytics/totals"),
  getVisitorsStats: () => apiRequest<VisitorsStats>("/analytics/visitors-stats"),
  getVisitorsByDeviceType: () =>
    apiRequest<VisitorsByDeviceType[]>("/analytics/visitors-by-device-type"),
};

export function useAnalyticsTotalsQuery() {
  return useQuery({
    queryKey: analyticsKeys.totals,
    queryFn: analyticsApi.getTotals,
  });
}

export function useVisitorsStatsQuery() {
  return useQuery({
    queryKey: analyticsKeys.visitorsStats,
    queryFn: analyticsApi.getVisitorsStats,
  });
}

export function useVisitorsByDeviceTypeQuery() {
  return useQuery({
    queryKey: analyticsKeys.visitorsByDeviceType,
    queryFn: analyticsApi.getVisitorsByDeviceType,
  });
}