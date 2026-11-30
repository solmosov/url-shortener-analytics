import { apiRequest } from "@/api/client";
import useAuth from "@/features/auth/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import type { AnalyticsTotals } from "../types";

export const analyticsKeys = {
  all: ["analytics"] as const,
  totals: ["analytics", "totals"] as const,
};

export const analyticsApi = {
  getTotals: (token: string | null) =>
    apiRequest<AnalyticsTotals>("/analytics/totals", { token }),
};

export function useAnalyticsTotalsQuery() {
  const { token } = useAuth();

  return useQuery({
    queryKey: analyticsKeys.totals,
    queryFn: () => analyticsApi.getTotals(token),
    enabled: !!token,
  });
}