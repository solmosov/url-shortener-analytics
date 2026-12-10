export type ChannelType = 'PUSH' | 'EMAIL' | 'TELEGRAM';

export interface NotificationChannel {
  id: string;
  channel: ChannelType;
  enabled: boolean;
}