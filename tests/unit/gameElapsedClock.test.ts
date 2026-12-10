import { describe, expect, it } from 'vitest';
import { GameElapsedClock } from '../../src/utils/gameElapsedClock';

describe('relogio de tempo total da partida', () => {
  it('acumula tempo ativo e exclui intervalos pausados', () => {
    const clock = new GameElapsedClock();
    clock.start(1_000);

    const firstInterval = clock.advance(4_600);
    const pauseInterval = clock.pause(5_100);
    clock.start(15_100);
    const secondInterval = clock.advance(18_000);

    expect(firstInterval + pauseInterval + secondInterval).toBe(7);
    expect(clock.pause(18_700)).toBe(0);
  });

  it('ignora diferenças negativas e reinicia integralmente', () => {
    const clock = new GameElapsedClock();
    clock.start(2_000);
    expect(clock.advance(1_000)).toBe(0);
    expect(clock.advance(3_000)).toBe(1);

    clock.reset();
    clock.start(20_000);
    expect(clock.pause(20_500)).toBe(0);
  });
});
