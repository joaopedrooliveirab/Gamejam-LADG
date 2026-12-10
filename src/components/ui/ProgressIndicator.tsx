interface ProgressIndicatorProps {
  completed: number;
  total: number;
}

export function ProgressIndicator({ completed, total }: ProgressIndicatorProps) {
  const safeTotal = Math.max(1, total);
  const safeCompleted = Math.min(safeTotal, Math.max(0, completed));
  return (
    <div className="system-metric progress-metric" aria-label={`Progresso: ${safeCompleted} de ${safeTotal} protocolos`}>
      <div className="metric-heading">
        <span>PROTOCOLOS</span>
        <strong>{safeCompleted}/{safeTotal}</strong>
      </div>
      <div className="progress-steps" aria-hidden="true">
        {Array.from({ length: safeTotal }, (_, index) => (
          <span className={index < safeCompleted ? 'is-complete' : ''} key={index}>
            {index + 1}
          </span>
        ))}
      </div>
    </div>
  );
}
