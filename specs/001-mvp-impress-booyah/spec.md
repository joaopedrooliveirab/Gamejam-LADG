# Feature Specification: MVP do IMPRESS_BOOYAH

**Feature Branch**: `[001-mvp-impress-booyah]`

**Created**: 2026-12-10

**Status**: Draft

**Input**: User description: "Especificação funcional completa do MVP single-player do jogo IMPRESS_BOOYAH, com três protocolos, narrativa de invasão à Omnicorp e experiência íntegra do menu à vitória ou derrota."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Jogar a invasão completa (Priority: P1)

Como jogador, quero iniciar uma partida pelo menu, concluir os três protocolos e chegar à
extração final para vivenciar uma invasão completa.

**Why this priority**: É a experiência principal do MVP e entrega valor apenas quando o fluxo
entre menu, protocolos, vitória e derrota está disponível.

**Independent Test**: Pode ser testada iniciando uma nova partida e avançando pelos protocolos
sem utilizar recursos opcionais de polimento.

**Acceptance Scenarios**:

1. **Given** que o jogo está no menu principal, **When** o jogador inicia uma invasão, **Then**
   a introdução apresenta a missão e o sistema solicita a confirmação antes do primeiro desafio.
2. **Given** que o primeiro protocolo foi concluído, **When** a transição termina, **Then** o
   segundo protocolo é apresentado com as instruções atualizadas.
3. **Given** que os três protocolos foram concluídos, **When** o jogador mantém pelo menos um
   ponto de integridade, **Then** a sequência de extração e a tela de vitória são exibidas.
4. **Given** que a integridade chega a zero, **When** a penalidade ou falha ocorre, **Then** o
   estado de derrota é exibido imediatamente.

---

### User Story 2 - Desfragmentar dados (Priority: P1)

Como jogador, quero reconstruir as três chaves embaralhadas para atravessar o primeiro protocolo.

**Why this priority**: A desfragmentação é o primeiro protocolo obrigatório e a primeira
validação da interação por mouse.

**Independent Test**: Pode ser testada isoladamente entrando no protocolo, confirmando o início
e concluindo ou reiniciando suas três rodadas.

**Acceptance Scenarios**:

1. **Given** que uma rodada iniciou, **When** o jogador arrasta ou seleciona fragmentos, **Then**
   os fragmentos ocupam os espaços correspondentes e podem ser removidos ou reposicionados.
2. **Given** que uma senha foi formada, **When** o jogador confirma, **Then** o sistema informa
   sucesso ou falha imediatamente.
3. **Given** que a confirmação está incorreta, **When** o sistema aplica a penalidade, **Then** a
   integridade diminui em 10 pontos e permite uma nova tentativa.
4. **Given** que o tempo chega a zero com integridade restante, **When** a rodada é reiniciada,
   **Then** a integridade diminui em 15 pontos e o temporizador retorna ao valor da rodada.
5. **Given** que a terceira rodada é concluída, **When** o sistema aplica a recuperação, **Then**
   o segundo protocolo é desbloqueado.

---

### User Story 3 - Neutralizar processos maliciosos (Priority: P1)

Como jogador, quero identificar processos pelo código exibido e fechar apenas ameaças para
superar o protocolo de processos.

**Why this priority**: É um dos três protocolos obrigatórios e exige reação gradual à ameaça.

**Independent Test**: Pode ser testada isoladamente durante 60 segundos, verificando penalidades,
limite de janelas e conclusão ao atingir a meta.

**Acceptance Scenarios**:

1. **Given** que o protocolo iniciou, **When** janelas legítimas e maliciosas aparecem, **Then**
   seus nomes e códigos permitem identificá-las antes da ação.
2. **Given** que o código malicioso 0x666 aparece, **When** o jogador fecha essa janela, **Then**
   a ameaça é contabilizada uma única vez e a janela é removida.
3. **Given** que o jogador fecha uma janela legítima, **When** a ação é processada, **Then** a
   integridade diminui em 10 pontos.
4. **Given** que uma ameaça expira sem ser encerrada, **When** a janela desaparece, **Then** a
   integridade diminui em 5 pontos.
5. **Given** que 12 ameaças foram neutralizadas, **When** o objetivo é atingido, **Then** a
   geração de processos para imediatamente e o terceiro protocolo é desbloqueado.

---

### User Story 4 - Invadir a rede (Priority: P1)

Como jogador, quero percorrer nós seguros em dois mapas para alcançar o servidor central.

**Why this priority**: É o protocolo final jogável e antecede diretamente a extração dos dados.

**Independent Test**: Pode ser testada isoladamente com cada mapa, suas conexões bloqueadas e
suas condições de sucesso e falha.

**Acceptance Scenarios**:

1. **Given** que um mapa começou, **When** o sistema é exibido, **Then** origem, destino,
   conexões disponíveis e conexões bloqueadas são identificáveis.
2. **Given** que o jogador seleciona um nó diretamente conectado, **When** a conexão é segura,
   **Then** o jogador se move e o caminho percorrido é destacado.
3. **Given** que o jogador tenta atravessar uma conexão bloqueada, **When** a tentativa ocorre,
   **Then** a integridade diminui em 15 pontos e o jogador permanece no nó atual.
4. **Given** que o jogador seleciona um nó sem conexão direta, **When** a seleção ocorre, **Then**
   uma mensagem explicativa aparece sem causar dano.
5. **Given** que o segundo mapa é concluído, **When** o destino é alcançado, **Then** a sequência
   narrativa de extração começa.

---

### User Story 5 - Controlar partida e acessibilidade (Priority: P1)

Como jogador, quero pausar, reiniciar, ajustar áudio e reduzir efeitos intensos sem perder o
controle da experiência.

**Why this priority**: Controles essenciais tornam a experiência utilizável, segura e acessível.

**Independent Test**: Pode ser testada em qualquer tela ou protocolo usando pausa, retorno,
reinício e configurações.

**Acceptance Scenarios**:

1. **Given** que uma partida está em andamento, **When** o jogador pausa, **Then** temporizadores,
   geração de ameaças e eventos de jogabilidade são interrompidos.
2. **Given** que o jogo está pausado, **When** o jogador continua, **Then** a partida retoma sem
   alterar integridade ou progresso.
3. **Given** que o jogador abandona uma partida ativa, **When** o retorno é solicitado, **Then** o
   sistema pede confirmação antes de alterar o estado da partida.
4. **Given** que o jogador altera volume ou reduz efeitos, **When** aplica a configuração, **Then**
   ela afeta imediatamente e continua ativa durante a sessão.

---

### User Story 6 - Receber a ameaça da IA (Priority: P2)

Como jogador, quero ver e ouvir respostas progressivas da IA para sentir a pressão da invasão sem
aumentar a complexidade dos puzzles.

**Why this priority**: Aumenta imersão e tensão, mas não bloqueia o funcionamento funcional do núcleo.

**Independent Test**: Pode ser testada verificando mensagens e interferências em início, erros,
integridade baixa, vitória e derrota.

**Acceptance Scenarios**:

1. **Given** que cada etapa relevante ocorre, **When** a IA define uma resposta, **Then** uma
   mensagem curta, visual ou sonora é apresentada sem bloquear controles.
2. **Given** que a redução de efeitos está ativa, **When** uma interferência seria exibida, **Then**
   ela ocorre de forma limitada e sem flashes desconfortáveis.
3. **Given** que a IA representa um cursor ou alerta, **When** o evento ocorre, **Then** o cursor
   real do jogador permanece íntegro e controlável.
4. **Given** que vitória ou derrota ocorre, **When** o resultado é confirmado, **Then** a IA
   apresenta uma reação narrativa obrigatória sem impedir as opções de reinício ou retorno.

---

### Edge Cases

- Se o jogador pressiona confirmar com fragmentos incompletos, o sistema informa quais posições
  permanecem vazias sem gerar dano.
- Se todas as janelas alcançam o limite simultâneo, novas janelas aguardam e nenhuma ameaça fica
  permanentemente inacessível.
- Se uma janela é encerrada duas vezes ou desaparece durante o fechamento, ela não gera pontuação
  ou dano repetido.
- Se um temporizador expira ao mesmo tempo que uma ação correta ou uma confirmação, o estado
  processado primeiro prevalece e o resultado não pode ser aplicado duas vezes.
- Se a integridade atinge zero durante uma penalidade, o estado de derrota prevalece sobre novas
  instruções ou recuperações.
- Se a integridade aumenta após o encerramento de um protocolo, ela não ultrapassa 100.
- Se um recurso opcional de sprite ou áudio está ausente, o jogo usa representação estática ou
  feedback visual textual e continua jogável.
- Se o navegador perde foco, nenhum temporizador avança, dano ou pontuação é aplicado até a
  retomada explícita. O jogo DEVE pausar automaticamente ao detectar perda de foco por troca de
  aba, minimização ou mudança de contexto ativo, preservando tempo restante, processos e
  progresso. A retomada DEVE exigir confirmação do jogador e NÃO DEVE criar temporizadores
  duplicados ou aplicar penalidades adicionais.
- Se ação correta e expiração do temporizador ocorrerem no mesmo ciclo, somente o primeiro evento
  válido DEVE ser processado. Eventos posteriores da mesma rodada ou protocolo encerrado DEVEM
  ser ignorados, sem dano, recuperação ou progressão duplicada.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: A experiência DEVE iniciar no menu principal com título, iniciar invasão,
  configurações e créditos.
- **FR-002**: A experiência DEVE apresentar uma introdução narrativa antes do primeiro protocolo.
- **FR-003**: Os protocolos DEVEM compartilhar uma interface com identificação do sistema,
  protocolo atual, integridade, corrupção, progresso, eventos e área de comunicação da IA.
- **FR-004**: Cada protocolo DEVE exigir confirmação antes que seu temporizador seja iniciado.
- **FR-005**: Todas as ações principais DEVEM ser executáveis apenas com cursor, clique,
  arrastar e soltar.
- **FR-006**: A partida DEVE iniciar com 100 pontos de integridade.
- **FR-007**: A integridade DEVE ser compartilhada entre todos os protocolos e limitada ao intervalo
  de zero a 100.
- **FR-008**: A corrupção DEVE corresponder a 100 menos a integridade atual.
- **FR-009**: O primeiro protocolo DEVE possuir exatamente três rodadas e palavras entre quatro e
  oito letras.
- **FR-010**: Os tempos iniciais do primeiro protocolo DEVEM ser 45, 35 e 25 segundos,
  respectivamente; podem ser ajustados apenas como balanceamento.
- **FR-011**: Uma senha incorreta confirmada no primeiro protocolo DEVE reduzir 10 pontos de
  integridade e permitir nova tentativa.
- **FR-012**: O término do tempo no primeiro protocolo DEVE reduzir 15 pontos de integridade e
  reiniciar a rodada apenas se o jogador permanecer vivo.
- **FR-013**: O primeiro protocolo DEVE permitir arrastar, selecionar, remover e reposicionar
  fragmentos sem causar penalidade.
- **FR-014**: A conclusão de um protocolo DEVE recuperar até 15 pontos de integridade sem superar
  100.
- **FR-015**: O segundo protocolo DEVE durar 60 segundos e exigir a neutralização de 12 processos
  maliciosos cujo código de referência é 0x666.
- **FR-016**: Fechar um processo legítimo no segundo protocolo DEVE reduzir 10 pontos de integridade.
- **FR-017**: Permitir que um processo malicioso expire no segundo protocolo DEVE reduzir 5 pontos
  de integridade.
- **FR-018**: O segundo protocolo DEVE limitar janelas simultâneas e aumentar gradualmente sua
  frequência de geração.
- **FR-019**: O segundo protocolo DEVE concluir imediatamente ao atingir sua meta e interromper
  toda geração ao pausar, concluir ou perder.
- **FR-020**: O terceiro protocolo DEVE apresentar dois mapas com sete a doze nós cada.
- **FR-021**: O tempo inicial de cada mapa do terceiro protocolo DEVE ser 60 segundos.
- **FR-022**: O terceiro protocolo DEVE permitir movimento apenas entre nós diretamente conectados.
- **FR-023**: Atravessar uma conexão bloqueada no terceiro protocolo DEVE reduzir 15 pontos de
  integridade sem deslocar o jogador.
- **FR-024**: Selecionar um nó sem conexão direta no terceiro protocolo DEVE apresentar orientação
  sem causar dano.
- **FR-025**: Todos os mapas DEVEM possuir pelo menos uma rota válida entre origem e destino.
- **FR-026**: Uma partida vencida DEVE iniciar a extração dos dados e exibir confirmação da missão,
  integridade restante e tempo total. A confirmação, a integridade restante e o tempo total
  DEVEM aparecer antes das opções de reiniciar ou retornar ao menu.
- **FR-027**: A tela de vitória DEVE oferecer jogar novamente e retornar ao menu.
- **FR-028**: A derrota DEVE ocorrer imediatamente ao atingir zero pontos de integridade.
- **FR-029**: A tela de derrota DEVE informar falha da missão e protocolo alcançado e oferecer
  reiniciar ou retornar ao menu.
- **FR-030**: Reiniciar DEVE restaurar integridade, timers, penalidades, processos, caminhos,
  progresso e eventos aos valores iniciais.
- **FR-031**: Pausar DEVE interromper temporizadores, geração de ameaças e eventos de jogabilidade.
- **FR-032**: Abandonar uma partida ativa DEVE solicitar confirmação.
- **FR-033**: As configurações DEVEM permitir ajustar ou silenciar o volume e reduzir efeitos
  visuais intensos.
- **FR-034**: Os estados de integridade DEVEM ser estável acima de 70%, interferência entre 31% e
  70%, crítico entre 1% e 30% e conexão perdida em zero.
- **FR-035**: A IA DEVE reagir a invasão, início e conclusão de protocolos, erros, redução
  significativa de integridade, estado crítico, vitória e derrota.
- **FR-036**: Todas as atividades narrativas e falsas falhas DEVEM permanecer dentro da interface
  fictícia sem acessar recursos pessoais ou controlar o sistema operacional.

### Key Entities

- **Partida**: Estado completo da experiência, incluindo integridade, corrupção, protocolo atual,
  progresso, temporizadores e configurações.
- **Protocolo**: Desafio jogável independente com instruções, regras, estado de sucesso e falha.
- **Fragmento de Dados**: Parte de uma senha embaralhada, com letra ou símbolo e posição atual.
- **Processo**: Janela contendo nome, código de identificação e estado legítimo ou malicioso.
- **Mapa de Rede**: Conjunto de nós e conexões, incluindo origem, destino e barreiras bloqueadas.
- **Evento da IA**: Mensagem, alerta ou interferência vinculada a uma ação ou estado da partida.
- **Configurações**: Preferências persistentes durante a sessão para volume e redução de efeitos.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 90% dos testes manuais com participantes iniciantes concluem o primeiro protocolo
  em até 10 minutos de tentativa sem ajuda técnica externa.
- **SC-002**: 95% das partidas de teste alcançam a tela de vitória ou a tela de derrota sem estados
  bloqueados.
- **SC-003**: Uma partida completa pode ser executada do menu inicial à vitória em 5 a 10 minutos.
- **SC-004**: Todos os protocolos podem ser concluídos utilizando somente o mouse.
- **SC-005**: Todos os testes de integridade impedem valores negativos e superiores a 100.
- **SC-006**: 100% das penalidades definidas produzem a redução exata especificada.
- **SC-007**: Todas as partidas reiniciadas restauram integridade em 100 e o estado inicial dos três
  protocolos.
- **SC-008**: 100% dos mapas possuem pelo menos uma rota válida identificável.
- **SC-009**: Pausar interrompe temporizadores e geração de ameaças em todos os protocolos.
- **SC-010**: Participantes iniciantes conseguem identificar objetivo, ação e feedback de erro sem
  conhecer programação, redes ou segurança da informação.
- **SC-011**: Jogadas manuais em 1280x720 e 1920x1080 mantêm objetivos e controles legíveis.
- **SC-012**: Recursos opcionais de áudio ou animações não impedem concluir nenhum fluxo.

## Assumptions

- O MVP é destinado a navegadores desktop modernos em português brasileiro.
- Os valores numéricos de tempos, penalidades, quantidade de janelas e recuperação são parâmetros
  iniciais de balanceamento.
- O conteúdo específico das palavras, mensagens da IA e nomes dos processos será definido durante
  o planejamento sem alterar as regras.
- Configurações de áudio e efeitos são locais à sessão e não exigem conta ou serviço externo.
- Recursos gráficos e sonoros ausentes serão substituídos por representações simples temporárias.
- O reinício usado na derrota ou no protocolo reinicia o conteúdo aplicável, mas não altera a
  integridade além da penalidade já aplicada.
- A duração estimada varia conforme a familiaridade do jogador e o ajuste de dificuldade.
