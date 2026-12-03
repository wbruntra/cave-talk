import { useLayoutEffect, useState } from "preact/hooks";

/** Milliseconds left in a round. Does nothing while inactive or when secs is 0 (no timer). */
export function useCountdown(active: boolean, secs: number, onExpire: () => void): number {
  const [msLeft, setMsLeft] = useState(secs * 1000);

  useLayoutEffect(() => {
    if (!active || !secs) return;
    const endAt = Date.now() + secs * 1000;
    setMsLeft(secs * 1000);
    const id = setInterval(() => {
      const ms = endAt - Date.now();
      if (ms > 0) {
        setMsLeft(ms);
        return;
      }
      clearInterval(id);
      onExpire();
    }, 100);
    return () => clearInterval(id);
  }, [active, secs]);

  return msLeft;
}
