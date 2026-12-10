import { beforeEach, describe, expect, it } from 'vitest';
import { NETWORK_MAPS } from '../../src/puzzles/network-breach/maps';
import { findSafeRoute, NetworkBreachSession } from '../../src/puzzles/network-breach/networkRules';
import { useGameStore } from '../../src/store/gameStore';

describe('fluxo completo da partida', () => {
  beforeEach(() => useGameStore.getState().restart());

  it('percorre protocolos, conclui os mapas reais, extracao e vitoria', () => {
    useGameStore.getState().startGame();
    expect(useGameStore.getState().status).toBe('INTRODUCTION');

    useGameStore.getState().startProtocol('DEFRAGMENTATION');
    expect(useGameStore.getState().status).toBe('DEFRAGMENTATION');
    useGameStore.getState().completeProtocol('DEFRAGMENTATION');
    expect(useGameStore.getState().status).toBe('TASK_MANAGER');

    useGameStore.getState().completeProtocol('TASK_MANAGER');
    expect(useGameStore.getState().status).toBe('NETWORK_BREACH');

    const networkSession = new NetworkBreachSession(NETWORK_MAPS);
    for (const map of NETWORK_MAPS) {
      expect(networkSession.startMap()).toBe(true);
      const route = findSafeRoute(map);
      expect(route).not.toBeNull();
      let completed = false;
      for (const nodeId of route!.slice(1)) {
        const outcome = networkSession.selectNode(nodeId);
        completed = outcome?.protocolCompleted ?? completed;
      }
      if (completed) useGameStore.getState().completeProtocol('NETWORK_BREACH');
    }
    expect(useGameStore.getState().status).toBe('EXTRACTION');

    useGameStore.getState().addElapsedSeconds(360);
    useGameStore.getState().goToVictory();

    const state = useGameStore.getState();
    expect(state.status).toBe('VICTORY');
    expect(state.integrity).toBeGreaterThan(0);
    expect(state.elapsedSeconds).toBe(360);
  });

  it('impede transicao direta de menu para protocolo', () => {
    useGameStore.getState().startProtocol('DEFRAGMENTATION');
    expect(useGameStore.getState().status).toBe('MENU');
  });

  it('retorna ao menu e reinicia todos os estados', () => {
    useGameStore.getState().startGame();
    useGameStore.getState().applyDamage(35);
    useGameStore.getState().returnToMenu();

    const state = useGameStore.getState();
    expect(state.status).toBe('MENU');
    expect(state.integrity).toBe(100);
    expect(state.completedProtocols).toEqual([]);
  });
});
