# IMPRESS_BOOYAH Constitution

<!--
Sync Impact Report
- Version change: 0.0.0 -> 1.0.0
- Modified principles: scaffold placeholders -> principles I-XI
- Added sections: Core Principles, Additional Constraints, Development Workflow
- Removed sections: nenhum
- Follow-up TODOs: nenhum
-->

## Core Principles

### I. Simplicidade da Jogabilidade

- O projeto DEVE priorizar mecânicas simples, intuitivas e de fácil aprendizagem.
- A interface NÃO DEVE exigir conhecimentos prévios de programação, redes ou segurança da informação.
- Cada desafio DEVE apresentar instruções claras sobre objetivo, ação e resultado.
- Sistemas excessivamente complexos, regras ocultas e comandos arbitrários NÃO DEVEM ser introduzidos.
- A tensão DEVE surgir principalmente da narrativa, da atmosfera e da apresentação audiovisual, não da complexidade dos puzzles.

### II. Interação Centrada no Mouse

- O mouse DEVE ser o principal dispositivo de interação.
- Clique, movimento do cursor e arrastar-e-soltar DEVEM permitir concluir todas as mecânicas principais.
- Combinações complexas de teclas e comandos de terminal NÃO DEVEM ser obrigatórios.
- O teclado DEVE servir apenas como recurso complementar, especialmente para acessibilidade.
- O projeto NÃO DEVE implementar movimentação de personagens pelo cenário.

### III. Imersão e Experiência Narrativa

- A interface DEVE representar um sistema computacional fictício em processo de invasão.
- Elementos da interface DEVEM integrar a jogabilidade em vez de funcionar apenas como decoração.
- A inteligência artificial antagonista DEVE transmitir ameaça e interferência progressivamente.
- Corrupção de arquivos, falhas de conexão, bloqueios e interferências DEVEM ser representados por recursos audiovisuais.
- Quebras da quarta parede DEVEM aumentar a imersão sem retirar o controle do jogador.
- A progressão narrativa DEVE aumentar gradualmente a tensão.

### IV. Identidade e Consistência Visual

- O projeto DEVE manter uma identidade visual inspirada em interfaces cyberpunk, terminais e sistemas digitais.
- Fundos escuros, elementos neon, glitch, scanlines e estética de monitor CRT DEVEM ser usados de forma coerente.
- Tons verdes DEVEM representar o jogador e tons vermelhos DEVEM representar ameaças, corrupção e interferências da IA.
- Tipografia, cores, componentes, animações e sprites DEVEM manter consistência visual.
- A equipe DEVE aproveitar os recursos visuais e sprites disponíveis.
- A interface NÃO DEVE parecer um website comercial convencional.
- Os efeitos visuais NÃO DEVEM impedir a leitura de objetivos ou soluções dos puzzles.

### V. Arquitetura Modular e Separação de Responsabilidades

- Código DEVE ser organizado em módulos e componentes com responsabilidades bem definidas.
- Cada puzzle DEVE possuir lógica e interface independentes dos demais puzzles.
- Lógica de negócio, estado global, componentes visuais, áudio e recursos estáticos DEVEM permanecer separados.
- Vida, corrupção, progressão e estado geral da partida DEVEM ser centralizados no estado global.
- Componentes reutilizáveis DEVEM ser preferidos a duplicação de componentes equivalentes.
- Dependências circulares e acoplamento excessivo NÃO DEVEM ser introduzidos.
- Uma nova mecânica DEVE ser adicionável sem exigir reestruturação completa da aplicação.

### VI. Qualidade e Manutenibilidade do Código

- TypeScript com tipagem estática estrita DEVE ser utilizado.
- O tipo `any` NÃO DEVE ser usado sem justificativa técnica explícita.
- Arquivos, funções, variáveis e componentes DEVEM possuir nomes claros e descritivos.
- As implementações DEVEM seguir KISS, DRY e YAGNI e evitar abstrações prematuras.
- Soluções simples e legíveis DEVEM ser preferidas a soluções excessivamente sofisticadas.
- Duplicação de lógica evitável NÃO DEVE ser mantida.
- Comentários DEVEM explicar decisões ou comportamentos não evidentes.
- Código temporário, funções inutilizadas e dependências desnecessárias DEVEM ser removidos antes da entrega.

### VII. Acessibilidade e Usabilidade

- Textos DEVEM manter legibilidade e contraste adequado.
- Toda ação relevante do jogador DEVE receber feedback visual imediato.
- Objetivos, erros, acertos e progresso DEVEM ser comunicados de forma clara.
- Informação importante NÃO DEVE depender exclusivamente de cor; textos ou símbolos DEVEM complementar a cor.
- A interface DEVE disponibilizar controle de volume e redução de efeitos visuais intensos.
- Flashes excessivos e efeitos que comprometam conforto visual NÃO DEVEM ser utilizados.
- Pausa, reinício e abandono da experiência DEVEM estar disponíveis ao jogador.
- O fluxo principal DEVE ser utilizável por pessoas com diferentes níveis de familiaridade tecnológica.

### VIII. Desempenho e Confiabilidade

- O jogo DEVE executar de forma fluida em navegadores desktop modernos.
- Processamento desnecessário e renderizações excessivas NÃO DEVEM ser utilizados.
- Animações e áudio DEVEM ser implementados de maneira otimizada.
- Temporizadores, eventos e recursos de áudio DEVEM ser limpos ao terminar ou mudar de estado.
- Vazamentos de memória e bloqueios inesperados nas transições entre puzzles NÃO DEVEM ocorrer.
- Uma partida DEVE funcionar localmente após instalação das dependências, sem serviços externos obrigatórios.
- A versão final DEVE compilar e executar sem erros críticos.

### IX. Segurança e Privacidade

- Toda atividade relacionada a hacking DEVE ser exclusivamente fictícia e simulada.
- O jogo NÃO DEVE executar comandos reais no sistema operacional do jogador.
- O jogo NÃO DEVE acessar, modificar, excluir ou coletar arquivos e informações pessoais.
- Credenciais reais NÃO DEVEM ser solicitadas.
- Mecanismos reais de invasão, exploração de vulnerabilidades ou coleta de dados NÃO DEVEM ser implementados.
- Telas falsas de erro, falhas e travamentos DEVEM existir apenas na interface do jogo.
- O jogador DEVE conservar a capacidade de sair do jogo, fechar o navegador e retomar o controle da experiência.

### X. Controle de Escopo e Viabilidade

- A entrega principal DEVE constituir um MVP completo, funcional e visualmente consistente dentro da Game Jam.
- O núcleo DEVE concentrar-se nos puzzles de desfragmentação de dados, gerenciamento de processos e invasão de rede.
- Mecânicas e funcionalidades sem contribuição direta ao núcleo NÃO DEVEM ser adicionadas.
- Implementação funcional DEVE preceder polimento audiovisual.
- Funcionalidades adicionais SÓ PODEM ser consideradas após conclusão e validação do núcleo.
- Ampliações significativas de escopo DEVEM ser aprovadas pela equipe responsável.

### XI. Testabilidade e Critérios de Qualidade

- Cada puzzle DEVE ser testável de maneira independente.
- Condições de sucesso, falha, dano, tempo limite e reinicialização DEVEM ser validadas.
- Todos os puzzles DEVEM possuir uma solução alcançável.
- A progressão completa, do menu inicial aos estados de vitória e derrota, DEVE ser validada.
- Estados sem saída ou bloqueios inesperados NÃO DEVEM permanecer na entrega.
- Regras essenciais dos puzzles e do gerenciamento de estado DEVEM receber testes automatizados.
- Interações, animações, áudio e transições DEVEM receber validação manual.
- Uma funcionalidade NÃO DEVE ser considerada concluída enquanto puder impedir a progressão do jogador.

## Additional Constraints

- O projeto DEVE usar TypeScript como linguagem principal.
- A interface DEVE usar React e a compilação DEVE usar Vite.
- A estilização DEVE usar CSS3.
- Animações e interações DEVEM usar Motion.
- O estado global DEVE usar Zustand.
- Conexões de rede DEVEM ser representadas com SVG.
- Áudio e efeitos sonoros DEVEM usar Web Audio API.
- Versionamento DEVE usar Git e GitHub.
- Especificação e implementação DEVEM usar GitHub Spec Kit.
- Game engines, frameworks de jogos, backend dedicado, bancos de dados, autenticação, serviços externos obrigatórios, multiplayer e movimentação de personagens NÃO DEVEM ser usados no MVP.
- Bibliotecas adicionais NÃO DEVEM ser adotadas sem justificativa técnica clara e aprovação.

## Development Workflow

- Toda especificação, plano, tarefa e implementação DEVE respeitar esta constituição.
- Alterações incrementais DEVEM ser validadas antes do avanço para a próxima etapa.
- Funcionalidades DEVEM seguir a ordem: núcleo funcional, validação, acessibilidade e polimento.
- Cada conclusão relevante DEVE ser revisada contra todos os princípios aplicáveis.
- Alterações significativas de arquitetura, stack tecnológica ou escopo DEVEM ser justificadas e aprovadas pela equipe.
- Nenhuma funcionalidade ou dependência DEVE ser adicionada por iniciativa da IA sem justificativa e aprovação.
- A documentação DEVE permanecer sincronizada com as funcionalidades implementadas.
- A conformidade DEVE ser verificada em revisões de especificação, plano, implementação e entrega.

## Governance

Esta constituição define os requisitos vinculantes do projeto IMPRESS_BOOYAH e prevalece sobre práticas,
preferências ou decisões locais que a contradigam.

Alterações significativas exigem justificativa escrita, aprovação da equipe e atualização desta
constituição antes da implementação correspondente. Clarificações não semânticas podem ser aplicadas
como atualização de patch; acréscimos ou expansão material de princípios exigem atualização minor;
remoções ou redefinições incompatíveis exigem atualização major.

Todas as revisões DEVEM validar conformidade com os princípios, restrições técnicas, testabilidade,
acessibilidade, segurança e viabilidade da Game Jam. Questões não cobertas explicitamente DEVEM ser
resolvidas pelos princípios mais próximos, pela revisão da equipe e pela manutenção do MVP.

**Version**: 1.0.0 | **Ratified**: 2026-12-10 | **Last Amended**: 2026-12-10
