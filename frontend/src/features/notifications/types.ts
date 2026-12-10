import type { PreferenceChannel, PreferenceEvent } from '@/features/notification-preferences/types';

export type ChannelId = PreferenceChannel;

export type EventId = PreferenceEvent;

export type Schedule = {
  mode: 'anytime' | 'custom';
  start: string;
  end: string;
  days: number[];
  timezone: string;
};

type ChannelBase = {
  id: string;
  enabled: boolean;
};

export type NotificationSettings = {
  channels: {
    push: ChannelBase;
    telegram: ChannelBase & { connected: boolean; username: string | null };
    email: ChannelBase & { address: string };
  };
  events: Record<EventId, Record<ChannelId, boolean>>;
  schedule: Schedule;
};