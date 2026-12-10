import { useEffect, useState } from 'react';

export function useSlowIndicator(active: boolean, delay = 3000) {
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(() => setIsSlow(true), delay);
    return () => {
      clearTimeout(timer);
      setIsSlow(false);
    };
  }, [active, delay]);

  return active && isSlow;
}