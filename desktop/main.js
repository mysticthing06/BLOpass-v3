const { app, BrowserWindow, dialog } = require('electron');
const path = require('path');

let mainWindow = null;
let forceQuit = false;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1240,
    height: 820,
    minWidth: 380,
    minHeight: 580,
    title: 'BLOpass',
    icon: path.join(__dirname, process.platform === 'win32' ? 'icon.ico' : 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: false,
      nodeIntegration: false
    }
  });

  mainWindow.loadFile(path.join(__dirname, 'www', 'index.html'));

  mainWindow.webContents.on('did-finish-load', () => {
    mainWindow.webContents.executeJavaScript('window.BLOpassNative = true;').catch(() => {});
  });

  mainWindow.on('close', async (e) => {
    if (forceQuit) return;
    e.preventDefault();
    try {
      const isLocked = await mainWindow.webContents.executeJavaScript(
        'typeof window.blopassIsLocked === "function" ? window.blopassIsLocked() : true'
      );
      if (isLocked) {
        forceQuit = true;
        mainWindow.close();
        return;
      }
      const res = await dialog.showMessageBox(mainWindow, {
        type: 'warning',
        title: 'BLOpass — Çıkış Uyarısı',
        message: 'Programı kilitleyin!',
        detail: 'BLOpass henüz kilitlenmedi. Güvenliğiniz için kapatmadan önce kilitlemeniz önerilir.',
        buttons: ['Kilitle', 'Yine de Kapat', 'Vazgeç'],
        defaultId: 0,
        cancelId: 2,
        noLink: true
      });
      if (res.response === 0) {
        await mainWindow.webContents.executeJavaScript(
          'typeof window.blopassTriggerLock === "function" && window.blopassTriggerLock()'
        );
      } else if (res.response === 1) {
        forceQuit = true;
        mainWindow.close();
      }
    } catch (err) {
      forceQuit = true;
      mainWindow.close();
    }
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
