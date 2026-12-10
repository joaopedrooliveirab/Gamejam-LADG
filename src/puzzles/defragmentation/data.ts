import { BALANCE } from '../../config/balance';
import type { DefragmentationRound } from './types';

export const DEFRAGMENTATION_ROUNDS: DefragmentationRound[] = [
  {
    roundNumber: 1,
    word: 'BOSS',
    hint: 'Encarregado ou chefe de uma organização',
    durationSeconds: BALANCE.defragmentation.roundDurations[0],
  },
  {
    roundNumber: 2,
    word: 'PORTA',
    hint: 'Barreira que pode permitir entrada em um sistema',
    durationSeconds: BALANCE.defragmentation.roundDurations[1],
  },
  {
    roundNumber: 3,
    word: 'CHAVE',
    hint: 'Elemento que libera ou protege um acesso',
    durationSeconds: BALANCE.defragmentation.roundDurations[2],
  },
];
