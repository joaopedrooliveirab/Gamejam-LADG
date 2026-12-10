import { describe, expect, it } from 'vitest';
import { BALANCE } from '../../src/config/balance';
import { NETWORK_MAPS } from '../../src/puzzles/network-breach/maps';
import {
  createNetworkMapState,
  returnToPreviousSafeNode,
  selectNetworkNode,
} from '../../src/puzzles/network-breach/networkRules';

describe('regras de navegacao da rede', () => {
  it('move somente para um no diretamente conectado por aresta segura', () => {
    const map = createNetworkMapState(NETWORK_MAPS[0]);
    const runningMap = { ...map, phase: 'RUNNING' as const };
    const result = selectNetworkNode(runningMap, 'edge-a');

    expect(result).toMatchObject({
      moved: true,
      blocked: false,
      connected: true,
      penalty: 0,
      reachedTarget: false,
    });
    expect(result.map.currentNodeId).toBe('edge-a');
    expect(result.map.path).toEqual(['edge-start', 'edge-a']);
  });

  it('penaliza uma conexao bloqueada sem alterar a posicao', () => {
    const map = { ...createNetworkMapState(NETWORK_MAPS[0]), phase: 'RUNNING' as const };
    const result = selectNetworkNode(map, 'edge-b');

    expect(result.blocked).toBe(true);
    expect(result.connected).toBe(true);
    expect(result.penalty).toBe(BALANCE.networkBreach.blockedConnectionDamage);
    expect(result.map.currentNodeId).toBe('edge-start');
    expect(result.map.path).toEqual(['edge-start']);
  });

  it('explica selecao sem conexao direta sem penalidade', () => {
    const map = { ...createNetworkMapState(NETWORK_MAPS[0]), phase: 'RUNNING' as const };
    const result = selectNetworkNode(map, 'edge-core');

    expect(result.moved).toBe(false);
    expect(result.connected).toBe(false);
    expect(result.penalty).toBe(0);
    expect(result.message).toMatch(/conexão direta/i);
    expect(result.map.currentNodeId).toBe('edge-start');
  });

  it('permite retornar ao no anterior pelo caminho seguro', () => {
    const map = {
      ...createNetworkMapState(NETWORK_MAPS[0]),
      phase: 'RUNNING' as const,
      currentNodeId: 'edge-a',
      path: ['edge-start', 'edge-a'],
    };
    const result = returnToPreviousSafeNode(map);

    expect(result.moved).toBe(true);
    expect(result.map.currentNodeId).toBe('edge-start');
    expect(result.map.path).toEqual(['edge-start', 'edge-a', 'edge-start']);
  });
});
