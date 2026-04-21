import { create } from 'zustand';

interface CommandPaletteState {
  commandPaletteOpen: boolean;
  openCommandPalette: () => void;
  closeCommandPalette: () => void;
  toggleCommandPalette: () => void;
}

interface UpdateState {
  updateStatus: 'idle' | 'checking' | 'available' | 'downloading' | 'downloaded' | 'up-to-date' | 'error';
  updateVersion: string | null;
  updateProgress: number;
  setUpdateStatus: (s: UpdateState['updateStatus']) => void;
  setUpdateVersion: (v: string | null) => void;
  setUpdateProgress: (p: number) => void;
}

interface ConnectionState {
  connected: boolean;
  latency: number | null;
  setConnection: (c: { connected: boolean; latency?: number | null }) => void;
}

type AppStore = CommandPaletteState & UpdateState & ConnectionState;

export const useAppStore = create<AppStore>((set) => ({
  // Command palette
  commandPaletteOpen: false,
  openCommandPalette: () => set({ commandPaletteOpen: true }),
  closeCommandPalette: () => set({ commandPaletteOpen: false }),
  toggleCommandPalette: () => set((s) => ({ commandPaletteOpen: !s.commandPaletteOpen })),

  // Auto-updater state
  updateStatus: 'idle',
  updateVersion: null,
  updateProgress: 0,
  setUpdateStatus: (updateStatus) => set({ updateStatus }),
  setUpdateVersion: (updateVersion) => set({ updateVersion }),
  setUpdateProgress: (updateProgress) => set({ updateProgress }),

  // Connection health
  connected: true,
  latency: 45,
  setConnection: ({ connected, latency }) =>
    set({ connected, latency: latency ?? null }),
}));
