# IMPRESS_BOOYAH

MVP de puzzle cyberpunk desenvolvido para Game Jam com React, TypeScript e Vite.
O projeto segue metodologia Spec-Driven Development com os artefatos em
`specs/001-mvp-impress-booyah/`.

## Contexto

IMPRESS_BOOYAH é uma invasão fictícia em uma interface KAI_OS. O jogador conclui três
protocolos, preserva sua integridade e extrai os dados antes que a Omnicorp neutralize a
ameaça.

## Pré-requisitos

- Node.js 24 ou versão compatível
- npm 12 ou versão compatível

## Desenvolvimento

```bash
npm install
npm run dev
```

## Verificação

```bash
npm run test
npm run lint
npm run build
npm run preview
```

## Mecânicas

- Desfragmentação: organize fragmentos em três rodadas de 45, 35 e 25 segundos.
- Gerenciamento de processos: neutralize 12 ameaças identificadas pelo código `0x666`.
- Invasão de rede: percorra dois mapas por conexões seguras até os servidores de destino.
- Integração narratória da Omnicorp, sprites locais e redução de efeitos visuais.

## Controles

Todas as ações principais podem ser executadas com o mouse. Pausa, reinício, abandono,
configurações e confirmação de ações estão disponíveis pela interface.

## Estado do áudio

Esta versão não reproduz trilha sonora nem efeitos sonoros. Os controles de volume e
silenciamento permanecem disponíveis na interface como preparação para uma implementação
futura. Ausência de áudio não impede iniciar, concluir ou reiniciar uma partida.

## Estado das validações

Os 86 testes automatizados passaram em 16 arquivos, o lint passou e a build de produção foi
gerada com o botão `Simular derrota` ausente. O `npm run preview` foi utilizado pela equipe
para validar na versão de produção:

- a partida completa;
- os três puzzles;
- extração e vitória;
- derrota natural e reinicialização;
- pausa manual e retomada;
- pausa automática ao trocar de aba;
- preservação do tempo e do progresso durante a pausa;
- redução de efeitos visuais;
- funcionamento no Firefox.

Essas evidências não confirmam validação em Chromium/Chrome, minimização do navegador,
resoluções 1280×720 ou 1920×1080, contraste e foco visível em uma validação registrada.

A entrega mantém pendentes as tarefas manuais T124, T126, T127, T128, T130 e T137.
