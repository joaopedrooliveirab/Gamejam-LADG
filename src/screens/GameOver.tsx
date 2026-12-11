import { Button } from '../components/ui/Button';
import { CharacterSprite } from '../components/ui/CharacterSprite';

interface GameOverProps {
  protocolName: string;
  onRestart: () => void;
  onMenu: () => void;
}

export function GameOver({ protocolName, onRestart, onMenu }: GameOverProps) {
  return (
    <section className="screen result-screen result-screen--failure" role="alert" aria-labelledby="game-over-title">
      <div className="narrative-composition">
        <div className="narrative-copy">
          <p className="screen-eyebrow">Omnicorp // conexão encerrada</p>
          <h1 id="game-over-title">Conexão perdida</h1>
          <p>Falha da missão.</p>
          <p>Protocolo alcançado: {protocolName}</p>
          <Button onClick={onRestart}>Reiniciar partida</Button>
          <Button onClick={onMenu}>Retornar ao menu</Button>
        </div>
        <div className="narrative-characters narrative-characters--threat" aria-label="Omnicorp em ataque">
          <CharacterSprite character="omnicorp" state="attack" frame={1} decorative />
        </div>
      </div>
    </section>
  );
}
