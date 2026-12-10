import { useEffect, useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { Button } from '../ui/Button';
import { ConfirmDialog } from '../ui/ConfirmDialog';
import { Dialog } from '../ui/Dialog';
import { PauseControls } from './PauseControls';

type PendingAction = 'restart' | 'menu' | null;

interface PauseMenuProps {
  canPause: boolean;
  onOpenSettings: () => void;
  onRestart: () => void;
  onReturnToMenu: () => void;
}

export function PauseMenu({
  canPause,
  onOpenSettings,
  onRestart,
  onReturnToMenu,
}: PauseMenuProps) {
  const isPaused = useGameStore((state) => state.isPaused);
  const pause = useGameStore((state) => state.pause);
  const resume = useGameStore((state) => state.resume);
  const [pendingAction, setPendingAction] = useState<PendingAction>(null);

  useEffect(() => {
    if (!canPause || isPaused) return undefined;
    const pauseOnBlur = () => pause();
    const pauseWhenHidden = () => {
      if (document.hidden) pause();
    };
    window.addEventListener('blur', pauseOnBlur);
    document.addEventListener('visibilitychange', pauseWhenHidden);
    return () => {
      window.removeEventListener('blur', pauseOnBlur);
      document.removeEventListener('visibilitychange', pauseWhenHidden);
    };
  }, [canPause, isPaused, pause]);

  if (!canPause) return null;

  const openSettings = () => {
    if (!isPaused) pause();
    onOpenSettings();
  };

  const confirmPendingAction = () => {
    const action = pendingAction;
    setPendingAction(null);
    if (action === 'restart') onRestart();
    if (action === 'menu') onReturnToMenu();
  };

  return (
    <>
      {!isPaused ? (
        <nav className="game-controls" aria-label="Controles da partida">
          <PauseControls isPaused={false} onPause={pause} onResume={resume} />
        </nav>
      ) : null}
      <Dialog title="Partida pausada" open={isPaused}>
        <p>O progresso e os temporizadores estão preservados. Escolha uma ação.</p>
        <PauseControls isPaused onPause={pause} onResume={resume} />
        <div className="modal-actions">
          <Button onClick={openSettings}>Configurações</Button>
          <Button onClick={() => setPendingAction('restart')}>Reiniciar partida</Button>
          <Button onClick={() => setPendingAction('menu')}>Abandonar para o menu</Button>
        </div>
      </Dialog>
      <ConfirmDialog
        open={pendingAction !== null}
        title={pendingAction === 'restart' ? 'Reiniciar partida?' : 'Abandonar partida?'}
        description={
          pendingAction === 'restart'
            ? 'A partida atual e todo o seu progresso serão reiniciados.'
            : 'A partida atual será encerrada e o progresso será perdido.'
        }
        confirmLabel={pendingAction === 'restart' ? 'Reiniciar' : 'Abandonar'}
        onConfirm={confirmPendingAction}
        onCancel={() => setPendingAction(null)}
      />
    </>
  );
}
