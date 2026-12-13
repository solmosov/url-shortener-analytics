import { useMutation, useQueryClient } from '@tanstack/react-query';
import { notificationChannelsApi } from '../api/notificationChannels';
import { invalidateChannelQueries } from './invalidateChannelQueries';

export function useDisconnectTelegram() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: notificationChannelsApi.telegramDisconnect,
    onSuccess: () => invalidateChannelQueries(queryClient),
  });
}