import { describe, expect, it } from 'vitest';
import {
  getCharacterSpritePath,
  getNextSpriteFrame,
} from '../../src/components/ui/characterSpriteResources';

const spriteBaseUrl = import.meta.env.BASE_URL;

describe('mapeamento de sprites dos personagens', () => {
  it('resolve os estados estáticos de Kai e seus dois frames', () => {
    expect(getCharacterSpritePath('kai', 'idle', 1)).toBe(`${spriteBaseUrl}assets/sprites/kai/kai_idle_01.png`);
    expect(getCharacterSpritePath('kai', 'idle', 2)).toBe(`${spriteBaseUrl}assets/sprites/kai/kai_idle_02.png`);
    expect(getCharacterSpritePath('kai', 'scanner', 1)).toBe(`${spriteBaseUrl}assets/sprites/kai/kai_scanner_01.png`);
    expect(getCharacterSpritePath('kai', 'scanner', 2)).toBe(`${spriteBaseUrl}assets/sprites/kai/kai_scanner_02.png`);
  });

  it('resolve todos os estados estáticos da Omnicorp', () => {
    expect(getCharacterSpritePath('omnicorp', 'idle', 1)).toBe(`${spriteBaseUrl}assets/sprites/omnicorp/omnicorp_idle_01.png`);
    expect(getCharacterSpritePath('omnicorp', 'alert', 1)).toBe(`${spriteBaseUrl}assets/sprites/omnicorp/omnicorp_alert_01.png`);
    expect(getCharacterSpritePath('omnicorp', 'attack', 2)).toBe(`${spriteBaseUrl}assets/sprites/omnicorp/omnicorp_attack_02.png`);
    expect(getCharacterSpritePath('omnicorp', 'shutdown', 2)).toBe(`${spriteBaseUrl}assets/sprites/omnicorp/omnicorp_shutdown_02.png`);
  });

  it('usa o primeiro frame quando o frame não é informado', () => {
    expect(getCharacterSpritePath('omnicorp', 'idle')).toBe(`${spriteBaseUrl}assets/sprites/omnicorp/omnicorp_idle_01.png`);
  });

  it('alterna frames em estados contínuos e fixa o segundo frame em ataque', () => {
    expect(getNextSpriteFrame('idle', 1)).toBe(2);
    expect(getNextSpriteFrame('scanner', 2)).toBe(1);
    expect(getNextSpriteFrame('alert', 1)).toBe(2);
    expect(getNextSpriteFrame('attack', 1)).toBe(2);
    expect(getNextSpriteFrame('attack', 2)).toBe(2);
  });

  it('mantém shutdown no último frame após concluir a transição', () => {
    expect(getNextSpriteFrame('shutdown', 1)).toBe(2);
    expect(getNextSpriteFrame('shutdown', 2)).toBe(2);
  });
});
