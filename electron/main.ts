import { app, BrowserWindow, ipcMain, safeStorage, shell, Notification } from 'electron';
import { autoUpdater } from 'electron-updater';
import log from 'electron-log';
import path from 'node:path';
import Store from 'electron-store';

// ============================================================
// Logging setup
// ============================================================
log.transports.file.level = 'info';
log.transports.file.maxSize = 5 * 1024 * 1024; // 5 MB
autoUpdater.logger = log;
log.info('App starting...');

// ============================================================
// Persistent store (non-sensitive settings)
// ============================================================
const store = new Store({
  name: 'palixlabs-settings',
  defaults: {
    theme: 'dark',
    sites: [] as Array<{
      id: string;
      name: string;
      url: string;
      // Credentials are stored encrypted separately via safeStorage
    }>,
    activeSiteId: null as string | null,
    notifications: {
      newOrders: true,
      lowStock: true,
      sound: true,
    },
    windowBounds: { width: 1280, height: 800 },
  },
});

// ============================================================
// Single instance lock
// ============================================================
const gotTheLock = app.requestSingleInstanceLock();
if (!gotTheLock) {
  app.quit();
}

// ============================================================
// Window management
// ============================================================
const VITE_DEV_SERVER_URL = process.env['VITE_DEV_SERVER_URL'];
let mainWindow: BrowserWindow | null = null;

function createWindow() {
  const bounds = store.get('windowBounds') as { width: number; height: number };

  mainWindow = new BrowserWindow({
    width: bounds.width,
    height: bounds.height,
    minWidth: 1000,
    minHeight: 640,
    show: false,
    backgroundColor: '#0A0E1A',
    titleBarStyle: 'hiddenInset',
    titleBarOverlay: {
      color: '#0A0E1A',
      symbolColor: '#94A3B8',
      height: 32,
    },
    frame: process.platform === 'darwin',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  });

  // Graceful window reveal — prevents white flash on startup
  mainWindow.once('ready-to-show', () => {
    mainWindow?.show();
  });

  // Save window bounds on resize
  mainWindow.on('close', () => {
    if (mainWindow) {
      const [width, height] = mainWindow.getSize();
      store.set('windowBounds', { width, height });
    }
  });

  // External links open in default browser, never inside the app
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  if (VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(VITE_DEV_SERVER_URL);
    mainWindow.webContents.openDevTools({ mode: 'detach' });
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }
}

// ============================================================
// App lifecycle
// ============================================================
app.whenReady().then(() => {
  createWindow();
  setupIpcHandlers();

  // Delay update check so UI loads first
  setTimeout(() => {
    if (!VITE_DEV_SERVER_URL) {
      autoUpdater.checkForUpdatesAndNotify().catch((err) => {
        log.error('Update check failed:', err);
      });
    }
  }, 4000);

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('second-instance', () => {
  if (mainWindow) {
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.focus();
  }
});

// ============================================================
// Auto-updater events
// ============================================================
autoUpdater.on('checking-for-update', () => {
  mainWindow?.webContents.send('updater:status', { state: 'checking' });
});

autoUpdater.on('update-available', (info) => {
  log.info('Update available:', info.version);
  mainWindow?.webContents.send('updater:status', {
    state: 'available',
    version: info.version,
  });
});

autoUpdater.on('update-not-available', () => {
  mainWindow?.webContents.send('updater:status', { state: 'up-to-date' });
});

autoUpdater.on('download-progress', (progress) => {
  mainWindow?.webContents.send('updater:progress', {
    percent: Math.round(progress.percent),
    bytesPerSecond: progress.bytesPerSecond,
  });
});

autoUpdater.on('update-downloaded', (info) => {
  log.info('Update downloaded:', info.version);
  mainWindow?.webContents.send('updater:status', {
    state: 'downloaded',
    version: info.version,
  });
});

autoUpdater.on('error', (err) => {
  log.error('Update error:', err);
  mainWindow?.webContents.send('updater:status', {
    state: 'error',
    message: err.message,
  });
});

// ============================================================
// IPC — bridges between renderer and main process
// ============================================================
function setupIpcHandlers() {
  // Settings (non-sensitive)
  ipcMain.handle('settings:get', (_e, key: string) => store.get(key));
  ipcMain.handle('settings:set', (_e, key: string, value: unknown) => {
    store.set(key, value);
    return true;
  });

  // Encrypted credential storage via OS-level safeStorage
  // Windows: DPAPI | macOS: Keychain | Linux: libsecret
  ipcMain.handle('secure:set', (_e, key: string, value: string) => {
    if (!safeStorage.isEncryptionAvailable()) {
      log.warn('Encryption unavailable on this system');
      return false;
    }
    const encrypted = safeStorage.encryptString(value).toString('base64');
    store.set(`_secure.${key}`, encrypted);
    return true;
  });

  ipcMain.handle('secure:get', (_e, key: string): string | null => {
    const encrypted = store.get(`_secure.${key}`) as string | undefined;
    if (!encrypted) return null;
    try {
      return safeStorage.decryptString(Buffer.from(encrypted, 'base64'));
    } catch (err) {
      log.error('Decryption failed:', err);
      return null;
    }
  });

  ipcMain.handle('secure:delete', (_e, key: string) => {
    store.delete(`_secure.${key}` as never);
    return true;
  });

  // Desktop notifications
  ipcMain.handle('notify', (_e, { title, body }: { title: string; body: string }) => {
    new Notification({ title, body, silent: false }).show();
    return true;
  });

  // App info
  ipcMain.handle('app:version', () => app.getVersion());
  ipcMain.handle('app:platform', () => process.platform);

  // Updater controls
  ipcMain.handle('updater:check', async () => {
    if (VITE_DEV_SERVER_URL) return { state: 'dev-mode' };
    try {
      const result = await autoUpdater.checkForUpdates();
      return { state: 'checked', version: result?.updateInfo.version };
    } catch (err) {
      return { state: 'error', message: (err as Error).message };
    }
  });

  ipcMain.handle('updater:install', () => {
    autoUpdater.quitAndInstall();
  });

  // Window controls (for custom titlebar)
  ipcMain.handle('window:minimize', () => mainWindow?.minimize());
  ipcMain.handle('window:maximize', () => {
    if (mainWindow?.isMaximized()) mainWindow.unmaximize();
    else mainWindow?.maximize();
  });
  ipcMain.handle('window:close', () => mainWindow?.close());

  // Open external URL
  ipcMain.handle('shell:openExternal', (_e, url: string) => {
    if (url.startsWith('https://') || url.startsWith('http://')) {
      shell.openExternal(url);
      return true;
    }
    return false;
  });
}
