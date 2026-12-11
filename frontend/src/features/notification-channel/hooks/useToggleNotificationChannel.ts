import { useMutation, useQueryClient } from '@tanstack/react-query';
import { notificationChannelsApi } from '../api/notificationChannels';
import { notificationChannelsKey } from './useNotificationChannels';

export function useToggleNotificationChannel() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: notificationChannelsApi.toggle,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: notificationChannelsKey }),
  });
}