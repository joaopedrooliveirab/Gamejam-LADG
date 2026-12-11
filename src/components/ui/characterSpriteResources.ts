export type CharacterId = 'kai' | 'omnicorp';
export type KaiState = 'idle' | 'scanner';
export type OmnicorpState = 'idle' | 'alert' | 'attack' | 'shutdown';
export type CharacterState = KaiState | OmnicorpState;
export type CharacterFrame = 1 | 2;

type SpriteMap = {
  kai: Record<KaiState, readonly [string, string]>;
  omnicorp: Record<OmnicorpState, readonly [string, string]>;
};

export const characterSpriteMap: SpriteMap = {
  kai: {
    idle: ['kai_idle_01.png', 'kai_idle_02.png'],
    scanner: ['kai_scanner_01.png', 'kai_scanner_02.png'],
  },
  omnicorp: {
    idle: ['omnicorp_idle_01.png', 'omnicorp_idle_02.png'],
    alert: ['omnicorp_alert_01.png', 'omnicorp_alert_02.png'],
    attack: ['omnicorp_attack_01.png', 'omnicorp_attack_02.png'],
    shutdown: ['omnicorp_shutdown_01.png', 'omnicorp_shutdown_02.png'],
  },
};

export function getCharacterSpritePath(
  character: CharacterId,
  state: CharacterState,
  frame: CharacterFrame = 1,
): string {
  const files =
    character === 'kai'
      ? characterSpriteMap.kai[state as KaiState]
      : characterSpriteMap.omnicorp[state as OmnicorpState];

  if (!files) {
    throw new Error(`Estado de sprite invalido: ${character}/${state}`);
  }

  return `${import.meta.env.BASE_URL}assets/sprites/${character}/${files[frame - 1]}`;
}

export function getNextSpriteFrame(
  state: CharacterState,
  currentFrame: CharacterFrame,
): CharacterFrame {
  if (state === 'attack' || state === 'shutdown') {
    return currentFrame === 1 ? 2 : 2;
  }
  return currentFrame === 1 ? 2 : 1;
}
