import { useMutation, useQueryClient } from '@tanstack/react-query';
import { notificationChannelsApi } from '../api/notificationChannels';

export function useDisconnectTelegram() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: notificationChannelsApi.telegramDisconnect,
    onSuccess: () => queryClient.invalidateQueries(),
  });
}