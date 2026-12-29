'use strict';

const { app, BrowserWindow, dialog, ipcMain, Menu, screen, session } = require('electron');
const path = require('node:path');
const {pathToFileURL} = require('node:url');

const title = require('./package.json').productName;
const entry = path.join(__dirname, 'campus', 'index.html');
const home = pathToFileURL(entry).href;
let win;

app.setAppUserModelId('Renmin.Autumn.Campus');
app.commandLine.appendSwitch('disable-background-networking');
app.commandLine.appendSwitch('disable-component-update');
app.commandLine.appendSwitch('no-first-run');
app.commandLine.appendSwitch('force_high_performance_gpu');

function activate() {
  if (!win || win.isDestroyed()) return;
  if (win.isMinimized()) win.restore();
  win.show();
  win.focus();
}

function openCampus() {
  const {width, height} = screen.getPrimaryDisplay().bounds;
  Menu.setApplicationMenu(null);
  win = new BrowserWindow({
    title, width, height, show:false, frame:false, fullscreen:true,
    autoHideMenuBar:true, backgroundColor:'#19352e',
    webPreferences:{
      preload:path.join(__dirname,'preload.cjs'),
      sandbox:true, contextIsolation:true, nodeIntegration:false,
      webSecurity:true, devTools:false, spellcheck:false,
      disableDialogs:true, webviewTag:false, navigateOnDragDrop:false
    }
  });
  const content = win.webContents;
  const local = event => event.sender === content && event.senderFrame === content.mainFrame &&
    event.senderFrame.url === home;
  const isolated = session.defaultSession;
  isolated.setPermissionRequestHandler((page, permission, answer) => {
    answer(page === content && page.getURL() === home && permission === 'pointerLock');
  });
  isolated.setPermissionCheckHandler((page, permission) => {
    return page === content && page.getURL() === home && permission === 'pointerLock';
  });
  isolated.webRequest.onBeforeRequest({urls:['http://*/*','https://*/*','ws://*/*','wss://*/*']},
    (_, done) => done({cancel:true}));
  isolated.on('will-download', e => e.preventDefault());
  content.setWindowOpenHandler(() => ({action:'deny'}));
  content.on('will-navigate', (event, url) => { if (url !== home) event.preventDefault(); });
  content.on('will-attach-webview', event => event.preventDefault());
  content.on('before-input-event', (event, input) => {
    // Keep the OS window in fullscreen. Route Escape once, even with a locked
    // pointer, so the player never has to press twice to reach the pause menu.
    if (input.key === 'Escape' && !input.isComposing) {
      event.preventDefault();
      if (input.type === 'keyDown' && !input.isAutoRepeat) content.send('campus:escape');
    }
  });
  ipcMain.on('campus:present', event => { if (local(event) && !win.isVisible()) activate(); });
  ipcMain.on('campus:quit', event => { if (local(event)) app.quit(); });
  content.on('render-process-gone', (_, {reason}) => {
    if (reason === 'clean-exit' || !win || win.isDestroyed()) return;
    const answer = dialog.showMessageBoxSync(win,{
      type:'error', title, message:'三维场景已中断',
      detail:'请关闭占用较多内存或显存的程序，再重新加载校园。',
      buttons:['重新加载','退出游戏'], cancelId:1
    });
    if (answer === 0) content.reload();
    else app.quit();
  });
  win.on('closed', () => { win = null; });
  win.loadFile(entry).catch(() => {
    dialog.showErrorBox(title,'没有找到完整的校园文件，请使用安装包重新安装。');
    app.quit();
  });
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', activate);
  app.on('window-all-closed', () => app.quit());
  app.whenReady().then(openCampus);
}
