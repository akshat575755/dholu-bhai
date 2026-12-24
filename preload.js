const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('dholu', {
  onWindows: f => ipcRenderer.on('windows', (_, l) => f(l)),
  onCommand: f => ipcRenderer.on('cmd', (_, n, v) => f(n, v)),
  typing: v => ipcRenderer.send('typing', !!v),
  solid: v => ipcRenderer.send('solid', !!v)
});
