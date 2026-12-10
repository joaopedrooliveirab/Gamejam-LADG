import { describe, expect, it } from 'vitest';
import { MonotonicCountdown } from '../../src/utils/monotonicCountdown';

describe('temporizador monotônico', () => {
  it('preserva o tempo restante ao pausar e retoma sem contar o intervalo', () => {
    const countdown = new MonotonicCountdown();
    countdown.reset(10);
    countdown.start(100);

    expect(countdown.tick(4_100).remainingSeconds).toBe(6);
    expect(countdown.pause(4_100)).toBe(6);
    expect(countdown.tick(20_000)).toEqual({ remainingSeconds: 6, expired: false });

    countdown.start(20_000);
    expect(countdown.tick(26_001)).toEqual({ remainingSeconds: 0, expired: true });
  });

  it('reinicia o tempo integral e impede expiração duplicada', () => {
    const countdown = new MonotonicCountdown();
    countdown.reset(2);
    countdown.start(0);

    expect(countdown.tick(2_000).expired).toBe(true);
    expect(countdown.tick(3_000).expired).toBe(false);

    countdown.reset(2);
    countdown.start(4_000);
    expect(countdown.tick(4_000)).toEqual({ remainingSeconds: 2, expired: false });
  });
});
