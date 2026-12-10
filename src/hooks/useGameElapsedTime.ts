import { useEffect, useState } from 'react';
import { GameElapsedClock } from '../utils/gameElapsedClock';
import { useGameStore } from '../store/gameStore';

export function useGameElapsedTime(): void {
  const [clock] = useState(() => new GameElapsedClock());
  const status = useGameStore((state) => state.status);
  const isPaused = useGameStore((state) => state.isPaused);
  const addElapsedSeconds = useGameStore((state) => state.addElapsedSeconds);

  useEffect(() => {
    const commit = (now: number) => {
      if (useGameStore.getState().status === 'MENU') {
        clock.reset();
        return;
      }
      const elapsedSeconds = clock.pause(now);
      if (elapsedSeconds > 0) addElapsedSeconds(elapsedSeconds);
    };

    if (status === 'MENU') {
      clock.reset();
      return;
    }
    if (status === 'VICTORY' || status === 'GAME_OVER' || isPaused) {
      commit(performance.now());
      return;
    }

    clock.start(performance.now());
    const intervalId = window.setInterval(() => {
      const currentStatus = useGameStore.getState().status;
      if (currentStatus === 'MENU' || currentStatus === 'VICTORY' || currentStatus === 'GAME_OVER') {
        return;
      }
      const elapsedSeconds = clock.advance(performance.now());
      if (elapsedSeconds > 0) addElapsedSeconds(elapsedSeconds);
    }, 250);

    return () => {
      window.clearInterval(intervalId);
      commit(performance.now());
    };
  }, [addElapsedSeconds, clock, isPaused, status]);
}
