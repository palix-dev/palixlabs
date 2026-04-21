import { contextBridge, ipcRenderer } from 'electron';

// Exposes a safe, typed API to the renderer process.
// The renderer NEVER has direct access to Node or Electron internals.
// All operations funnel through these named channels.

const api = {
  // Settings (non-sensitive)
  settings: {
    get: <T = unknown>(key: string) => ipcRenderer.invoke('settings:get', key) as Promise<T>,
    set: (key: string, value: unknown) => ipcRenderer.invoke('settings:set', key, value),
  },

  // Secure credential storage (encrypted via OS keychain)
  secure: {
    set: (key: string, value: string) => ipcRenderer.invoke('secure:set', key, value),
    get: (key: string) => ipcRenderer.invoke('secure:get', key) as Promise<string | null>,
    delete: (key: string) => ipcRenderer.invoke('secure:delete', key),
  },

  // Desktop notifications
  notify: (title: string, body: string) =>
    ipcRenderer.invoke('notify', { title, body }),

  // App metadata
  app: {
    version: () => ipcRenderer.invoke('app:version') as Promise<string>,
    platform: () => ipcRenderer.invoke('app:platform') as Promise<NodeJS.Platform>,
  },

  // Auto-updater
  updater: {
    check: () => ipcRenderer.invoke('updater:check'),
    install: () => ipcRenderer.invoke('updater:install'),
    onStatus: (cb: (status: unknown) => void) => {
      const handler = (_: unknown, status: unknown) => cb(status);
      ipcRenderer.on('updater:status', handler);
      return () => ipcRenderer.removeListener('updater:status', handler);
    },
    onProgress: (cb: (progress: unknown) => void) => {
      const handler = (_: unknown, progress: unknown) => cb(progress);
      ipcRenderer.on('updater:progress', handler);
      return () => ipcRenderer.removeListener('updater:progress', handler);
    },
  },

  // Window controls
  window: {
    minimize: () => ipcRenderer.invoke('window:minimize'),
    maximize: () => ipcRenderer.invoke('window:maximize'),
    close: () => ipcRenderer.invoke('window:close'),
  },

  // External links
  openExternal: (url: string) => ipcRenderer.invoke('shell:openExternal', url),
};

contextBridge.exposeInMainWorld('palix', api);

export type PalixAPI = typeof api;
