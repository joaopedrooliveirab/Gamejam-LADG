import type { NarrativeEvent } from '../../types/narrative';

interface NarrativeInterferenceProps {
  event: NarrativeEvent | null;
  reduceEffects: boolean;
}

export function NarrativeInterference({
  event,
  reduceEffects,
}: NarrativeInterferenceProps) {
  if (reduceEffects || !event || event.priority < 60) return null;

  return (
    <div
      className="narrative-interference"
      data-state={event.omnicorpState}
      aria-hidden="true"
    />
  );
}
