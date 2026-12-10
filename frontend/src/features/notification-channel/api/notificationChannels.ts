import { apiRequest } from '@/api/client';
import type { NotificationChannel } from '../types';

export const notificationChannelsApi = {
  list: () => apiRequest<NotificationChannel[]>('/notification-channels', { method: 'GET' }),

  setEnabled: (id: string, enabled: boolean) =>
    apiRequest<NotificationChannel>(`/notification-channels/${id}`, {
      method: 'PATCH',
      body: { enabled },
    }),
};