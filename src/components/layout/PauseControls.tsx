import { Button } from '../ui/Button';

interface PauseControlsProps {
  isPaused: boolean;
  onPause: () => void;
  onResume: () => void;
}

export function PauseControls({ isPaused, onPause, onResume }: PauseControlsProps) {
  return (
    <div className="pause-controls" aria-label="Controles de pausa">
      {isPaused ? (
        <Button onClick={onResume}>Continuar</Button>
      ) : (
        <Button onClick={onPause}>Pausar</Button>
      )}
    </div>
  );
}
