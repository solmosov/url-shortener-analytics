import { notificationsApi } from '@/features/notifications/api/notifications';
import { getSupportedMessaging } from '@/lib/firebase';
import { deleteToken, getToken, onMessage } from 'firebase/messaging';
import { useEffect, useState } from 'react';
import { notificationDevicesApi } from '../api/notificationDevices';

const SW_PATH = '/firebase-messaging-sw.js';

const registerServiceWorker = async () => {
  const registration = await navigator.serviceWorker.register(SW_PATH);
  await navigator.serviceWorker.ready;
  return registration;
};

export function usePushSubscription() {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const subscribe = async () => {
    setIsPending(true);
    setError(null);
    try {
      const messaging = await getSupportedMessaging();
      if (!messaging) throw new Error('Push notifications are not supported in this browser.');

      const registration = await registerServiceWorker();
      const token = await getToken(messaging, {
        vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY,
        serviceWorkerRegistration: registration,
      });
      if (!token) throw new Error('Could not get a push token.');

      await notificationDevicesApi.registerPushToken(token);
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not enable push notifications.');
      return false;
    } finally {
      setIsPending(false);
    }
  };

  const unsubscribe = async () => {
    setIsPending(true);
    setError(null);
    try {
      const messaging = await getSupportedMessaging();
      if (!messaging) return;

      const registration = await navigator.serviceWorker.getRegistration(SW_PATH);
      if (registration) {
        const token = await getToken(messaging, {
          vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY,
          serviceWorkerRegistration: registration,
        });
        if (token) await notificationsApi.unregisterPushToken(token);
      }
      await deleteToken(messaging);
    } catch {
      return;
    } finally {
      setIsPending(false);
    }
  };

  return { subscribe, unsubscribe, isPending, error };
}

export function useForegroundPush(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    let stopListening: (() => void) | undefined;

    getSupportedMessaging().then((messaging) => {
      if (!messaging || cancelled) return;
      stopListening = onMessage(messaging, (payload) => {
        const title = payload.notification?.title;
        if (title) new Notification(title, { body: payload.notification?.body });
      });
    });

    return () => {
      cancelled = true;
      stopListening?.();
    };
  }, [enabled]);
}