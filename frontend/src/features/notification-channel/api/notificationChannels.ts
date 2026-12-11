import { apiRequest } from '@/api/client';
import type { ChannelType, NotificationChannel } from '../types';

export const notificationChannelsApi = {
  list: () => apiRequest<NotificationChannel[]>('/notification-channels', { method: 'GET' }),

  toggle: (channel: ChannelType) =>
    apiRequest<void>(`/notification-channels/${channel}/toggle`, { method: 'PATCH' }),
};