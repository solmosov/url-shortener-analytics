import { apiRequest } from '@/api/client';
import type { ChannelType, NotificationChannel, TelegramConnectLink } from '../types';

export const notificationChannelsApi = {
  list: () => apiRequest<NotificationChannel[]>('/notification-channels', { method: 'GET' }),

  toggle: (channel: ChannelType) =>
    apiRequest<void>(`/notification-channels/${channel}/toggle`, { method: 'PATCH' }),

  telegramConnect: () =>
    apiRequest<TelegramConnectLink>('/notification-channels/telegram', { method: 'POST' }),
  telegramDisconnect: () => apiRequest<void>('/notification-channels/telegram', { method: 'DELETE' }),

  emailConnect: (email: string) =>
    apiRequest<void>('/notification-channels/email', {
      method: 'POST',
      body: { email },
    }),
  emailDisconnect: () => apiRequest<void>('/notification-channels/email', { method: 'DELETE' }),

};