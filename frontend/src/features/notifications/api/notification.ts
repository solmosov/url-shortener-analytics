import { apiRequest } from '@/api/client';
import { buildQueryString } from '@/lib/query';
import type { Page, PageParams } from '@/types/pagination';
import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
  type InfiniteData,
} from '@tanstack/react-query';
import type { AppNotification } from '../types';

export const notificationKeys = {
  all: ['notifications'] as const,
  list: (params: PageParams) => [...notificationKeys.all, 'list', params] as const,
  infinite: ['notifications', 'infinite'] as const,
};

export const notificationsApi = {
  list: (params: PageParams, signal?: AbortSignal) =>
    apiRequest<Page<AppNotification>>(`/notifications${buildQueryString(params)}`, { signal }),
  markRead: (id: string) => apiRequest<void>(`/notifications/${id}/read`, { method: 'PATCH' }),
  markAllRead: () => apiRequest<void>('/notifications/read-all', { method: 'PATCH' }),
};

export function useNotificationsQuery({ page = 0, size = 10, sort }: PageParams = {}) {
  const params = { page, size, sort };

  return useQuery({
    queryKey: notificationKeys.list(params),
    queryFn: ({ signal }) => notificationsApi.list(params, signal),
    placeholderData: keepPreviousData,
  });
}

export function useInfiniteNotificationsQuery() {
  return useInfiniteQuery({
    queryKey: notificationKeys.infinite,
    queryFn: ({ pageParam, signal }) => notificationsApi.list({ page: pageParam, size: 10 }, signal),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => (lastPage.last ? undefined : lastPage.number + 1),
    refetchInterval: 30_000,
  });
}

function useReadMutation<TVariables>(
  mutationFn: (variables: TVariables) => Promise<void>,
  matches: (item: AppNotification, variables: TVariables) => boolean,
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn,
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: notificationKeys.all });
      const previous = queryClient.getQueryData<InfiniteData<Page<AppNotification>>>(
        notificationKeys.infinite,
      );
      const readAt = new Date().toISOString();

      queryClient.setQueryData<InfiniteData<Page<AppNotification>>>(
        notificationKeys.infinite,
        (current) =>
          current && {
            ...current,
            pages: current.pages.map((page) => ({
              ...page,
              content: page.content.map((item) =>
                !item.read_at && matches(item, variables) ? { ...item, read_at: readAt } : item,
              ),
            })),
          },
      );

      return { previous };
    },
    onError: (_error, _variables, context) => {
      queryClient.setQueryData(notificationKeys.infinite, context?.previous);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: notificationKeys.all }),
  });
}

export function useMarkReadMutation() {
  return useReadMutation(notificationsApi.markRead, (item, id) => item.id === id);
}

export function useMarkAllReadMutation() {
  return useReadMutation<void>(notificationsApi.markAllRead, () => true);
}