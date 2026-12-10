import { createDefaultSchedule } from '../constants';
import type { Schedule } from '../types';

const telegramBot = import.meta.env.VITE_TELEGRAM_BOT ?? 'sho_rt_bot';

const scheduleStorageKey = (userId: string) => `notification-schedule:${userId}`;

function randomCode() {
  return Math.random().toString(36).slice(2, 10).toUpperCase();
}

export const notificationsApi = {
  getSchedule: async (userId: string): Promise<Schedule> => {
    const fallback = createDefaultSchedule();
    try {
      const raw = localStorage.getItem(scheduleStorageKey(userId));
      return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
    } catch {
      return fallback;
    }
  },

  saveSchedule: async (userId: string, schedule: Schedule): Promise<Schedule> => {
    localStorage.setItem(scheduleStorageKey(userId), JSON.stringify(schedule));
    return schedule;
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
};