<h1 align="center">IMPRESS_BOOYAH</h1>

<p align="center">
  <img src="docs/images/cover.png" alt="Capa de IMPRESS_BOOYAH: Kai contra a Omnicorp" width="100%" />
</p>

<p align="center">
  <a href="https://react.dev/"><kbd>React 19</kbd></a>
  <a href="https://www.typescriptlang.org/"><kbd>TypeScript 6</kbd></a>
  <a href="https://vite.dev/"><kbd>Vite 8</kbd></a>
  <a href="https://zustand.docs.pmnd.rs/"><kbd>Zustand 5</kbd></a>
  <a href="https://motion.dev/"><kbd>Motion 15</kbd></a>
  <a href="https://vitest.dev/"><kbd>Vitest 5</kbd></a>
</p>

<p align="center"><strong>Infiltre-se. Decifre. Sobreviva.</strong></p>

<p align="center">
  Um jogo de puzzles cyberpunk sobre uma invasão fictícia aos sistemas da Omnicorp.
</p>

<p align="center">
  <a href="https://joaopedro201.itch.io/impress-booyah"><strong>Jogar no itch.io</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/joaopedrooliveirab/Gamejam-LADG">Código-fonte</a>
</p>

## Sobre o jogo

Assuma o controle do KAI_OS e ajude Kai a invadir a Omnicorp, superar três protocolos de
segurança e extrair arquivos confidenciais. Preserve a integridade do sistema enquanto uma
inteligência artificial antagonista reage às suas ações.

IMPRESS_BOOYAH é uma experiência single-player para navegador, feita para a **Guilda Jam
2026**. A interface combina estética de terminal cyberpunk, sprites em pixel art, diálogos
reativos e desafios que podem ser jogados com o mouse.

## Galeria

As capturas de briefing e dos protocolos de desfragmentação e gerenciamento de processos,
além da captura de extração, são registros do desenvolvimento. Elas mostram controles de
depuração que não existem na versão publicada.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/images/menu.png" alt="Menu principal de IMPRESS_BOOYAH" width="100%" />
      <br /><strong>Menu principal</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/images/briefing.png" alt="Briefing da missão de Kai" width="100%" />
      <br /><strong>Briefing · registro do desenvolvimento</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/images/defragmentation.png" alt="Puzzle de desfragmentação de dados" width="100%" />
      <br /><strong>Protocolo 1 · desfragmentação · registro do desenvolvimento</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/images/task-manager.png" alt="Puzzle de gerenciamento de processos" width="100%" />
      <br /><strong>Protocolo 2 · gerenciamento de processos · registro do desenvolvimento</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/images/network-breach.png" alt="Mapa do puzzle de invasão de rede" width="100%" />
      <br /><strong>Protocolo 3 · invasão de rede</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/images/extraction.png" alt="Etapa de extração dos arquivos" width="100%" />
      <br /><strong>Extração · registro do desenvolvimento</strong>
    </td>
  </tr>
</table>

## Mecânicas

1. **Desfragmentação de dados** — reorganize fragmentos para reconstruir senhas em três
   rodadas cronometradas.
2. **Gerenciamento de processos** — identifique e encerre 12 ameaças com o código `0x666`
   antes que o tempo acabe; encerrar processos legítimos tem consequências.
3. **Invasão de rede** — atravesse dois mapas por conexões seguras até alcançar o servidor
   central, evitando rotas bloqueadas.

Os três protocolos compartilham a integridade da conexão. Pausa, reinício, abandono com
confirmação e redução de efeitos visuais ajudam a manter o controle da partida. A história
se encerra com extração, vitória ou derrota.

> **Áudio:** a versão atual não reproduz trilha sonora nem efeitos. Os controles de áudio
> disponíveis na interface não representam reprodução de áudio.

## Stack tecnológica

| Tecnologia | Uso |
| --- | --- |
| React | Interface e composição dos componentes |
| TypeScript | Tipagem estática da aplicação |
| Vite | Servidor de desenvolvimento e build web |
| Zustand | Estado compartilhado da partida e das configurações |
| Motion | Animações e transições da interface |
| Vitest | Testes unitários e de integração |
| ESLint | Análise estática e consistência do código |
| CSS3 e SVG | Identidade visual, layouts e mapas de rede |

O jogo é uma aplicação web estática; não requer backend, conta, banco de dados ou serviços
externos para jogar.

## Arquitetura

A aplicação separa fluxo de telas, componentes de interface, estado compartilhado e regras
específicas dos puzzles. Cada protocolo pode ser desenvolvido e testado independentemente.

```text
src/
├── App.tsx                 # fluxo principal da aplicação
├── screens/                # menu, introdução, extração e resultados
├── components/
│   ├── layout/             # estrutura KAI_OS, pausa e configurações
│   ├── ui/                 # componentes reutilizáveis
│   └── effects/            # efeitos narrativos
├── puzzles/
│   ├── defragmentation/    # dados, regras e interface
│   ├── task-manager/       # processos, regras e interface
│   └── network-breach/     # mapas, conexões e regras
├── store/                  # estado da partida e configurações
├── hooks/                  # temporizadores e tempo de jogo
├── types/                  # modelos TypeScript
├── utils/                  # transições, integridade e ciclo de vida
└── styles/                 # tema e estilos globais

public/assets/sprites/      # sprites locais dos personagens
tests/
├── unit/
└── integration/
specs/001-mvp-impress-booyah/
├── spec.md
├── plan.md
├── tasks.md
└── ...                     # pesquisa, modelo de dados e contratos
```

## Metodologia: Spec-Driven Development

O projeto organiza o desenvolvimento com **Spec-Driven Development (SDD)** e
[GitHub Spec Kit](https://github.com/github/spec-kit). O fluxo parte da especificação de
comportamento, registra decisões e arquitetura no plano, e converte o escopo em tarefas
verificáveis antes da implementação.

Os artefatos da feature ficam em [`specs/001-mvp-impress-booyah/`](specs/001-mvp-impress-booyah/):

- [Especificação funcional](specs/001-mvp-impress-booyah/spec.md)
- [Plano técnico e arquitetura](specs/001-mvp-impress-booyah/plan.md)
- [Tarefas e status de execução](specs/001-mvp-impress-booyah/tasks.md)
- [Guia de execução e validação](specs/001-mvp-impress-booyah/quickstart.md)

## Qualidade de software

- **86 testes automatizados aprovados**, distribuídos em 16 arquivos.
- `npm run lint` concluído sem erros.
- `npm run build` concluído; o artefato de produção é gerado em `dist/`.
- O fluxo completo, os três puzzles, vitória, derrota, pausa e redução de efeitos foram
  verificados manualmente na build de produção pelo `npm run preview`.
- A validação manual registrada inclui Firefox, pausa ao trocar de aba e preservação do
  tempo e do progresso durante a pausa.

### Validações ainda pendentes

As tarefas abaixo permanecem abertas no [roadmap de implementação](specs/001-mvp-impress-booyah/tasks.md):

- **T124 e T137:** completar a validação de troca de aba, minimização, retomada confirmada,
  preservação de processos e ausência de timers, penalidades ou listeners duplicados.
- **T126:** validar os três puzzles apenas com mouse em Firefox e Chromium/Chrome.
- **T127:** validar 1280×720 e 1920×1080 nos dois navegadores.
- **T128:** revisar legibilidade, contraste, feedback não dependente apenas de cor e redução
  de efeitos.
- **T130:** concluir a validação manual dos critérios gerais do guia de execução.

Esses itens complementam as verificações já registradas; não são apresentados como falhas
confirmadas.

## Instalação e execução

**Requisitos:** Node.js 24 e npm 12, ou versões compatíveis com o Vite instalado.

```bash
npm install
npm run dev
```

O Vite informa no terminal o endereço local do servidor. Para validar a versão de produção:

```bash
npm run lint
npm run test
npm run build
npm run preview
```

## Roadmap

1. Concluir as validações manuais pendentes listadas acima.
2. Registrar os resultados por navegador, resolução e cenário de acessibilidade no guia de
   execução.
3. Manter a build publicada alinhada à versão validada no itch.io.

## Créditos

Desenvolvido pela equipe do **IMPRESS_BOOYAH** para a **Guilda Jam 2026**. A implementação
usa ferramentas de inteligência artificial generativa sob supervisão e validação humana.

- **Jogo:** [IMPRESS_BOOYAH no itch.io](https://joaopedro201.itch.io/impress-booyah)
- **Código-fonte:** [joaopedrooliveirab/Gamejam-LADG](https://github.com/joaopedrooliveirab/Gamejam-LADG)
- **Metodologia:** [GitHub Spec Kit](https://github.com/github/spec-kit)
