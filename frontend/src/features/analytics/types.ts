export interface AnalyticsTotals {
  total_visitors: number;
  unique_visitors: number;
  total_links: number;
  active_links: number;
  inactive_links: number;
}

export type VisitorsStats = {
  labels: string[];
  visitors: number[];
  unique_visitors: number[];
};

export type DeviceType = "DESKTOP" | "MOBILE" | "TABLET" | "OTHER";

export type VisitorsByDeviceType = {
  device_type: DeviceType;
  total: number;
};

export type VisitorsByBrowser = {
  browser: string;
  total: number;
};