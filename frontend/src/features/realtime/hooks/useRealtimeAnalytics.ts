import { apiRequest } from "@/api/client";
import { analyticsKeys } from "@/features/analytics/api/analytics";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";

const QUERY_KEYS: Record<string, readonly string[]> = {
  totals: analyticsKeys.totals,
  "visitors-stats": [...analyticsKeys.all, "visitors-stats"],
  "visitors-by-device-type": analyticsKeys.visitorsByDeviceType,
  "visitors-by-browsers": analyticsKeys.visitorsByBrowsers,
  "visitors-by-os": analyticsKeys.visitorsByOs,
  "visitors-by-hour-of-day": [...analyticsKeys.all, "visitors-by-hour-of-day"],
  "visitors-by-source": analyticsKeys.visitorsBySource,
  links: ["links"],
};

const WS_URL =
  import.meta.env.VITE_WS_URL ??
  `${window.location.protocol === "https:" ? "wss" : "ws"}://${window.location.host}/ws/analytics`;

export function useRealtimeAnalytics() {
  const queryClient = useQueryClient();

  useEffect(() => {
    let socket: WebSocket | null = null;
    let timer: number | undefined;
    let attempt = 0;
    let connectedBefore = false;
    let stopped = false;

    const refresh = (resources: string[]) => {
      resources.forEach((resource) => {
        const queryKey = QUERY_KEYS[resource];
        if (queryKey) {
          queryClient.invalidateQueries({ queryKey });
        }
      });
    };

    const reconnect = () => {
      if (stopped) return;
      const delay = Math.min(1000 * 2 ** attempt, 30000);
      attempt += 1;
      timer = window.setTimeout(connect, delay);
    };

    const connect = async () => {
      try {
        const { ticket } = await apiRequest<{ ticket: string }>("/realtime/ticket", {
          method: "POST",
        });
        if (stopped) return;

        socket = new WebSocket(`${WS_URL}?ticket=${encodeURIComponent(ticket)}`);

        socket.onopen = () => {
          attempt = 0;
          if (connectedBefore) {
            refresh(Object.keys(QUERY_KEYS));
          }
          connectedBefore = true;
        };

        socket.onmessage = (event) => {
          const message = JSON.parse(event.data);
          console.log("[WS] " + message);
          if (message.type === "ANALYTICS_UPDATED") {
            refresh(message.resources);
          }
        };

        socket.onclose = reconnect;
      } catch {
        reconnect();
      }
    };

    connect();

    return () => {
      stopped = true;
      window.clearTimeout(timer);
      socket?.close();
    };
  }, [queryClient]);
}