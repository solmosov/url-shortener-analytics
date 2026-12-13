import { useMutation, useQueryClient } from '@tanstack/react-query';
import { notificationChannelsApi } from '../api/notificationChannels';
import { invalidateChannelQueries } from './invalidateChannelQueries';

export function useConnectEmail() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: notificationChannelsApi.emailConnect,
    onSuccess: () => invalidateChannelQueries(queryClient),
  });
}

export function useDisconnectEmail() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: notificationChannelsApi.emailDisconnect,
    onSuccess: () => invalidateChannelQueries(queryClient),
  });
}