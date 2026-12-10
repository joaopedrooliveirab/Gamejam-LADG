interface IntegrityBarProps {
  integrity: number;
}

export function IntegrityBar({ integrity }: IntegrityBarProps) {
  return (
    <div
      className="system-metric integrity-metric"
      data-critical={integrity <= 25}
      role="progressbar"
      aria-label="Integridade do sistema"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={integrity}
    >
      <div className="metric-heading">
        <span>INTEGRIDADE</span>
        <strong>{integrity}%</strong>
      </div>
      <div className="metric-track" aria-hidden="true">
        <span style={{ width: `${integrity}%` }} />
      </div>
    </div>
  );
}
