import { useQuery } from '@tanstack/react-query';
import { notificationPreferencesApi } from '../api/notificationPreferences';

export const notificationPreferencesKey = ['notification-preferences'] as const;

export function useNotificationPreferences() {
  return useQuery({
    queryKey: notificationPreferencesKey,
    queryFn: notificationPreferencesApi.get,
  });
}