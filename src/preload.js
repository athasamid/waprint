const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
    getConfig: () => ipcRenderer.invoke('get-config'),
    saveConfig: () => ipcRenderer.invoke('save-config', config),
    startWaBot: () => ipcRenderer.invoke('start-wa-bot'),
    stopWaBot: () => ipcRenderer.invoke('stop-wa-bot'),
    onLog: (callback) => ipcRenderer.on('bot-log', (event, data) => callback(data))
})