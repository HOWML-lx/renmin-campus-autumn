'use strict';

const {contextBridge, ipcRenderer} = require('electron');
// Expose no filesystem, general IPC or shell access to the game.
contextBridge.exposeInMainWorld('campusDesktop', {
  present: () => ipcRenderer.send('campus:present'),
  quit: () => ipcRenderer.send('campus:quit'),
  onEscape: handler => ipcRenderer.on('campus:escape', () => handler())
});
