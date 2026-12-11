import { Button } from '../components/ui/Button';
import { CharacterSprite } from '../components/ui/CharacterSprite';

interface IntroductionProps {
  onBegin: () => void;
}

export function Introduction({ onBegin }: IntroductionProps) {
  return (
    <section className="screen narrative-screen" aria-labelledby="introduction-title">
      <div className="narrative-composition">
        <div className="narrative-copy">
          <p className="screen-eyebrow">Briefing // canal seguro</p>
          <h1 id="introduction-title">Infiltração iniciada</h1>
          <p>
            Kai identificou dados confidenciais na infraestrutura da Omnicorp.
            Supere os três protocolos antes que a integridade da conexão alcance zero.
          </p>
          <p>Interaja pelos botões e pelas interfaces do sistema. O mouse será suficiente.</p>
          <Button onClick={onBegin}>Confirmar início da invasão</Button>
        </div>
        <div className="narrative-characters" aria-label="Personagens da missão">
          <CharacterSprite character="kai" state="scanner" decorative />
          <CharacterSprite character="omnicorp" state="alert" decorative />
        </div>
      </div>
    </section>
  );
}
