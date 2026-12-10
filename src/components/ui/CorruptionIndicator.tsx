interface CorruptionIndicatorProps {
  corruption: number;
}

export function CorruptionIndicator({ corruption }: CorruptionIndicatorProps) {
  return (
    <div
      className="system-metric corruption-metric"
      role="progressbar"
      aria-label={`Corrupção: ${corruption}%`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={corruption}
    >
      <div className="metric-heading">
        <span>CORRUPÇÃO</span>
        <strong>{corruption}%</strong>
      </div>
      <div className="metric-gauge" aria-hidden="true" />
    </div>
  );
}
