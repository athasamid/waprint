const { app, BrowserWindow, ipcMain, screen } = require('electron')
const path = require('path')
const { spawn } = require('child_process')
const Store = require('electron-store').default

const store = new Store()
let mainWindow;
let botProcess = null;

function createWindow() {
    const { width, height } = screen.getPrimaryDisplay().workAreaSize;
    mainWindow = new BrowserWindow({
        width,
        height,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js')
        },
        // fullscreen: true
    })

    mainWindow.setMenu(null)
    mainWindow.webContents.openDevTools()

    mainWindow.loadFile('src/renderer/index.html')
}

app.whenReady().then(() => {
    createWindow()

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow()
    })
})

app.on('window-all-closed', () => {
    if (process.platform != 'darwin') app.quit()
})

/**
 * IPC Event Handler
 */

ipcMain.handle('get-config', () => {
    return store.store;
})

ipcMain.handle('save-config', (event, config) => {
    store.set(config);
})

ipcMain.handle('start-wa-bot', () => {
    console.log('starting wa bot')
    if (botProcess) return 'Bot already running'

    botProcess = spawn('node', ['services/bot.js'], {
        cwd: __dirname,
        env: { ...process.env, CONFIG_PATH: path.join(__dirname, 'config.json') }
    })

    botProcess.stdout.on('data', (data) => {
        mainWindow.webContents.send('bot-log', data.toString())
    })

    botProcess.stderr.on('data', (data) => {
        mainWindow.webContents.send('bot-log', "ERR: " + data.toString())
    })

    botProcess.on('close', (code) => {
        mainWindow.webContents.send('bot-log', `Bot exited with code ${code}`)
        botProcess = null
    })

    console.log('starting wa bot Started')

    return '[WA] Bot started'
})

ipcMain.handle('stop-wa-bot', () => {
    if (botProcess) {
        botProcess.kill()
        botProcess = null
        return "Bot Stopped"
    }

    return "Bot not running"
})



