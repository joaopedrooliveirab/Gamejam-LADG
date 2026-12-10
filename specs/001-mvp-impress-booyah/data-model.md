# Data Model

## Partida

- `status`: MENU | INTRODUCTION | DEFRAGMENTATION | TASK_MANAGER | NETWORK_BREACH |
  EXTRACTION | VICTORY | GAME_OVER
- `isPaused`: boolean
- `integrity`: inteiro entre 0 e 100
- `corruption`: derivado de `100 - integrity`
- `currentProtocol`: 0 | 1 | 2 | null
- `completedProtocols`: lista tipada de protocolos concluídos
- `elapsedSeconds`: inteiro não negativo

## Protocolo

- `id`: DEFRAGMENTATION | TASK_MANAGER | NETWORK_BREACH
- `phase`: READY | RUNNING | COMPLETED | FAILED
- `instructions`
- `started`
- `remainingSeconds`

## Fragmento de Dados

- `id`: identificador único
- `character`: caractere da senha
- `sourceIndex`: posição embaralhada original
- `slotIndex`: posição atual ou null

## Rodada de Desfragmentação

- `roundNumber`: 1 | 2 | 3
- `word`: palavra esperada
- `hint`: texto da dica
- `durationSeconds`: 45 | 35 | 25
- `fragments`: lista de fragmentos
- `answerSlots`: lista de fragmentos ou vazios

Regras:

- Confirmar resposta incompleta não causa dano.
- Repetir letras exige IDs únicos.
- Resposta correta avança para a próxima rodada.
- Resposta incorreta reduz integridade em 10.
- Tempo esgotado reduz integridade em 15 e reinicia a rodada se a integridade não chegar a zero.

## Processo

- `id`: identificador único
- `name`: nome exibido
- `code`: código
- `kind`: LEGITIMATE | MALICIOUS
- `expiresAt`: marcação temporal
- `position`: coordenadas dentro da área segura
- `state`: ACTIVE | CLOSED | EXPIRED

Regras:

- Código malicioso de referência é `0x666`.
- Encerrar processo legítimo reduz integridade em 10.
- Encerrar processo malicioso aumenta neutralizações uma única vez.
- Expirar processo malicioso reduz integridade em 5.
- Encerrar ou expirar novamente não aplica dano ou pontuação novamente.
- Ao atingir 12 neutralizações, o protocolo conclui imediatamente.

## Mapa de Rede

- `id`: identificador único
- `nodes`: lista de nós
- `connections`: lista de arestas
- `startNodeId`
- `targetNodeId`
- `currentNodeId`
- `path`: lista ordenada de nós visitados

## Nó e Conexão

- Nó: `id`, `label`, `x`, `y`, `kind`
- Conexão: `id`, `from`, `to`, `blocked`

Regras:

- Movimento só ocorre para nó diretamente conectado e não bloqueado.
- Conexão bloqueada reduz integridade em 15 sem alterar `currentNodeId`.
- Nó não conectado não causa dano e exige apenas orientação.
- Cada mapa precisa possuir rota segura válida entre origem e destino.

## Configurações

- `masterVolume`: 0–100
- `musicVolume`: 0–100
- `sfxVolume`: 0–100
- `muted`: boolean
- `reduceEffects`: boolean

## Estado Derivado e Transições

- `corruption = 100 - integrity`
- Integridade 71–100: estável.
- Integridade 31–70: interferência.
- Integridade 1–30: crítica.
- Integridade 0: perda de conexão.
- Concluir protocolo recupera até 15 pontos, sem exceder 100.
- Integridade zero sempre entra em GAME_OVER e desativa temporizadores ativos.
- Reiniciar coloca integridade em 100 e zera progresso e estado temporizado da partida.
- Ao perder o foco ativo por troca de aba, minimização ou mudança de contexto, a partida deve
  preservar `integrity`, `corruption`, `currentProtocol`, `completedProtocols`,
  `elapsedSeconds`, temporizadores locais e processos ativos em pausa. A retomada deve ser
  confirmada pelo jogador e não pode criar estado temporizado duplicado.
