const { app, BrowserWindow, Tray, Menu, screen, ipcMain, nativeImage, globalShortcut } = require('electron');
const { spawn } = require('child_process'), path = require('path');
let win, tray, watcher, quitting = false, water = true;
if (!app.requestSingleInstanceLock()) app.quit();
const cmd = (n, v) => win && !win.isDestroyed() && win.webContents.send('cmd', n, v);

function createWindow() {
  win = new BrowserWindow({
    ...screen.getPrimaryDisplay().workArea, transparent: true, frame: false, hasShadow: false, resizable: false, movable: false,
    focusable: false, skipTaskbar: true, alwaysOnTop: true, webPreferences: { preload: path.join(__dirname, 'preload.js'), backgroundThrottling: false, autoplayPolicy: 'no-user-gesture-required' }
  });
  win.setAlwaysOnTop(true, 'floating');
  if (process.platform === 'darwin') win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  win.setIgnoreMouseEvents(true, { forward: true });
  win.loadFile('overlay.html');
  screen.on('display-metrics-changed', () => win.setBounds(screen.getPrimaryDisplay().workArea));
}
ipcMain.on('solid', (_, v) => win.setIgnoreMouseEvents(!v, { forward: true }));

// Front-to-back window list -> top edges Mishti can sit on.
function toPlatforms(list) {
  const a = screen.getPrimaryDisplay().workArea, w = list.filter(o => o.pid !== process.pid && o.w > 90 && o.h > 60);
  return w.filter((o, i) => {
    const cx = o.x + o.w / 2, cy = o.y + 4;                     // skip edges hidden behind another window
    return !w.slice(0, i).some(f => cx > f.x && cx < f.x + f.w && cy > f.y && cy < f.y + f.h);
  }).map(o => ({ id: o.id, x: o.x - a.x, y: o.y - a.y, w: o.w }));
}
function watchWindows() {
  if (process.platform !== 'darwin') return;                    // elsewhere he lives on the floor
  watcher = spawn('osascript', ['-l', 'JavaScript', path.join(__dirname, 'windows-mac.js')]);
  let buf = '';
  watcher.stdout.on('data', d => {
    buf += d; const lines = buf.split('\n'); buf = lines.pop();
    const last = lines.pop(); if (!last) return;
    try { win.webContents.send('windows', toPlatforms(JSON.parse(last))); } catch (e) { if (!quitting) console.error(e.message); }
  });
  watcher.stderr.on('data', d => console.error('window watcher:', String(d)));
  watcher.on('exit', () => { if (!quitting) setTimeout(watchWindows, 1000); });
}
function createTray() {
  tray = new Tray(nativeImage.createEmpty());
  if (process.platform === 'darwin') tray.setTitle('Mishti Ki Masti');
  tray.setToolTip('Mishti');
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: 'Draw a step', accelerator: 'Control+Alt+I', registerAccelerator: false, click: () => cmd('draw') },
    { label: 'Tell Mishti', submenu: ['Baraf pe kood!', 'Aag pe kood!', 'Santa ke paas jao', 'Naacho!', 'Joke sunao', 'Paheli poocho', 'Kaisi ho?', 'Isko aag bana do', 'Neeche aao'].map(label => ({ label, click: () => cmd('tell', label) })) },
    { label: 'Santa and snow', type: 'checkbox', checked: true, click: i => cmd('winter', i.checked) },
    { label: 'Voice and sounds', type: 'checkbox', checked: true, click: i => cmd('sound', i.checked) },
    { label: 'Knock her down', click: () => cmd('drop') },
    { label: 'Size', submenu: [['Small', 95], ['Medium', 130], ['Large', 180]].map(([label, v]) => ({ label, type: 'radio', checked: v === 130, click: () => cmd('size', v) })) },
    { label: 'Water reminder every 45 min', type: 'checkbox', checked: true, click: i => { water = i.checked; } },
    { type: 'separator' }, { label: 'Quit', click: () => app.quit() }
  ]));
}
app.whenReady().then(() => { app.dock?.hide(); createWindow(); createTray(); globalShortcut.register('Control+Alt+I', () => cmd('draw')); win.webContents.once('did-finish-load', watchWindows); setInterval(() => water && cmd('water'), 45 * 60e3); });
app.on('before-quit', () => { quitting = true; globalShortcut.unregisterAll(); watcher?.kill(); });
module.exports = { toPlatforms };
