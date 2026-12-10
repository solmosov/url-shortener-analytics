import {
  channelLabels,
  eventDefinitions,
  preferenceChannels,
  preferenceEvents,
} from '@/features/notification-preferences/constants';
import type { Schedule } from './types';

export const channelIds = preferenceChannels;
export const eventIds = preferenceEvents;
export { channelLabels, eventDefinitions };

export const weekDays: { value: number; label: string }[] = [
  { value: 1, label: 'Mon' },
  { value: 2, label: 'Tue' },
  { value: 3, label: 'Wed' },
  { value: 4, label: 'Thu' },
  { value: 5, label: 'Fri' },
  { value: 6, label: 'Sat' },
  { value: 0, label: 'Sun' },
];

export const createDefaultSchedule = (): Schedule => ({
  mode: 'anytime',
  start: '09:00',
  end: '18:00',
  days: [1, 2, 3, 4, 5],
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
});