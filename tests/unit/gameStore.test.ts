import { beforeEach, describe, expect, it } from 'vitest';
import { useGameStore } from '../../src/store/gameStore';
import { canTransition, getNextStatus } from '../../src/utils/gameTransitions';

describe('game store', () => {
  beforeEach(() => useGameStore.getState().restart());

  it('inicia e pausa uma partida', () => {
    useGameStore.getState().startGame();
    useGameStore.getState().addElapsedSeconds(20);
    expect(useGameStore.getState().status).toBe('INTRODUCTION');
    useGameStore.getState().pause();
    useGameStore.getState().pause();
    expect(useGameStore.getState().isPaused).toBe(true);
    expect(useGameStore.getState().elapsedSeconds).toBe(20);
    useGameStore.getState().resume();
    useGameStore.getState().resume();
    expect(useGameStore.getState().isPaused).toBe(false);
  });

  it('ignora a tentativa de pausar no menu', () => {
    useGameStore.getState().pause();
    expect(useGameStore.getState().isPaused).toBe(false);
  });

  it('limita integridade e entra em derrota ao chegar a zero', () => {
    useGameStore.getState().startGame();
    useGameStore.getState().startProtocol('DEFRAGMENTATION');
    useGameStore.getState().applyDamage(150);
    const state = useGameStore.getState();
    expect(state.integrity).toBe(0);
    expect(state.corruption).toBe(100);
    expect(state.status).toBe('GAME_OVER');
  });

  it('conclui protocolos uma única vez e recupera no máximo 15 pontos', () => {
    useGameStore.getState().startGame();
    useGameStore.getState().startProtocol('DEFRAGMENTATION');
    useGameStore.getState().recoverIntegrity(10);
    useGameStore.getState().completeProtocol('DEFRAGMENTATION');
    useGameStore.getState().completeProtocol('DEFRAGMENTATION');

    const state = useGameStore.getState();
    expect(state.completedProtocols).toEqual(['DEFRAGMENTATION']);
    expect(state.integrity).toBe(100);
    expect(state.status).toBe('TASK_MANAGER');
  });

  it('impede conclusao apos penalidade fatal', () => {
    const store = useGameStore.getState();
    store.startGame();
    store.startProtocol('DEFRAGMENTATION');
    store.applyDamage(100);

    useGameStore.getState().completeProtocol('DEFRAGMENTATION');
    const state = useGameStore.getState();
    expect(state.status).toBe('GAME_OVER');
    expect(state.integrity).toBe(0);
    expect(state.completedProtocols).not.toContain('DEFRAGMENTATION');
  });

  it('reinicia todos os estados compartilhados', () => {
    useGameStore.getState().applyDamage(40);
    useGameStore.getState().pause();
    useGameStore.getState().addElapsedSeconds(50);
    useGameStore.getState().restart();

    const state = useGameStore.getState();
    expect(state.status).toBe('MENU');
    expect(state.integrity).toBe(100);
    expect(state.corruption).toBe(0);
    expect(state.isPaused).toBe(false);
    expect(state.completedProtocols).toEqual([]);
    expect(state.elapsedSeconds).toBe(0);
    expect(state.narrativeEvent).toBeNull();
    expect(state.narrativeHistory).toEqual([]);
  });

  it('valida transições sequenciais e impede vitória indevida', () => {
    expect(canTransition('MENU', 'INTRODUCTION')).toBe(true);
    expect(canTransition('MENU', 'VICTORY')).toBe(false);
    expect(getNextStatus('DEFRAGMENTATION')).toBe('TASK_MANAGER');
    expect(getNextStatus('TASK_MANAGER')).toBe('NETWORK_BREACH');
    expect(getNextStatus('NETWORK_BREACH')).toBe('EXTRACTION');
  });
});
