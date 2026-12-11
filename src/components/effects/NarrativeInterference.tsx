import type { NarrativeEvent } from '../../types/narrative';

interface NarrativeInterferenceProps {
  event: NarrativeEvent | null;
  reduceEffects: boolean;
  paused?: boolean;
  integrity?: number;
}

export function NarrativeInterference({
  event,
  reduceEffects,
  paused = false,
  integrity = 100,
}: NarrativeInterferenceProps) {
  if (
    reduceEffects
    || paused
    || !event
    || event.priority < 60
    || integrity === 0
  ) return null;

  return (
    <div
      className="narrative-interference"
      data-state={event.omnicorpState}
      aria-hidden="true"
    />
  );
}
