import { describe, expect, it } from 'vitest';
import {
  applyDamage,
  applyRecovery,
  calculateCorruption,
  clampIntegrity,
  getIntegrityLevel,
} from '../../src/utils/integrity';

describe('integridade e corrupção', () => {
  it('mantém integridade entre 0 e 100', () => {
    expect(clampIntegrity(-10)).toBe(0);
    expect(clampIntegrity(130)).toBe(100);
    expect(clampIntegrity(Number.NaN)).toBe(0);
  });

  it('calcula corrupção como diferença de 100', () => {
    expect(calculateCorruption(100)).toBe(0);
    expect(calculateCorruption(65)).toBe(35);
    expect(calculateCorruption(0)).toBe(100);
  });

  it('classifica os estados de integridade', () => {
    expect(getIntegrityLevel(100)).toBe('stable');
    expect(getIntegrityLevel(70)).toBe('interference');
    expect(getIntegrityLevel(30)).toBe('critical');
    expect(getIntegrityLevel(0)).toBe('lost');
  });

  it('aplica dano e recuperação sem exceder os limites', () => {
    expect(applyDamage(100, 15)).toBe(85);
    expect(applyDamage(5, 20)).toBe(0);
    expect(applyRecovery(90, 15)).toBe(100);
  });
});
