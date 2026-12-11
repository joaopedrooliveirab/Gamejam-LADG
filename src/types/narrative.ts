import type { ProtocolId } from './game';
import type { OmnicorpState, CharacterId } from '../components/ui/characterSpriteResources';

export type NarrativeTrigger =
  | 'INVASION_START'
  | 'PROTOCOL_START'
  | 'PLAYER_SUCCESS'
  | 'PLAYER_ERROR'
  | 'INTEGRITY_DAMAGE'
  | 'CORRUPTION_INCREASE'
  | 'CRITICAL_INTEGRITY'
  | 'PROTOCOL_COMPLETE'
  | 'EXTRACTION'
  | 'VICTORY'
  | 'GAME_OVER';

export interface NarrativeContext {
  protocol?: ProtocolId;
  integrity?: number;
  corruption?: number;
  source?: 'defragmentation' | 'task-manager' | 'network-breach';
}

export interface NarrativeEvent {
  id: number;
  trigger: NarrativeTrigger;
  speaker: CharacterId;
  omnicorpState: OmnicorpState;
  kaiState: 'idle' | 'scanner';
  message: string;
  priority: number;
}
