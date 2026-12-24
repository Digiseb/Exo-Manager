/*
 * Exo-Manager – Build für die Desktop-App mit Tauri (in Vorbereitung)
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 *
 * Kopiert die Spieldateien (ohne sw.js, worker.js und data/) nach
 * desktop-tauri/src-tauri/game, gleicht die Version in tauri.conf.json,
 * Cargo.toml und Cargo.lock an, erzeugt bei Bedarf die Symbole und ruft
 * danach `cargo tauri build` auf.
 *
 * Aufrufe:
 *   node scripts/build-tauri.js --check     nur Voraussetzungen melden (Rust, cargo tauri, Systempakete)
 *   node scripts/build-tauri.js --prepare   Spieldateien kopieren, Versionen abgleichen, Symbole, Konfiguration prüfen
 *   node scripts/build-tauri.js [linux|win|mac]
 *                                           bauen (ohne Angabe: Plattform des Rechners)
 *
 * Ein Tauri-Bau braucht Rust (rustup), `cargo tauri` (cargo install tauri-cli --locked)
 * und die System-WebView mit Entwicklungs-Paketen. Mehr steht in desktop-tauri/README.md.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const TAURI = path.join(ROOT, 'desktop-tauri');
const SRC = path.join(TAURI, 'src-tauri');
const GAME = path.join(SRC, 'game');
const ICONS = path.join(SRC, 'icons');
const CONF = path.join(SRC, 'tauri.conf.json');
const CARGO_TOML = path.join(SRC, 'Cargo.toml');
const CARGO_LOCK = path.join(SRC, 'Cargo.lock');
const version = fs.readFileSync(path.join(ROOT, 'VERSION'), 'utf8').trim();

// Spieldateien für die App. sw.js fehlt absichtlich (kein alter Cache im
// WebView), worker.js und data/ gehören zur Website bzw. zum Server.
const GAME_FILES = ['index.html', 'styles.css', 'LICENSE'];
const GAME_DIRS = ['js', 'images', 'docs', 'mods'];
const ICON_FILES = ['32x32.png', '128x128.png', '128x128@2x.png', 'icon.png', 'icon.ico', 'icon.icns'];
const HOST_PLATFORM = process.platform === 'darwin' ? 'mac' : process.platform === 'win32' ? 'win' : 'linux';

function expandTarget(arg) {
  if (!arg) return HOST_PLATFORM;
  const raw = String(arg).toLowerCase();
  if (['linux', 'win', 'mac', 'all'].indexOf(raw) === -1) {
    throw new Error('Unbekanntes Ziel "' + arg + '". Erlaubt: linux, win, mac, all.');
  }
  return raw;
}

function run(cmd, args, cwd) {
  return spawnSync(cmd, args, { cwd: cwd || ROOT, encoding: 'utf8' });
}

function hasCommand(cmd, args) {
  const res = run(cmd, args || ['--version']);
  if (res.error) return { ok: false, detail: res.error.message };
  if (res.status !== 0) return { ok: false, detail: String(res.stderr || res.stdout || '').trim().split('\n')[0] || ('exit ' + res.status) };
  return { ok: true, detail: String(res.stdout || res.stderr || '').trim().split('\n')[0] };
}

function stageGame() {
  if (!fs.existsSync(path.join(ROOT, 'js', 'app.bundle.js')) || !fs.existsSync(path.join(ROOT, 'js', 'mods-data.js'))) {
    throw new Error('js/app.bundle.js oder js/mods-data.js fehlt. Bitte zuerst "node scripts/build.js" ausführen.');
  }
  fs.rmSync(GAME, { recursive: true, force: true });
  fs.mkdirSync(GAME, { recursive: true });
  GAME_FILES.forEach(function (name) {
    fs.copyFileSync(path.join(ROOT, name), path.join(GAME, name));
  });
  GAME_DIRS.forEach(function (name) {
    const src = path.join(ROOT, name);
    if (fs.existsSync(src)) fs.cpSync(src, path.join(GAME, name), { recursive: true });
  });
  if (fs.existsSync(path.join(GAME, 'sw.js'))) fs.rmSync(path.join(GAME, 'sw.js'));
}

function syncVersion() {
  const conf = JSON.parse(fs.readFileSync(CONF, 'utf8'));
  if (conf.version !== version) {
    conf.version = version;
    fs.writeFileSync(CONF, JSON.stringify(conf, null, 2) + '\n');
    console.log('tauri.conf.json auf Version ' + version + ' gesetzt.');
  }
  const toml = fs.readFileSync(CARGO_TOML, 'utf8');
  const tomlNext = toml.replace(/(\[package\][\s\S]*?\nversion = ")[^"]*(")/, '$1' + version + '$2');
  if (tomlNext !== toml) {
    fs.writeFileSync(CARGO_TOML, tomlNext);
    console.log('Cargo.toml auf Version ' + version + ' gesetzt.');
  }
  if (fs.existsSync(CARGO_LOCK)) {
    const lock = fs.readFileSync(CARGO_LOCK, 'utf8');
    const lockNext = lock.replace(/(name = "exo-manager"\nversion = ")[^"]*(")/, '$1' + version + '$2');
    if (lockNext !== lock) fs.writeFileSync(CARGO_LOCK, lockNext);
  }
}

function ensureIcons() {
  const missing = ICON_FILES.filter(function (name) { return !fs.existsSync(path.join(ICONS, name)); });
  if (!missing.length) return;
  const res = run(process.execPath, [path.join(__dirname, 'build-tauri-icons.js')]);
  if (res.status !== 0) throw new Error('Symbole konnten nicht erzeugt werden: ' + String(res.stderr || res.stdout || '').trim());
  console.log(String(res.stdout || '').trim());
}

function verifyConfig() {
  const conf = JSON.parse(fs.readFileSync(CONF, 'utf8'));
  if (conf.version !== version) throw new Error('tauri.conf.json hat Version ' + conf.version + ', erwartet ' + version + '.');
  if (!conf.identifier) throw new Error('tauri.conf.json: identifier fehlt.');
  const dist = conf.build && conf.build.frontendDist;
  if (!dist || !fs.existsSync(path.join(SRC, dist, 'index.html'))) throw new Error('tauri.conf.json: frontendDist "' + dist + '" enthält keine index.html. Bitte --prepare ausführen.');
  (conf.bundle && conf.bundle.icon ? conf.bundle.icon : []).forEach(function (rel) {
    if (!fs.existsSync(path.join(SRC, rel))) throw new Error('tauri.conf.json: Symbol fehlt: ' + rel);
  });
  if (!fs.existsSync(path.join(GAME, 'js', 'app.bundle.js'))) throw new Error('Spieldateien unvollständig: game/js/app.bundle.js fehlt.');
  if (fs.existsSync(path.join(GAME, 'sw.js'))) throw new Error('game/sw.js darf nicht im Tauri-Paket liegen.');
  return conf;
}

function prerequisites() {
  const items = [];
  const cargo = hasCommand('cargo', ['--version']);
  items.push({ name: 'Rust (cargo)', ok: cargo.ok, detail: cargo.detail || 'nicht gefunden', hint: 'Rust über https://rustup.rs installieren (ab 1.77).' });
  const tauri = cargo.ok ? hasCommand('cargo', ['tauri', '--version']) : { ok: false, detail: 'ohne cargo nicht prüfbar' };
  items.push({ name: 'Tauri-Befehlszeile (cargo tauri)', ok: tauri.ok, detail: tauri.detail || 'nicht gefunden', hint: 'cargo install tauri-cli --locked' });
  if (HOST_PLATFORM === 'linux') {
    const pkg = hasCommand('pkg-config', ['--exists', 'webkit2gtk-4.1']);
    items.push({ name: 'WebKitGTK 4.1 (Entwicklungspaket)', ok: pkg.ok, detail: pkg.ok ? 'vorhanden' : 'nicht gefunden', hint: 'sudo apt install libwebkit2gtk-4.1-dev build-essential libgtk-3-dev libsoup-3.0-dev librsvg2-dev libayatana-appindicator3-dev' });
  } else if (HOST_PLATFORM === 'win') {
    items.push({ name: 'WebView2 und MSVC-Build-Tools', ok: true, detail: 'auf Windows selbst prüfen', hint: 'WebView2 Runtime und Visual Studio Build Tools (C++) installieren.' });
  } else {
    items.push({ name: 'Xcode Command Line Tools', ok: hasCommand('xcode-select', ['-p']).ok, detail: 'auf macOS prüfen', hint: 'xcode-select --install' });
  }
  return items;
}

function printPrereqs(items) {
  items.forEach(function (item) {
    console.log((item.ok ? '[ok]   ' : '[fehlt] ') + item.name + (item.detail ? ' – ' + item.detail : ''));
    if (!item.ok) console.log('        ' + item.hint);
  });
  return items.every(function (item) { return item.ok; });
}

function checkMode() {
  console.log('Tauri-Bauvoraussetzungen auf ' + HOST_PLATFORM + ' (Version ' + version + '):');
  const ok = printPrereqs(prerequisites());
  if (!ok) {
    console.log('Ergebnis: Ein Tauri-Bau ist hier nicht möglich. Die Struktur bleibt vorbereitet; bauen auf einem Rechner mit Rust und WebView-Paketen.');
    process.exit(2);
  }
  console.log('Ergebnis: Voraussetzungen vorhanden. Bau mit "node scripts/build-tauri.js ' + HOST_PLATFORM + '".');
}

function buildMode(targetArg) {
  const target = expandTarget(targetArg);
  if (target === 'all') throw new Error('"all" geht nur mit Electron. Tauri baut nur auf dem eigenen Betriebssystem; bitte linux, win oder mac einzeln auf dem jeweiligen Rechner bauen.');
  if (target !== HOST_PLATFORM) throw new Error('Tauri-Pakete für ' + target + ' können nur auf ' + target + ' gebaut werden (dieser Rechner: ' + HOST_PLATFORM + ').');
  stageGame();
  syncVersion();
  ensureIcons();
  verifyConfig();
  console.log('Spieldateien nach desktop-tauri/src-tauri/game kopiert, Version ' + version + ' abgeglichen.');
  const items = prerequisites();
  if (!printPrereqs(items)) {
    console.error('Bau abgebrochen: Voraussetzungen fehlen (siehe oben und desktop-tauri/README.md).');
    process.exit(2);
  }
  console.log('Baue Tauri-App für ' + target + ' (cargo tauri build) …');
  const res = spawnSync('cargo', ['tauri', 'build'], { cwd: SRC, stdio: 'inherit' });
  if (res.error) {
    console.error('cargo tauri konnte nicht gestartet werden:', res.error.message);
    process.exit(1);
  }
  if (res.status !== 0) process.exit(res.status || 1);
  const bundleDir = path.join(SRC, 'target', 'release', 'bundle');
  if (!fs.existsSync(bundleDir)) {
    console.error('Kein Ausgabeordner src-tauri/target/release/bundle gefunden.');
    process.exit(1);
  }
  console.log('Fertig. Pakete liegen unter desktop-tauri/src-tauri/target/release/bundle/.');
}

function prepareMode() {
  stageGame();
  syncVersion();
  ensureIcons();
  verifyConfig();
  console.log('Vorbereitet: desktop-tauri/src-tauri/game (' + version + '), Symbole in desktop-tauri/src-tauri/icons, tauri.conf.json gültig.');
}

function main() {
  const arg = process.argv[2] || '';
  try {
    if (arg === '--check') checkMode();
    else if (arg === '--prepare') prepareMode();
    else buildMode(arg);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

if (require.main === module) main();
module.exports = { expandTarget: expandTarget, prerequisites: prerequisites, verifyConfig: verifyConfig, HOST_PLATFORM: HOST_PLATFORM };
