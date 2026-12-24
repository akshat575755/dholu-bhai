const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('mishti', {
  onWindows: f => ipcRenderer.on('windows', (_, l) => f(l)),
  onCommand: f => ipcRenderer.on('cmd', (_, n, v) => f(n, v)),
  solid: v => ipcRenderer.send('solid', !!v)
});
