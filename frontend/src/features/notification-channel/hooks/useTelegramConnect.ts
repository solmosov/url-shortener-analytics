import { useQuery } from '@tanstack/react-query';
import { notificationChannelsApi } from '../api/notificationChannels';
import { notificationChannelsKey } from './useNotificationChannels';

export function useTelegramConnectLink() {
  return useQuery({
    queryKey: ['telegram-connect-link'],
    queryFn: notificationChannelsApi.telegramConnect,
    staleTime: Infinity,
    gcTime: 0,
    retry: false,
    refetchOnReconnect: false,
  });
}

export function useTelegramConnectionStatus(polling: boolean) {
  return useQuery({
    queryKey: notificationChannelsKey,
    queryFn: notificationChannelsApi.list,
    refetchInterval: polling ? 3000 : false,
    refetchIntervalInBackground: true,
    select: (channels) =>
      channels.some((item) => item.channel === 'TELEGRAM' && item.telegram_connected),
  });
}