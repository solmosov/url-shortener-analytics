export const analyticsKeys = {
  all: ["analytics"] as const,
  totals: () => [...analyticsKeys.all, "totals"] as const,
};