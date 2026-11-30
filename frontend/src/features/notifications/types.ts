export type ChannelId = 'browser' | 'telegram' | 'email';

export type EventId = 'link_expiring' | 'link_expired' | 'click_milestone' | 'weekly_summary';

export type Schedule = {
  mode: 'anytime' | 'custom';
  start: string;
  end: string;
  days: number[];
  timezone: string;
};

export type NotificationSettings = {
  channels: {
    browser: { enabled: boolean };
    telegram: { enabled: boolean; connected: boolean; username: string | null };
    email: { enabled: boolean; address: string };
  };
  events: Record<EventId, Record<ChannelId, boolean>>;
  schedule: Schedule;
};