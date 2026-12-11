import { Button } from '../components/ui/Button';
import { CharacterSprite } from '../components/ui/CharacterSprite';

interface VictoryProps {
  integrity: number;
  elapsedSeconds: number;
  onRestart: () => void;
  onMenu: () => void;
}

export function Victory({ integrity, elapsedSeconds, onRestart, onMenu }: VictoryProps) {
  return (
    <section className="screen result-screen result-screen--success" role="status" aria-labelledby="victory-title">
      <div className="narrative-composition">
        <div className="narrative-copy">
          <p className="screen-eyebrow">KAI_OS // controle recuperado</p>
          <h1 id="victory-title">Missão concluída</h1>
          <p>Os arquivos confidenciais foram extraidos.</p>
          <dl>
            <dt>Integridade restante</dt>
            <dd>{integrity}%</dd>
            <dt>Tempo total</dt>
            <dd>{elapsedSeconds}s</dd>
          </dl>
          <Button onClick={onRestart}>Jogar novamente</Button>
          <Button onClick={onMenu}>Retornar ao menu</Button>
        </div>
        <div className="narrative-characters" aria-label="Personagens após a vitória">
          <CharacterSprite character="kai" state="idle" decorative />
          <CharacterSprite character="omnicorp" state="shutdown" frame={2} decorative />
        </div>
      </div>
    </section>
  );
}
