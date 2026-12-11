import { describe, expect, it } from 'vitest';
import { BALANCE } from '../../src/config/balance';
import {
  classifyProcess,
  closeProcess,
  expireProcess,
  processGate,
  ProcessManagerSession,
} from '../../src/puzzles/task-manager/processRules';
import type { ProcessModel } from '../../src/puzzles/task-manager/types';

function createProcess(
  kind: 'LEGITIMATE' | 'MALICIOUS',
  state: 'ACTIVE' | 'CLOSED' | 'EXPIRED' = 'ACTIVE',
): ProcessModel {
  return {
    id: 'process-test',
    name: 'TestProcess',
    code: kind === 'MALICIOUS' ? '0x666' : '0x101',
    kind,
    expiresAt: 1000,
    position: { x: 10, y: 10 },
    state,
  };
}

describe('regras do gerenciador de processos', () => {
  it('classifica o codigo malicioso 0x666', () => {
    expect(classifyProcess('0x666')).toBe('MALICIOUS');
    expect(classifyProcess('0x101')).toBe('LEGITIMATE');
  });

  it('encerra ameaca sem dano e conta neutralizacao', () => {
    const result = closeProcess(createProcess('MALICIOUS'));
    expect(result).toEqual({
      unique: true,
      kind: 'MALICIOUS',
      damage: 0,
      neutralized: true,
    });
  });

  it('encerra processo legitimo com dano de 10', () => {
    const result = closeProcess(createProcess('LEGITIMATE'));
    expect(result.damage).toBe(10);
    expect(result.neutralized).toBe(false);
  });

  it('ameaca expirada causa dano de 5 uma unica vez', () => {
    expect(expireProcess(createProcess('MALICIOUS')).damage).toBe(5);
    expect(expireProcess(createProcess('MALICIOUS', 'EXPIRED')).unique).toBe(false);
  });

  it('processo encerrado nao gera dano novamente', () => {
    expect(closeProcess(createProcess('LEGITIMATE', 'CLOSED')).unique).toBe(false);
  });

  it('processa concorrencia somente uma vez', () => {
    const gate = processGate();
    expect(gate.tryProcess()).toBe(true);
    expect(gate.tryProcess()).toBe(false);
  });

  it('ignora expiracao apos o encerramento de uma ameaca', () => {
    const session = new ProcessManagerSession();
    session.start(0);
    const process = session.generate(0);
    expect(process).not.toBeNull();
    if (!process) return;

    const closed = session.close(process.id);
    expect(closed.result.neutralized).toBe(true);
    expect(session.expireDue(20_000)).toBe(0);
  });

  it('preserva processos, expiracoes e geracao durante pausa', () => {
    const session = new ProcessManagerSession();
    session.start(0);
    const process = session.generate(0);
    expect(process).not.toBeNull();

    session.pause(1_000);
    expect(session.generate(10_000)).toBeNull();
    expect(session.expireDue(10_000)).toBe(0);
    expect(session.activeProcesses[0]?.id).toBe(process?.id);

    session.resume(5_000);
    expect(session.activeProcesses[0]?.expiresAt).toBe(12_000);
    expect(session.expireDue(11_999)).toBe(0);
    expect(session.expireDue(12_000)).toBe(5);
  });

  it('mantem parametros da configuracao centralizada', () => {
    expect(BALANCE.taskManager.duration).toBe(60);
    expect(BALANCE.taskManager.requiredNeutralizations).toBe(12);
  });
});
