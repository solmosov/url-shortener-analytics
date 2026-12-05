import { apiRequest } from '@/api/client';
import { channelIds, createDefaultSettings, eventIds } from '../constants';
import type { NotificationSettings } from '../types';

const telegramBot = import.meta.env.VITE_TELEGRAM_BOT ?? 'sho_rt_bot';

const storageKey = (userId: string) => `notification-settings:${userId}`;

function merge(stored: Partial<NotificationSettings> | null): NotificationSettings {
  const base = createDefaultSettings();
  if (!stored) return base;

  return {
    channels: {
      browser: { ...base.channels.browser, ...stored.channels?.browser },
      telegram: { ...base.channels.telegram, ...stored.channels?.telegram },
      email: { ...base.channels.email, ...stored.channels?.email },
    },
    events: Object.fromEntries(
      eventIds.map((id) => [id, { ...base.events[id], ...stored.events?.[id] }]),
    ) as NotificationSettings['events'],
    schedule: { ...base.schedule, ...stored.schedule },
  };
}

function randomCode() {
  return Math.random().toString(36).slice(2, 10).toUpperCase();
}


export const notificationsApi = {
  get: async (userId: string): Promise<NotificationSettings> => {
    try {
      const raw = localStorage.getItem(storageKey(userId));
      return merge(raw ? JSON.parse(raw) : null);
    } catch {
      return createDefaultSettings();
    }
  },

  save: async (userId: string, settings: NotificationSettings): Promise<NotificationSettings> => {
    localStorage.setItem(storageKey(userId), JSON.stringify(settings));
    return settings;
  },

  createTelegramLink: async (userId: string) => {
    void userId;
    const code = randomCode();
    return { code, url: `https://t.me/${telegramBot}?start=${code}` };
  },

  verifyTelegram: async (userId: string, code: string) => {
    void userId;
    void code;
    return { username: null as string | null };
  },

  registerPushToken: async (token: string): Promise<void> => {
    await apiRequest<void>('/push/register', {
      method: 'POST',
      body: { token },
    });
  },

  unregisterPushToken: async (token: string): Promise<void> => {
    await apiRequest<void>('/push/unregister', {
      method: 'DELETE',
      body: { token },
    });
  },
};


export const availableChannels = channelIds;