interface TimerDisplayProps {
  remainingSeconds: number;
}

export function TimerDisplay({ remainingSeconds }: TimerDisplayProps) {
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  return (
    <time className="timer-display" aria-label={`Tempo restante: ${remainingSeconds} segundos`}>
      {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
    </time>
  );
}
