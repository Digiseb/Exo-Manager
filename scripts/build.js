/*
 * Exo-Manager – Build-Skript (keine Abhängigkeiten)
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 *
 * Fasst die Browser-Skripte zu einer Datei zusammen: js/app.bundle.js
 * Die Sprachpakete in js/lang/ werden NICHT eingebunden; sie werden vom Spiel
 * bei Bedarf einzeln über js/lang/<code>.js nachgeladen.
 * Beim Bündeln werden Kommentare, Einrückung und Leerzeilen entfernt. Zeichen-
 * ketten, Template-Strings, reguläre Ausdrücke und Zeilenumbrüche (für ASI)
 * bleiben unverändert. Die Quelldateien in js/ bleiben die lesbare Grundlage.
 * Nach jeder Änderung an Skripten: node scripts/build.js
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SOURCES = [
  'js/i18n.js',
  'js/mods-data.js',
  'js/logic.js',
  'js/render.js',
  'js/input.js',
  'js/profile.js',
  'js/mp.js',
  'js/audio.js',
  'js/main.js',
];
const OUT = 'js/app.bundle.js';
const version = fs.readFileSync(path.join(ROOT, 'VERSION'), 'utf8').trim();

// Schlüsselwörter, nach denen ein "/" einen regulären Ausdruck beginnt.
const REGEX_KEYWORDS = new Set([
  'return', 'typeof', 'instanceof', 'in', 'of', 'new', 'delete', 'void',
  'throw', 'case', 'do', 'else', 'yield', 'await',
]);

function isWordChar(ch) {
  return /[A-Za-z0-9_$]/.test(ch);
}

// Entfernt Kommentare, Einrückung und Leerzeilen. Der Code bleibt semantisch
// gleich: Zeilenumbrüche zwischen Anweisungen bleiben erhalten, Inhalte von
// Zeichenketten und Template-Strings werden nicht angetastet.
function compact(source) {
  const s = source.replace(/\r\n?/g, '\n');
  const lines = [];
  let line = '';
  let i = 0;

  function pushLine(raw) {
    if (raw) {
      if (raw.trim() !== '') lines.push(raw);
      return;
    }
    const trimmed = line.replace(/[ \t]+$/, '');
    if (trimmed !== '') lines.push(trimmed);
    line = '';
  }

  // Fügt Code an. Einrückung am Zeilenanfang wird verworfen.
  function code(text) {
    if (line === '' && /^[ \t]+$/.test(text)) return;
    line += text;
  }

  function scanTemplate(start) {
    // start zeigt auf das Zeichen nach dem öffnenden Backtick.
    line += '`';
    let j = start;
    while (j < s.length) {
      const ch = s[j];
      if (ch === '\\') {
        line += s.slice(j, j + 2);
        j += 2;
        continue;
      }
      if (ch === '`') {
        line += '`';
        return j + 1;
      }
      if (ch === '$' && s[j + 1] === '{') {
        line += '${';
        j = scanCode(j + 2, true);
        continue;
      }
      if (ch === '\n') {
        // Zeilen in Template-Strings bleiben exakt erhalten, auch Leerzeilen.
        lines.push(line);
        line = '';
        j += 1;
        continue;
      }
      line += ch;
      j += 1;
    }
    return j;
  }

  function scanString(start, quote) {
    let j = start;
    line += quote;
    while (j < s.length) {
      const ch = s[j];
      if (ch === '\\') {
        line += s.slice(j, j + 2);
        j += 2;
        continue;
      }
      line += ch;
      j += 1;
      if (ch === quote) return j;
    }
    return j;
  }

  function scanRegex(start) {
    let j = start;
    let inClass = false;
    line += '/';
    while (j < s.length) {
      const ch = s[j];
      if (ch === '\\') {
        line += s.slice(j, j + 2);
        j += 2;
        continue;
      }
      line += ch;
      j += 1;
      if (ch === '[') inClass = true;
      else if (ch === ']') inClass = false;
      else if (ch === '/' && !inClass) break;
      else if (ch === '\n') break;
    }
    while (j < s.length && /[a-z]/i.test(s[j])) {
      line += s[j];
      j += 1;
    }
    return j;
  }

  // prev beschreibt das letzte Token: { type: 'punct'|'word'|'value', value }.
  function scanCode(start, stopAtTemplateBrace) {
    let j = start;
    let prev = null;
    let depth = 0;
    function regexAllowed() {
      if (!prev) return true;
      if (prev.type === 'punct') return '([{,;:=!?&|+-*%^~<>'.indexOf(prev.value) !== -1;
      if (prev.type === 'word') return REGEX_KEYWORDS.has(prev.value);
      return false;
    }
    while (j < s.length) {
      const ch = s[j];
      if (stopAtTemplateBrace && ch === '}' && depth === 0) {
        line += '}';
        return j + 1;
      }
      if (ch === '\n') {
        pushLine(false);
        j += 1;
        continue;
      }
      if (ch === ' ' || ch === '\t') {
        code(ch);
        j += 1;
        continue;
      }
      if (ch === '/' && s[j + 1] === '/') {
        j += 2;
        while (j < s.length && s[j] !== '\n') j += 1;
        continue;
      }
      if (ch === '/' && s[j + 1] === '*') {
        const end = s.indexOf('*/', j + 2);
        const close = end === -1 ? s.length : end + 2;
        const body = s.slice(j + 2, end === -1 ? s.length : end);
        if (body.indexOf('\n') !== -1) pushLine(false);
        else code(' ');
        j = close;
        continue;
      }
      if (ch === '"' || ch === "'") {
        j = scanString(j + 1, ch);
        prev = { type: 'value', value: ch };
        continue;
      }
      if (ch === '`') {
        j = scanTemplate(j + 1);
        prev = { type: 'value', value: '`' };
        continue;
      }
      if (ch === '/' && regexAllowed()) {
        j = scanRegex(j + 1);
        prev = { type: 'value', value: '/' };
        continue;
      }
      if (isWordChar(ch)) {
        let k = j + 1;
        while (k < s.length && isWordChar(s[k])) k += 1;
        const word = s.slice(j, k);
        line += word;
        if (/^[0-9]/.test(word)) prev = { type: 'value', value: word };
        else prev = { type: 'word', value: word };
        j = k;
        continue;
      }
      line += ch;
      if (ch === '{') depth += 1;
      else if (ch === '}' && depth > 0) depth -= 1;
      prev = { type: 'punct', value: ch };
      j += 1;
    }
    return j;
  }

  scanCode(0, false);
  pushLine(false);
  return lines.join('\n');
}

// Mod-Dateien aus mods/*.json als reine Daten bündeln (für Browser und Worker).
// Geprüft und angewendet werden sie erst beim Start über loadMods in js/logic.js.
function buildModData() {
  const dir = path.join(ROOT, 'mods');
  const files = [];
  if (fs.existsSync(dir)) {
    fs.readdirSync(dir).filter(function (name) { return /\.json$/i.test(name); }).sort().forEach(function (name) {
      files.push({ name: name, text: fs.readFileSync(path.join(dir, name), 'utf8') });
    });
  }
  const content = '/* Exo-Manager – Mod-Dateien aus mods/*.json | erzeugt von scripts/build.js | nur Daten, kein Code */\n' +
    '(function (root) {\n  \'use strict\';\n  root.Exo = root.Exo || {};\n  root.Exo.modData = ' + JSON.stringify(files) + ';\n})(typeof globalThis !== \'undefined\' ? globalThis : this);\n';
  fs.writeFileSync(path.join(ROOT, 'js/mods-data.js'), content);
  return files.length;
}

function build() {
  const modCount = buildModData();
  const parts = SOURCES.map(function (rel) {
    const text = fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/^\uFEFF/, '');
    return compact(text);
  });
  // Ein kurzer Lizenzhinweis bleibt im Bundle; alle anderen Kommentare entfernt der Build.
  const header = '/* Exo-Manager ' + version + ' | GPL-3.0-only | Copyright (C) 2026 Digiseb | erzeugt von scripts/build.js */\n';
  const output = header + parts.join('\n') + '\n';
  fs.writeFileSync(path.join(ROOT, OUT), output);
  console.log('Built ' + OUT + ' from ' + SOURCES.length + ' files (version ' + version + ', ' + output.length + ' bytes).');
  console.log('Mods: ' + modCount + ' file(s) from mods/ into js/mods-data.js.');
  // Der Service Worker trägt die Version im Cache-Namen. Bei jedem Release
  // ändert sich damit der Cache, und alte Caches werden beim Aktivieren gelöscht.
  const swPath = path.join(ROOT, 'sw.js');
  if (fs.existsSync(swPath)) {
    const swSrc = fs.readFileSync(swPath, 'utf8');
    const safeVersion = version.replace(/[^0-9A-Za-z._-]/g, '');
    const swNext = swSrc.replace(/const CACHE_VERSION = '[^']*';/, "const CACHE_VERSION = '" + safeVersion + "';");
    if (swNext !== swSrc) fs.writeFileSync(swPath, swNext);
  }
}

if (require.main === module) build();
module.exports = { compact: compact };