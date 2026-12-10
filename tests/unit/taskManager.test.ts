import { beforeEach, describe, expect, it } from 'vitest';
import { BALANCE } from '../../src/config/balance';
import { useGameStore } from '../../src/store/gameStore';
import {
  MAX_ACTIVE_PROCESSES,
  ProcessManagerSession,
  processGate,
} from '../../src/puzzles/task-manager/processRules';

describe('integracao fundamental do gerenciador', () => {
  beforeEach(() => useGameStore.getState().restart());

  it('exige inicio pela transicao da partida', () => {
    useGameStore.getState().startGame();
    useGameStore.getState().startProtocol('TASK_MANAGER');
    expect(useGameStore.getState().status).toBe('INTRODUCTION');
  });

  it('aplica dano de timeout de 15 pela store', () => {
    useGameStore.getState().startGame();
    useGameStore.getState().startProtocol('DEFRAGMENTATION');
    useGameStore.getState().completeProtocol('DEFRAGMENTATION');
    useGameStore.getState().applyDamage(15);
    expect(useGameStore.getState().integrity).toBe(85);
  });

  it('preve conclusao com limite de integridade zero', () => {
    useGameStore.getState().startGame();
    useGameStore.getState().startProtocol('DEFRAGMENTATION');
    useGameStore.getState().applyDamage(100);
    expect(useGameStore.getState().status).toBe('GAME_OVER');
  });

  it('impede contabilizacao concorrente duplicada', () => {
    const gate = processGate();
    expect(gate.tryProcess()).toBe(true);
    expect(gate.tryProcess()).toBe(false);
  });

  it('mantem meta centralizada em 12 ameacas', () => {
    expect(BALANCE.taskManager.requiredNeutralizations).toBe(12);
  });

  it('continua gerando ameacas apos neutralizar seis', () => {
    const session = new ProcessManagerSession();
    session.start(0);
    let now = 0;

    while (session.neutralizedCount < 6 && now < 30_000) {
      session.expireDue(now);
      const generated = session.generate(now);
      if (generated?.kind === 'MALICIOUS') session.close(generated.id);
      now += 100;
    }

    expect(session.neutralizedCount).toBe(6);
    let threatAfterSix = false;
    for (; now < 40_000 && !threatAfterSix; now += 100) {
      session.expireDue(now);
      const generated = session.generate(now);
      if (generated?.kind === 'MALICIOUS') {
        threatAfterSix = true;
        session.close(generated.id);
      }
    }
    expect(threatAfterSix).toBe(true);
  });

  it('conclui as 12 neutralizacoes dentro dos 60 segundos de protocolo', () => {
    const session = new ProcessManagerSession();
    const generatedIds: string[] = [];
    let completedAt = Number.POSITIVE_INFINITY;
    session.start(0);

    for (let now = 0; now < BALANCE.taskManager.duration * 1000; now += 100) {
      session.expireDue(now);
      const generated = session.generate(now);
      if (generated) {
        generatedIds.push(generated.id);
        if (generated.kind === 'MALICIOUS') {
          const result = session.close(generated.id);
          if (result.completed) completedAt = now;
        }
      }
      if (session.isCompleted) break;
    }

    expect(generatedIds.length).toBeGreaterThanOrEqual(BALANCE.taskManager.requiredNeutralizations);
    expect(generatedIds.length).toBe(new Set(generatedIds).size);
    expect(session.neutralizedCount).toBe(BALANCE.taskManager.requiredNeutralizations);
    expect(session.isCompleted).toBe(true);
    expect(completedAt).toBeLessThan(BALANCE.taskManager.duration * 1000);
  });

  it('retoma geracao e expiracao com os tempos restantes preservados', () => {
    const session = new ProcessManagerSession();
    session.start(0);
    const first = session.generate(0);
    expect(first).not.toBeNull();
    session.pause(500);

    expect(session.generate(10_000)).toBeNull();
    expect(session.expireDue(10_000)).toBe(0);
    session.resume(10_500);

    expect(session.generate(11_499)).toBeNull();
    expect(session.generate(11_500)).not.toBeNull();
    expect(session.expireDue(17_999)).toBe(0);
    expect(session.expireDue(18_000)).toBe(first?.kind === 'MALICIOUS' ? 5 : 0);
  });

  it('limita janelas simultaneas sem bloquear geracoes futuras', () => {
    const session = new ProcessManagerSession();
    session.start(0);
    const generated: string[] = [];

    for (let now = 0; now <= 20_000; now += 1_500) {
      const process = session.generate(now);
      if (process) generated.push(process.id);
    }

    expect(session.activeProcessCount).toBe(MAX_ACTIVE_PROCESSES);
    expect(session.generate(21_500)).toBeNull();

    const released = generated[0];
    expect(released).toBeDefined();
    session.close(released!);
    expect(session.generate(23_000)).not.toBeNull();
    expect(session.activeProcessCount).toBe(MAX_ACTIVE_PROCESSES);
  });

  it('remove processos expirados e fechados sem aplicar penalidades duplicadas', () => {
    const session = new ProcessManagerSession();
    session.start(0);
    const first = session.generate(0);
    expect(first).not.toBeNull();
    expect(session.close(first!.id).result.unique).toBe(true);
    expect(session.close(first!.id).result.unique).toBe(false);
    expect(session.activeProcessCount).toBe(0);

    const second = session.generate(1_500);
    expect(second).not.toBeNull();
    expect(session.expireDue(second!.expiresAt)).toBe(0);
    expect(session.activeProcessCount).toBe(0);
    expect(session.close(second!.id).result.unique).toBe(false);

    const third = session.generate(3_000);
    expect(third?.kind).toBe('MALICIOUS');
    expect(session.expireDue(third!.expiresAt)).toBe(5);
    expect(session.activeProcessCount).toBe(0);
  });

  it('aplica recuperacao e transicao do protocolo apenas uma vez', () => {
    const store = useGameStore.getState();
    store.startGame();
    store.startProtocol('DEFRAGMENTATION');
    store.completeProtocol('DEFRAGMENTATION');
    useGameStore.getState().applyDamage(20);

    useGameStore.getState().completeProtocol('TASK_MANAGER');
    useGameStore.getState().completeProtocol('TASK_MANAGER');

    const state = useGameStore.getState();
    expect(state.integrity).toBe(95);
    expect(state.status).toBe('NETWORK_BREACH');
    expect(state.completedProtocols.filter((protocol) => protocol === 'TASK_MANAGER')).toHaveLength(1);
  });
});
