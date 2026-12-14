import { getSupportedMessaging } from '@/lib/firebase';
import { useQueryClient } from '@tanstack/react-query';
import { onMessage } from 'firebase/messaging';
import { useEffect } from 'react';
import { notificationKeys } from '../api/notification';

export function useNotificationSync() {
  const queryClient = useQueryClient();

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;

    const refresh = () => {
      queryClient.invalidateQueries({ queryKey: notificationKeys.all });
    };

    const handleWorkerMessage = (event: MessageEvent) => {
      if (event.data?.type === 'NEW_NOTIFICATION') refresh();
    };

    getSupportedMessaging().then((messaging) => {
      if (active && messaging) unsubscribe = onMessage(messaging, refresh);
    });

    navigator.serviceWorker?.addEventListener('message', handleWorkerMessage);

    return () => {
      active = false;
      unsubscribe?.();
      navigator.serviceWorker?.removeEventListener('message', handleWorkerMessage);
    };
  }, [queryClient]);
}