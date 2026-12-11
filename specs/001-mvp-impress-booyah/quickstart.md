# Quickstart

Este guia descreve a execução e validação do MVP implementado.

## Pré-requisitos previstos

- Node.js compatível com a versão do Vite selecionada.
- npm.
- Navegador Chromium ou Chrome e Firefox.
- Dependências locais declaradas no `package.json`.

## Estado validado da fase Setup

- Node.js: 24.22.3
- npm: 12.2.3
- React e Vite configurados diretamente na raiz.
- Os diretórios `.agents/`, `.specify/` e `specs/` foram preservados.
- Validação concluída: `npm run lint`, `npm run test` e `npm run build` passaram.
- Servidor de desenvolvimento: HTTP 200 em `http://127.0.0.1:5173/`.
- Preview de produção: HTTP 200 em `http://127.0.0.1:4173/`.
- Fase 2 validada: tipos, stores, transições, integridade, corrupção, temporizador, componentes
  compartilhados e testes unitários concluídos.
- Fase 3 US1 validada: menu, introdução, placeholders temporários dos protocolos, extração,
  vitória, derrota e reinicialização estão disponíveis. Os placeholders só oferecem conclusão
  temporária em modo de desenvolvimento.
- Fase 4 US2: entre no protocolo de desfragmentação, confirme o início da rodada, use clique
  ou arraste fragmentos para os espaços, remova e reposicione quando necessário e confirme.
  Repita as três rodadas válidas para desbloquear o gerenciador de processos temporário.
- Fase 5 US3: após concluir a desfragmentação, confirme o início do gerenciador e feche apenas
  processos com código 0x666 até neutralizar 12 ameaças em 60 segundos. Os processos legítimos
  não devem ser encerrados.
- Fase 6 US4: confirme o início de cada mapa e clique apenas em nós conectados. No mapa 1,
  uma rota segura é ORIGEM → N-01 → N-03 → N-04 → DESTINO. No mapa 2, uma rota segura é
  ORIGEM → N-01 → N-03 → N-04 → N-06 → DESTINO. Linhas tracejadas com X são bloqueadas e
  causam dano sem mover o jogador; nós sem conexão direta apenas exibem orientação.
- Ao concluir o segundo mapa, confirme a extração e verifique que a tela de vitória mostra
  o tempo total ativo da partida. O tempo deve parar durante pausa e retomada.

## Inicialização

O projeto deve permanecer na raiz atual. A implementação futura deve configurar a aplicação
sem sobrescrever `.agents`, `.specify`, `specs` ou conteúdo existente.

Comandos disponíveis:

```bash
npm install
npm run dev
npm run test
npm run build
npm run preview
npm run lint
```

## Validação automatizada

1. Execute testes unitários para integridade, corrupção, desfragmentação, processos,
   temporizadores e mapas de rede.
2. Confirme que palavras com letras repetidas são válidas.
3. Confirme que integrações não permitem integridade fora de 0–100.
4. Confirme que cada processo termina uma única vez em `CLOSED` ou `EXPIRED`.
5. Confirme que os dois mapas possuem pelo menos uma rota segura.
6. Execute testes de transição entre MENU e estados finais.

Resultado esperado: nenhum teste crítico permite estado sem saída ou penalidade duplicada.

## Validação manual completa

Evidência confirmada pela equipe: os três puzzles foram validados em testes manuais na versão
de produção gerada por `npm run build` e servida por `npm run preview`. A equipe confirmou
também partida completa, extração e vitória, derrota natural e reinicialização, pausa manual
e retomada, pausa automática ao trocar de aba, preservação do tempo e do progresso e redução
de efeitos visuais no Firefox.

Essa evidência não confirma Chromium/Chrome, minimização do navegador, nem as resoluções
1280×720 e 1920×1080. Também não substitui validações pendentes de contraste, foco,
legibilidade e preservação manual de processos, fragmentos e mapa de rede durante toda a
recuperação de foco.

1. Abra o menu em 1280x720 e 1920x1080.
2. Inicie a invasão e confirme que o primeiro temporizador começa somente após confirmação.
3. Complete as três rodadas de desfragmentação apenas com mouse.
4. Confirme dano e recuperação entre protocolos.
5. Neutralize exatamente 12 ameaças no gerenciador de processos.
6. Conclua os dois mapas de rede sem utilizar teclado.
7. Confira pausa, retorno, reinício e abandono confirmável.
8. Faça uma partida atingir vitória e outra alcançar integridade zero.
9. Valide controles de volume e redução de efeitos.
10. Repita os principais fluxos em Chromium/Chrome e Firefox.

## Critérios de pronto

- Menu até vitória executável em 5–10 minutos.
- Vitória e derrota alcançadas sem estados bloqueados.
- Todos os controles principais funcionam com mouse.
- Nem áudio nem animação opcional impedem conclusão.
- Build de produção gerada no diretório `dist`.
- Nenhuma ação da aplicação aciona backend, API externa ou recurso privado.
