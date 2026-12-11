import { apiRequest } from '@/api/client';
import type { NotificationChannel } from '../types';

export const notificationChannelsApi = {
  list: () => apiRequest<NotificationChannel[]>('/notification-channels', { method: 'GET' }),

  setEnabled: (channelName: string, enabled: boolean) =>
    apiRequest<NotificationChannel>(`/notification-channels/${channelName}`, {
      method: 'PATCH',
      body: { enabled },
    }),
};