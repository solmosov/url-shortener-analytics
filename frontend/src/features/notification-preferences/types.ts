export type PreferenceChannel = 'push' | 'email' | 'telegram';

export type PreferenceEvent = 'link_expiring' | 'link_expired' | 'click_milestone' | 'weekly_summary';

export type ChannelPreference = {
  id: string;
  enabled: boolean;
  connected: boolean | null;
  username: string | null;
  address: string | null;
};

export type EventPreferences = Record<PreferenceEvent, Record<PreferenceChannel, boolean>>;

export type NotificationPreferences = {
  channels: Record<PreferenceChannel, ChannelPreference>;
  events: EventPreferences;
};

export type PreferenceType = 'LINK_EXPIRING' | 'LINK_EXPIRED' | 'CLICK_MILESTONES' | 'WEEKLY_SUMMARY';

export type UpdatePreferenceRequest = {
  channel_id: string;
  type: PreferenceType;
  enabled: boolean;
};