import { motion, useReducedMotion } from 'motion/react';
import { useCallback, useRef, useState } from 'react';
import type { DragEvent } from 'react';
import { Button } from '../../components/ui/Button';
import { CharacterSprite } from '../../components/ui/CharacterSprite';
import { TimerDisplay } from '../../components/ui/TimerDisplay';
import { useGameTimer } from '../../hooks/useGameTimer';
import { useGameStore } from '../../store/gameStore';
import { useSettingsStore } from '../../store/settingsStore';
import { DEFRAGMENTATION_ROUNDS } from './data';
import {
  createEventGate,
  createFragmentAnswer,
  placeFragment,
  removeFragment,
  resolveDefragmentationTimeout,
  validateAnswer,
} from './rules';
import type { FragmentAnswer } from './types';

export function DefragmentationPuzzle() {
  const [roundIndex, setRoundIndex] = useState(0);

  return (
    <DefragmentationRound
      key={roundIndex}
      roundIndex={roundIndex}
      onRoundComplete={() => setRoundIndex((current) => current + 1)}
    />
  );
}

interface DefragmentationRoundProps {
  roundIndex: number;
  onRoundComplete: () => void;
}

function DefragmentationRound({ roundIndex, onRoundComplete }: DefragmentationRoundProps) {
  const round = DEFRAGMENTATION_ROUNDS[roundIndex];
  const [answer, setAnswer] = useState<FragmentAnswer>(() =>
    createFragmentAnswer(round.word),
  );
  const [started, setStarted] = useState(false);
  const [selectedFragmentId, setSelectedFragmentId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('Confirme o início para ativar o temporizador.');
  const gateRef = useRef(createEventGate());
  const isPaused = useGameStore((state) => state.isPaused);
  const applyDamage = useGameStore((state) => state.applyDamage);
  const reduceEffects = useSettingsStore((state) => state.reduceEffects);
  const prefersReducedMotion = useReducedMotion();
  const shouldReduceEffects = reduceEffects || prefersReducedMotion === true;

  const handleTimeout = useCallback(() => {
    if (!gateRef.current.tryProcess()) return;
    const timeoutResult = resolveDefragmentationTimeout(
      useGameStore.getState().integrity,
    );
    applyDamage(15);
    useGameStore.getState().publishNarrativeEvent('PLAYER_ERROR', {
      protocol: 'DEFRAGMENTATION',
      source: 'defragmentation',
    });
    setFeedback(
      timeoutResult.defeated
        ? 'Tempo esgotado. Integridade perdida.'
        : 'Tempo esgotado. -15 pontos de integridade. Reinicie a rodada para tentar novamente.',
    );
    setStarted(false);
    setSelectedFragmentId(null);
    if (timeoutResult.shouldResetRound) {
      setAnswer(createFragmentAnswer(round.word));
    }
    gateRef.current = createEventGate();
  }, [applyDamage, round.word]);

  const remainingSeconds = useGameTimer({
    durationSeconds: round.durationSeconds,
    isStarted: started,
    isPaused,
    onExpire: handleTimeout,
    resetKey: round.roundNumber,
  });

  const restartAnswer = () => {
    if (!started || isPaused) return;
    setAnswer(createFragmentAnswer(round.word));
    setSelectedFragmentId(null);
  };

  const handleFragmentClick = (fragmentId: string) => {
    if (!started || isPaused) return;
    setSelectedFragmentId(fragmentId);
  };

  const handleSlotClick = (slotIndex: number) => {
    if (!started || isPaused) return;
    const occupant = answer.slots[slotIndex];
    if (!selectedFragmentId) {
      if (occupant) {
        setAnswer((current) => removeFragment(current, occupant.id));
        setFeedback('Fragmento removido e devolvido ao conjunto.');
      }
      return;
    }
    setAnswer((current) => placeFragment(current, selectedFragmentId, slotIndex));
    setSelectedFragmentId(null);
  };

  const handleDragStart = (
    event: DragEvent<HTMLButtonElement>,
    fragmentId: string,
  ) => {
    if (!started || isPaused) {
      event.preventDefault();
      return;
    }
    event.dataTransfer.setData('text/plain', fragmentId);
    event.dataTransfer.effectAllowed = 'move';
  };

  const handleDrop = (
    event: DragEvent<HTMLButtonElement>,
    slotIndex: number,
  ) => {
    event.preventDefault();
    if (!started || isPaused) return;
    const fragmentId = event.dataTransfer.getData('text/plain');
    if (fragmentId) {
      setAnswer((current) => placeFragment(current, fragmentId, slotIndex));
    }
  };

  const handleConfirm = () => {
    if (!started || isPaused) return;
    if (!gateRef.current.tryProcess()) return;

    const result = validateAnswer(answer, round.word);
    if (!result.complete) {
      gateRef.current = createEventGate();
      setFeedback('Complete todos os espaços antes de confirmar.');
      return;
    }
    if (!result.correct) {
      gateRef.current = createEventGate();
      applyDamage(10);
      useGameStore.getState().publishNarrativeEvent('PLAYER_ERROR', {
        protocol: 'DEFRAGMENTATION',
        source: 'defragmentation',
      });
      setFeedback('Senha incorreta. -10 pontos de integridade.');
      return;
    }

    useGameStore.getState().publishNarrativeEvent('PLAYER_SUCCESS', {
      protocol: 'DEFRAGMENTATION',
      source: 'defragmentation',
    });
    setFeedback(`Senha correta na rodada ${round.roundNumber}.`);
    if (round.roundNumber === 3) {
      useGameStore.getState().completeProtocol('DEFRAGMENTATION');
    } else {
      onRoundComplete();
    }
  };

  if (roundIndex >= DEFRAGMENTATION_ROUNDS.length) return null;

  return (
    <section className="screen defragmentation-puzzle" aria-labelledby="defrag-title">
      <div className="puzzle-character-strip" aria-hidden="true">
        <CharacterSprite character="kai" state="scanner" decorative />
        <CharacterSprite
          character="omnicorp"
          state={feedback.includes('incorreta') || feedback.includes('Tempo esgotado') ? 'attack' : 'idle'}
          decorative
        />
      </div>
      <p className="screen-eyebrow">Protocolo 01 // reconstrução de dados</p>
      <h1 id="defrag-title">Desfragmentação</h1>
      <p className="round-marker">Rodada {round.roundNumber} de 3</p>
      <p className="puzzle-hint"><strong>Dica:</strong> {round.hint}</p>

      {!started ? (
        <div className="puzzle-onboarding">
          <p className="puzzle-instructions">Organize todos os fragmentos no espaço correspondente.</p>
          <Button
            onClick={() => {
              gateRef.current = createEventGate();
              setStarted(true);
              setFeedback('Desfragmentação iniciada.');
            }}
          >
            Iniciar rodada
          </Button>
        </div>
      ) : (
        <>
          <TimerDisplay remainingSeconds={remainingSeconds} />
          <div className="answer-slots" aria-label="Espaços da senha">
            {answer.slots.map((fragment, slotIndex) => (
              <motion.button
                key={`slot-${slotIndex}`}
                type="button"
                className="data-slot"
                onClick={() => handleSlotClick(slotIndex)}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => handleDrop(event, slotIndex)}
                whileHover={shouldReduceEffects ? undefined : { scale: 1.04 }}
                aria-label={`Espaço ${slotIndex + 1}${fragment ? `: ${fragment.character}` : ': vazio'}`}
              >
                {fragment?.character ?? '_'}
              </motion.button>
            ))}
          </div>

          <div className="fragment-pool" aria-label="Fragmentos embaralhados">
            {answer.fragments
              .filter((fragment) => fragment.slotIndex === null)
              .map((fragment) => (
                <button
                  key={fragment.id}
                  type="button"
                  draggable
                  onDragStart={(event) => handleDragStart(event, fragment.id)}
                  onClick={() => handleFragmentClick(fragment.id)}
                  aria-pressed={selectedFragmentId === fragment.id}
                  aria-label={`Fragmento ${fragment.character}`}
                >
                  {fragment.character}
                </button>
              ))}
          </div>

          <div className="puzzle-actions">
            <Button onClick={restartAnswer}>Limpar organização</Button>
            <Button onClick={handleConfirm}>Confirmar senha</Button>
          </div>
        </>
      )}

      <p className="puzzle-feedback" role="status" aria-live="polite">{feedback}</p>
    </section>
  );
}
