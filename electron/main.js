const { app, BrowserWindow, ipcMain, globalShortcut } = require('electron');
const path = require('path');
const fs   = require('fs');

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1024,
    minHeight: 700,
    title: 'F1 HUB',
    icon: path.join(__dirname, '..', 'assets', 'brand', 'f1-logo.svg'),
    backgroundColor: '#0D0D0D',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    },
    autoHideMenuBar: true,
    show: false
  });

  win.loadFile(path.join(__dirname, '..', 'index.html'));

  // Show window once ready to avoid white flash
  win.once('ready-to-show', () => {
    win.show();
  });

  return win;
}

app.whenReady().then(() => {
  const win = createWindow();

  // Register F12 and Ctrl+Shift+I to open DevTools
  globalShortcut.register('F12', () => {
    if (win && !win.isDestroyed()) win.webContents.toggleDevTools();
  });
  globalShortcut.register('CommandOrControl+Shift+I', () => {
    if (win && !win.isDestroyed()) win.webContents.toggleDevTools();
  });

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// ── Save registration to JSON file on disk ──────────────────────
const submissionsFile = path.join(app.getPath('userData'), 'f1_registrations.json');

ipcMain.handle('save-registration', (_event, entry) => {
  try {
    let existing = [];
    if (fs.existsSync(submissionsFile)) {
      existing = JSON.parse(fs.readFileSync(submissionsFile, 'utf8'));
    }
    existing.push(entry);
    fs.writeFileSync(submissionsFile, JSON.stringify(existing, null, 2), 'utf8');
    console.log('[F1 HUB] Registration saved to:', submissionsFile);
    return { ok: true, path: submissionsFile };
  } catch (err) {
    console.error('[F1 HUB] Failed to save registration:', err);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('get-submissions-path', () => submissionsFile);

ipcMain.handle('read-registrations', () => {
  try {
    if (!fs.existsSync(submissionsFile)) return [];
    return JSON.parse(fs.readFileSync(submissionsFile, 'utf8'));
  } catch (err) {
    console.error('[F1 HUB] Failed to read registrations:', err);
    return [];
  }
});
