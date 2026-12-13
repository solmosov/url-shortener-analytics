import { getSupportedMessaging } from '@/lib/firebase';
import { useMutation } from '@tanstack/react-query';
import { deleteToken, getToken, onMessage, type Messaging } from 'firebase/messaging';
import { useEffect } from 'react';
import { notificationDevicesApi } from '../api/notificationDevices';

const SW_PATH = '/firebase-messaging-sw.js';

const registerServiceWorker = async () => {
  const registration = await navigator.serviceWorker.register(SW_PATH);
  await navigator.serviceWorker.ready;
  return registration;
};

const getPushToken = (messaging: Messaging, registration: ServiceWorkerRegistration) =>
  getToken(messaging, {
    vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY,
    serviceWorkerRegistration: registration,
  });

const enablePush = async () => {
  const messaging = await getSupportedMessaging();
  if (!messaging) throw new Error('Push notifications are not supported in this browser.');

  const registration = await registerServiceWorker();
  const token = await getPushToken(messaging, registration);
  if (!token) throw new Error('Could not get a push token.');

  await notificationDevicesApi.registerPushToken(token);
};

const disablePush = async () => {
  const messaging = await getSupportedMessaging();
  if (!messaging) return;

  const registration = await navigator.serviceWorker.getRegistration(SW_PATH);
  if (registration) {
    const token = await getPushToken(messaging, registration);
    if (token) await notificationDevicesApi.unregisterPushToken(token);
  }
  await deleteToken(messaging);
};

export function usePushSubscription() {
  const subscribeMutation = useMutation({ mutationFn: enablePush });
  const unsubscribeMutation = useMutation({ mutationFn: disablePush });

  const subscribe = async () => {
    try {
      await subscribeMutation.mutateAsync();
      return true;
    } catch {
      return false;
    }
  };

  const unsubscribe = async () => {
    subscribeMutation.reset();
    try {
      await unsubscribeMutation.mutateAsync();
    } catch {
      return;
    }
  };

  return {
    subscribe,
    unsubscribe,
    isPending: subscribeMutation.isPending || unsubscribeMutation.isPending,
    error: subscribeMutation.error?.message ?? null,
  };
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