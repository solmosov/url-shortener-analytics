import { notificationPreferencesKey } from '@/features/notification-preferences/hooks/useNotificationPreferences';
import type { QueryClient } from '@tanstack/react-query';
import { notificationChannelsKey } from './useNotificationChannels';

export function invalidateChannelQueries(queryClient: QueryClient) {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: notificationChannelsKey }),
    queryClient.invalidateQueries({ queryKey: notificationPreferencesKey }),
  ]);
}