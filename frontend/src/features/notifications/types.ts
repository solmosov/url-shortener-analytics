import type { PreferenceChannel, PreferenceEvent } from '@/features/notification-preferences/types';

export type ChannelId = PreferenceChannel;

export type EventId = PreferenceEvent;

export interface AppNotification {
  id: string;
  title: string;
  content: string;
  sent_at: string;
  created_at: string;
  read_at: string | null;
}