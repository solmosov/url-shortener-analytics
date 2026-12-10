import {
  notificationPreferencesKey,
  useNotificationPreferences,
} from '@/features/notification-preferences/hooks/useNotificationPreferences';
import type { NotificationPreferences } from '@/features/notification-preferences/types';
import { useMutation, useMutationState, useQuery, useQueryClient } from '@tanstack/react-query';
import { useMemo } from 'react';
import { notificationsApi } from '../api/notifications';
import type { ChannelId, NotificationSettings, Schedule } from '../types';
import useAuth from '@/features/auth/hooks/useAuth';
import { notificationChannelsApi } from '@/features/notification-channel/api/notificationChannels';
import { notificationChannelsKey } from '@/features/notification-channel/hooks/useNotificationChannels';

const scheduleKey = (userId: string) => ['notification-schedule', userId] as const;
const saveKey = ['notification-settings', 'save'] as const;

type ChannelPatch<T extends ChannelId> = Partial<Omit<NotificationSettings['channels'][T], 'id'>>;

function toSettings(preferences: NotificationPreferences, schedule: Schedule): NotificationSettings {
  const { push, telegram, email } = preferences.channels;
  return {
    channels: {
      push: { id: push.id, enabled: push.enabled },
      telegram: {
        id: telegram.id,
        enabled: telegram.enabled,
        connected: telegram.connected ?? false,
        username: telegram.username,
      },
      email: { id: email.id, enabled: email.enabled, address: email.address ?? '' },
    },
    events: preferences.events,
    schedule,
  };
}

export function useNotificationSettings() {
  const { user } = useAuth();
  const userId = user?.id ?? '';
  const queryClient = useQueryClient();

  const preferences = useNotificationPreferences();

  const scheduleQuery = useQuery({
    queryKey: scheduleKey(userId),
    queryFn: () => notificationsApi.getSchedule(userId),
    enabled: Boolean(userId),
    staleTime: Infinity,
  });

  const patchPreferencesCache = (channel: ChannelId, patch: Partial<NotificationPreferences['channels'][ChannelId]>) => {
    queryClient.setQueryData<NotificationPreferences>(notificationPreferencesKey, (current) =>
      current
        ? { ...current, channels: { ...current.channels, [channel]: { ...current.channels[channel], ...patch } } }
        : current,
    );
  };

  const channelMutation = useMutation({
    mutationKey: saveKey,
    mutationFn: ({ id, enabled }: { channel: ChannelId; id: string; enabled: boolean }) =>
      notificationChannelsApi.setEnabled(id, enabled),
    onMutate: async ({ channel, enabled }) => {
      await queryClient.cancelQueries({ queryKey: notificationPreferencesKey });
      const prev = queryClient.getQueryData<NotificationPreferences>(notificationPreferencesKey);
      patchPreferencesCache(channel, { enabled });
      return { prev };
    },
    onError: (_error, _variables, context) => {
      if (context?.prev) queryClient.setQueryData(notificationPreferencesKey, context.prev);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: notificationPreferencesKey });
      queryClient.invalidateQueries({ queryKey: notificationChannelsKey });
    },
  });

  const scheduleMutation = useMutation({
    mutationKey: saveKey,
    mutationFn: (schedule: Schedule) => notificationsApi.saveSchedule(userId, schedule),
    onSuccess: (schedule) => queryClient.setQueryData(scheduleKey(userId), schedule),
  });

  const saveStates = useMutationState({
    filters: { mutationKey: saveKey },
    select: (mutation) => mutation.state,
  });
  const lastSave = saveStates[saveStates.length - 1];
  const saveError = lastSave?.status === 'error' ? lastSave.error : null;

  const settings = useMemo(
    () => (preferences.data && scheduleQuery.data ? toSettings(preferences.data, scheduleQuery.data) : undefined),
    [preferences.data, scheduleQuery.data],
  );

  const updateChannel = <T extends ChannelId>(channel: T, patch: ChannelPatch<T>) => {
    if (!settings) return;
    const { enabled, ...rest } = patch;

    if (Object.keys(rest).length > 0) patchPreferencesCache(channel, rest);

    if (enabled !== undefined && enabled !== settings.channels[channel].enabled) {
      channelMutation.mutate({ channel, id: settings.channels[channel].id, enabled });
    }
  };

  const updateSchedule = (patch: Partial<Schedule>) => {
    if (!settings) return;
    scheduleMutation.mutate({ ...settings.schedule, ...patch });
  };

  return {
    settings,
    isLoading: preferences.isLoading || scheduleQuery.isLoading,
    error: preferences.error,
    saveError,
    isSaving: channelMutation.isPending || scheduleMutation.isPending,
    updateChannel,
    updateSchedule,
  };
}