import type { PreferenceChannel, PreferenceEvent, PreferenceType } from './types';

export const preferenceChannels = ['push', 'telegram', 'email'] as const satisfies readonly PreferenceChannel[];

export const preferenceEvents = [
  'link_expiring',
  'link_expired',
  'click_milestone',
  'weekly_summary',
] as const satisfies readonly PreferenceEvent[];

export const preferenceTypes: Record<PreferenceEvent, PreferenceType> = {
  link_expiring: 'LINK_EXPIRING',
  link_expired: 'LINK_EXPIRED',
  click_milestone: 'CLICK_MILESTONES',
  weekly_summary: 'WEEKLY_SUMMARY',
};

export const channelLabels: Record<PreferenceChannel, string> = {
  push: 'Browser',
  telegram: 'Telegram',
  email: 'Email',
};

export const eventDefinitions: { id: PreferenceEvent; label: string; description: string }[] = [
  { id: 'link_expiring', label: 'Link expiring', description: 'A link is about to expire.' },
  { id: 'link_expired', label: 'Link expired', description: 'A link has expired.' },
  { id: 'click_milestone', label: 'Click milestone', description: 'A link reaches a click milestone.' },
  { id: 'weekly_summary', label: 'Weekly summary', description: 'A weekly report of your link performance.' },
];