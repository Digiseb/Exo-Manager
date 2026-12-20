/*
 * Exo-Manager – Build für die Linux-AppImage (Electron, electron-builder)
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 *
 * Kopiert die Spieldateien nach desktop/game, gleicht die Version in
 * desktop/package.json mit VERSION ab und baut
 * desktop/dist/Exo-Manager-<Version>-<Architektur>.AppImage.
 *
 * Voraussetzung: einmalig `npm install` im Ordner desktop/ (lädt Electron und
 * electron-builder; das Spiel selbst bleibt ohne Abhängigkeiten).
 * Aufruf: node scripts/build-appimage.js
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const DESKTOP = path.join(ROOT, 'desktop');
const GAME = path.join(DESKTOP, 'game');
const version = fs.readFileSync(path.join(ROOT, 'VERSION'), 'utf8').trim();

// Diese Dateien und Ordner gehören mit ins AppImage. worker.js, data/ und
// Schreibwaren für die Website fehlen absichtlich.
const GAME_FILES = ['index.html', 'styles.css', 'LICENSE', 'server.js'];
const GAME_DIRS = ['js', 'images', 'docs'];

function stageGame() {
  fs.rmSync(GAME, { recursive: true, force: true });
  fs.mkdirSync(GAME, { recursive: true });
  GAME_FILES.forEach(function (name) {
    fs.copyFileSync(path.join(ROOT, name), path.join(GAME, name));
  });
  GAME_DIRS.forEach(function (name) {
    const src = path.join(ROOT, name);
    if (fs.existsSync(src)) fs.cpSync(src, path.join(GAME, name), { recursive: true });
  });
}

function syncVersion() {
  const pkgPath = path.join(DESKTOP, 'package.json');
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  if (pkg.version !== version) {
    pkg.version = version;
    fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
    console.log('desktop/package.json auf Version ' + version + ' gesetzt.');
  }
}

function main() {
  if (!fs.existsSync(path.join(DESKTOP, 'node_modules', 'electron', 'dist', 'electron')) ||
      !fs.existsSync(path.join(DESKTOP, 'node_modules', '.bin', 'electron-builder'))) {
    console.error('Abhängigkeiten fehlen. Bitte ausführen: npm install --prefix desktop und danach node desktop/node_modules/electron/install.js');
    process.exit(1);
  }
  syncVersion();
  stageGame();
  console.log('Spieldateien nach desktop/game kopiert (Version ' + version + ').');
  const builder = path.join(DESKTOP, 'node_modules', '.bin', 'electron-builder');
  const result = spawnSync(builder, ['--linux', 'AppImage', '--publish', 'never', '--projectDir', DESKTOP], {
    cwd: DESKTOP,
    stdio: 'inherit',
    env: Object.assign({}, process.env, { CSC_IDENTITY_AUTO_DISCOVERY: 'false' }),
  });
  if (result.error) {
    console.error('electron-builder konnte nicht gestartet werden:', result.error.message);
    process.exit(1);
  }
  if (result.status !== 0) process.exit(result.status || 1);
  const distDir = path.join(DESKTOP, 'dist');
  const files = fs.readdirSync(distDir).filter(function (f) { return /\.AppImage$/.test(f); });
  files.forEach(function (f) {
    const stat = fs.statSync(path.join(distDir, f));
    console.log('Fertig: desktop/dist/' + f + ' (' + Math.round(stat.size / 1024 / 1024) + ' MB)');
  });
}

main();
