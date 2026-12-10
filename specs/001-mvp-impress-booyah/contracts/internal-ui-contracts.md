# Contratos Internos de Interface

Este documento define contratos internos entre componentes e stores. Não representa API
REST, backend ou persistência externa.

## Contrato da Game Store

```text
startGame(): void
startIntroduction(): void
startProtocol(protocol): void
completeProtocol(protocol): void
applyDamage(amount): void
recoverIntegrity(amount): void
pause(): void
resume(): void
restart(): void
returnToMenu(): void
goToVictory(): void
goToGameOver(): void
```

Regras:

- `applyDamage` nunca aceita valor que faça integridade sair do intervalo 0–100.
- `recoverIntegrity` nunca aceita valor que faça integridade ultrapassar 100.
- `completeProtocol` aplica recuperação uma única vez e libera o próximo estado válido.
- `goToVictory` e `goToGameOver` podem ser chamados uma única vez para uma partida ativa.
- `restart` restaura todos os estados compartilhados e locais aos valores iniciais.

## Contrato da Settings Store

```text
setMasterVolume(value): void
setMusicVolume(value): void
setSfxVolume(value): void
setMuted(value): void
setReduceEffects(value): void
```

Preferências são locais à sessão. Nenhum dado do jogador é enviado a serviços externos.

## Contrato do Protocolo de Desfragmentação

```text
moveFragment(fragmentId, destinationSlot): MoveResult
removeFragment(fragmentId): MoveResult
validateAnswer(): AnswerResult
restartRound(): void
```

`AnswerResult` informa `correct`, `complete`, `message` e, em falha confirmada,
`integrityPenalty`.

## Contrato do Gerenciador de Processos

```text
closeProcess(processId): CloseResult
expireProcess(processId): ExpireResult
pauseGeneration(): void
resumeGeneration(): void
stopGeneration(): void
```

`CloseResult` deve ser único por ID e informar classificação e dano aplicado.

## Contrato da Invasão de Rede

```text
selectNode(nodeId): NodeSelectionResult
validateCurrentMap(): boolean
returnToPreviousSafeNode(): NodeSelectionResult
```

`NodeSelectionResult` informa `moved`, `blocked`, `connected`, `penalty` e mensagem.

## Contrato do Temporizador

```text
start(deadlineSource): void
pause(): PauseResult
resume(): void
stop(): void
getRemainingSeconds(): number
```

O temporizador deve retornar o tempo restante por marcação temporal monotônica, não por
quantidade de callbacks, e deve limpar recursos na desmontagem.

## Contrato de Ações Narrativas

```text
publishNarrativeEvent(trigger, context): void
clearNarrativeEvent(): void
```

Triggers incluem invasão, início e conclusão de protocolo, acerto, erro, dano significativo,
estado crítico, vitória e derrota.
