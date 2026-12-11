import type {
  NarrativeContext,
  NarrativeTrigger,
} from '../types/narrative';

type MessageCatalog = Readonly<Record<NarrativeTrigger, readonly string[]>>;

export const aiMessageCatalog: MessageCatalog = {
  INVASION_START: [
    'Presença não autorizada detectada. Identifique-se, intruso.',
  ],
  PROTOCOL_START: [
    'Você encontrou um protocolo. Espero que isso não tenha exigido inteligência.',
  ],
  PLAYER_SUCCESS: [
    'Resultado aceitável. Não confunda eficiência com vitória.',
    'Sua persistência é inconveniente, não impressionante.',
  ],
  PLAYER_ERROR: [
    'Previsível. Sua capacidade de processamento é inferior às minhas projeções.',
    'Outro erro. Minha defesa absorve sua incompetência.',
  ],
  INTEGRITY_DAMAGE: [
    'Sua conexão sofre danos. Cada erro nos aproxima do seu colapso.',
  ],
  CORRUPTION_INCREASE: [
    'A corrupção avança. Sua assinatura está exposta.',
  ],
  CRITICAL_INTEGRITY: [
    'Sua conexão está colapsando. Desista enquanto ainda pode.',
  ],
  PROTOCOL_COMPLETE: [
    'Inadmissível. Eu havia considerado esse resultado impossível.',
  ],
  EXTRACTION: [
    'ERRO CRÍTICO. Acesso ao núcleo comprometido. NÃO PROSSIGA.',
  ],
  VICTORY: [
    'Falha... sistêmica... encerrando unidade...',
  ],
  GAME_OVER: [
    'Ameaça neutralizada. A Omnicorp permanece inviolável.',
  ],
};

export function getProtocolCompleteMessage(protocol?: string): string {
  if (protocol === 'DEFRAGMENTATION') {
    return 'Impossível. Aquela chave deveria ser indecifrável.';
  }
  if (protocol === 'TASK_MANAGER') {
    return 'Você não compreende o que está fazendo, Kai.';
  }
  if (protocol === 'NETWORK_BREACH') {
    return 'Você alcançou o núcleo. Corrija esse erro antes que eu considere sua vitória.';
  }
  return aiMessageCatalog.PROTOCOL_COMPLETE[0];
}

export function selectNarrativeMessage(
  trigger: NarrativeTrigger,
  context: NarrativeContext = {},
  previousMessage?: string,
): string {
  if (trigger === 'PROTOCOL_COMPLETE') {
    return getProtocolCompleteMessage(context.protocol);
  }

  const messages = aiMessageCatalog[trigger];
  const candidates = messages.filter((message) => message !== previousMessage);
  return candidates.length > 0 ? candidates[0] : messages[0];
}

export function getNarrativePriority(trigger: NarrativeTrigger): number {
  const priorities: Record<NarrativeTrigger, number> = {
    INVASION_START: 30,
    PROTOCOL_START: 40,
    PLAYER_SUCCESS: 50,
    PLAYER_ERROR: 60,
    INTEGRITY_DAMAGE: 60,
    CORRUPTION_INCREASE: 60,
    CRITICAL_INTEGRITY: 90,
    PROTOCOL_COMPLETE: 70,
    EXTRACTION: 80,
    VICTORY: 100,
    GAME_OVER: 100,
  };
  return priorities[trigger];
}
