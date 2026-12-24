/*
 * Exo-Manager – PWA-Symbole erzeugen (keine Abhängigkeiten)
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 *
 * Schreibt icons/icon-192.png, icons/icon-512.png und icons/icon-maskable-512.png.
 * Die Form ist dieselbe wie im SVG-Favicon: oranger Grund, dunkler Planet mit Ring.
 * Aufruf: node scripts/build-icons.js
 */
'use strict';

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'icons');

const ORANGE = [255, 180, 84];
const DARK = [27, 19, 8];

// PNG: Signatur, IHDR, IDAT (zlib), IEND. RGBA mit 8 Bit je Kanal.
const CRC_TABLE = (function () {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([len, body, crc]);
}

function encodePng(width, height, rgba) {
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y += 1) {
    raw[y * (stride + 1)] = 0;
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;  // Bit je Kanal
  ihdr[9] = 6;  // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

// Prüft einen Punkt (u, v in 0..1): Grundform (abgerundetes Quadrat oder volles Quadrat),
// Planet (Kreis) und Ring (Ellipse, um -24 Grad gedreht).
function sample(u, v, rounded, scale) {
  // Grundform
  if (rounded) {
    const r = 0.2;
    const cx = Math.min(Math.max(u, r), 1 - r);
    const cy = Math.min(Math.max(v, r), 1 - r);
    const dx = u - cx;
    const dy = v - cy;
    if (dx * dx + dy * dy > r * r) return { a: 0, dark: false };
  }
  // Motiv etwas kleiner, damit es in der sicheren Zone einer maskierbaren Ikone liegt.
  const x = (u - 0.5) / scale;
  const y = (v - 0.5) / scale;
  const circle = x * x + y * y <= 0.22 * 0.22;
  const angle = (-24 * Math.PI) / 180;
  const xr = x * Math.cos(angle) - y * Math.sin(angle);
  const yr = x * Math.sin(angle) + y * Math.cos(angle);
  const f = Math.sqrt((xr / 0.4) * (xr / 0.4) + (yr / 0.135) * (yr / 0.135));
  const ring = Math.abs(f - 1) * 0.135 <= 0.03;
  return { a: 1, dark: circle || ring };
}

function render(size, rounded, scale) {
  const data = Buffer.alloc(size * size * 4);
  const sub = 4;
  for (let py = 0; py < size; py += 1) {
    for (let px = 0; px < size; px += 1) {
      let sr = 0, sg = 0, sb = 0, sa = 0;
      for (let sy = 0; sy < sub; sy += 1) {
        for (let sx = 0; sx < sub; sx += 1) {
          const u = (px + (sx + 0.5) / sub) / size;
          const v = (py + (sy + 0.5) / sub) / size;
          const s = sample(u, v, rounded, scale);
          if (!s.a) continue;
          const c = s.dark ? DARK : ORANGE;
          sr += c[0];
          sg += c[1];
          sb += c[2];
          sa += 1;
        }
      }
      const i = (py * size + px) * 4;
      if (sa > 0) {
        data[i] = Math.round(sr / sa);
        data[i + 1] = Math.round(sg / sa);
        data[i + 2] = Math.round(sb / sa);
        data[i + 3] = Math.round((sa * 255) / (sub * sub));
      }
    }
  }
  return encodePng(size, size, data);
}

function write(name, buf) {
  fs.writeFileSync(path.join(OUT, name), buf);
  console.log('wrote icons/' + name + ' (' + buf.length + ' bytes)');
}

if (require.main === module) {
  fs.mkdirSync(OUT, { recursive: true });
  write('icon-192.png', render(192, true, 1));
  write('icon-512.png', render(512, true, 1));
  write('icon-maskable-512.png', render(512, false, 0.8));
}

module.exports = { encodePng: encodePng };
