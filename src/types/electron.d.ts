import type { PalixAPI } from '../../electron/preload';

declare global {
  interface Window {
    palix: PalixAPI;
  }
}

export {};
