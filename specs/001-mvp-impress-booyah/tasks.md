# Tasks: MVP do IMPRESS_BOOYAH

**Input**: Design documents from `/specs/001-mvp-impress-booyah/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Testes automatizados são exigidos pelas regras fundamentais e pela constituição.

**Organization**: As tarefas estão agrupadas por história de usuário para permitir implementação,
teste e entrega incrementais.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Pode ser executada em paralelo por envolver arquivos diferentes e não depender de
  tarefas incompletas.
- **[Story]**: História de usuário correspondente: US1 a US6.
- Toda tarefa inclui caminho ou diretório concreto.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Preparar o projeto na raiz existente sem sobrescrever arquivos do Spec Kit.

- [X] T001 Verificar Node.js, npm e compatibilidade local em package.json e README.md.
- [X] T002 Inicializar ou integrar React, TypeScript e Vite diretamente na raiz de game-hacker,
  preservando `.agents/`, `.specify/`, `specs/` e arquivos existentes.
- [X] T003 Adicionar e registrar React, Vite e suas ferramentas de desenvolvimento em package.json.
- [X] T004 Adicionar e registrar Zustand em package.json.
- [X] T005 Adicionar e registrar o pacote motion em package.json.
- [X] T006 [P] Adicionar e configurar Vitest em package.json e vitest.config.ts.
- [X] T007 [P] Configurar TypeScript estrito em tsconfig.json e tsconfig.app.json.
- [X] T008 [P] Configurar ESLint e scripts de lint em eslint.config.js e package.json.
- [X] T009 [P] Criar a estrutura mínima de src/, public/assets/, tests/unit/ e tests/integration/.
- [X] T010 Remover somente os arquivos demonstrativos desnecessários criados pelo template do Vite.
- [X] T011 Configurar o .gitignore sem excluir `.agents/`, `.specify/` ou os artefatos de specs/.
- [X] T012 [P] Documentar os scripts de desenvolvimento, teste, lint, build e preview em package.json.
- [X] T013 Validar a inicialização do servidor de desenvolvimento e documentar o resultado em
  specs/001-mvp-impress-booyah/quickstart.md.
- [X] T014 Validar a compilação inicial sem alterar o fluxo ou os requisitos da especificação.

**Checkpoint**: Ambiente instalado futuramente, raiz preservada, servidor funcional e build inicial compilando.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Criar a base compartilhada necessária para todos os puzzles.

**CRITICAL**: Nenhuma história de usuário pode começar antes desta fase.

- [X] T015 [P] Criar tipos compartilhados de estado, protocolo e integridade em src/types/game.ts,
  citando `data-model.md` — `Protocolo.id`, `Protocolo.phase`, `Protocolo.started` e
  `Protocolo.remainingSeconds`, além dos estados de `Partida.status`.
- [X] T016 [P] Criar tipos compartilhados de configuração em src/types/settings.ts.
- [X] T017 [P] Centralizar tempos, danos e demais parâmetros em src/config/balance.ts.
- [X] T018 [P] Centralizar a paleta, tipografia e variáveis visuais em src/styles/variables.css.
- [X] T019 Implementar a game store e ações da partida em src/store/gameStore.ts, respeitando
  `data-model.md` — `Partida.status`, `Partida.integrity` (0–100),
  `Partida.corruption = 100 - integrity`, `Partida.isPaused`,
  `Partida.completedProtocols`, `Partida.currentProtocol` (`0 | 1 | 2 | null`) e
  `Partida.elapsedSeconds` (não negativo).
- [X] T020 Implementar a settings store em src/store/settingsStore.ts, respeitando
  `data-model.md` — `Configurações.masterVolume`, `Configurações.musicVolume`,
  `Configurações.sfxVolume` (0–100), `Configurações.muted` e
  `Configurações.reduceEffects`.
- [X] T021 Implementar a máquina de estados simples em src/types/gameState.ts e
  src/utils/gameTransitions.ts.
- [X] T022 Implementar funções puras de integridade, corrupção e estados visuais em
  src/utils/integrity.ts, aplicando os limites de `data-model.md` —
  `Partida.integrity` entre 0 e 100 e `Partida.corruption`.
- [X] T023 Implementar ações centralizadas de dano, recuperação e conclusão em src/store/gameStore.ts,
  garantindo recuperação máxima de 15 pontos e integridade máxima de 100 segundo
  `data-model.md`.
- [X] T024 Implementar hooks reutilizáveis de temporizador monotônico em src/hooks/useGameTimer.ts,
  conforme o contrato `Contrato do Temporizador` de
  specs/001-mvp-impress-booyah/contracts/internal-ui-contracts.md.
- [X] T025 Implementar utilitários de limpeza de timers e listeners em src/utils/lifecycle.ts.
- [X] T026 [P] Criar componentes compartilhados de botão e caixa de diálogo em
  src/components/ui/.
- [X] T027 [P] Criar componente de layout KAI_OS em src/components/layout/KaiOsLayout.tsx.
- [X] T028 [P] Criar componentes de integridade, corrupção e progresso em src/components/ui/.
- [X] T029 [P] Criar componentes de temporizador e terminal de eventos em src/components/ui/.
- [X] T030 [P] Criar infraestrutura mínima compartilhada para futuras interfaces de pausa e
  áudio em src/components/layout/ e src/components/ui/, sem duplicar implementações completas da US5.
- [X] T031 [P] Criar testes unitários para integridade e corrupção em
  tests/unit/integrity.test.ts.
- [X] T032 [P] Criar testes unitários para transições e reinicialização da partida em
  tests/unit/gameStore.test.ts.
- [X] T033 [P] Criar testes unitários para limites da settings store em
  tests/unit/settingsStore.test.ts.

**Checkpoint**: Stores, estados, integridade, temporizadores e componentes compartilhados funcionam
antes da implementação dos puzzles.

---

## Phase 3: User Story 1 - Jogar a invasão completa (Priority: P1) 🎯 MVP

**Goal**: Disponibilizar o fluxo completo do menu à vitória ou derrota.

**Independent Test**: Iniciar uma partida, avançar pelos três protocolos com dados válidos e
alcançar vitória ou derrota sem recursos opcionais.

- [X] T034 [P] [US1] Implementar o modelo de apresentação de partida em src/screens/.
- [X] T035 [P] [US1] Implementar o menu principal em src/screens/MainMenu.tsx.
- [X] T036 [P] [US1] Implementar a introdução narrativa em src/screens/Introduction.tsx.
- [X] T037 [US1] Implementar renderização condicional das oito telas em src/App.tsx.
- [X] T038 [US1] Integrar transições sequenciais no fluxo em src/store/gameStore.ts.
- [X] T039 [US1] Implementar recuperação de até 15 pontos após cada protocolo em
  src/store/gameStore.ts.
- [X] T040 [US1] Implementar a sequência final de extração em src/screens/Extraction.tsx.
- [X] T041 [P] [US1] Implementar a tela de vitória em src/screens/Victory.tsx.
  Deve confirmar o sucesso da missão, informar integridade restante e tempo total da partida
  e oferecer reiniciar ou retornar ao menu.
- [X] T042 [P] [US1] Implementar a tela de derrota em src/screens/GameOver.tsx.
- [X] T043 [US1] Implementar reinicialização completa da partida em src/store/gameStore.ts,
  conforme `data-model.md` — `Partida.integrity = 100`, progresso inicial e estados temporizados.
- [X] T044 [US1] Impedir múltiplas chamadas de vitória e derrota em src/store/gameStore.ts.
- [X] T045 [P] [US1] Criar testes de integração do fluxo completo em
  tests/integration/fullFlow.test.ts.
- [X] T046 [P] [US1] Criar testes de vitória, derrota e reinicialização em
  tests/integration/results.test.ts.

**Checkpoint**: US1 permite uma partida completa sem polimento opcional e sem estados sem saída.

---

## Phase 4: User Story 2 - Desfragmentar dados (Priority: P1)

**Goal**: Entregar três rodadas independentes de reconstrução de palavras pelo mouse.

**Independent Test**: Entrar no protocolo isoladamente, concluir ou reiniciar três rodadas,
aplicar penalidades e desbloquear o próximo protocolo.

- [X] T047 [P] [US2] Criar tipos de fragmento e rodada em src/puzzles/defragmentation/types.ts,
  citando `data-model.md` — `Fragmento de Dados.id`, `Fragmento de Dados.character`,
  `Fragmento de Dados.sourceIndex`, `Fragmento de Dados.slotIndex` e
  `Rodada de Desfragmentação.roundNumber`, `Rodada de Desfragmentação.durationSeconds`.
- [X] T048 [P] [US2] Definir palavras, dicas e tempos em src/puzzles/defragmentation/data.ts,
  com palavras de quatro a oito letras e tempos 45/35/25.
- [X] T049 [US2] Implementar embaralhamento com IDs únicos em
  src/puzzles/defragmentation/rules.ts.
- [X] T050 [US2] Implementar validação pura de senha em
  src/puzzles/defragmentation/rules.ts.
- [X] T051 [US2] Implementar movimento, remoção e reposicionamento em
  src/puzzles/defragmentation/DefragmentationPuzzle.tsx.
- [X] T052 [US2] Implementar seleção por clique em src/puzzles/defragmentation/DefragmentationPuzzle.tsx.
- [X] T053 [P] [US2] Implementar arrastar e soltar com Motion em
  src/puzzles/defragmentation/DefragmentationPuzzle.tsx.
- [X] T054 [US2] Implementar temporizador, confirmação e penalidades em
  src/puzzles/defragmentation/DefragmentationPuzzle.tsx.
- [X] T055 [US2] Implementar progresso de três rodadas e recuperação em
  src/puzzles/defragmentation/DefragmentationPuzzle.tsx.
- [X] T056 [US2] Integrar conclusão e dano à game store em
  src/puzzles/defragmentation/DefragmentationPuzzle.tsx.
- [X] T057 [P] [US2] Criar testes de resposta correta e incorreta em
  tests/unit/defragmentation.test.ts.
- [X] T058 [P] [US2] Criar testes de letras repetidas e fragmentos vazios em
  tests/unit/defragmentation.test.ts.
- [X] T059 [P] [US2] Criar testes de tempos, reinício e limite de integridade em
  tests/unit/defragmentation.test.ts.

**Checkpoint**: US2 é isoladamente jogável e testável apenas com mouse.

---

## Phase 5: User Story 3 - Neutralizar processos maliciosos (Priority: P1)

**Goal**: Entregar o protocolo de identificação e encerramento de processos.

**Independent Test**: Executar o protocolo por 60 segundos e validar encerramento, expiração,
neutralização da meta e pausa.

- [X] T060 [P] [US3] Criar tipos de processo em src/puzzles/task-manager/types.ts,
  citando `data-model.md` — `Processo.id`, `Processo.name`, `Processo.code`,
  `Processo.kind`, `Processo.expiresAt`, `Processo.position` e `Processo.state`.
- [X] T061 [P] [US3] Definir processos legítimos e maliciosos em
  src/puzzles/task-manager/data.ts, com código malicioso de referência 0x666.
- [X] T062 [P] [US3] Criar componente reutilizável de janela em
  src/puzzles/task-manager/ProcessWindow.tsx.
- [X] T063 [US3] Implementar confirmação inicial explícita e somente após ela iniciar o temporizador,
  a geração controlada e limitada em
  src/puzzles/task-manager/processRules.ts.
- [X] T064 [US3] Implementar encerramento por clique e prevenção de repetição em
  src/puzzles/task-manager/TaskManagerPuzzle.tsx.
- [X] T065 [US3] Implementar expiração de processos em
  src/puzzles/task-manager/processRules.ts.
- [X] T066 [US3] Implementar as penalidades de -10 e -5 em
  src/puzzles/task-manager/processRules.ts.
- [X] T067 [US3] Implementar contabilização única da meta de 12 ameaças em
  src/puzzles/task-manager/processRules.ts.
- [X] T068 [US3] Implementar aumento progressivo de frequência e limite simultâneo em
  src/puzzles/task-manager/TaskManagerPuzzle.tsx.
- [X] T069 [US3] Integrar pause, resume e stop à geração em
  src/puzzles/task-manager/TaskManagerPuzzle.tsx.
- [X] T070 [US3] Integrar conclusão e dano à game store em
  src/puzzles/task-manager/TaskManagerPuzzle.tsx.
- [X] T071 [P] [US3] Criar testes de classificação por código em
  tests/unit/processRules.test.ts.
- [X] T072 [P] [US3] Criar testes de encerramento único e expiração em
  tests/unit/processRules.test.ts.
- [X] T073 [P] [US3] Criar testes da meta de 12 e da duração de 60 segundos em
  tests/unit/taskManager.test.ts.

**Checkpoint**: US3 conclui imediatamente em 12 neutralizações e interrompe eventos ao pausar ou perder.

---

## Phase 6: User Story 4 - Invadir a rede (Priority: P1)

**Goal**: Entregar dois mapas navegáveis por nós seguros em SVG.

**Independent Test**: Concluir isoladamente os dois mapas, rejeitar barreiras sem deslocamento
e validar pelo menos uma rota segura em cada mapa.

- [X] T074 [P] [US4] Criar tipos de grafo em src/puzzles/network-breach/types.ts,
  citando `data-model.md` — `Mapa de Rede.id`, `Mapa de Rede.nodes`,
  `Mapa de Rede.connections`, `Mapa de Rede.startNodeId`,
  `Mapa de Rede.targetNodeId`, `Mapa de Rede.currentNodeId` e `Mapa de Rede.path`.
- [X] T075 [P] [US4] Criar tipos de nó e conexão em src/puzzles/network-breach/types.ts,
  citando `data-model.md` — `Nó.id`, `Nó.x`, `Nó.y`, `Conexão.from`,
  `Conexão.to` e `Conexão.blocked`.
- [X] T076 [P] [US4] Definir dois mapas de sete a doze nós em
  src/puzzles/network-breach/maps.ts.
- [X] T077 [US4] Implementar validação de rota segura com BFS ou DFS em
  src/puzzles/network-breach/networkRules.ts.
- [X] T078 [P] [US4] Renderizar nós e conexões em SVG em
  src/puzzles/network-breach/NetworkMap.tsx.
- [X] T079 [US4] Identificar visualmente origem, destino e barreiras em
  src/puzzles/network-breach/NetworkMap.tsx.
- [X] T080 [US4] Implementar seleção de nós por clique em
  src/puzzles/network-breach/NetworkBreachPuzzle.tsx.
- [X] T081 [US4] Implementar validação de conexão direta em
  src/puzzles/network-breach/networkRules.ts.
- [X] T082 [US4] Implementar bloqueios com dano de 15 pontos sem deslocamento em
  src/puzzles/network-breach/networkRules.ts.
- [X] T083 [US4] Implementar orientação para nós sem conexão direta sem dano em
  src/puzzles/network-breach/NetworkBreachPuzzle.tsx.
- [X] T084 [US4] Destacar o caminho percorrido em src/puzzles/network-breach/NetworkMap.tsx.
- [X] T085 [US4] Implementar temporizador de 60 segundos e progressão entre dois mapas em
  src/puzzles/network-breach/NetworkBreachPuzzle.tsx.
- [X] T086 [US4] Integrar conclusão e dano à game store em
  src/puzzles/network-breach/NetworkBreachPuzzle.tsx.
- [X] T087 [P] [US4] Criar testes de conexão direta, bloqueada e desconectada em
  tests/unit/networkRules.test.ts.
- [X] T088 [P] [US4] Criar testes de existência de rota segura nos dois mapas em
  tests/unit/networkMaps.test.ts.
- [X] T089 [P] [US4] Criar testes de reinício do mapa e penalidade única em
  tests/unit/networkBreach.test.ts.

**Checkpoint**: US4 conclui os dois mapas apenas com clique e inicia a extração após o último destino.

---

## Phase 7: User Story 5 - Controle de partida e acessibilidade (Priority: P1)

**Goal**: Garantir pausa, reinício, abandono, áudio e redução de efeitos sem perder controles.

**Independent Test**: Pausar e retomar em qualquer protocolo, reiniciar, confirmar abandono e
alterar preferências.

- [X] T090 [P] [US5] Implementar o menu de pausa em src/components/layout/PauseMenu.tsx.
- [X] T091 [P] [US5] Implementar confirmação de abandono em
  src/components/ui/ConfirmDialog.tsx.
- [X] T092 [US5] Integrar pause, resume e timer preservation em src/hooks/useGameTimer.ts.
- [X] T093 [US5] Integrar interrupção da geração de processos e eventos narrativos à pausa em
  src/store/gameStore.ts.
- [X] T094 [US5] Implementar painel de configurações em src/components/layout/SettingsPanel.tsx,
  citando `data-model.md` — `Configurações.masterVolume`,
  `Configurações.musicVolume`, `Configurações.sfxVolume`,
  `Configurações.muted` e `Configurações.reduceEffects`.
- [X] T095 [US5] Implementar controles de audio visual em src/components/ui/AudioControls.tsx.
- [X] T096 [US5] Implementar suporte a prefers-reduced-motion em src/styles/.
- [X] T097 [P] [US5] Criar testes de pause, resume e reinício em tests/unit/timer.test.ts.
- [X] T098 [P] [US5] Criar testes de configuração de volume e redução de efeitos em
  tests/unit/settingsStore.test.ts.

**Checkpoint**: US5 mantém temporizadores e eventos consistentes em todas as telas.

---

## Phase 8: User Story 6 - Receber a ameaça da IA (Priority: P2)

**Goal**: Integrar eventos narrativos, avisos e interferência progressiva sem alterar regras.

**Independent Test**: Ativar eventos em início, acerto, erro, integridade crítica, vitória e
derrota e confirmar que os controles permanecem disponíveis.

- [X] T099 [P] [US6] Criar tipos de evento da IA em src/types/narrative.ts,
  citando `data-model.md` — `Evento da IA` e seus gatilhos.
- [X] T100 [P] [US6] Definir mensagens estáticas da IA em src/data/aiMessages.ts.
- [X] T101 [US6] Implementar painel de comunicação da IA em
  src/components/layout/AiCommunicationPanel.tsx.
- [X] T102 [US6] Implementar terminal de eventos em src/components/ui/EventTerminal.tsx.
- [X] T103 [US6] Integrar eventos narrativos obrigatórios a início da invasão, início e conclusão
  de protocolos, acertos, erros, integridade crítica, vitória e derrota em
  src/store/gameStore.ts.
- [X] T104 [US6] Implementar sobreposições limitadas de interferência em
  src/components/effects/.
- [X] T105 [US6] Garantir que efeitos não interceptem o mouse e respeitam redução de efeitos em
  src/components/effects/.
- [X] T106 [P] [US6] Criar testes de seleção de eventos narrativos em
  tests/unit/narrative.test.ts.

**Checkpoint**: US6 aumenta tensão sem bloquear puzzle, cursor real ou controles de saída.

---

## Phase 9: Polimento audiovisual e identidade

**Purpose**: Aplicar apresentação cyberpunk após o núcleo jogável.

- [X] T107 [P] Consolidar tokens visuais em src/styles/variables.css e src/styles/theme.css.
- [X] T108 [P] Implementar backgrounds escuros, scanlines e efeitos CRT em src/styles/.
- [X] T109 [P] Implementar interferências limitadas baseadas em integridade e redução de efeitos em src/components/effects/.
- [ ] T110 [P] Implementar transições de interface com Motion em src/components/effects/.
- [X] T111 [P] Integrar os sprites originais estáticos de Kai e Omnicorp em public/assets/sprites/.
- [X] T112 Implementar animações simples por alternância dos dois frames em CharacterSprite
  para repouso, scanner, alerta, ataque e desativação.
- [ ] T113 Implementar cursor fictício vermelho sem substituição do cursor real em
  src/components/effects/FakeCursor.tsx.
- [ ] T114 Implementar falsas janelas de erro com duração limitada em
  src/components/effects/FakeSystemError.tsx.
- [ ] T115 Implementar travamentos simulados e recuperação garantida em
  src/components/effects/.
- [ ] T116 Criar o serviço central da Web Audio API em src/services/audioService.ts.
- [ ] T117 [P] Organizar espaços de áudio local em public/assets/audio/music/ e
  public/assets/audio/sfx/.
- [ ] T118 Integrar volumes, silenciamento e limpeza de áudio em src/services/audioService.ts.
- [ ] T119 Integrar efeitos sonoros de clique, acerto, erro e alerta em src/services/audioService.ts.
- [X] T120 Validar ausência de sprites como fallback funcional.

**Checkpoint**: Polimento não altera regras e pode ser desativado sem bloquear a jogabilidade.

---

## Phase 10: Validação e entrega

**Purpose**: Executar validação manual e técnica antes da build definitiva.

- [X] T121 Executar toda a suíte Vitest com npm run test.
- [X] T122 Executar a verificação de TypeScript e ESLint com os scripts configurados.
- [X] T123 [P] Validar integridade, corrupção e limites em todas as transições.
- [ ] T124 [P] Validar temporizadores, pausa, reinício, troca de aba, minimização e vazamentos
  de listeners, confirmando a pausa automática preservada pelo `data-model.md` e retomada
  exclusiva mediante confirmação do jogador.
- [X] T125 [P] Validar vitória, derrota e todos os estados sem saída.
- [ ] T126 Validar os três puzzles apenas com mouse em Firefox e Chromium/Chrome.
- [ ] T127 Validar o layout em 1280x720 e 1920x1080 em Chromium/Chrome e Firefox.
- [ ] T128 Validar legibilidade, contraste, feedback não exclusivo por cor e redução de efeitos.
- [X] T129 Validar funcionamento sem áudio, fallback e mensagens claras de indisponibilidade.
- [ ] T130 Validar todos os critérios gerais de aceitação em
  specs/001-mvp-impress-booyah/quickstart.md.
- [X] T131 Corrigir bugs encontrados sem ampliar o escopo ou alterar a stack.
- [X] T132 Remover código temporário, funções inutilizadas e dependências sem justificativa.
- [X] T133 Executar a build de produção com npm run build.
- [X] T134 Validar dist/ em npm run preview e confirmar o resultado da build de produção.
- [X] T135 Criar ou atualizar README.md com instalação, execução, testes, lint, build e limitações.
- [X] T136 [P] Validar segurança e privacidade das falsas telas, simulações de invasão e
  travamentos: confirmar que não acessam arquivos pessoais, credenciais, informações privadas,
  recursos do sistema operacional ou APIs externas incompatíveis, e que o jogador sempre pode
  abandonar a experiência.
- [ ] T137 [P] Criar teste manual específico de perda de foco por troca de aba, minimização e
  retorno, verificando pausa automática, preservação do tempo e dos processos, retomada apenas
  mediante confirmação e ausência de temporizadores ou penalidades duplicadas.
- [X] T138 [P] Criar testes determinísticos de concorrência para ação correta simultânea à
  expiração do temporizador, garantindo que apenas o primeiro evento seja aplicado e que eventos
  posteriores da rodada ou protocolo encerrado sejam ignorados sem dano ou recuperação duplicada.

**Checkpoint**: Build final compilável, jogável do menu à vitória ou derrota e validada nos navegadores
e resoluções exigidos.

---

## Dependencies & Execution Order

- **Setup**: T001–T014 precedem toda implementação.
- **Foundational**: T015–T033 bloqueia todas as histórias de usuário.
- **US1**: T034–T046 depende da fundação e pode integrar componentes reais dos puzzles.
- **US2**: T047–T059 depende da fundação e é independente das demais histórias.
- **US3**: T060–T073 depende da fundação e é independente das demais histórias.
- **US4**: T074–T089 depende da fundação e é independente das demais histórias.
- **US5**: T090–T098 depende da fundação e pode integrar US1–US4.
- **US6**: T099–T106 depende da fundação e integra US1–US5 sem alterar suas regras.
- **Polimento**: começa somente após os três puzzles e o fluxo básico serem funcionais.
- **Validação**: depende de todas as fases desejadas, incluindo fallback opcional.

## Parallel Execution Examples

### Exemplo: US2

```text
T047 tipos e T048 dados do puzzle em arquivos diferentes
T057 testes de resposta e T058 testes de letras repetidas
T059 testes de tempos e limites
```

### Exemplo: US3

```text
T060 tipos, T061 dados e T062 componente de janela em arquivos diferentes
T071 testes de classificação e T072 testes de encerramento
T073 testes de meta e duração
```

### Exemplo: US4

```text
T074 tipos, T075 conexões e T076 mapas em módulos independentes
T087 testes de conexões e T088 testes de rotas
T089 testes de reinício e penalidade
```

## Implementation Strategy

### MVP Incremental

1. Concluir Setup.
2. Concluir Foundation.
3. Entregar US1 a US5 como núcleo completo do jogo.
4. Validar o core loop completo antes do polimento.
5. Integrar as reações narrativas obrigatórias da US6.
6. Aplicar polimento audiovisual avançado apenas após o núcleo validado.
7. Executar validação final e gerar a build de entrega.

Sprites transparentes, animações avançadas, trilha sonora elaborada e efeitos visuais complexos
são opcionais e não podem bloquear o desenvolvimento ou a validação do núcleo.

### Escopo mínimo recomendado

O MVP mínimo deve conter US1–US5, incluindo os três puzzles e integração completa. US6 pode
usar apenas o conteúdo narrativo essencial, sem ampliar a complexidade dos puzzles.

## Notes

- [P] indica arquivos diferentes e ausência de dependência em tarefas incompletas.
- Tarefas de integração dependem da fundação compartilhada.
- Nenhuma tarefa instala dependências ou cria código nesta etapa; este documento registra
  apenas o trabalho futuro da implementação.
