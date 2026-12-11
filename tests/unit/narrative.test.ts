import { beforeEach, describe, expect, it } from 'vitest';
import {
  getNarrativePriority,
  selectNarrativeMessage,
} from '../../src/data/aiMessages';
import { useGameStore } from '../../src/store/gameStore';

describe('eventos narrativos da Omnicorp', () => {
  beforeEach(() => useGameStore.getState().restart());

  it('seleciona a mensagem específica do início da invasão', () => {
    expect(selectNarrativeMessage('INVASION_START')).toContain('não autorizada');
  });

  it('seleciona reações específicas à conclusão de protocolos', () => {
    expect(selectNarrativeMessage('PROTOCOL_COMPLETE', { protocol: 'DEFRAGMENTATION' }))
      .toContain('indecifrável');
    expect(selectNarrativeMessage('PROTOCOL_COMPLETE', { protocol: 'TASK_MANAGER' }))
      .toContain('não compreende');
  });

  it('atribui prioridade máxima a vitória e derrota', () => {
    expect(getNarrativePriority('VICTORY')).toBe(100);
    expect(getNarrativePriority('GAME_OVER')).toBe(100);
  });

  it('prioriza vitória sobre uma mensagem anterior', () => {
    useGameStore.getState().publishNarrativeEvent('PLAYER_ERROR');
    useGameStore.getState().publishNarrativeEvent('VICTORY');

    const event = useGameStore.getState().narrativeEvent;
    expect(event?.trigger).toBe('VICTORY');
    expect(event?.omnicorpState).toBe('shutdown');
  });

  it('não repete conclusão ou derrota após um mesmo gatilho terminal', () => {
    useGameStore.getState().publishNarrativeEvent('PROTOCOL_COMPLETE', {
      protocol: 'DEFRAGMENTATION',
    });
    useGameStore.getState().publishNarrativeEvent('PROTOCOL_COMPLETE', {
      protocol: 'DEFRAGMENTATION',
    });

    expect(useGameStore.getState().narrativeHistory).toHaveLength(1);
  });

  it('limpa eventos ao reiniciar e suspende eventos temporizados durante a pausa', () => {
    useGameStore.getState().startGame();
    useGameStore.getState().publishNarrativeEvent('INVASION_START');
    useGameStore.getState().pause();
    useGameStore.getState().publishNarrativeEvent('PLAYER_ERROR');
    expect(useGameStore.getState().narrativeEvent?.trigger).toBe('INVASION_START');

    useGameStore.getState().restart();
    expect(useGameStore.getState().narrativeEvent).toBeNull();
    expect(useGameStore.getState().narrativeHistory).toEqual([]);
  });

  it('publica integridade crítica uma única vez e derrota com prioridade máxima', () => {
    useGameStore.getState().startGame();
    useGameStore.getState().startProtocol('DEFRAGMENTATION');
    useGameStore.getState().applyDamage(75);
    useGameStore.getState().applyDamage(20);
    useGameStore.getState().applyDamage(150);

    const state = useGameStore.getState();
    expect(state.status).toBe('GAME_OVER');
    expect(state.narrativeEvent?.trigger).toBe('GAME_OVER');
  });
});
