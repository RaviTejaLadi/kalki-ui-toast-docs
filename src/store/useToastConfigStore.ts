import { create } from 'zustand';
import type { ToastDir, ToastPosition, ToastSwipeDirection, ToastTheme } from 'kalki-ui-toast';

export interface ToastConfigState {
  position: ToastPosition;
  themeOverride: ToastTheme | 'sync';
  expand: boolean;
  richColors: boolean;
  invert: boolean;
  showClose: boolean;
  showIcon: boolean;
  showProgress: boolean;
  pauseOnHover: boolean;
  pauseOnFocusLoss: boolean;
  dismissible: boolean;
  rounded: boolean;
  dedupe: boolean;
  swipeDirection: ToastSwipeDirection;
  dir: ToastDir;
  duration: number | false;
  visibleToasts: number;
  offset: number;
  gap: number;
  hotkey: string;
  setConfig: <K extends keyof Omit<ToastConfigState, 'setConfig' | 'resetConfig'>>(
    key: K,
    value: ToastConfigState[K]
  ) => void;
  resetConfig: () => void;
}

const DEFAULTS = {
  position: 'bottom-right' as ToastPosition,
  themeOverride: 'sync' as ToastTheme | 'sync',
  expand: false,
  richColors: true,
  invert: false,
  showClose: true,
  showIcon: true,
  showProgress: true,
  pauseOnHover: true,
  pauseOnFocusLoss: true,
  dismissible: true,
  rounded: true,
  dedupe: false,
  swipeDirection: 'both' as ToastSwipeDirection,
  dir: 'ltr' as ToastDir,
  duration: 4500 as number | false,
  visibleToasts: 5,
  offset: 18,
  gap: 12,
  hotkey: 'Alt+T',
};

export const useToastConfigStore = create<ToastConfigState>((set) => ({
  ...DEFAULTS,
  setConfig: (key, value) => set({ [key]: value } as Partial<ToastConfigState>),
  resetConfig: () => set(DEFAULTS),
}));
