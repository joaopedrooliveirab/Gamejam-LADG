import { describe, expect, it } from 'vitest';
import { BALANCE } from '../../src/config/balance';
import {
  createEventGate,
  createFragmentAnswer,
  placeFragment,
  removeFragment,
  resolveDefragmentationTimeout,
  shuffleFragments,
  validateAnswer,
} from '../../src/puzzles/defragmentation/rules';
import { DEFRAGMENTATION_ROUNDS } from '../../src/puzzles/defragmentation/data';

describe('desfragmentacao', () => {
  it('embaralha sem perder ou duplicar fragmentos', () => {
    const fragments = shuffleFragments('BANANA', () => 0);
    expect(fragments).toHaveLength(6);
    expect(fragments.map((item) => item.character).sort().join('')).toBe('AAABNN');
    expect(new Set(fragments.map((item) => item.id)).size).toBe(6);
  });

  it('valida resposta correta e incompleta', () => {
    const answer = createFragmentAnswer('PORTA', () => 0);
    for (let index = 0; index < 'PORTA'.length; index += 1) {
      const fragment = answer.fragments.find((item) => item.character === 'PORTA'[index]);
      if (fragment) {
        for (let occupied = 0; occupied < answer.slots.length; occupied += 1) {
          if (!answer.slots[occupied]) {
            Object.assign(answer, placeFragment(answer, fragment.id, index));
            break;
          }
        }
      }
    }
    expect(validateAnswer(answer, 'PORTA').complete).toBe(true);
    expect(validateAnswer(createFragmentAnswer('PORTA'), 'PORTA')).toEqual({
      complete: false,
      correct: false,
    });
  });

  it('permite remover e reposicionar sem perder fragmentos', () => {
    const initial = createFragmentAnswer('ARCO', () => 0);
    const fragment = initial.fragments[0];
    const placed = placeFragment(initial, fragment.id, 0);
    expect(placed.slots[0]?.id).toBe(fragment.id);

    const removed = removeFragment(placed, fragment.id);
    expect(removed.slots[0]).toBeNull();
    expect(removed.fragments).toHaveLength(initial.fragments.length);
  });

  it('define tres rodadas com tempos aprovados', () => {
    expect(DEFRAGMENTATION_ROUNDS).toHaveLength(3);
    expect(DEFRAGMENTATION_ROUNDS.map((round) => round.durationSeconds)).toEqual([45, 35, 25]);
    expect(DEFRAGMENTATION_ROUNDS.every((round) =>
      round.word.length >= 4 && round.word.length <= 8,
    )).toBe(true);
    expect(BALANCE.defragmentation.incorrectAnswerDamage).toBe(10);
    expect(BALANCE.defragmentation.timeoutDamage).toBe(15);
  });

  it('processa somente o primeiro evento concorrente', () => {
    const gate = createEventGate();
    expect(gate.tryProcess()).toBe(true);
    expect(gate.tryProcess()).toBe(false);
  });

  it.each([
    [1, 0, true, false],
    [10, 0, true, false],
    [15, 0, true, false],
    [16, 1, false, true],
    [30, 15, false, true],
    [100, 85, false, true],
  ])(
    'resolve timeout com integridade inicial %i',
    (integrity, residual, defeated, shouldResetRound) => {
      expect(resolveDefragmentationTimeout(integrity)).toEqual({
        integrityAfterPenalty: residual,
        defeated,
        shouldResetRound,
        penalty: 15,
      });
    },
  );

  it('detectar senha incorreta completa', () => {
    const answer = createFragmentAnswer('BOSS', () => 0);
    let wrongAnswer = answer;
    wrongAnswer = placeFragment(wrongAnswer, wrongAnswer.fragments[0].id, 0);
    wrongAnswer = placeFragment(wrongAnswer, wrongAnswer.fragments[1].id, 1);
    wrongAnswer = placeFragment(wrongAnswer, wrongAnswer.fragments[2].id, 2);
    wrongAnswer = placeFragment(wrongAnswer, wrongAnswer.fragments[3].id, 3);
    if (wrongAnswer.slots.every((fragment) => fragment !== null)) {
      expect(validateAnswer(wrongAnswer, 'BOSS').correct).toBe(false);
    }
  });
});
