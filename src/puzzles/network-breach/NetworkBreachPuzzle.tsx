import { useCallback, useState } from 'react';
import { Button } from '../../components/ui/Button';
import { CharacterSprite } from '../../components/ui/CharacterSprite';
import { TimerDisplay } from '../../components/ui/TimerDisplay';
import { BALANCE } from '../../config/balance';
import { useGameTimer } from '../../hooks/useGameTimer';
import { useGameStore } from '../../store/gameStore';
import { NETWORK_MAPS } from './maps';
import { NetworkMap } from './NetworkMap';
import { NetworkBreachSession } from './networkRules';
import type { NetworkSessionSnapshot } from './types';

export function NetworkBreachPuzzle() {
  const [session] = useState(() => new NetworkBreachSession(NETWORK_MAPS));
  const [snapshot, setSnapshot] = useState<NetworkSessionSnapshot>(() => session.snapshot);
  const [feedback, setFeedback] = useState('Confirme o início para abrir o mapa de rede.');
  const isPaused = useGameStore((state) => state.isPaused);
  const applyDamage = useGameStore((state) => state.applyDamage);
  const completeProtocol = useGameStore((state) => state.completeProtocol);

  const syncSnapshot = useCallback(() => setSnapshot(session.snapshot), [session]);

  const handleTimeout = useCallback(() => {
    if (!session.timeout(snapshot.runId)) return;
    syncSnapshot();
    setFeedback(
      `Tempo esgotado. -${BALANCE.networkBreach.timeoutDamage} pontos de integridade. O mapa atual foi reiniciado.`,
    );
    applyDamage(BALANCE.networkBreach.timeoutDamage);
    useGameStore.getState().publishNarrativeEvent('PLAYER_ERROR', {
      protocol: 'NETWORK_BREACH',
      source: 'network-breach',
    });
  }, [applyDamage, session, snapshot.runId, syncSnapshot]);

  const remainingSeconds = useGameTimer({
    durationSeconds: BALANCE.networkBreach.duration,
    isStarted: snapshot.started,
    isPaused,
    onExpire: handleTimeout,
    resetKey: snapshot.runId,
  });

  const handleStart = () => {
    if (isPaused || !session.startMap()) return;
    syncSnapshot();
    setFeedback(`Mapa ${session.snapshot.mapIndex + 1} iniciado. Alcance o servidor de destino.`);
  };

  const handleSelectNode = (nodeId: string) => {
    if (!snapshot.started || isPaused) return;
    const outcome = session.selectNode(nodeId);
    if (!outcome) return;
    syncSnapshot();
    setFeedback(outcome.selection.message);

    if (outcome.selection.penalty > 0) {
      applyDamage(outcome.selection.penalty);
      useGameStore.getState().publishNarrativeEvent('PLAYER_ERROR', {
        protocol: 'NETWORK_BREACH',
        source: 'network-breach',
      });
    } else if (outcome.selection.moved) {
      useGameStore.getState().publishNarrativeEvent('PLAYER_SUCCESS', {
        protocol: 'NETWORK_BREACH',
        source: 'network-breach',
      });
    }
    if (outcome.mapCompleted && outcome.protocolCompleted) {
      setFeedback('Os dois mapas foram invadidos. Iniciando extração dos dados.');
      completeProtocol('NETWORK_BREACH');
    } else if (outcome.mapCompleted) {
      setFeedback('Mapa 1 concluído. O segundo mapa está pronto para iniciar.');
    }
  };

  const mapNumber = Math.min(snapshot.mapIndex + 1, BALANCE.networkBreach.mapCount);

  return (
    <section className="screen network-breach-puzzle" aria-labelledby="network-title">
      <div className="puzzle-character-strip" aria-hidden="true">
        <CharacterSprite character="kai" state="scanner" decorative />
        <CharacterSprite
          character="omnicorp"
          state={feedback.includes('bloqueada') || feedback.includes('Tempo esgotado') ? 'attack' : 'alert'}
          decorative
        />
      </div>
      <p className="screen-eyebrow">Protocolo 03 // topologia simulada</p>
      <h1 id="network-title">Invasão de rede</h1>
      <p className="puzzle-instructions">Selecione nós conectados para alcançar o servidor de destino.</p>
      <p className="puzzle-instructions">
        Conexões tracejadas marcadas com X estão bloqueadas; cada tentativa custa{' '}
        {BALANCE.networkBreach.blockedConnectionDamage} pontos.
      </p>
      <p className="puzzle-counter">Mapa {mapNumber} de {BALANCE.networkBreach.mapCount}</p>

      <NetworkMap map={snapshot.map} onSelectNode={handleSelectNode} />

      {snapshot.started ? (
        <TimerDisplay remainingSeconds={remainingSeconds} />
      ) : !snapshot.completed ? (
        <div>
          <div className="puzzle-onboarding">
            <p className="puzzle-instructions">
              O temporizador de {BALANCE.networkBreach.duration} segundos inicia somente após a
              confirmação.
            </p>
            <Button onClick={handleStart}>Iniciar mapa</Button>
          </div>
        </div>
      ) : null}

      <p className="puzzle-feedback" role="status" aria-live="polite">{feedback}</p>
    </section>
  );
}
