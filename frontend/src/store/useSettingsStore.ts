import { create } from 'zustand';
import type { GameSettings } from '../types';

interface SettingsState {
  settings: GameSettings;
  updateSettings: (newSettings: Partial<GameSettings>) => void;
}

const DEFAULT_SETTINGS: GameSettings = {
  musicVolume: 70,
  sfxVolume: 80,
  sensitivity: 50,
  graphicsQuality: 'HIGH',
};

export const useSettingsStore = create<SettingsState>((set) => ({
  settings: JSON.parse(localStorage.getItem('cyberstrike_settings') || JSON.stringify(DEFAULT_SETTINGS)),
  updateSettings: (newSettings) =>
    set((state) => {
      const updated = { ...state.settings, ...newSettings };
      localStorage.setItem('cyberstrike_settings', JSON.stringify(updated));
      return { settings: updated };
    }),
}));
