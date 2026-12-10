import { beforeEach, describe, expect, it } from 'vitest';
import { useGameStore } from '../../src/store/gameStore';
import { useSettingsStore } from '../../src/store/settingsStore';

describe('settings store', () => {
  beforeEach(() => {
    useSettingsStore.getState().resetSettings();
    useGameStore.getState().restart();
  });

  it('limita volumes ao intervalo 0–100', () => {
    useSettingsStore.getState().setMasterVolume(-20);
    useSettingsStore.getState().setMusicVolume(150);
    useSettingsStore.getState().setSfxVolume(42);

    const state = useSettingsStore.getState();
    expect(state.masterVolume).toBe(0);
    expect(state.musicVolume).toBe(100);
    expect(state.sfxVolume).toBe(42);
  });

  it('trata valores nao finitos como volume zero', () => {
    useSettingsStore.getState().setMasterVolume(Number.NaN);
    useSettingsStore.getState().setMusicVolume(Number.POSITIVE_INFINITY);
    const state = useSettingsStore.getState();
    expect(state.masterVolume).toBe(0);
    expect(state.musicVolume).toBe(0);
  });

  it('aplica silencioso e redução de efeitos', () => {
    useSettingsStore.getState().setMuted(true);
    useSettingsStore.getState().setReduceEffects(true);
    const state = useSettingsStore.getState();
    expect(state.muted).toBe(true);
    expect(state.reduceEffects).toBe(true);
  });

  it('restaura todas as configurações', () => {
    useSettingsStore.getState().setMasterVolume(10);
    useSettingsStore.getState().setMuted(true);
    useSettingsStore.getState().setReduceEffects(true);
    useSettingsStore.getState().resetSettings();

    const state = useSettingsStore.getState();
    expect(state.masterVolume).toBe(100);
    expect(state.muted).toBe(false);
    expect(state.reduceEffects).toBe(false);
  });

  it('preserva preferencias ao reiniciar ou retornar ao menu', () => {
    useSettingsStore.getState().setMasterVolume(35);
    useSettingsStore.getState().setMusicVolume(60);
    useSettingsStore.getState().setSfxVolume(25);
    useSettingsStore.getState().setMuted(true);
    useSettingsStore.getState().setReduceEffects(true);

    useGameStore.getState().startGame();
    useGameStore.getState().restart();
    useGameStore.getState().returnToMenu();

    const state = useSettingsStore.getState();
    expect(state).toMatchObject({
      masterVolume: 35,
      musicVolume: 60,
      sfxVolume: 25,
      muted: true,
      reduceEffects: true,
    });
  });
});
