import { apiRequest } from '@/api/client';
import type { ChannelType, NotificationChannel, TelegramConnectLink } from '../types';

export const notificationChannelsApi = {
  list: () => apiRequest<NotificationChannel[]>('/notification-channels', { method: 'GET' }),

  toggle: (channel: ChannelType) =>
    apiRequest<void>(`/notification-channels/${channel}/toggle`, { method: 'PATCH' }),

  telegramConnect: () =>
    apiRequest<TelegramConnectLink>('/notification-channels/telegram-connect', { method: 'POST' }),
  telegramDisconnect: () => apiRequest<void>('/notification-channels/telegram', { method: 'DELETE' }),

};