import { apiRequest } from '@/api/client';
import type { NotificationPreferences, UpdatePreferenceRequest } from '../types';

export const notificationPreferencesApi = {
  get: () => apiRequest<NotificationPreferences>('/notification-preferences', { method: 'GET' }),

  update: (request: UpdatePreferenceRequest) =>
    apiRequest<void>('/notification-preferences', {
      method: 'PATCH',
      body: request,
    }),
};