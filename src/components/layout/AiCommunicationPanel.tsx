import { CharacterSprite } from '../ui/CharacterSprite';
import type { NarrativeEvent } from '../../types/narrative';

interface AiCommunicationPanelProps {
  event: NarrativeEvent | null;
  isPaused: boolean;
}

export function AiCommunicationPanel({
  event,
  isPaused,
}: AiCommunicationPanelProps) {
  return (
    <aside
      className={`ai-communication-panel ${event && event.priority >= 80 ? 'ai-communication-panel--urgent' : ''}`}
      aria-label="Comunicação da Omnicorp"
      aria-live="polite"
    >
      <div className="ai-communication-avatar" aria-hidden="true">
        <CharacterSprite
          character="omnicorp"
          state={event?.omnicorpState ?? 'idle'}
          decorative
        />
      </div>
      <div className="ai-communication-copy">
        <span className="ai-communication-speaker">
          OMNICORP // {isPaused ? 'CANAL EM PAUSA' : 'UNIDADE ANTAGONISTA'}
        </span>
        <p>{event?.message ?? 'Nenhuma ameaça detectada no canal narrativo.'}</p>
      </div>
    </aside>
  );
}
