import { useCallback, useEffect, useState } from 'react';

export type BrowserPermission = NotificationPermission | 'unsupported';

function read(): BrowserPermission {
  return typeof Notification === 'undefined' ? 'unsupported' : Notification.permission;
}

export function useBrowserPermission() {
  const [permission, setPermission] = useState<BrowserPermission>(read);

  useEffect(() => {
    if (typeof navigator === 'undefined' || !navigator.permissions) return;
    let active = true;
    let status: PermissionStatus | undefined;
    const sync = () => setPermission(read());

    navigator.permissions
      .query({ name: 'notifications' })
      .then((result) => {
        if (!active) return;
        status = result;
        result.addEventListener('change', sync);
      })
      .catch(() => { });

    return () => {
      active = false;
      status?.removeEventListener('change', sync);
    };
  }, []);

  const request = useCallback(async (): Promise<BrowserPermission> => {
    if (typeof Notification === 'undefined') return 'unsupported';
    const result = await Notification.requestPermission();
    setPermission(result);
    return result;
  }, []);

  return { permission, request };
}