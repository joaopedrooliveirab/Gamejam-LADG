import { Button } from '../components/ui/Button';
import { CharacterSprite } from '../components/ui/CharacterSprite';

interface MainMenuProps {
  onStart: () => void;
  onOpenSettings: () => void;
  onOpenCredits: () => void;
}

export function MainMenu({ onStart, onOpenSettings, onOpenCredits }: MainMenuProps) {
  return (
    <section className="screen menu-screen" aria-labelledby="game-title">
      <div className="menu-topline" aria-hidden="true">
        <span>KAI_OS / CONSOLE DE ACESSO</span>
        <span>SESSÃO LOCAL // 01</span>
      </div>
      <div className="menu-hero">
        <div className="menu-copy">
          <p className="screen-eyebrow">Omnicorp / invasão digital / KAI_OS</p>
          <h1 id="game-title">
            <span>IMPRESS_</span>
            <span className="menu-title-suffix">BOOYAH</span>
          </h1>
          <p className="menu-subtitle">Acesso não autorizado // operação fictícia</p>
          <nav aria-label="Menu principal">
            <Button onClick={onStart}>Iniciar invasão</Button>
            <Button onClick={onOpenSettings}>Configurações</Button>
            <Button onClick={onOpenCredits}>Créditos</Button>
          </nav>
        </div>
        <div className="menu-artwork">
          <div className="artwork-characters">
            <div className="character-slot">
              <CharacterSprite character="kai" state="idle" decorative />
              <span className="artwork-caption">Kai // KAI_OS</span>
            </div>
            <div className="character-slot character-slot--hostile">
              <CharacterSprite character="omnicorp" state="idle" decorative />
              <span className="artwork-caption">Omnicorp // ameaça</span>
            </div>
          </div>
        </div>
      </div>
      <div className="menu-bottomline" aria-hidden="true">
        <span>Ambiente simulado / nenhum sistema externo conectado</span>
        <span>Build // MVP</span>
      </div>
    </section>
  );
}
