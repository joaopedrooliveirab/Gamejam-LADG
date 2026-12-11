import { useCallback, useEffect, useRef, useState } from 'react';
import { Button } from '../../components/ui/Button';
import { CharacterSprite } from '../../components/ui/CharacterSprite';
import { TimerDisplay } from '../../components/ui/TimerDisplay';
import { BALANCE } from '../../config/balance';
import { useGameStore } from '../../store/gameStore';
import { MALICIOUS_CODE } from './data';
import { ProcessManagerSession } from './processRules';
import { ProcessWindow } from './ProcessWindow';
import type { ProcessModel } from './types';

interface ProcessAttempt {
  processes: ProcessModel[];
  neutralized: number;
  completed: boolean;
}

export function TaskManagerPuzzle() {
  const [started, setStarted] = useState(false);
  const [attempt, setAttempt] = useState<ProcessAttempt>({
    processes: [],
    neutralized: 0,
    completed: false,
  });
  const [feedback, setFeedback] = useState('Confirme o início para ativar o protocolo.');
  const [remainingSeconds, setRemainingSeconds] = useState<number>(BALANCE.taskManager.duration);
  const [session] = useState(() => new ProcessManagerSession());
  const remainingRef = useRef<number>(BALANCE.taskManager.duration);
  const generationRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const expirationRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const deadlineRef = useRef<number | null>(null);
  const isPaused = useGameStore((state) => state.isPaused);
  const applyDamage = useGameStore((state) => state.applyDamage);
  const completeProtocol = useGameStore((state) => state.completeProtocol);

  const syncAttempt = useCallback(() => {
    setAttempt({
      processes: session.activeProcesses,
      neutralized: session.neutralizedCount,
      completed: session.isCompleted,
    });
  }, [session]);

  const stopTimers = useCallback(() => {
    if (generationRef.current !== null) clearInterval(generationRef.current);
    if (timerRef.current !== null) clearInterval(timerRef.current);
    if (expirationRef.current !== null) clearInterval(expirationRef.current);
    generationRef.current = null;
    timerRef.current = null;
    expirationRef.current = null;
  }, []);

  const resetAttempt = useCallback(() => {
    stopTimers();
    session.reset();
    deadlineRef.current = null;
    remainingRef.current = BALANCE.taskManager.duration;
    setAttempt({ processes: [], neutralized: 0, completed: false });
    setRemainingSeconds(BALANCE.taskManager.duration);
  }, [session, stopTimers]);

  const applyProcessDamage = useCallback((damage: number) => {
    applyDamage(damage);
    if (useGameStore.getState().integrity === 0) {
      session.stop();
      stopTimers();
      deadlineRef.current = null;
      setStarted(false);
    }
  }, [applyDamage, session, stopTimers]);

  useEffect(() => {
    if (!started || attempt.completed) return;
    if (isPaused) {
      const now = performance.now();
      session.pause(now);
      if (deadlineRef.current !== null) {
        const remainingMilliseconds = Math.max(0, deadlineRef.current - now);
        const pausedRemaining = Math.max(0, Math.ceil(remainingMilliseconds / 1000));
        remainingRef.current = pausedRemaining;
        setRemainingSeconds(pausedRemaining);
        deadlineRef.current = null;
      }
      return;
    }
    const now = performance.now();
    if (session.isPaused) session.resume(now);
    if (deadlineRef.current === null) {
      deadlineRef.current = now + remainingRef.current * 1000;
    }

    timerRef.current = setInterval(() => {
      if (useGameStore.getState().isPaused) return;
      if (deadlineRef.current === null) return;
      const remainingMilliseconds = deadlineRef.current - performance.now();
      const nextRemaining = Math.max(0, Math.ceil(remainingMilliseconds / 1000));
      remainingRef.current = nextRemaining;
      setRemainingSeconds(nextRemaining);
      if (nextRemaining === 0) {
        stopTimers();
        session.stop();
        deadlineRef.current = null;
        const integrityBeforeTimeout = useGameStore.getState().integrity;
        applyDamage(15);
        setFeedback('Tempo esgotado. -15 pontos de integridade.');
        if (integrityBeforeTimeout > 15) {
          resetAttempt();
        }
        setStarted(false);
      }
    }, 100);

    expirationRef.current = setInterval(() => {
      if (useGameStore.getState().isPaused) return;
      const previousCount = session.activeProcessCount;
      const damage = session.expireDue(performance.now());
      if (session.activeProcessCount !== previousCount) syncAttempt();
      if (damage > 0) {
        setFeedback('Uma ameaça expirou. -5 pontos de integridade.');
        useGameStore.getState().publishNarrativeEvent('PLAYER_ERROR', {
          protocol: 'TASK_MANAGER',
          source: 'task-manager',
        });
        applyProcessDamage(damage);
      }
    }, 250);

    generationRef.current = setInterval(() => {
      if (useGameStore.getState().isPaused) return;
      const generated = session.generate(performance.now());
      if (generated !== null) syncAttempt();
    }, 1200);

    return stopTimers;
  }, [
    applyDamage,
    applyProcessDamage,
    attempt.completed,
    isPaused,
    resetAttempt,
    session,
    started,
    stopTimers,
    syncAttempt,
  ]);

  useEffect(
    () => () => {
      session.stop();
      stopTimers();
    },
    [session, stopTimers],
  );

  const handleClose = (processId: string) => {
    if (isPaused) return;
    const { result, completed } = session.close(processId);
    if (!result.unique) return;
    syncAttempt();

    if (result.kind === 'LEGITIMATE') {
      setFeedback('Processo legítimo encerrado. -10 pontos de integridade.');
      useGameStore.getState().publishNarrativeEvent('PLAYER_ERROR', {
        protocol: 'TASK_MANAGER',
        source: 'task-manager',
      });
      applyProcessDamage(result.damage);
    } else if (result.neutralized) {
      setFeedback(
        `Ameaça neutralizada. ${session.neutralizedCount}/${BALANCE.taskManager.requiredNeutralizations}.`,
      );
      useGameStore.getState().publishNarrativeEvent('PLAYER_SUCCESS', {
        protocol: 'TASK_MANAGER',
        source: 'task-manager',
      });
      if (completed) {
        stopTimers();
        deadlineRef.current = null;
        completeProtocol('TASK_MANAGER');
      }
    }
  };

  const begin = () => {
    resetAttempt();
    session.start(performance.now());
    setStarted(true);
    setFeedback('Gerenciador iniciado.');
  };

  const activeProcesses = attempt.processes;

  return (
    <section className="screen task-manager-puzzle" aria-labelledby="task-title">
      <div className="puzzle-character-strip" aria-hidden="true">
        <CharacterSprite character="kai" state="scanner" decorative />
        <CharacterSprite
          character="omnicorp"
          state={feedback.includes('legítimo') || feedback.includes('expirou') || feedback.includes('Tempo esgotado') ? 'attack' : 'alert'}
          decorative
        />
      </div>
      <p className="screen-eyebrow">Protocolo 02 // monitor de processos</p>
      <h1 id="task-title">Gerenciamento de processos</h1>
      <p className="puzzle-instructions">
        Instruções: feche somente processos cujo código seja {MALICIOUS_CODE}.
      </p>
      <p className="puzzle-counter">
        Ameaças neutralizadas: {attempt.neutralized}/{BALANCE.taskManager.requiredNeutralizations}
      </p>

      {!started ? (
        <div className="puzzle-onboarding">
          <p className="puzzle-instructions">
            O temporizador e a geração começarão somente após a confirmação.
          </p>
          <Button onClick={begin}>Iniciar gerenciador</Button>
        </div>
      ) : (
        <>
          <TimerDisplay remainingSeconds={remainingSeconds} />
          <div className="process-area" aria-label="Janelas de processos">
            {activeProcesses.map((process) => (
              <ProcessWindow key={process.id} process={process} onClose={handleClose} />
            ))}
          </div>
        </>
      )}

      <p className="puzzle-feedback" role="status" aria-live="polite">{feedback}</p>
    </section>
  );
}
