import { BALANCE } from '../../config/balance';
import type {
  NetworkConnection,
  NetworkMapDefinition,
  NetworkMapState,
  NetworkNodeSelection,
  NetworkSessionSnapshot,
} from './types';

export interface NetworkMapValidation {
  valid: boolean;
  errors: string[];
}

export interface NetworkSessionMove {
  selection: NetworkNodeSelection;
  mapCompleted: boolean;
  protocolCompleted: boolean;
}

function getConnection(
  connections: readonly NetworkConnection[],
  firstNodeId: string,
  secondNodeId: string,
): NetworkConnection | undefined {
  return connections.find(
    (connection) =>
      (connection.from === firstNodeId && connection.to === secondNodeId)
      || (connection.from === secondNodeId && connection.to === firstNodeId),
  );
}

export function findSafeRoute(map: NetworkMapDefinition): string[] | null {
  const queue: string[][] = [[map.startNodeId]];
  const visited = new Set([map.startNodeId]);

  while (queue.length > 0) {
    const route = queue.shift();
    if (!route) continue;
    const currentNodeId = route[route.length - 1];
    if (currentNodeId === map.targetNodeId) return route;

    for (const connection of map.connections) {
      if (connection.blocked) continue;
      const neighborId = connection.from === currentNodeId
        ? connection.to
        : connection.to === currentNodeId
          ? connection.from
          : null;
      if (neighborId === null || visited.has(neighborId)) continue;
      visited.add(neighborId);
      queue.push([...route, neighborId]);
    }
  }
  return null;
}

export function validateNetworkMap(map: NetworkMapDefinition): NetworkMapValidation {
  const errors: string[] = [];
  const nodeIds = new Set(map.nodes.map((node) => node.id));
  const connectionIds = new Set(map.connections.map((connection) => connection.id));
  const nodeById = new Map(map.nodes.map((node) => [node.id, node]));
  const edgePairs = new Set<string>();

  if (
    map.nodes.length < BALANCE.networkBreach.minNodes
    || map.nodes.length > BALANCE.networkBreach.maxNodes
  ) {
    errors.push('Node count is outside the configured range.');
  }
  if (nodeIds.size !== map.nodes.length) errors.push('Node identifiers must be unique.');
  if (connectionIds.size !== map.connections.length) {
    errors.push('Connection identifiers must be unique.');
  }
  if (!nodeById.has(map.startNodeId) || !nodeById.has(map.targetNodeId)) {
    errors.push('Start and target nodes must exist.');
  }
  if (map.startNodeId === map.targetNodeId) errors.push('Start and target nodes must differ.');
  if (nodeById.get(map.startNodeId)?.kind !== 'START') {
    errors.push('The start node must use the START kind.');
  }
  if (nodeById.get(map.targetNodeId)?.kind !== 'TARGET') {
    errors.push('The target node must use the TARGET kind.');
  }

  for (const node of map.nodes) {
    if (!Number.isFinite(node.x) || !Number.isFinite(node.y) || node.x < 0 || node.x > 100 || node.y < 0 || node.y > 100) {
      errors.push(`Node ${node.id} has coordinates outside the map.`);
    }
  }

  for (const connection of map.connections) {
    if (!nodeIds.has(connection.from) || !nodeIds.has(connection.to)) {
      errors.push(`Connection ${connection.id} references an unknown node.`);
    }
    if (connection.from === connection.to) errors.push(`Connection ${connection.id} is a self-loop.`);
    const pair = [connection.from, connection.to].sort().join(':');
    if (edgePairs.has(pair)) errors.push(`Connection ${connection.id} duplicates an edge.`);
    edgePairs.add(pair);
  }

  if (errors.length === 0 && findSafeRoute(map) === null) {
    errors.push('The map must contain a safe route from start to target.');
  }
  return { valid: errors.length === 0, errors };
}

export function createNetworkMapState(definition: NetworkMapDefinition): NetworkMapState {
  return {
    ...definition,
    nodes: [...definition.nodes],
    connections: [...definition.connections],
    currentNodeId: definition.startNodeId,
    path: [definition.startNodeId],
    phase: 'READY',
  };
}

export function selectNetworkNode(
  map: NetworkMapState,
  nodeId: string,
): NetworkNodeSelection {
  const unavailable = (message: string): NetworkNodeSelection => ({
    map,
    moved: false,
    blocked: false,
    connected: false,
    penalty: 0,
    message,
    reachedTarget: false,
  });

  if (map.phase !== 'RUNNING') return unavailable('Inicie o mapa para selecionar nós.');
  if (!map.nodes.some((node) => node.id === nodeId)) {
    return unavailable('Esse nó não pertence ao mapa atual.');
  }

  const connection = getConnection(map.connections, map.currentNodeId, nodeId);
  if (!connection) {
    return unavailable('Esse nó não possui conexão direta. Escolha um nó ligado ao atual.');
  }
  if (connection.blocked) {
    return {
      map,
      moved: false,
      blocked: true,
      connected: true,
      penalty: BALANCE.networkBreach.blockedConnectionDamage,
      message: 'Conexão bloqueada. Integridade -15; posição mantida.',
      reachedTarget: false,
    };
  }

  const nextMap = {
    ...map,
    currentNodeId: nodeId,
    path: [...map.path, nodeId],
  };
  const reachedTarget = nodeId === map.targetNodeId;
  return {
    map: nextMap,
    moved: true,
    blocked: false,
    connected: true,
    penalty: 0,
    message: reachedTarget ? 'Servidor de destino alcançado.' : 'Conexão segura. Avanço confirmado.',
    reachedTarget,
  };
}

export function returnToPreviousSafeNode(map: NetworkMapState): NetworkNodeSelection {
  if (map.path.length < 2) {
    return {
      map,
      moved: false,
      blocked: false,
      connected: false,
      penalty: 0,
      message: 'Ainda não existe um nó anterior para retornar.',
      reachedTarget: false,
    };
  }
  return selectNetworkNode(map, map.path[map.path.length - 2]);
}

export function createNetworkEventGate(): { tryProcess: () => boolean } {
  let processed = false;
  return {
    tryProcess: () => {
      if (processed) return false;
      processed = true;
      return true;
    },
  };
}

export class NetworkBreachSession {
  private mapIndex = 0;
  private map: NetworkMapState;
  private started = false;
  private completed = false;
  private runId = 0;
  private eventGate = createNetworkEventGate();

  constructor(private readonly definitions: readonly NetworkMapDefinition[]) {
    if (definitions.length !== BALANCE.networkBreach.mapCount) {
      throw new Error(`Network protocol requires ${BALANCE.networkBreach.mapCount} maps.`);
    }
    const invalidMap = definitions.find((definition) => !validateNetworkMap(definition).valid);
    if (invalidMap) {
      throw new Error(`Invalid network map: ${invalidMap.id}`);
    }
    this.map = createNetworkMapState(definitions[0]);
  }

  get snapshot(): NetworkSessionSnapshot {
    return {
      mapIndex: this.mapIndex,
      map: this.map,
      started: this.started,
      completed: this.completed,
      runId: this.runId,
    };
  }

  startMap(): boolean {
    if (this.started || this.completed) return false;
    this.started = true;
    this.runId += 1;
    this.eventGate = createNetworkEventGate();
    this.map = { ...this.map, phase: 'RUNNING' };
    return true;
  }

  selectNode(nodeId: string): NetworkSessionMove | null {
    if (!this.started || this.completed) return null;
    const selection = selectNetworkNode(this.map, nodeId);
    if (!selection.moved) return { selection, mapCompleted: false, protocolCompleted: false };
    this.map = selection.map;
    if (!selection.reachedTarget) {
      return { selection, mapCompleted: false, protocolCompleted: false };
    }
    if (!this.eventGate.tryProcess()) return null;

    this.map = { ...this.map, phase: 'COMPLETED' };
    this.started = false;
    const isLastMap = this.mapIndex === this.definitions.length - 1;
    if (isLastMap) {
      this.completed = true;
      this.runId += 1;
      return { selection, mapCompleted: true, protocolCompleted: true };
    }

    this.mapIndex += 1;
    this.map = createNetworkMapState(this.definitions[this.mapIndex]);
    this.runId += 1;
    this.eventGate = createNetworkEventGate();
    return { selection, mapCompleted: true, protocolCompleted: false };
  }

  timeout(expectedRunId: number): boolean {
    if (
      !this.started
      || this.completed
      || expectedRunId !== this.runId
      || !this.eventGate.tryProcess()
    ) {
      return false;
    }
    this.started = false;
    this.map = createNetworkMapState(this.definitions[this.mapIndex]);
    this.runId += 1;
    this.eventGate = createNetworkEventGate();
    return true;
  }
}
