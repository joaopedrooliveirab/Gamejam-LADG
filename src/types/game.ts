export type GameStatus =
  | 'MENU'
  | 'INTRODUCTION'
  | 'DEFRAGMENTATION'
  | 'TASK_MANAGER'
  | 'NETWORK_BREACH'
  | 'EXTRACTION'
  | 'VICTORY'
  | 'GAME_OVER';

export type ProtocolId = 'DEFRAGMENTATION' | 'TASK_MANAGER' | 'NETWORK_BREACH';
export type ProtocolPhase = 'READY' | 'RUNNING' | 'COMPLETED' | 'FAILED';

export interface ProtocolState {
  id: ProtocolId;
  phase: ProtocolPhase;
  instructions: string;
  started: boolean;
  remainingSeconds: number;
}

export type CurrentProtocol = 0 | 1 | 2 | null;

