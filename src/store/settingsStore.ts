import { create } from 'zustand';
import type { SettingsState } from '../types/settings';

interface SettingsStore extends SettingsState {
  setMasterVolume: (value: number) => void;
  setMusicVolume: (value: number) => void;
  setSfxVolume: (value: number) => void;
  setMuted: (value: boolean) => void;
  setReduceEffects: (value: boolean) => void;
  resetSettings: () => void;
}

function clampVolume(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, Math.round(value)));
}

export const useSettingsStore = create<SettingsStore>((set) => ({
  masterVolume: 100,
  musicVolume: 100,
  sfxVolume: 100,
  muted: false,
  reduceEffects: false,
  setMasterVolume: (value) => set({ masterVolume: clampVolume(value) }),
  setMusicVolume: (value) => set({ musicVolume: clampVolume(value) }),
  setSfxVolume: (value) => set({ sfxVolume: clampVolume(value) }),
  setMuted: (value) => set({ muted: value }),
  setReduceEffects: (value) => set({ reduceEffects: value }),
  resetSettings: () =>
    set({
      masterVolume: 100,
      musicVolume: 100,
      sfxVolume: 100,
      muted: false,
      reduceEffects: false,
    }),
}));
