import type { CurrentProtocol, GameStatus, ProtocolId } from '../types/game';

export function getProtocolStatus(protocol: ProtocolId): GameStatus {
  if (protocol === 'DEFRAGMENTATION') return 'DEFRAGMENTATION';
  if (protocol === 'TASK_MANAGER') return 'TASK_MANAGER';
  return 'NETWORK_BREACH';
}

export function getProtocolIndex(protocol: ProtocolId): CurrentProtocol {
  if (protocol === 'DEFRAGMENTATION') return 0;
  if (protocol === 'TASK_MANAGER') return 1;
  return 2;
}

export function getNextStatus(protocol: ProtocolId): GameStatus {
  if (protocol === 'DEFRAGMENTATION') return 'TASK_MANAGER';
  if (protocol === 'TASK_MANAGER') return 'NETWORK_BREACH';
  return 'EXTRACTION';
}

export function canTransition(from: GameStatus, to: GameStatus): boolean {
  const allowed: Record<GameStatus, GameStatus[]> = {
    MENU: ['INTRODUCTION'],
    INTRODUCTION: ['DEFRAGMENTATION'],
    DEFRAGMENTATION: ['TASK_MANAGER', 'GAME_OVER'],
    TASK_MANAGER: ['NETWORK_BREACH', 'GAME_OVER'],
    NETWORK_BREACH: ['EXTRACTION', 'GAME_OVER'],
    EXTRACTION: ['VICTORY', 'GAME_OVER'],
    VICTORY: ['MENU', 'INTRODUCTION'],
    GAME_OVER: ['MENU', 'INTRODUCTION'],
  };
  return allowed[from].includes(to);
}
