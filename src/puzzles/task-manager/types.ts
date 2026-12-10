export type ProcessKind = 'LEGITIMATE' | 'MALICIOUS';
export type ProcessState = 'ACTIVE' | 'CLOSED' | 'EXPIRED';

export interface ProcessModel {
  id: string;
  name: string;
  code: string;
  kind: ProcessKind;
  expiresAt: number;
  position: { x: number; y: number };
  state: ProcessState;
}

export interface ProcessActionResult {
  unique: boolean;
  kind: ProcessKind | null;
  damage: number;
  neutralized: boolean;
}
