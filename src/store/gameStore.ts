import { create } from 'zustand';
import { BALANCE } from '../config/balance';
import type { CurrentProtocol, GameStatus, ProtocolId } from '../types/game';
import { applyDamage, applyRecovery, calculateCorruption } from '../utils/integrity';
import {
  canTransition,
  getNextStatus,
  getProtocolIndex,
  getProtocolStatus,
} from '../utils/gameTransitions';

interface GameStore {
  status: GameStatus;
  isPaused: boolean;
  integrity: number;
  corruption: number;
  currentProtocol: CurrentProtocol;
  completedProtocols: ProtocolId[];
  elapsedSeconds: number;
  startGame: () => void;
  startIntroduction: () => void;
  startProtocol: (protocol: ProtocolId) => void;
  completeProtocol: (protocol: ProtocolId) => void;
  applyDamage: (amount: number) => void;
  recoverIntegrity: (amount: number) => void;
  pause: () => void;
  resume: () => void;
  restart: () => void;
  returnToMenu: () => void;
  goToVictory: () => void;
  goToGameOver: () => void;
  addElapsedSeconds: (seconds: number) => void;
}

const initialState = {
  status: 'MENU' as GameStatus,
  isPaused: false,
  integrity: BALANCE.initialIntegrity,
  corruption: 0,
  currentProtocol: null as CurrentProtocol,
  completedProtocols: [] as ProtocolId[],
  elapsedSeconds: 0,
};

const PAUSABLE_STATUSES: readonly GameStatus[] = [
  'INTRODUCTION',
  'DEFRAGMENTATION',
  'TASK_MANAGER',
  'NETWORK_BREACH',
  'EXTRACTION',
];

export const useGameStore = create<GameStore>((set) => ({
  ...initialState,
  startGame: () =>
    set((state) => ({
      status: state.status === 'MENU' ? 'INTRODUCTION' : state.status,
      isPaused: false,
    })),
  startIntroduction: () =>
    set({ status: 'INTRODUCTION', isPaused: false }),
  startProtocol: (protocol) =>
    set((state) => {
      const nextStatus = getProtocolStatus(protocol);
      if (!canTransition(state.status, nextStatus)) return state;
      return {
        status: nextStatus,
        currentProtocol: getProtocolIndex(protocol),
        isPaused: false,
      };
    }),
  completeProtocol: (protocol) =>
    set((state) => {
      if (state.completedProtocols.includes(protocol)) return state;
      if (state.status !== getProtocolStatus(protocol) || state.integrity <= 0) return state;
      const integrity = applyRecovery(state.integrity, BALANCE.protocolRecovery);
      return {
        integrity,
        corruption: calculateCorruption(integrity),
        completedProtocols: [...state.completedProtocols, protocol],
        status: getNextStatus(protocol),
        currentProtocol: getProtocolIndex(protocol),
      };
    }),
  applyDamage: (amount) =>
    set((state) => {
      if (state.status === 'GAME_OVER' || state.status === 'VICTORY') return state;
      const integrity = applyDamage(state.integrity, amount);
      if (integrity === 0) {
        return {
          integrity,
          corruption: 100,
          status: 'GAME_OVER',
          isPaused: false,
        };
      }
      return { integrity, corruption: calculateCorruption(integrity) };
    }),
  recoverIntegrity: (amount) =>
    set((state) => {
      if (state.status === 'GAME_OVER' || state.status === 'VICTORY') return state;
      const integrity = applyRecovery(state.integrity, amount);
      return { integrity, corruption: calculateCorruption(integrity) };
    }),
  pause: () =>
    set((state) => {
      if (state.isPaused || !PAUSABLE_STATUSES.includes(state.status)) return state;
      return { ...state, isPaused: true };
    }),
  resume: () =>
    set((state) => (state.isPaused ? { ...state, isPaused: false } : state)),
  restart: () => set(initialState),
  returnToMenu: () =>
    set({
      ...initialState,
      status: 'MENU',
    }),
  goToVictory: () =>
    set((state) => {
      if (state.status === 'VICTORY' || state.status === 'GAME_OVER') return state;
      if (state.integrity <= 0) return state;
      if (!canTransition(state.status, 'VICTORY')) return state;
      return { status: 'VICTORY', isPaused: false };
    }),
  goToGameOver: () =>
    set((state) => {
      if (state.status === 'VICTORY' || state.status === 'GAME_OVER') return state;
      if (
        state.status === 'MENU'
        || state.status === 'INTRODUCTION'
      ) return state;
      return { integrity: 0, corruption: 100, status: 'GAME_OVER', isPaused: false };
    }),
  addElapsedSeconds: (seconds) =>
    set((state) => ({
      elapsedSeconds: Math.max(
        0,
        state.elapsedSeconds + (Number.isFinite(seconds) ? Math.max(0, Math.round(seconds)) : 0),
      ),
    })),
}));
