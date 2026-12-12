export type ChannelType = 'PUSH' | 'EMAIL' | 'TELEGRAM';

export interface NotificationChannel {
  id: string;
  channel: ChannelType;
  chat_id: string;
  enabled: boolean;
  connected: boolean
}

export interface TelegramConnectLink {
  url: string;
  expires_at: string;
}