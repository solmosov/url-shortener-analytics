import type { ChannelType } from '../types';
import { useNotificationChannels } from './useNotificationChannels';
import { useToggleNotificationChannel } from './useToggleNotificationChannel';

export function useChannel(type: ChannelType) {
  const { channels, isLoading } = useNotificationChannels();
  const toggle = useToggleNotificationChannel();
  const channel = channels.find((item) => item.channel === type);

  return { channel, isLoading, toggle };
}