/*
 * Exo-Manager – Build-Skript (keine Abhängigkeiten)
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 *
 * Fasst die Browser-Skripte und Sprachdateien zu einer Datei zusammen:
 *   js/app.bundle.js
 * Die Quelldateien in js/ und js/lang/ bleiben unverändert die Grundlage.
 * Nach jeder Änderung an Skripten oder Texten: node scripts/build.js
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SOURCES = [
  'js/i18n.js',
  'js/lang/en.js',
  'js/lang/de.js',
  'js/lang/fr.js',
  'js/lang/es.js',
  'js/lang/tr.js',
  'js/lang/ar.js',
  'js/lang/ru.js',
  'js/lang/zh.js',
  'js/lang/ja.js',
  'js/lang/eo.js',
  'js/lang/tlh.js',
  'js/lang/it.js',
  'js/lang/uk.js',
  'js/lang/el.js',
  'js/lang/la.js',
  'js/lang/sw.js',
  'js/lang/hi.js',
  'js/lang/ha.js',
  'js/lang/am.js',
  'js/lang/pt.js',
  'js/lang/tpi.js',
  'js/lang/fj.js',
  'js/lang/sm.js',
  'js/lang/mi.js',
  'js/lang/id.js',
  'js/lang/bn.js',
  'js/logic.js',
  'js/render.js',
  'js/input.js',
  'js/profile.js',
  'js/mp.js',
  'js/main.js',
];
const OUT = 'js/app.bundle.js';
const version = fs.readFileSync(path.join(ROOT, 'VERSION'), 'utf8').trim();

const parts = SOURCES.map(function (rel) {
  const text = fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/^\uFEFF/, '');
  return '/* ---- ' + rel + ' ---- */\n' + text.replace(/\s*$/, '\n');
});
const header = '/* Exo-Manager ' + version + ' – gebündelte Browser-Skripte (erzeugt von scripts/build.js) */\n';
fs.writeFileSync(path.join(ROOT, OUT), header + parts.join('\n'));
console.log('Built ' + OUT + ' from ' + SOURCES.length + ' files (version ' + version + ').');
