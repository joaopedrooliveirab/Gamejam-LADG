export type NetworkNodeKind = 'START' | 'RELAY' | 'TARGET';
export type NetworkMapPhase = 'READY' | 'RUNNING' | 'COMPLETED';

export interface NetworkNode {
  id: string;
  label: string;
  x: number;
  y: number;
  kind: NetworkNodeKind;
}

export interface NetworkConnection {
  id: string;
  from: string;
  to: string;
  blocked: boolean;
}

export interface NetworkMapDefinition {
  id: string;
  nodes: readonly NetworkNode[];
  connections: readonly NetworkConnection[];
  startNodeId: string;
  targetNodeId: string;
}

export interface NetworkMapState extends NetworkMapDefinition {
  currentNodeId: string;
  path: string[];
  phase: NetworkMapPhase;
}

export interface NetworkNodeSelection {
  map: NetworkMapState;
  moved: boolean;
  blocked: boolean;
  connected: boolean;
  penalty: number;
  message: string;
  reachedTarget: boolean;
}

export interface NetworkSessionSnapshot {
  mapIndex: number;
  map: NetworkMapState;
  started: boolean;
  completed: boolean;
  runId: number;
}
