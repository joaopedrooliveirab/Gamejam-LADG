import { beforeEach, describe, expect, it } from 'vitest';
import { BALANCE } from '../../src/config/balance';
import { NETWORK_MAPS } from '../../src/puzzles/network-breach/maps';
import { findSafeRoute, NetworkBreachSession } from '../../src/puzzles/network-breach/networkRules';
import { useGameStore } from '../../src/store/gameStore';
import { MonotonicCountdown } from '../../src/utils/monotonicCountdown';

function completeCurrentMap(session: NetworkBreachSession) {
  expect(session.startMap()).toBe(true);
  const map = NETWORK_MAPS[session.snapshot.mapIndex];
  const route = findSafeRoute(map);
  expect(route).not.toBeNull();
  let finalOutcome = null;

  for (const nodeId of route!.slice(1)) {
    finalOutcome = session.selectNode(nodeId);
  }
  return finalOutcome;
}

describe('sessao do protocolo de invasao de rede', () => {
  beforeEach(() => useGameStore.getState().restart());

  it('conclui cada mapa e o protocolo somente ao alcancar os destinos', () => {
    const session = new NetworkBreachSession(NETWORK_MAPS);
    const firstMap = completeCurrentMap(session);

    expect(firstMap?.mapCompleted).toBe(true);
    expect(firstMap?.protocolCompleted).toBe(false);
    expect(session.snapshot.mapIndex).toBe(1);
    expect(session.snapshot.started).toBe(false);
    expect(session.snapshot.map.currentNodeId).toBe(NETWORK_MAPS[1].startNodeId);

    const secondMap = completeCurrentMap(session);
    expect(secondMap?.mapCompleted).toBe(true);
    expect(secondMap?.protocolCompleted).toBe(true);
    expect(session.snapshot.completed).toBe(true);
    expect(session.startMap()).toBe(false);
    expect(session.selectNode(NETWORK_MAPS[1].targetNodeId)).toBeNull();
  });

  it('reinicia o mapa atual ao expirar e ignora callbacks antigos ou duplicados', () => {
    const session = new NetworkBreachSession(NETWORK_MAPS);
    session.startMap();
    session.selectNode('edge-a');
    const expiredRunId = session.snapshot.runId;

    expect(session.timeout(expiredRunId)).toBe(true);
    expect(session.timeout(expiredRunId)).toBe(false);
    expect(session.snapshot.mapIndex).toBe(0);
    expect(session.snapshot.map.currentNodeId).toBe(NETWORK_MAPS[0].startNodeId);
    expect(session.snapshot.map.path).toEqual([NETWORK_MAPS[0].startNodeId]);
    expect(session.snapshot.started).toBe(false);

    session.startMap();
    expect(session.timeout(expiredRunId)).toBe(false);
    expect(BALANCE.networkBreach.timeoutDamage).toBe(15);
  });

  it('aplica uma unica penalidade por conexao bloqueada ou tempo esgotado', () => {
    const store = useGameStore.getState();
    store.startGame();
    store.startProtocol('DEFRAGMENTATION');
    store.completeProtocol('DEFRAGMENTATION');
    useGameStore.getState().completeProtocol('TASK_MANAGER');

    const session = new NetworkBreachSession(NETWORK_MAPS);
    session.startMap();
    const blockedMove = session.selectNode('edge-b');
    expect(blockedMove?.selection.penalty).toBe(BALANCE.networkBreach.blockedConnectionDamage);
    useGameStore.getState().applyDamage(blockedMove?.selection.penalty ?? 0);
    expect(useGameStore.getState().integrity).toBe(85);

    const runId = session.snapshot.runId;
    expect(session.timeout(runId)).toBe(true);
    expect(session.timeout(runId)).toBe(false);
    useGameStore.getState().applyDamage(BALANCE.networkBreach.timeoutDamage);
    expect(useGameStore.getState().integrity).toBe(70);
  });

  it('preserva o tempo restante ao pausar e retomar o contador do mapa', () => {
    const timer = new MonotonicCountdown();
    timer.reset(BALANCE.networkBreach.duration);
    timer.start(1_000);
    expect(timer.tick(2_200).remainingSeconds).toBe(59);

    const pausedSeconds = timer.pause(2_200);
    timer.start(10_000);
    expect(timer.tick(10_900).remainingSeconds).toBe(58);
    expect(pausedSeconds).toBe(59);
    expect(timer.tick(68_800)).toEqual({ remainingSeconds: 0, expired: true });
    expect(timer.tick(70_000)).toEqual({ remainingSeconds: 0, expired: false });
  });

  it('aplica somente o primeiro evento entre destino e timeout', () => {
    const session = new NetworkBreachSession(NETWORK_MAPS);
    session.startMap();
    const route = findSafeRoute(NETWORK_MAPS[0]);
    expect(route).not.toBeNull();
    const runId = session.snapshot.runId;
    const finalNode = route!.at(-1);
    if (!finalNode) return;

    for (const nodeId of route!.slice(1, -1)) {
      session.selectNode(nodeId);
    }
    expect(session.selectNode(finalNode)?.protocolCompleted).toBe(false);
    expect(session.timeout(runId)).toBe(false);
  });

  it('aplica dano e transicao final via store uma unica vez', () => {
    const store = useGameStore.getState();
    store.startGame();
    store.startProtocol('DEFRAGMENTATION');
    store.completeProtocol('DEFRAGMENTATION');
    useGameStore.getState().completeProtocol('TASK_MANAGER');
    useGameStore.getState().applyDamage(10);

    const session = new NetworkBreachSession(NETWORK_MAPS);
    const firstMap = completeCurrentMap(session);
    expect(firstMap?.protocolCompleted).toBe(false);
    const secondMap = completeCurrentMap(session);
    expect(secondMap?.protocolCompleted).toBe(true);

    useGameStore.getState().completeProtocol('NETWORK_BREACH');
    useGameStore.getState().completeProtocol('NETWORK_BREACH');
    const state = useGameStore.getState();
    expect(state.status).toBe('EXTRACTION');
    expect(state.integrity).toBe(100);
    expect(state.completedProtocols.filter((id) => id === 'NETWORK_BREACH')).toHaveLength(1);

    useGameStore.getState().goToVictory();
    expect(useGameStore.getState().status).toBe('VICTORY');
  });
});
