import { useMutation, useQueryClient, type QueryClient } from '@tanstack/react-query';
import { notificationPreferencesApi } from '../api/notificationPreferences';
import { preferenceTypes } from '../constants';
import type { NotificationPreferences, PreferenceChannel, PreferenceEvent } from '../types';
import { notificationPreferencesKey } from './useNotificationPreferences';

type Variables = {
  event: PreferenceEvent;
  channel: PreferenceChannel;
  enabled: boolean;
};

export const updateEventPreferenceKey = ['notification-preferences', 'update'] as const;

function setEventCell(queryClient: QueryClient, { event, channel, enabled }: Variables) {
  queryClient.setQueryData<NotificationPreferences>(notificationPreferencesKey, (current) =>
    current
      ? {
        ...current,
        events: { ...current.events, [event]: { ...current.events[event], [channel]: enabled } },
      }
      : current,
  );
}

export function useUpdateEventPreference() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: updateEventPreferenceKey,
    mutationFn: ({ event, channel, enabled }: Variables) => {
      const preferences = queryClient.getQueryData<NotificationPreferences>(notificationPreferencesKey);
      const channelId = preferences?.channels[channel]?.id;
      if (!channelId) throw new Error('Channel is not available.');

      return notificationPreferencesApi.update({
        channel_id: channelId,
        type: preferenceTypes[event],
        enabled,
      });
    },
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: notificationPreferencesKey });
      setEventCell(queryClient, variables);
    },
    onError: (_error, variables) => {
      setEventCell(queryClient, { ...variables, enabled: !variables.enabled });
    },
    onSettled: () => {
      if (queryClient.isMutating({ mutationKey: updateEventPreferenceKey }) === 1) {
        queryClient.invalidateQueries({ queryKey: notificationPreferencesKey });
      }
    },
  });
}