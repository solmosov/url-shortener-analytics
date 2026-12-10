import { apiRequest } from '@/api/client';
import type { NotificationPreferences } from '../types';

export const notificationPreferencesApi = {
  get: () => apiRequest<NotificationPreferences>('/notification-preferences', { method: 'GET' }),
};