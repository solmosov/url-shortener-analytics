import useAuth from '@/features/auth/hooks/useAuth';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { notificationsApi } from '../api/notifications';
import type { ChannelId, EventId, NotificationSettings, Schedule } from '../types';

export const notificationKeys = {
  settings: (userId: string) => ['notifications', 'settings', userId] as const,
};

export function useNotificationSettings() {
  const { user } = useAuth();
  const userId = user?.id ?? '';
  const queryClient = useQueryClient();
  const key = notificationKeys.settings(userId);

  const query = useQuery({
    queryKey: key,
    queryFn: () => notificationsApi.get(userId),
    enabled: !!userId,
  });

  const mutation = useMutation({
    mutationFn: (next: NotificationSettings) => notificationsApi.save(userId, next),
    onMutate: async (next) => {
      await queryClient.cancelQueries({ queryKey: key });
      const previous = queryClient.getQueryData<NotificationSettings>(key);
      queryClient.setQueryData(key, next);
      return { previous };
    },
    onError: (_error, _next, context) => {
      if (context?.previous) queryClient.setQueryData(key, context.previous);
    },
  });

  function commit(recipe: (current: NotificationSettings) => NotificationSettings) {
    const current = queryClient.getQueryData<NotificationSettings>(key) ?? query.data;
    if (!current) return;
    mutation.mutate(recipe(current));
  }

  function updateChannel<K extends ChannelId>(
    id: K,
    patch: Partial<NotificationSettings['channels'][K]>,
  ) {
    commit((current) => ({
      ...current,
      channels: {
        ...current.channels,
        [id]: { ...current.channels[id], ...patch },
      } as NotificationSettings['channels'],
    }));
  }

  function updateEvent(event: EventId, channel: ChannelId, value: boolean) {
    commit((current) => ({
      ...current,
      events: {
        ...current.events,
        [event]: { ...current.events[event], [channel]: value },
      },
    }));
  }

  function updateSchedule(patch: Partial<Schedule>) {
    commit((current) => ({ ...current, schedule: { ...current.schedule, ...patch } }));
  }

  return {
    settings: query.data,
    isLoading: !userId || query.isPending,
    error: query.error,
    saveError: mutation.error,
    isSaving: mutation.isPending,
    updateChannel,
    updateEvent,
    updateSchedule,
  };
}