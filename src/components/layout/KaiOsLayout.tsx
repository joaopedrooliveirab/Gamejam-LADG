import type { ReactNode } from 'react';
import { getIntegrityLevel } from '../../utils/integrity';

interface KaiOsLayoutProps {
  protocolName: string;
  reduceEffects: boolean;
  integrity: number;
  children: ReactNode;
}

export function KaiOsLayout({ protocolName, reduceEffects, integrity, children }: KaiOsLayoutProps) {
  return (
    <main
      className="kai-os-layout"
      data-reduce-effects={reduceEffects}
      data-integrity-level={getIntegrityLevel(integrity)}
    >
      <header className="kai-os-header">
        <div className="kai-os-brand">
          <span className="kai-os-mark" aria-hidden="true">K/</span>
          <span className="kai-os-brand-copy">
            <strong>KAI_OS</strong>
            <small>Interface de invasão simulada</small>
          </span>
        </div>
        <div className="kai-os-status">
          <span className="connection-indicator">Sessão local</span>
          <span className="protocol-label">{protocolName}</span>
        </div>
      </header>
      <section className="kai-os-content" aria-live="polite">{children}</section>
      <footer className="kai-os-footer" aria-hidden="true">
        <span>OMNICORP // AMBIENTE FICTÍCIO</span>
        <span>SEM CONEXÃO EXTERNA</span>
      </footer>
    </main>
  );
}
