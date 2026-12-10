import { beforeEach, describe, expect, it } from 'vitest';
import { useGameStore } from '../../src/store/gameStore';
import { GameElapsedClock } from '../../src/utils/gameElapsedClock';

describe('resultados da partida', () => {
  beforeEach(() => useGameStore.getState().restart());

  it('entra em derrota ao atingir integridade zero', () => {
    useGameStore.getState().startGame();
    useGameStore.getState().startProtocol('DEFRAGMENTATION');
    useGameStore.getState().applyDamage(100);

    const state = useGameStore.getState();
    expect(state.integrity).toBe(0);
    expect(state.corruption).toBe(100);
    expect(state.status).toBe('GAME_OVER');
  });

  it('reinicia integridade, progresso e tempo apos derrota', () => {
    useGameStore.getState().goToGameOver();
    useGameStore.getState().addElapsedSeconds(120);
    useGameStore.getState().restart();

    const state = useGameStore.getState();
    expect(state.status).toBe('MENU');
    expect(state.integrity).toBe(100);
    expect(state.corruption).toBe(0);
    expect(state.elapsedSeconds).toBe(0);
    expect(state.completedProtocols).toEqual([]);
  });

  it('so permite vitoria em extracao com integridade positiva', () => {
    useGameStore.getState().startGame();
    useGameStore.getState().startProtocol('DEFRAGMENTATION');
    useGameStore.getState().completeProtocol('DEFRAGMENTATION');
    useGameStore.getState().completeProtocol('TASK_MANAGER');
    useGameStore.getState().completeProtocol('NETWORK_BREACH');

    useGameStore.getState().goToVictory();
    expect(useGameStore.getState().status).toBe('VICTORY');
  });

  it('acumula tempo ativo entre protocolos e o preserva na tela de vitoria', () => {
    const store = useGameStore.getState();
    store.startGame();
    store.startProtocol('DEFRAGMENTATION');

    const clock = new GameElapsedClock();
    clock.start(1_000);
    useGameStore.getState().addElapsedSeconds(clock.advance(4_500));
    useGameStore.getState().pause();
    useGameStore.getState().addElapsedSeconds(clock.pause(5_000));
    useGameStore.getState().resume();

    clock.start(10_000);
    useGameStore.getState().addElapsedSeconds(clock.advance(18_500));
    useGameStore.getState().addElapsedSeconds(clock.pause(19_000));

    useGameStore.getState().completeProtocol('DEFRAGMENTATION');
    useGameStore.getState().completeProtocol('TASK_MANAGER');
    useGameStore.getState().completeProtocol('NETWORK_BREACH');
    useGameStore.getState().goToVictory();

    expect(useGameStore.getState().status).toBe('VICTORY');
    expect(useGameStore.getState().elapsedSeconds).toBe(13);
  });

  it('impede chamadas repetidas de resultado', () => {
    useGameStore.getState().startGame();
    useGameStore.getState().goToVictory();
    useGameStore.getState().goToGameOver();

    expect(useGameStore.getState().status).toBe('INTRODUCTION');
  });
});
