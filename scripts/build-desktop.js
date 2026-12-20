/*
 * Exo-Manager – Build für die Desktop-Apps (Electron, electron-builder)
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 *
 * Kopiert die Spieldateien nach desktop/game, gleicht die Version in
 * desktop/package.json mit VERSION ab und baut die Pakete für die gewählte
 * Plattform:
 *   linux  -> desktop/dist/Exo-Manager-<Version>-x86_64.AppImage
 *   win    -> desktop/dist/Exo-Manager-<Version>-x64.exe (Portable EXE)
 *   mac    -> desktop/dist/Exo-Manager-<Version>-<Architektur>.dmg und .zip
 *
 * Ohne Angabe wird die Plattform des aktuellen Rechners gebaut. "+" baut
 * mehrere Ziele nacheinander (z. B. `linux+win`).
 * Windows kann auch unter Linux gebaut werden (electron-builder nutzt dafür
 * einen mitgelieferten Wine-Download). macOS geht nur auf einem Mac.
 *
 * Voraussetzung: einmalig `npm install` im Ordner desktop/ (lädt Electron und
 * electron-builder; das Spiel selbst bleibt ohne Abhängigkeiten).
 * Aufruf: node scripts/build-desktop.js [linux|win|mac|all]
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const DESKTOP = path.join(ROOT, 'desktop');
const GAME = path.join(DESKTOP, 'game');
const version = fs.readFileSync(path.join(ROOT, 'VERSION'), 'utf8').trim();

// Diese Dateien und Ordner gehören mit in die App. worker.js, data/ und
// Schreibwaren für die Website fehlen absichtlich.
const GAME_FILES = ['index.html', 'styles.css', 'LICENSE', 'server.js'];
const GAME_DIRS = ['js', 'images', 'docs'];

const HOST_PLATFORM = process.platform === 'darwin' ? 'mac' : process.platform === 'win32' ? 'win' : 'linux';

function expandTargets(arg) {
  const raw = String(arg || HOST_PLATFORM).toLowerCase();
  if (raw === 'all') return ['linux', 'win', 'mac'];
  const list = raw.split('+').filter(Boolean);
  list.forEach(function (name) {
    if (['linux', 'win', 'mac'].indexOf(name) === -1) {
      throw new Error('Unbekanntes Ziel "' + name + '". Erlaubt: linux, win, mac, all.');
    }
  });
  return list;
}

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
  const lockPath = path.join(DESKTOP, 'package-lock.json');
  if (fs.existsSync(lockPath)) {
    const lock = JSON.parse(fs.readFileSync(lockPath, 'utf8'));
    let changed = false;
    if (lock.version !== version) { lock.version = version; changed = true; }
    if (lock.packages && lock.packages[''] && lock.packages[''].version !== version) {
      lock.packages[''].version = version;
      changed = true;
    }
    if (changed) fs.writeFileSync(lockPath, JSON.stringify(lock, null, 2) + '\n');
  }
}

function builderArgs(target) {
  if (target === 'linux') return ['--linux', 'AppImage'];
  if (target === 'win') return ['--win', 'portable'];
  return ['--mac'];
}

function main() {
  let targets;
  try {
    targets = expandTargets(process.argv[2]);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
  if (targets.indexOf('mac') !== -1 && process.platform !== 'darwin') {
    console.error('macOS-Pakete (DMG/ZIP) können nur auf einem Mac gebaut werden.');
    process.exit(1);
  }
  if (!fs.existsSync(path.join(DESKTOP, 'node_modules', 'electron', 'dist')) ||
      !fs.existsSync(path.join(DESKTOP, 'node_modules', '.bin', 'electron-builder'))) {
    const installHint = process.platform === 'win32'
      ? 'npm install --prefix desktop'
      : 'npm install --prefix desktop und danach node desktop/node_modules/electron/install.js';
    console.error('Abhängigkeiten fehlen. Bitte ausführen: ' + installHint);
    process.exit(1);
  }
  syncVersion();
  stageGame();
  console.log('Spieldateien nach desktop/game kopiert (Version ' + version + ').');
  const builder = path.join(DESKTOP, 'node_modules', '.bin', 'electron-builder');
  const distDir = path.join(DESKTOP, 'dist');
  const startedAt = Date.now();
  for (const target of targets) {
    console.log('Baue Ziel: ' + target);
    const env = Object.assign({}, process.env, { CSC_IDENTITY_AUTO_DISCOVERY: 'false', CSC_IDENTITY: '' });
    // Die Portable EXE packt die App mit 7-Zip. Stufe 3 ist deutlich schneller und
    // braucht weniger Speicher als die Voreinstellung 9 und ist nur wenig größer.
    if (target === 'win' && !env.ELECTRON_BUILDER_COMPRESSION_LEVEL) env.ELECTRON_BUILDER_COMPRESSION_LEVEL = '3';
    const result = spawnSync(builder, builderArgs(target).concat(['--publish', 'never', '--projectDir', DESKTOP]), {
      cwd: DESKTOP,
      stdio: 'inherit',
      env: env,
    });
    if (result.error) {
      console.error('electron-builder konnte nicht gestartet werden:', result.error.message);
      process.exit(1);
    }
    if (result.status !== 0) process.exit(result.status || 1);
  }
  if (!fs.existsSync(distDir)) {
    console.error('Kein Ausgabeordner desktop/dist gefunden.');
    process.exit(1);
  }
  const built = fs.readdirSync(distDir).filter(function (f) {
    if (!/\.(AppImage|exe|dmg|zip)$/i.test(f)) return false;
    return fs.statSync(path.join(distDir, f)).mtimeMs >= startedAt - 1000;
  });
  if (!built.length) console.log('Fertig, aber keine Paketdatei in desktop/dist gefunden.');
  built.forEach(function (f) {
    const stat = fs.statSync(path.join(distDir, f));
    console.log('Fertig: desktop/dist/' + f + ' (' + Math.round(stat.size / 1024 / 1024) + ' MB)');
  });
}

if (require.main === module) main();

module.exports = { main: main, expandTargets: expandTargets };
