import { apiRequest } from '@/api/client';
import { buildQueryString } from '@/lib/query';
import type { Page, PageParams } from '@/types/pagination';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { AppNotification } from '../types';

export const notificationKeys = {
  all: ['notifications'] as const,
  list: (params: PageParams) => [...notificationKeys.all, 'list', params] as const,
};

export const notificationsApi = {
  list: (params: PageParams, signal?: AbortSignal) =>
    apiRequest<Page<AppNotification>>(`/notifications${buildQueryString(params)}`, { signal }),
};

export function useNotificationsQuery({ page = 0, size = 10, sort }: PageParams = {}) {
  const params = { page, size, sort };

  return useQuery({
    queryKey: notificationKeys.list(params),
    queryFn: ({ signal }) => notificationsApi.list(params, signal),
    placeholderData: keepPreviousData,
  });
}