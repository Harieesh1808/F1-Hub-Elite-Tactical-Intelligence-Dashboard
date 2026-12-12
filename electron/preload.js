// Preload script — runs before renderer process loads
// Provides a safe bridge between Node.js and the browser context

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  platform: process.platform,
  isElectron: true,
  // Save a registration entry to disk via main process
  saveRegistration: (entry) => ipcRenderer.invoke('save-registration', entry),
  // Get the file path where submissions are saved
  getSubmissionsPath: () => ipcRenderer.invoke('get-submissions-path'),
  // Read all saved registrations from disk
  readRegistrations: () => ipcRenderer.invoke('read-registrations')
});
