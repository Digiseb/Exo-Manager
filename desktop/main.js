/*
 * Exo-Manager – Desktop-App (Electron)
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 *
 * Startet den mitgelieferten Spielserver (server.js, nur Node-Bordmittel) auf
 * 127.0.0.1 an einem freien Port und öffnet das Spiel in einem eigenen Fenster.
 * Node muss auf dem Rechner nicht installiert sein.
 */
'use strict';

const { app, BrowserWindow, dialog, shell } = require('electron');
const path = require('path');
const net = require('net');
const http = require('http');

// In der gepackten App (AppImage, Portable EXE, macOS-App) liegen die Spieldateien unter resources/game.
const GAME_DIR = app.isPackaged
  ? path.join(process.resourcesPath, 'game')
  : path.join(__dirname, 'game');

let win = null;
let serverStarted = false;

function freePort() {
  return new Promise(function (resolve, reject) {
    const probe = net.createServer();
    probe.once('error', reject);
    probe.listen(0, '127.0.0.1', function () {
      const port = probe.address().port;
      probe.close(function () { resolve(port); });
    });
  });
}

function startServer(port) {
  if (serverStarted) return;
  serverStarted = true;
  process.env.PORT = String(port);
  process.env.HOST = '127.0.0.1';
  process.env.EXO_DATA_DIR = path.join(app.getPath('userData'), 'data');
  require(path.join(GAME_DIR, 'server.js'));
}

function waitForServer(port, tries) {
  return new Promise(function (resolve, reject) {
    function retry(left) {
      if (left <= 0) { reject(new Error('Der Spielserver antwortet nicht.')); return; }
      setTimeout(function () { attempt(left - 1); }, 150);
    }
    function attempt(left) {
      const req = http.get({ host: '127.0.0.1', port: port, path: '/api/mp/ping', timeout: 1000 }, function (res) {
        res.resume();
        if (res.statusCode === 200) resolve();
        else retry(left);
      });
      req.on('error', function () { retry(left); });
      req.on('timeout', function () { req.destroy(); retry(left); });
    }
    attempt(tries);
  });
}

function createWindow(port) {
  win = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 760,
    minHeight: 560,
    title: 'Exo-Manager',
    backgroundColor: '#0b1020',
    autoHideMenuBar: true,
    show: false,
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  win.once('ready-to-show', function () { win.show(); });
  win.on('closed', function () { win = null; });
  // Links mit target="_blank" (z. B. GitHub, Lizenz) öffnen im Standardbrowser.
  win.webContents.setWindowOpenHandler(function (details) {
    if (/^https?:\/\//i.test(details.url)) shell.openExternal(details.url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', function (event, url) {
    if (url.indexOf('http://127.0.0.1:' + port + '/') !== 0) {
      event.preventDefault();
      if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    }
  });
  win.loadURL('http://127.0.0.1:' + port + '/');
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', function () {
    if (win) {
      if (win.isMinimized()) win.restore();
      win.focus();
    }
  });
  app.whenReady().then(async function () {
    try {
      const port = await freePort();
      startServer(port);
      await waitForServer(port, 40);
      createWindow(port);
    } catch (error) {
      console.error('Start fehlgeschlagen:', error.message);
      dialog.showErrorBox('Exo-Manager', 'Das Spiel konnte nicht gestartet werden.\n' + error.message);
      app.quit();
    }
  });
  app.on('window-all-closed', function () { app.quit(); });
}
