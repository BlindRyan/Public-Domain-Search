// Public Domain Finder: Windows desktop app.
// Shows the same page as the website, in its own window. Links to archive
// pages open in your normal web browser.

const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

const WEB_VERSION = 'https://blindryan.github.io/Public-Domain-Search/';
const PROJECT_PAGE = 'https://github.com/BlindRyan/Public-Domain-Search';

let win = null;

// Only one copy at a time: opening it again brings the existing window forward
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (win) {
      if (win.isMinimized()) win.restore();
      win.focus();
    }
  });
}

function openOutside(url) {
  if (/^https?:\/\//i.test(url)) shell.openExternal(url);
}

function createWindow() {
  win = new BrowserWindow({
    width: 1100,
    height: 850,
    minWidth: 320,
    minHeight: 400,
    title: 'Public Domain Finder',
    icon: path.join(__dirname, 'app', 'icon-512.png'),
    backgroundColor: '#ffffff',
    show: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
    },
  });

  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  win.once('ready-to-show', () => win.show());

  // Links that would open a new window: send to the normal browser
  win.webContents.setWindowOpenHandler(({ url }) => {
    openOutside(url);
    return { action: 'deny' };
  });

  // Links to other sites (archive pages, books): open in the normal browser,
  // so the app always stays on the search page
  win.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith('file:')) {
      event.preventDefault();
      openOutside(url);
    }
  });

  win.on('closed', () => { win = null; });
}

function buildMenu() {
  const template = [
    {
      label: '&File',
      submenu: [
        { label: 'New &search', accelerator: 'Ctrl+L', click: () => win && win.webContents.executeJavaScript("document.getElementById('q').focus(); document.getElementById('q').select();") },
        { type: 'separator' },
        { role: 'quit', label: 'E&xit' },
      ],
    },
    {
      label: '&Edit',
      submenu: [
        { role: 'undo' }, { role: 'redo' }, { type: 'separator' },
        { role: 'cut' }, { role: 'copy' }, { role: 'paste' }, { role: 'selectAll' },
      ],
    },
    {
      label: '&View',
      submenu: [
        { role: 'zoomIn', label: 'Zoom &in', accelerator: 'Ctrl+=' },
        { role: 'zoomOut', label: 'Zoom &out' },
        { role: 'resetZoom', label: '&Actual size' },
        { type: 'separator' },
        { role: 'togglefullscreen', label: '&Full screen' },
        { type: 'separator' },
        { role: 'reload', label: '&Reload' },
      ],
    },
    {
      label: '&Help',
      submenu: [
        { label: 'Open the &web version', click: () => openOutside(WEB_VERSION) },
        { label: '&Project page and updates', click: () => openOutside(PROJECT_PAGE) },
        { type: 'separator' },
        { role: 'about', label: '&About Public Domain Finder' },
      ],
    },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

app.whenReady().then(() => {
  app.setAboutPanelOptions({
    applicationName: 'Public Domain Finder',
    applicationVersion: app.getVersion(),
    website: PROJECT_PAGE,
  });
  buildMenu();
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});

app.on('window-all-closed', () => app.quit());
