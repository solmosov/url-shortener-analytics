import type { ChannelId, EventId, NotificationSettings } from './types';

export const channelIds: ChannelId[] = ['browser', 'telegram', 'email'];

export const channelLabels: Record<ChannelId, string> = {
  browser: 'Browser',
  telegram: 'Telegram',
  email: 'Email',
};

export const eventDefinitions: { id: EventId; label: string; description: string }[] = [
  {
    id: 'link_expiring',
    label: 'Link is about to expire',
    description: 'Sent 7 days before a link expires.',
  },
  {
    id: 'link_expired',
    label: 'Link has expired',
    description: 'Sent when a link stops redirecting.',
  },
  {
    id: 'click_milestone',
    label: 'Click milestones',
    description: 'Sent when a link reaches 100, 1,000 or 10,000 clicks.',
  },
  {
    id: 'weekly_summary',
    label: 'Weekly summary',
    description: 'A digest of your links performance every Monday.',
  },
];

export const eventIds: EventId[] = eventDefinitions.map((event) => event.id);

export const weekDays = [
  { value: 1, label: 'Mon' },
  { value: 2, label: 'Tue' },
  { value: 3, label: 'Wed' },
  { value: 4, label: 'Thu' },
  { value: 5, label: 'Fri' },
  { value: 6, label: 'Sat' },
  { value: 0, label: 'Sun' },
];

export function createDefaultSettings(): NotificationSettings {
  return {
    channels: {
      browser: { enabled: false },
      telegram: { enabled: false, connected: false, username: null },
      email: { enabled: false, address: '' },
    },
    events: {
      link_expiring: { browser: true, telegram: true, email: true },
      link_expired: { browser: true, telegram: true, email: true },
      click_milestone: { browser: true, telegram: false, email: false },
      weekly_summary: { browser: false, telegram: false, email: true },
    },
    schedule: {
      mode: 'anytime',
      start: '09:00',
      end: '21:00',
      days: [0, 1, 2, 3, 4, 5, 6],
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    },
  };
}