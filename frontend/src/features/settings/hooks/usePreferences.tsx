import { useCallback, useState } from 'react';

export type Preferences = {
  defaultExpiryDays: number;
  notifyExpiring: boolean;
  weeklySummary: boolean;
};

const STORAGE_KEY = 'preferences';

const defaults: Preferences = {
  defaultExpiryDays: 0,
  notifyExpiring: true,
  weeklySummary: false,
};

function read(): Preferences {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
  } catch {
    return defaults;
  }
}

export function usePreferences() {
  const [preferences, setPreferences] = useState<Preferences>(read);

  const update = useCallback(<K extends keyof Preferences>(key: K, value: Preferences[K]) => {
    setPreferences((current) => {
      const next = { ...current, [key]: value };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return { preferences, update };
}