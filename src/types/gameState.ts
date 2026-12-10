import type { CurrentProtocol, GameStatus } from './game';

export interface GameStateSnapshot {
  status: GameStatus;
  isPaused: boolean;
  integrity: number;
  corruption: number;
  currentProtocol: CurrentProtocol;
  completedProtocols: string[];
  elapsedSeconds: number;
}
