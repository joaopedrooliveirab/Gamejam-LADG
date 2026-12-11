import { useState } from 'react';
import { KaiOsLayout } from './components/layout/KaiOsLayout';
import { PauseMenu } from './components/layout/PauseMenu';
import { SettingsPanel } from './components/layout/SettingsPanel';
import { CorruptionIndicator } from './components/ui/CorruptionIndicator';
import { EventTerminal } from './components/ui/EventTerminal';
import { IntegrityBar } from './components/ui/IntegrityBar';
import { ProgressIndicator } from './components/ui/ProgressIndicator';
import { AiCommunicationPanel } from './components/layout/AiCommunicationPanel';
import { NarrativeInterference } from './components/effects/NarrativeInterference';
import { GameOver } from './screens/GameOver';
import { Introduction } from './screens/Introduction';
import { MainMenu } from './screens/MainMenu';
import { Extraction } from './screens/Extraction';
import { Victory } from './screens/Victory';
import { DefragmentationPuzzle } from './puzzles/defragmentation/DefragmentationPuzzle';
import { NetworkBreachPuzzle } from './puzzles/network-breach/NetworkBreachPuzzle';
import { TaskManagerPuzzle } from './puzzles/task-manager/TaskManagerPuzzle';
import { useGameElapsedTime } from './hooks/useGameElapsedTime';
import { useGameStore } from './store/gameStore';
import { useSettingsStore } from './store/settingsStore';
import type { GameStatus } from './types/game';

function protocolName(protocol: number | null): string {
  if (protocol === 0) return 'Desfragmentação';
  if (protocol === 1) return 'Gerenciamento de processos';
  if (protocol === 2) return 'Invasão de rede';
  return 'Não identificado';
}

function systemLabel(status: GameStatus): string {
  const labels: Record<GameStatus, string> = {
    MENU: 'Menu principal',
    INTRODUCTION: 'Briefing',
    DEFRAGMENTATION: 'Protocolo 01',
    TASK_MANAGER: 'Protocolo 02',
    NETWORK_BREACH: 'Protocolo 03',
    EXTRACTION: 'Extração',
    VICTORY: 'Missão concluída',
    GAME_OVER: 'Conexão perdida',
  };
  return labels[status];
}

export default function App() {
  useGameElapsedTime();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const integrity = useGameStore((state) => state.integrity);
  const corruption = useGameStore((state) => state.corruption);
  const completedProtocols = useGameStore((state) => state.completedProtocols);
  const currentProtocol = useGameStore((state) => state.currentProtocol);
  const elapsedSeconds = useGameStore((state) => state.elapsedSeconds);
  const status = useGameStore((state) => state.status);
  const startGame = useGameStore((state) => state.startGame);
  const startProtocol = useGameStore((state) => state.startProtocol);
  const goToVictory = useGameStore((state) => state.goToVictory);
  const goToGameOver = useGameStore((state) => state.goToGameOver);
  const restart = useGameStore((state) => state.restart);
  const returnToMenu = useGameStore((state) => state.returnToMenu);
  const reduceEffects = useSettingsStore((state) => state.reduceEffects);
  const isPaused = useGameStore((state) => state.isPaused);
  const narrativeEvent = useGameStore((state) => state.narrativeEvent);
  const narrativeHistory = useGameStore((state) => state.narrativeHistory);

  const beginFirstProtocol = () => startProtocol('DEFRAGMENTATION');

  let content;
  if (status === 'MENU') {
    content = (
      <MainMenu
        onStart={startGame}
        onOpenSettings={() => setSettingsOpen(true)}
        onOpenCredits={() => undefined}
      />
    );
  } else if (status === 'INTRODUCTION') {
    content = <Introduction onBegin={beginFirstProtocol} />;
  } else if (status === 'DEFRAGMENTATION') {
    content = <DefragmentationPuzzle />;
  } else if (status === 'TASK_MANAGER') {
    content = <TaskManagerPuzzle />;
  } else if (status === 'NETWORK_BREACH') {
    content = <NetworkBreachPuzzle />;
  } else if (status === 'EXTRACTION') {
    content = (
      <Extraction
        integrity={integrity}
        elapsedSeconds={elapsedSeconds}
        onExtract={goToVictory}
      />
    );
  } else if (status === 'VICTORY') {
    content = (
      <Victory
        integrity={integrity}
        elapsedSeconds={elapsedSeconds}
        onRestart={restart}
        onMenu={returnToMenu}
      />
    );
  } else {
    content = (
      <GameOver
        protocolName={protocolName(currentProtocol)}
        onRestart={restart}
        onMenu={returnToMenu}
      />
    );
  }

  return (
    <KaiOsLayout
      protocolName={systemLabel(status)}
      reduceEffects={reduceEffects}
      integrity={integrity}
    >
      {status === 'MENU' ? content : (
        <div className="game-workspace">
          <aside className="system-telemetry" aria-label="Telemetria do sistema">
            <div className="system-metrics">
              <IntegrityBar integrity={integrity} />
              <CorruptionIndicator corruption={corruption} />
              <ProgressIndicator completed={completedProtocols.length} total={3} />
            </div>
            <AiCommunicationPanel
              key={narrativeEvent?.id ?? 'narrative-initial'}
              event={narrativeEvent}
              isPaused={isPaused}
            />
            <EventTerminal
              events={narrativeHistory.map((event) => event.message)}
            />
          </aside>
          <section className="game-stage" aria-label="Área de jogo">
            <NarrativeInterference
              event={narrativeEvent}
              reduceEffects={reduceEffects}
              paused={isPaused}
              integrity={integrity}
            />
            <div className="game-stage-toolbar">
              <span className="stage-label">Canal de controle // KAI_OS</span>
              <PauseMenu
                canPause={status !== 'VICTORY' && status !== 'GAME_OVER'}
                onOpenSettings={() => setSettingsOpen(true)}
                onRestart={restart}
                onReturnToMenu={returnToMenu}
              />
            </div>
            {import.meta.env.DEV && status !== 'VICTORY' && status !== 'GAME_OVER' ? (
              <button className="dev-control" type="button" onClick={goToGameOver}>
                Simular derrota (desenvolvimento)
              </button>
            ) : null}
            {content}
          </section>
        </div>
      )}
      <SettingsPanel open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </KaiOsLayout>
  );
}
