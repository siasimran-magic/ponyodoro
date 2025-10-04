const { app, BrowserWindow, ipcMain } = require('electron');
const remote = require('@electron/remote/main');
remote.initialize();
function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 230,
    height: 340,
    frame: false,
    resizable: false,
    alwaysOnTop: true,
     webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
  }})
  remote.enable(mainWindow.webContents);
  mainWindow.loadFile('first_page.html');
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});