# Technical Research

## Decisão: React com estado interno condicional

**Decision**: Representar MENU, INTRODUCTION, DEFRAGMENTATION, TASK_MANAGER,
NETWORK_BREACH, EXTRACTION, VICTORY e GAME_OVER como estados tipados e alternar telas por
renderização condicional.

**Rationale**: O fluxo é linear e não exige rotas ou bibliotecas de navegação.

**Alternatives considered**: React Router foi descartado por adicionar configuração e
conceitos sem benefício para o MVP.

## Decisão: Zustand para estado compartilhado

**Decision**: Separar uma game store da settings store. A integridade é armazenada uma vez;
a corrupção é derivada.

**Rationale**: Zustand oferece ações simples, tipadas e centralizadas, sem acoplamento
desnecessário.

**Alternatives considered**: Context API seria suficiente em partes, mas não oferece
isolamento tão claro entre partida e preferências. Redux foi excluído pela constituição.

## Decisão: Estado local nos puzzles

**Decision**: Fragmentos, janelas, mapa ativo e tempos locais serão controlados pelos módulos
correspondentes. Somente integridade, progresso e resultados serão enviados à store global.

**Rationale**: Mantém os puzzles independentes e permite testes isolados.

**Alternatives considered**: Centralizar todo estado da interface aumentaria acoplamento
e dificultaria reinicialização independente.

## Decisão: Temporizadores baseados em referência temporal

**Decision**: Calcular tempo restante por diferença entre relógio monotônico e prazo
expirado, não pela quantidade de callbacks.

**Rationale**: Reduz atrasos acumulados e permite pausa consistente.

**Alternatives considered**: Contar execuções de `setInterval` pode divergir após troca
de aba ou atraso do navegador.

**Regra de foco**: perda de foco ativa pausa automática, preserva prazos locais e exige
confirmação para retomar. Um único estado por ação vencida deve prevalecer em ciclos
concorrentes; eventos posteriores da rodada ou protocolo encerrado são ignorados.

## Decisão: Rede como grafo pré-definido e SVG

**Decision**: Armazenar nós, arestas, bloqueios e coordenadas em dados estáticos; renderizar
com SVG e validar rotas com BFS ou DFS.

**Rationale**: Resolve mapas com regras simples, sem biblioteca de grafos e com validação testável.

**Alternatives considered**: Gerar mapas aleatoriamente foi descartado porque poderia criar
impossibilidade ou ampliar o escopo.

## Decisão: Motion sem depender de animações para mecânicas

**Decision**: Usar Motion em transições, gestos e entrada de janelas. Toda solução mecânica
deve permanecer possível com CSS, estado e eventos nativos.

**Rationale**: Respeita a interação por mouse e evita que polimento bloqueie jogabilidade.

**Alternatives considered**: Animações CSS puras não são descartadas; Motion será usado
onde gestos ou transições compartilham melhor sua funcionalidade.

## Decisão: Web Audio com inicialização explícita

**Decision**: Inicializar o áudio após interação do usuário e centralizar contexto,
reprodução e volumes em um único serviço.

**Rationale**: Cumpre política dos navegadores e permite desativação sem bloquear o jogo.

**Alternatives considered**: Elementos `<audio>` isolados seriam mais simples, mas dificultam
mudança de volume e limpeza centralizada.

## Decisão: Vitest e testes puros

**Decision**: Extrair validação, dano, estado e navegação de rede em funções puras testáveis.

**Rationale**: Permite cobertura rápida das regras essenciais sem acoplamento aos componentes.

**Alternatives considered**: Testar apenas pela interface seria mais lento e menos confiável
para penalidades e limites.
