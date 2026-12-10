import { apiRequest } from '@/api/client';

export const notificationDevicesApi = {
  registerPushToken: async (token: string): Promise<void> => {
    await apiRequest<void>('/notification-devices/register', {
      method: 'POST',
      body: { token },
    });
  },

  unregisterPushToken: async (token: string): Promise<void> => {
    await apiRequest<void>('/notification-devices/unregister', {
      method: 'DELETE',
      body: { token },
    });
  },
};