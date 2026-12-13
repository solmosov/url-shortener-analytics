import { apiRequest } from "@/api/client";
import type { Page, PageParams } from "@/types/pagination";
import type { AppNotification } from "../types";

export const notificationsApi = {
  list: ({ page = 0, size = 10, sort }: PageParams = {}) => {
    const params = new URLSearchParams({ page: String(page), size: String(size) });

    if (sort) params.set('sort', sort);

    return apiRequest<Page<AppNotification>>(`/notifications?${params}`, { method: 'GET' });
  },
};