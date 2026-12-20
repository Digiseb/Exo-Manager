/*
 * Exo-Manager – Prüfskript (keine Abhängigkeiten)
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 *
 * Prüft:
 *   1. Syntax aller JavaScript-Dateien (node --check)
 *   2. i18n-Schlüssel: alle Sprachen haben genau die Schlüssel von en, keine leeren Texte
 *   3. Platzhalter {name} stimmen in jeder Sprache mit en überein
 *   4. Sichtbare Texte aus index.html und tr('...') im Code stehen im englischen Paket
 *   5. Struktur aller 26 Anleitungen in docs/ und Übereinstimmung mit i18n, profile.js und main.js
 *
 * Aufruf: node scripts/check.js
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { spawnSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const failures = [];
const stats = { files: 0, packs: 0, keys: 0, used: 0, guides: 0 };

function fail(group, message) {
  failures.push('[' + group + '] ' + message);
}

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

function exists(rel) {
  return fs.existsSync(path.join(ROOT, rel));
}

function listJs(dir) {
  const out = [];
  function walk(relDir) {
    const abs = path.join(ROOT, relDir);
    if (!fs.existsSync(abs)) return;
    fs.readdirSync(abs, { withFileTypes: true }).forEach(function (entry) {
      const rel = relDir + '/' + entry.name;
      if (entry.isDirectory()) walk(rel);
      else if (/\.js$/.test(entry.name)) out.push(rel);
    });
  }
  walk(dir);
  return out;
}

function placeholders(text) {
  const found = [];
  const re = /\{(\w+)\}/g;
  let m;
  while ((m = re.exec(text))) if (found.indexOf(m[1]) === -1) found.push(m[1]);
  return found.sort();
}

function sameList(a, b) {
  return a.length === b.length && a.every(function (v, i) { return v === b[i]; });
}

function decodeHtml(text) {
  return text
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

// ---------------------------------------------------------------------------
// 1. Syntax
// ---------------------------------------------------------------------------

const jsFiles = ['server.js', 'worker.js'].concat(listJs('js'), listJs('scripts'));
jsFiles.forEach(function (rel) {
  stats.files += 1;
  const res = spawnSync(process.execPath, ['--check', path.join(ROOT, rel)], { encoding: 'utf8' });
  if (res.status !== 0) {
    const detail = String(res.stderr || res.stdout || 'node --check failed').trim().split('\n').slice(0, 3).join(' | ');
    fail('syntax', rel + ': ' + detail);
  }
});

// ---------------------------------------------------------------------------
// 2. Sprachliste und Sprachpakete laden
// ---------------------------------------------------------------------------

const sandbox = { Exo: {} };
vm.createContext(sandbox);
try {
  vm.runInContext(read('js/i18n.js'), sandbox, { filename: 'js/i18n.js' });
} catch (error) {
  fail('i18n', 'js/i18n.js lässt sich nicht laden: ' + error.message);
}
const i18n = sandbox.Exo && sandbox.Exo.i18n;
const langIds = i18n && Array.isArray(i18n.LANGS) ? i18n.LANGS.map(function (l) { return l.id; }) : [];
if (!langIds.length) fail('i18n', 'js/i18n.js enthält keine Sprachliste (LANGS).');

const packs = {};
const addContext = { Exo: { i18n: { add: function (id, pack) { packs[id] = Object.assign(packs[id] || {}, pack); } } } };
vm.createContext(addContext);
langIds.forEach(function (id) {
  const rel = 'js/lang/' + id + '.js';
  if (!exists(rel)) {
    fail('i18n', 'Sprachpaket fehlt: ' + rel);
    return;
  }
  try {
    vm.runInContext(read(rel), addContext, { filename: rel });
  } catch (error) {
    fail('i18n', rel + ' lässt sich nicht laden: ' + error.message);
  }
  if (!packs[id]) fail('i18n', rel + ' ruft i18n.add("' + id + '", ...) nicht auf.');
});

// Keine Sprachdatei ohne Eintrag in LANGS.
if (fs.existsSync(path.join(ROOT, 'js/lang'))) {
  fs.readdirSync(path.join(ROOT, 'js/lang')).filter(function (f) { return /\.js$/.test(f); }).forEach(function (f) {
    const id = f.replace(/\.js$/, '');
    if (langIds.indexOf(id) === -1) fail('i18n', 'js/lang/' + f + ' steht nicht in LANGS (js/i18n.js).');
  });
}

// ---------------------------------------------------------------------------
// 3. Schlüssel und Platzhalter
// ---------------------------------------------------------------------------

const en = packs.en || {};
const enKeys = Object.keys(en);
stats.packs = Object.keys(packs).length;
stats.keys = enKeys.length;
if (!enKeys.length) fail('i18n', 'Englisches Basis-Paket (js/lang/en.js) ist leer.');

function isPlural(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function pluralCategories(id) {
  const locale = id === 'tlh' ? 'en-GB' : id;
  try { return new Intl.PluralRules(locale).resolvedOptions().pluralCategories; }
  catch (error) { return ['one', 'other']; }
}

let pluralKeys = 0;
enKeys.forEach(function (key) {
  const value = en[key];
  if (typeof value === 'string') {
    if (!value.trim()) fail('i18n', 'en: leerer oder ungültiger Text für Schlüssel ' + JSON.stringify(key));
    return;
  }
  if (!isPlural(value)) { fail('i18n', 'en: ungültiger Wert für Schlüssel ' + JSON.stringify(key)); return; }
  pluralKeys += 1;
  if (typeof value.other !== 'string' || !value.other.trim()) fail('plural', 'en: Pluralform "other" fehlt für ' + JSON.stringify(key));
  const expected = placeholders(typeof value.other === 'string' ? value.other : key);
  Object.keys(value).forEach(function (cat) {
    if (typeof value[cat] !== 'string' || !value[cat].trim()) {
      fail('plural', 'en: leere oder ungültige Pluralform "' + cat + '" für ' + JSON.stringify(key));
    } else if (!sameList(expected, placeholders(value[cat]))) {
      fail('placeholder', 'en: Platzhalter weichen in Pluralform "' + cat + '" ab für ' + JSON.stringify(key));
    }
  });
});
if (!pluralKeys) fail('plural', 'Keine Pluralformen im englischen Paket gefunden.');

langIds.forEach(function (id) {
  if (id === 'en' || !packs[id]) return;
  const pack = packs[id];
  const keys = Object.keys(pack);
  const missing = enKeys.filter(function (key) { return !Object.prototype.hasOwnProperty.call(pack, key); });
  const extra = keys.filter(function (key) { return !Object.prototype.hasOwnProperty.call(en, key); });
  if (missing.length) fail('i18n', id + ': ' + missing.length + ' Schlüssel fehlen, z. B. ' + JSON.stringify(missing[0]));
  if (extra.length) fail('i18n', id + ': ' + extra.length + ' Schlüssel stehen nicht in en, z. B. ' + JSON.stringify(extra[0]));
  const cats = pluralCategories(id);
  enKeys.forEach(function (key) {
    if (!Object.prototype.hasOwnProperty.call(pack, key)) return;
    const base = en[key];
    const value = pack[key];
    if (typeof base === 'string') {
      if (typeof value !== 'string' || !value.trim()) {
        fail('i18n', id + ': leerer oder ungültiger Text für ' + JSON.stringify(key));
        return;
      }
      if (!sameList(placeholders(base), placeholders(value))) {
        fail('placeholder', id + ': Platzhalter weichen ab für ' + JSON.stringify(key) + ' (en: {' + placeholders(base).join(', ') + '}, ' + id + ': {' + placeholders(value).join(', ') + '})');
      }
      return;
    }
    // Englischer Schlüssel ist ein Pluralobjekt. Eine Sprache darf einen einzelnen Text nutzen
    // (gilt für alle Zahlen) oder ein Pluralobjekt mit allen Formen ihrer Sprache.
    const basePlaceholders = placeholders(typeof base.other === 'string' ? base.other : key);
    if (typeof value === 'string') {
      if (!value.trim()) fail('i18n', id + ': leerer oder ungültiger Text für ' + JSON.stringify(key));
      else if (!sameList(basePlaceholders, placeholders(value))) {
        fail('placeholder', id + ': Platzhalter weichen ab für ' + JSON.stringify(key));
      }
      return;
    }
    if (!isPlural(value)) { fail('i18n', id + ': ungültiger Wert für ' + JSON.stringify(key)); return; }
    if (typeof value.other !== 'string' || !value.other.trim()) {
      fail('plural', id + ': Pluralform "other" fehlt für ' + JSON.stringify(key));
    }
    cats.forEach(function (cat) {
      if (typeof value[cat] !== 'string' || !value[cat].trim()) {
        fail('plural', id + ': Pluralform "' + cat + '" fehlt für ' + JSON.stringify(key) + ' (Kategorien: ' + cats.join('/') + ')');
      }
    });
    Object.keys(value).forEach(function (cat) {
      if (cats.indexOf(cat) === -1) {
        fail('plural', id + ': unbekannte Pluralform "' + cat + '" für ' + JSON.stringify(key) + ' (erlaubt: ' + cats.join('/') + ')');
      }
      if (typeof value[cat] !== 'string' || !value[cat].trim()) {
        fail('plural', id + ': leere oder ungültige Pluralform "' + cat + '" für ' + JSON.stringify(key));
      } else if (!sameList(basePlaceholders, placeholders(value[cat]))) {
        fail('placeholder', id + ': Platzhalter weichen in Pluralform "' + cat + '" ab für ' + JSON.stringify(key));
      }
    });
  });
});

// ---------------------------------------------------------------------------
// 4. Benutzte Texte: index.html und statische tr('...')-Aufrufe
// ---------------------------------------------------------------------------

const usedKeys = {};
const html = read('index.html');
const attrRe = /data-i18n(?:-[a-z-]+)?="([^"]+)"/g;
let am;
while ((am = attrRe.exec(html))) {
  const key = decodeHtml(am[1]);
  usedKeys[key] = true;
  if (!Object.prototype.hasOwnProperty.call(en, key)) fail('usage', 'index.html: data-i18n-Schlüssel fehlt in en: ' + JSON.stringify(key));
}

const codeFiles = jsFiles.filter(function (rel) {
  return rel.indexOf('js/lang/') !== 0 && rel !== 'js/app.bundle.js' && rel !== 'js/i18n.js' && rel.indexOf('scripts/') !== 0;
});
codeFiles.forEach(function (rel) {
  const src = read(rel);
  const trRe = /\btr\(\s*(['"])((?:\\.|(?!\1)[^\\])*)\1/g;
  let m;
  while ((m = trRe.exec(src))) {
    const key = m[2].replace(/\\(['"\\])/g, '$1');
    usedKeys[key] = true;
    if (!Object.prototype.hasOwnProperty.call(en, key)) fail('usage', rel + ': tr()-Schlüssel fehlt in en: ' + JSON.stringify(key));
  }
});
stats.used = Object.keys(usedKeys).length;

// ---------------------------------------------------------------------------
// 5. Struktur der Anleitungen
// ---------------------------------------------------------------------------

if (!exists('images/titelbild.jpg')) fail('guides', 'images/titelbild.jpg fehlt.');

function guidePath(id) {
  return 'docs/SPIELANLEITUNG' + (id === 'de' ? '' : '.' + id) + '.md';
}

function sectionText(text, number) {
  const re = new RegExp('^## ' + number + '\\.([\\s\\S]*?)(?=^## \\d+\\.|(?![\\s\\S]))', 'm');
  const m = re.exec(text);
  return m ? m[1] : '';
}

langIds.forEach(function (id) {
  const rel = guidePath(id);
  if (!exists(rel)) {
    fail('guides', 'Anleitung fehlt: ' + rel);
    return;
  }
  stats.guides += 1;
  const text = read(rel);
  if (!/^# Exo-Manager/.test(text)) fail('guides', rel + ': Überschrift „# Exo-Manager“ fehlt in Zeile 1.');

  const head = text.split(/\r?\n/).slice(0, 8).join('\n');
  const linked = [];
  const linkRe = /\]\(([^)]*SPIELANLEITUNG[^)]*\.md)\)/g;
  let lm;
  while ((lm = linkRe.exec(head))) linked.push(lm[1].replace(/^\.?\//, ''));
  const expected = langIds.map(function (other) { return path.basename(guidePath(other)); });
  // Die eigene Sprache steht fett statt als Link.
  expected.forEach(function (name) {
    if (name === path.basename(rel)) return;
    if (linked.indexOf(name) === -1) fail('guides', rel + ': Sprachwechsel-Link fehlt für ' + name);
  });
  if (linked.indexOf(path.basename(rel)) !== -1) fail('guides', rel + ': Link auf die eigene Anleitung sollte fett statt Link sein.');
  linked.forEach(function (name) {
    if (expected.indexOf(name) === -1) fail('guides', rel + ': unbekannter Sprachwechsel-Link ' + name);
  });

  if (text.indexOf('../images/titelbild.jpg') === -1) fail('guides', rel + ': Titelbild (../images/titelbild.jpg) fehlt.');

  const numbers = [];
  const headingRe = /^## (\d+)\./gm;
  let hm;
  while ((hm = headingRe.exec(text))) numbers.push(Number(hm[1]));
  const wanted = [];
  for (let i = 1; i <= 15; i += 1) wanted.push(i);
  if (!sameList(numbers, wanted)) {
    fail('guides', rel + ': Abschnitte 1–15 fehlen oder stehen in falscher Reihenfolge (gefunden: ' + numbers.join(', ') + ').');
  }

  for (let i = 1; i <= 15; i += 1) {
    if (!sectionText(text, i).trim()) fail('guides', rel + ': Abschnitt ' + i + ' ist leer.');
  }

  const label = (packs[id] && packs[id]['Read the game guide']) || '';
  const sec2 = sectionText(text, 2);
  if (label && sec2.indexOf(label) === -1 && sec2.indexOf('Read the game guide') === -1) {
    fail('guides', rel + ': Abschnitt 2 nennt den Startseiten-Knopf für die Anleitung nicht (' + JSON.stringify(label) + ').');
  }

  const sec14 = sectionText(text, 14);
  ['scripts/build.js', 'node scripts/build.js', 'js/app.bundle.js'].forEach(function (needle) {
    if (sec14.indexOf(needle) === -1) fail('guides', rel + ': Abschnitt 14 nennt ' + JSON.stringify(needle) + ' nicht.');
  });

  const sec15 = sectionText(text, 15);
  if (sec15.indexOf('GPL-3.0-only') === -1) fail('guides', rel + ': Abschnitt 15 nennt die Lizenz GPL-3.0-only nicht.');
});

// doppelte Anleitungen im Ordner docs/ (z. B. verwaiste Datei)
if (fs.existsSync(path.join(ROOT, 'docs'))) {
  const expectedGuides = langIds.map(function (id) { return path.basename(guidePath(id)); });
  fs.readdirSync(path.join(ROOT, 'docs')).filter(function (f) { return /^SPIELANLEITUNG.*\.md$/.test(f); }).forEach(function (f) {
    if (expectedGuides.indexOf(f) === -1) fail('guides', 'docs/' + f + ' gehört zu keiner Sprache in LANGS.');
  });
}

// ---------------------------------------------------------------------------
// 6. Übereinstimmung mit Oberfläche, Profil und Anleitungsliste im Code
// ---------------------------------------------------------------------------

const htmlLangs = [];
const langRe = /data-lang="([^"]+)"/g;
let gm;
while ((gm = langRe.exec(html))) htmlLangs.push(gm[1]);
if (!sameList(htmlLangs, langIds)) {
  fail('consistency', 'index.html: Sprachknöpfe (data-lang) stimmen nicht mit LANGS überein (' + htmlLangs.length + ' statt ' + langIds.length + ').');
}

const profileSrc = read('js/profile.js');
const profMatch = /const LANGUAGES = \[([^\]]*)\]/.exec(profileSrc);
if (!profMatch) fail('consistency', 'js/profile.js: LANGUAGES nicht gefunden.');
else {
  const profileLangs = (profMatch[1].match(/'([^']+)'/g) || []).map(function (s) { return s.slice(1, -1); });
  if (!sameList(profileLangs, langIds)) fail('consistency', 'js/profile.js: LANGUAGES stimmt nicht mit LANGS überein.');
}

const mainSrc = read('js/main.js');
const guideMatch = /const GUIDE_FILES = \{([\s\S]*?)\};/.exec(mainSrc);
if (!guideMatch) fail('consistency', 'js/main.js: GUIDE_FILES nicht gefunden.');
else {
  const map = {};
  const entryRe = /(\w+)\s*:\s*'([^']+)'/g;
  let em;
  while ((em = entryRe.exec(guideMatch[1]))) map[em[1]] = em[2];
  langIds.forEach(function (id) {
    if (map[id] !== guidePath(id)) {
      fail('consistency', 'js/main.js: GUIDE_FILES["' + id + '"] ist ' + JSON.stringify(map[id]) + ', erwartet ' + JSON.stringify(guidePath(id)) + '.');
    }
  });
  Object.keys(map).forEach(function (id) {
    if (langIds.indexOf(id) === -1) fail('consistency', 'js/main.js: GUIDE_FILES enthält unbekannte Sprache ' + JSON.stringify(id) + '.');
  });
}

// ---------------------------------------------------------------------------
// Ergebnis
// ---------------------------------------------------------------------------

failures.forEach(function (line) { console.log('FAIL ' + line); });
console.log('check: files=' + stats.files + ' packs=' + stats.packs + ' keys=' + stats.keys + ' plurals=' + pluralKeys + ' used=' + stats.used +
  ' guides=' + stats.guides + ' fail=' + failures.length);
process.exit(failures.length ? 1 : 0);
