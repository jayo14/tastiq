import { useCallback, useEffect, useRef, useState } from 'react';

/** Models a short network mutation while real auth services are unavailable. */
export function useMockSubmit(delay = 700) {
  const [isLoading, setIsLoading] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const submit = useCallback((onComplete: () => void) => {
    if (isLoading) return;
    setIsLoading(true);
    timer.current = setTimeout(() => {
      setIsLoading(false);
      onComplete();
    }, delay);
  }, [delay, isLoading]);

  return { isLoading, submit };
}
