export type ChannelType = 'PUSH' | 'EMAIL' | 'TELEGRAM';

export interface NotificationChannel {
  id: string;
  channel: ChannelType;
  chat_id: string;
  email: string;
  enabled: boolean;
  telegram_connected: boolean;
  email_connected: boolean;
}

export interface TelegramConnectLink {
  url: string;
  expires_at: string;
}