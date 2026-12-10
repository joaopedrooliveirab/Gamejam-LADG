import { Button } from '../components/ui/Button';

interface ExtractionProps {
  onExtract: () => void;
  integrity: number;
  elapsedSeconds: number;
}

export function Extraction({ onExtract, integrity, elapsedSeconds }: ExtractionProps) {
  return (
    <section className="screen narrative-screen extraction-screen" aria-labelledby="extraction-title">
      <p className="screen-eyebrow">Protocolo concluído // canal de saída</p>
      <h1 id="extraction-title">Extração dos arquivos</h1>
      <p>Servidor central localizado. Integridade atual: {integrity}%.</p>
      <p>Tempo registrado: {elapsedSeconds}s.</p>
      <Button onClick={onExtract}>Confirmar extração</Button>
    </section>
  );
}
