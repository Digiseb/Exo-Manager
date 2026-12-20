/*
 * Exo-Manager – Build für die Linux-AppImage (Electron, electron-builder)
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 *
 * Kurzer Aufruf für die Linux-AppImage. Die eigentliche Arbeit macht
 * scripts/build-desktop.js (dort auch Windows und macOS).
 * Aufruf: node scripts/build-appimage.js
 */
'use strict';

const { spawnSync } = require('child_process');
const path = require('path');

const result = spawnSync(process.execPath, [path.join(__dirname, 'build-desktop.js'), 'linux'], {
  stdio: 'inherit',
});
if (result.error) {
  console.error('Build-Skript konnte nicht gestartet werden:', result.error.message);
  process.exit(1);
}
process.exit(result.status || 0);
