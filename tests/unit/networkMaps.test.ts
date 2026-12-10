import { describe, expect, it } from 'vitest';
import { BALANCE } from '../../src/config/balance';
import { NETWORK_MAPS } from '../../src/puzzles/network-breach/maps';
import { findSafeRoute, validateNetworkMap } from '../../src/puzzles/network-breach/networkRules';
import type { NetworkMapDefinition } from '../../src/puzzles/network-breach/types';

describe('mapas predefinidos da invasao de rede', () => {
  it('valida o intervalo de nos, IDs e rota segura de ambos os mapas', () => {
    expect(NETWORK_MAPS).toHaveLength(BALANCE.networkBreach.mapCount);

    for (const map of NETWORK_MAPS) {
      expect(map.nodes.length).toBeGreaterThanOrEqual(BALANCE.networkBreach.minNodes);
      expect(map.nodes.length).toBeLessThanOrEqual(BALANCE.networkBreach.maxNodes);
      expect(validateNetworkMap(map)).toEqual({ valid: true, errors: [] });
      expect(findSafeRoute(map)?.[0]).toBe(map.startNodeId);
      expect(findSafeRoute(map)?.at(-1)).toBe(map.targetNodeId);
    }
  });

  it('rejeita nós e conexões duplicados ou referências inválidas', () => {
    const map = NETWORK_MAPS[0];
    const invalidMap: NetworkMapDefinition = {
      ...map,
      nodes: [...map.nodes, map.nodes[1]],
      connections: [
        ...map.connections,
        { ...map.connections[0], id: map.connections[0].id, to: 'missing-node' },
      ],
    };

    const validation = validateNetworkMap(invalidMap);
    expect(validation.valid).toBe(false);
    expect(validation.errors).toContain('Node identifiers must be unique.');
    expect(validation.errors).toContain('Connection identifiers must be unique.');
    expect(validation.errors).toContain('Connection edge-1 references an unknown node.');
  });

  it('rejeita mapas sem caminho inteiramente seguro', () => {
    const map = NETWORK_MAPS[0];
    const blockedMap = {
      ...map,
      connections: map.connections.map((connection) => ({ ...connection, blocked: true })),
    };

    expect(validateNetworkMap(blockedMap).errors).toContain(
      'The map must contain a safe route from start to target.',
    );
    expect(findSafeRoute(blockedMap)).toBeNull();
  });
});
