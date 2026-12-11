import { create } from 'zustand';
import { BALANCE } from '../config/balance';
import type { CurrentProtocol, GameStatus, ProtocolId } from '../types/game';
import { applyDamage, applyRecovery, calculateCorruption } from '../utils/integrity';
import {
  getNarrativePriority,
  selectNarrativeMessage,
} from '../data/aiMessages';
import type {
  NarrativeContext,
  NarrativeEvent,
  NarrativeTrigger,
} from '../types/narrative';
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
  narrativeEvent: NarrativeEvent | null;
  narrativeHistory: NarrativeEvent[];
  publishNarrativeEvent: (trigger: NarrativeTrigger, context?: NarrativeContext) => void;
  clearNarrativeEvent: () => void;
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
  narrativeEvent: null as NarrativeEvent | null,
  narrativeHistory: [] as NarrativeEvent[],
};

let narrativeSequence = 0;
const terminalNarrativeKeys = new Set<string>();

function resetNarrativeState() {
  narrativeSequence = 0;
  terminalNarrativeKeys.clear();
}

const PAUSABLE_STATUSES: readonly GameStatus[] = [
  'INTRODUCTION',
  'DEFRAGMENTATION',
  'TASK_MANAGER',
  'NETWORK_BREACH',
  'EXTRACTION',
];

export const useGameStore = create<GameStore>((set, get) => ({
  ...initialState,
  publishNarrativeEvent: (trigger, context = {}) => {
    const state = get();
    if (state.isPaused && trigger !== 'VICTORY' && trigger !== 'GAME_OVER') return;

    const key = `${trigger}:${context.protocol ?? ''}:${context.source ?? ''}`;
    if (
      ['PROTOCOL_COMPLETE', 'EXTRACTION', 'VICTORY', 'GAME_OVER'].includes(trigger)
      && terminalNarrativeKeys.has(key)
    ) return;
    if (
      trigger === 'CRITICAL_INTEGRITY'
      && terminalNarrativeKeys.has('CRITICAL_INTEGRITY')
    ) return;

    const priority = getNarrativePriority(trigger);
    if (state.narrativeEvent && state.narrativeEvent.priority > priority) return;

    if (
      ['PROTOCOL_COMPLETE', 'EXTRACTION', 'VICTORY', 'GAME_OVER'].includes(trigger)
      || trigger === 'CRITICAL_INTEGRITY'
    ) {
      terminalNarrativeKeys.add(
        trigger === 'CRITICAL_INTEGRITY' ? trigger : key,
      );
    }

    const omnicorpState =
      trigger === 'VICTORY' || trigger === 'EXTRACTION'
        ? 'shutdown'
        : trigger === 'PLAYER_ERROR'
          || trigger === 'INTEGRITY_DAMAGE'
          || trigger === 'CRITICAL_INTEGRITY'
          || trigger === 'GAME_OVER'
          ? 'attack'
          : trigger === 'PROTOCOL_COMPLETE'
            || trigger === 'CORRUPTION_INCREASE'
            ? 'alert'
            : 'idle';

    const event: NarrativeEvent = {
      id: ++narrativeSequence,
      trigger,
      speaker: 'omnicorp',
      omnicorpState,
      kaiState: trigger === 'PROTOCOL_COMPLETE' || trigger === 'PLAYER_SUCCESS'
        ? 'scanner'
        : 'idle',
      message: selectNarrativeMessage(trigger, context, state.narrativeEvent?.message),
      priority,
    };

    set((current) => ({
      narrativeEvent: event,
      narrativeHistory: [...current.narrativeHistory.slice(-7), event],
    }));
  },
  clearNarrativeEvent: () =>
    set({ narrativeEvent: null }),
  startGame: () => {
    const wasInMenu = get().status === 'MENU';
    set((state) => ({
      status: state.status === 'MENU' ? 'INTRODUCTION' : state.status,
      isPaused: false,
    }));
    if (wasInMenu) get().publishNarrativeEvent('INVASION_START');
  },
  startIntroduction: () =>
    set({ status: 'INTRODUCTION', isPaused: false }),
  startProtocol: (protocol) => {
    const previousStatus = get().status;
    set((state) => {
      const nextStatus = getProtocolStatus(protocol);
      if (!canTransition(state.status, nextStatus)) return state;
      return {
        status: nextStatus,
        currentProtocol: getProtocolIndex(protocol),
        isPaused: false,
      };
    });
    if (
      get().status === getProtocolStatus(protocol)
      && previousStatus !== get().status
    ) {
      get().publishNarrativeEvent('PROTOCOL_START', { protocol });
    }
  },
  completeProtocol: (protocol) => {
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
    });
    const state = get();
    if (state.completedProtocols.includes(protocol)) {
      get().publishNarrativeEvent('PROTOCOL_COMPLETE', { protocol });
      if (get().status === 'EXTRACTION') {
        get().publishNarrativeEvent('EXTRACTION', { protocol });
      }
    }
  },
  applyDamage: (amount) => {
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
    });
    const state = get();
    if (state.status === 'GAME_OVER') {
      get().publishNarrativeEvent('GAME_OVER', {
        integrity: state.integrity,
        corruption: state.corruption,
      });
    } else {
      get().publishNarrativeEvent('INTEGRITY_DAMAGE', {
        integrity: state.integrity,
        corruption: state.corruption,
      });
      if (state.integrity <= 30) {
        get().publishNarrativeEvent('CRITICAL_INTEGRITY', {
          integrity: state.integrity,
          corruption: state.corruption,
        });
      }
    }
  },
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
  restart: () => {
    resetNarrativeState();
    set(initialState);
  },
  returnToMenu: () => {
    resetNarrativeState();
    set({
      ...initialState,
      status: 'MENU',
    });
  },
  goToVictory: () => {
    set((state) => {
      if (state.status === 'VICTORY' || state.status === 'GAME_OVER') return state;
      if (state.integrity <= 0) return state;
      if (!canTransition(state.status, 'VICTORY')) return state;
      return { status: 'VICTORY', isPaused: false };
    });
    if (get().status === 'VICTORY') {
      get().publishNarrativeEvent('VICTORY', {
        integrity: get().integrity,
        corruption: get().corruption,
      });
    }
  },
  goToGameOver: () => {
    set((state) => {
      if (state.status === 'VICTORY' || state.status === 'GAME_OVER') return state;
      if (
        state.status === 'MENU'
        || state.status === 'INTRODUCTION'
      ) return state;
      return { integrity: 0, corruption: 100, status: 'GAME_OVER', isPaused: false };
    });
    if (get().status === 'GAME_OVER') {
      get().publishNarrativeEvent('GAME_OVER', {
        integrity: 0,
        corruption: 100,
      });
    }
  },
  addElapsedSeconds: (seconds) =>
    set((state) => ({
      elapsedSeconds: Math.max(
        0,
        state.elapsedSeconds + (Number.isFinite(seconds) ? Math.max(0, Math.round(seconds)) : 0),
      ),
    })),
}));
