import type { DataFragment, FragmentAnswer } from './types';

export function shuffleFragments(
  word: string,
  random: () => number = Math.random,
): DataFragment[] {
  const fragments: DataFragment[] = Array.from(word, (character, sourceIndex) => ({
    id: `fragment-${sourceIndex}-${character}`,
    character,
    sourceIndex,
    slotIndex: null,
  }));

  for (let index = fragments.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [fragments[index], fragments[swapIndex]] = [fragments[swapIndex], fragments[index]];
  }
  return fragments;
}

export function createFragmentAnswer(word: string, random?: () => number): FragmentAnswer {
  return {
    fragments: shuffleFragments(word, random),
    slots: Array.from({ length: word.length }, () => null),
  };
}

export function placeFragment(
  answer: FragmentAnswer,
  fragmentId: string,
  destinationSlot: number,
): FragmentAnswer {
  if (
    destinationSlot < 0
    || destinationSlot >= answer.slots.length
  ) return answer;

  const fragment = answer.fragments.find((item) => item.id === fragmentId);
  if (!fragment) return answer;

  const oldSlot = answer.slots.findIndex((item) => item?.id === fragmentId);
  const displaced = answer.slots[destinationSlot];
  const slots = answer.slots.map((item) => item);

  if (oldSlot >= 0) slots[oldSlot] = null;
  slots[destinationSlot] = { ...fragment, slotIndex: destinationSlot };

  const fragments = answer.fragments.map((item) => {
    if (item.id === fragmentId) return { ...item, slotIndex: destinationSlot };
    if (displaced && item.id === displaced.id) return { ...item, slotIndex: null };
    return item;
  });
  return { fragments, slots };
}

export function removeFragment(answer: FragmentAnswer, fragmentId: string): FragmentAnswer {
  const slots = answer.slots.map((item) =>
    item?.id === fragmentId ? null : item,
  );
  const fragments = answer.fragments.map((item) =>
    item.id === fragmentId ? { ...item, slotIndex: null } : item,
  );
  return { fragments, slots };
}

export function validateAnswer(answer: FragmentAnswer, word: string):
  { complete: boolean; correct: boolean } {
  const complete = answer.slots.every((fragment) => fragment !== null);
  if (!complete) return { complete: false, correct: false };
  const formedWord = answer.slots.map((fragment) => fragment?.character ?? '').join('');
  return { complete: true, correct: formedWord === word };
}

export function createEventGate(): { tryProcess: () => boolean } {
  let processed = false;
  return {
    tryProcess: () => {
      if (processed) return false;
      processed = true;
      return true;
    },
  };
}

export interface DefragmentationTimeoutResult {
  integrityAfterPenalty: number;
  defeated: boolean;
  shouldResetRound: boolean;
  penalty: 15;
}

export function resolveDefragmentationTimeout(
  integrityBeforePenalty: number,
): DefragmentationTimeoutResult {
  const safeIntegrity = Number.isFinite(integrityBeforePenalty)
    ? Math.max(0, Math.min(100, integrityBeforePenalty))
    : 0;
  const integrityAfterPenalty = Math.max(0, safeIntegrity - 15);
  return {
    integrityAfterPenalty,
    defeated: integrityAfterPenalty === 0,
    shouldResetRound: integrityAfterPenalty > 0,
    penalty: 15,
  };
}
