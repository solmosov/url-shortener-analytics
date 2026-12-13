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

export type NotificationFilter = 'all' | 'unread' | 'read';

type NotificationParams = PageParams & { read?: boolean };
type UnreadCount = { count: number };
type NotificationPages = InfiniteData<Page<AppNotification>>;

const readValues: Record<NotificationFilter, boolean | undefined> = {
  all: undefined,
  unread: false,
  read: true,
};

export const notificationKeys = {
  all: ['notifications'] as const,
  list: (params: NotificationParams) => ['notifications', 'list', params] as const,
  infinite: ['notifications', 'infinite'] as const,
  unreadCount: ['notifications', 'unread-count'] as const,
};

export const notificationsApi = {
  list: (params: NotificationParams, signal?: AbortSignal) =>
    apiRequest<Page<AppNotification>>(`/notifications${buildQueryString(params)}`, { signal }),
  unreadCount: (signal?: AbortSignal) =>
    apiRequest<UnreadCount>('/notifications/unread-count', { signal }),
  markRead: (id: string) => apiRequest<void>(`/notifications/${id}/read`, { method: 'PATCH' }),
  markAllRead: () => apiRequest<void>('/notifications/read-all', { method: 'PATCH' }),
};

export function useNotificationsQuery({ page = 0, size = 10, sort, read }: NotificationParams = {}) {
  const params = { page, size, sort, read };

  return useQuery({
    queryKey: notificationKeys.list(params),
    queryFn: ({ signal }) => notificationsApi.list(params, signal),
    placeholderData: keepPreviousData,
  });
}

export function useInfiniteNotificationsQuery(filter: NotificationFilter, enabled: boolean) {
  return useInfiniteQuery({
    queryKey: [...notificationKeys.infinite, filter],
    queryFn: ({ pageParam, signal }) =>
      notificationsApi.list({ page: pageParam, size: 10, read: readValues[filter] }, signal),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => (lastPage.last ? undefined : lastPage.number + 1),
    enabled,
    staleTime: 0,
    refetchInterval: 30_000,
  });
}

export function useUnreadCountQuery() {
  return useQuery({
    queryKey: notificationKeys.unreadCount,
    queryFn: ({ signal }) => notificationsApi.unreadCount(signal),
    refetchInterval: 30_000,
  });
}

function useReadMutation<TVariables>(
  mutationFn: (variables: TVariables) => Promise<void>,
  matches: (item: AppNotification, variables: TVariables) => boolean,
  nextCount: (count: number) => number,
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn,
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: notificationKeys.all });
      const lists = queryClient.getQueriesData<NotificationPages>({
        queryKey: notificationKeys.infinite,
      });
      const unread = queryClient.getQueryData<UnreadCount>(notificationKeys.unreadCount);
      const readAt = new Date().toISOString();

      queryClient.setQueriesData<NotificationPages>(
        { queryKey: notificationKeys.infinite },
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

      if (unread) {
        queryClient.setQueryData<UnreadCount>(notificationKeys.unreadCount, {
          count: nextCount(unread.count),
        });
      }

      return { lists, unread };
    },
    onError: (_error, _variables, context) => {
      context?.lists.forEach(([key, data]) => queryClient.setQueryData(key, data));
      queryClient.setQueryData(notificationKeys.unreadCount, context?.unread);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: notificationKeys.all }),
  });
}

export function useMarkReadMutation() {
  return useReadMutation(
    notificationsApi.markRead,
    (item, id) => item.id === id,
    (count) => Math.max(count - 1, 0),
  );
}

export function useMarkAllReadMutation() {
  return useReadMutation<void>(
    notificationsApi.markAllRead,
    () => true,
    () => 0,
  );
}