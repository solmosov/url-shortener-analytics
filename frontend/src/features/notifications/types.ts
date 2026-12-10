export type ChannelId = 'browser' | 'telegram' | 'email';

export type EventId = 'link_expiring' | 'link_expired' | 'click_milestone' | 'weekly_summary';

export type Schedule = {
  mode: 'anytime' | 'custom';
  start: string;
  end: string;
  days: number[];
  timezone: string;
};

type ChannelBase = {
  id?: string;
  enabled: boolean;
};

export type NotificationSettings = {
  channels: {
    browser: ChannelBase;
    telegram: ChannelBase & { connected: boolean; username: string | null };
    email: ChannelBase & { address: string };
  };
  events: Record<EventId, Record<ChannelId, boolean>>;
  schedule: Schedule;
};

export type ApiChannelKey = 'push' | 'email' | 'telegram';

export type ApiChannelPreference = {
  id: string;
  enabled: boolean;
  connected: boolean | null;
  username: string | null;
  address: string | null;
};

export type NotificationPreferencesResponse = {
  channels: Record<ApiChannelKey, ApiChannelPreference>;
  events: Record<EventId, Record<ApiChannelKey, boolean>>;
};