import { useQuery } from '@tanstack/react-query';
import { notificationChannelsApi } from '../api/notificationChannels';

export const notificationChannelsKey = ['notification-channels'] as const;

export function useNotificationChannels() {
  const query = useQuery({
    queryKey: notificationChannelsKey,
    queryFn: notificationChannelsApi.list,
  });

  const channels = query.data ?? [];
  const activeCount = channels.filter((channel) => channel.enabled).length;

  return {
    channels,
    activeCount,
    total: channels.length,
    isLoading: query.isLoading,
    error: query.error,
  };
}