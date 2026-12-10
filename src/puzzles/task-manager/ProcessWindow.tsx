import { Button } from '../../components/ui/Button';
import type { ProcessModel } from './types';

interface ProcessWindowProps {
  process: ProcessModel;
  onClose: (processId: string) => void;
}

export function ProcessWindow({ process, onClose }: ProcessWindowProps) {
  return (
    <article
      className="process-window"
      style={{ left: `${process.position.x}%`, top: `${process.position.y}%` }}
      aria-label={`Processo ${process.name}, código ${process.code}`}
    >
      <header>
        <span>{process.name}</span>
        <Button
          aria-label={`Fechar processo ${process.name}`}
          onClick={() => onClose(process.id)}
        >
          X
        </Button>
      </header>
      <p>Código: {process.code}</p>
      <p>Estado: ativo</p>
    </article>
  );
}
