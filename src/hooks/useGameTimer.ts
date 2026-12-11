import { useEffect, useRef, useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { MonotonicCountdown } from '../utils/monotonicCountdown';

interface UseGameTimerOptions {
  durationSeconds: number;
  isStarted: boolean;
  isPaused: boolean;
  onExpire: () => void;
  resetKey?: string | number;
}

export function useGameTimer({
  durationSeconds,
  isStarted,
  isPaused,
  onExpire,
  resetKey,
}: UseGameTimerOptions): number {
  const safeDuration = Math.max(0, Math.ceil(durationSeconds));
  const [display, setDisplay] = useState({
    resetKey,
    durationSeconds: safeDuration,
    remainingSeconds: safeDuration,
  });
  const [countdown] = useState(() => new MonotonicCountdown());
  const sessionWasStarted = useRef(false);

  useEffect(() => {
    countdown.reset(safeDuration);
  }, [countdown, safeDuration, resetKey]);

  useEffect(() => {
    if (isStarted && !sessionWasStarted.current) {
      countdown.reset(safeDuration);
      sessionWasStarted.current = true;
    }
    if (!isStarted) {
      sessionWasStarted.current = false;
    }
  }, [countdown, isStarted, safeDuration]);

  useEffect(() => {
    if (!isStarted) return undefined;
    if (isPaused) {
      countdown.pause(performance.now());
      return undefined;
    }
    if (countdown.isExpired) return undefined;
    countdown.start(performance.now());

    const intervalId = window.setInterval(() => {
      if (useGameStore.getState().isPaused) return;
      const tick = countdown.tick(performance.now());
      setDisplay({ resetKey, durationSeconds: safeDuration, remainingSeconds: tick.remainingSeconds });
      if (tick.expired) {
        window.clearInterval(intervalId);
        onExpire();
      }
    }, 100);

    return () => window.clearInterval(intervalId);
  }, [countdown, durationSeconds, isStarted, isPaused, onExpire, resetKey, safeDuration]);

  const remainingSeconds = display.resetKey === resetKey
    && display.durationSeconds === safeDuration
    ? display.remainingSeconds
    : safeDuration;
  return remainingSeconds;
}
