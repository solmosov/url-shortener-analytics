import useAuth from '@/features/auth/hooks/useAuth';
import { useMutation } from '@tanstack/react-query';
import { notificationsApi } from '../api/notifications';

export function useTelegramLinkMutation() {
  const { user } = useAuth();

  return useMutation({
    mutationFn: () => notificationsApi.createTelegramLink(user?.id ?? ''),
  });
}

export function useTelegramVerifyMutation() {
  const { user } = useAuth();

  return useMutation({
    mutationFn: (code: string) => notificationsApi.verifyTelegram(user?.id ?? '', code),
  });
}