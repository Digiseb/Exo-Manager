/*
 * Exo-Manager – Symbole für die Tauri-App (ohne Abhängigkeiten)
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 *
 * Liest desktop/icon.png (512 × 512, RGBA) und erzeugt in
 * desktop-tauri/src-tauri/icons/:
 *   32x32.png, 128x128.png, 128x128@2x.png (256), icon.png (512),
 *   icon.ico (32, 128, 256 als PNG) und icon.icns (128, 256, 512).
 * PNG-Dekodieren, Verkleinern (Flächenmittel), PNG-Kodieren, ICO und ICNS
 * entstehen hier nur mit Node-Bordmitteln (zlib).
 *
 * Aufruf: node scripts/build-tauri-icons.js
 */
'use strict';

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const ROOT = path.resolve(__dirname, '..');
const SOURCE = path.join(ROOT, 'desktop', 'icon.png');
const OUT_DIR = path.join(ROOT, 'desktop-tauri', 'src-tauri', 'icons');

function decodePng(buf) {
  if (buf.length < 33 || buf.readUInt32BE(0) !== 0x89504e47) throw new Error('Keine PNG-Datei: ' + SOURCE);
  let pos = 8;
  let width = 0, height = 0, bitDepth = 0, colorType = 0, interlace = 0;
  const idat = [];
  while (pos + 8 <= buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
      interlace = data[12];
    } else if (type === 'IDAT') idat.push(data);
    else if (type === 'IEND') break;
    pos += 12 + len;
  }
  if (bitDepth !== 8 || (colorType !== 6 && colorType !== 2)) throw new Error('Nur 8-Bit-RGB/RGBA-PNG werden unterstützt.');
  if (interlace !== 0) throw new Error('Interlace-PNG wird nicht unterstützt.');
  const channels = colorType === 6 ? 4 : 3;
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const stride = width * channels;
  const out = Buffer.alloc(width * height * 4);
  let prev = Buffer.alloc(stride);
  for (let y = 0; y < height; y += 1) {
    const filter = raw[y * (stride + 1)];
    const line = Buffer.from(raw.subarray(y * (stride + 1) + 1, y * (stride + 1) + 1 + stride));
    for (let i = 0; i < stride; i += 1) {
      const a = i >= channels ? line[i - channels] : 0;
      const b = prev[i];
      const c = i >= channels ? prev[i - channels] : 0;
      let add = 0;
      if (filter === 1) add = a;
      else if (filter === 2) add = b;
      else if (filter === 3) add = (a + b) >> 1;
      else if (filter === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        add = pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      } else if (filter !== 0) throw new Error('Unbekannter PNG-Filter ' + filter);
      line[i] = (line[i] + add) & 255;
    }
    for (let x = 0; x < width; x += 1) {
      const o = (y * width + x) * 4;
      out[o] = line[x * channels];
      out[o + 1] = line[x * channels + 1];
      out[o + 2] = line[x * channels + 2];
      out[o + 3] = channels === 4 ? line[x * channels + 3] : 255;
    }
    prev = line;
  }
  return { width: width, height: height, data: out };
}

// Verkleinert auf size × size; jeder Zielpunkt ist der Mittelwert seines Blocks.
function resize(img, size) {
  const out = Buffer.alloc(size * size * 4);
  const sx = img.width / size, sy = img.height / size;
  for (let y = 0; y < size; y += 1) {
    const y0 = Math.floor(y * sy), y1 = Math.max(y0 + 1, Math.floor((y + 1) * sy));
    for (let x = 0; x < size; x += 1) {
      const x0 = Math.floor(x * sx), x1 = Math.max(x0 + 1, Math.floor((x + 1) * sx));
      let r = 0, g = 0, b = 0, a = 0, n = 0;
      for (let yy = y0; yy < y1 && yy < img.height; yy += 1) {
        for (let xx = x0; xx < x1 && xx < img.width; xx += 1) {
          const o = (yy * img.width + xx) * 4;
          r += img.data[o];
          g += img.data[o + 1];
          b += img.data[o + 2];
          a += img.data[o + 3];
          n += 1;
        }
      }
      const o = (y * size + x) * 4;
      out[o] = Math.round(r / n);
      out[o + 1] = Math.round(g / n);
      out[o + 2] = Math.round(b / n);
      out[o + 3] = Math.round(a / n);
    }
  }
  return { width: size, height: size, data: out };
}

const CRC_TABLE = (function () {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) c = CRC_TABLE[(c ^ buf[i]) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const head = Buffer.alloc(4);
  head.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const tail = Buffer.alloc(4);
  tail.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([head, body, tail]);
}

function encodePng(img) {
  const stride = img.width * 4;
  const raw = Buffer.alloc((stride + 1) * img.height);
  for (let y = 0; y < img.height; y += 1) {
    raw[y * (stride + 1)] = 0;
    img.data.copy(raw, y * (stride + 1) + 1, y * stride, y * stride + stride);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(img.width, 0);
  ihdr.writeUInt32BE(img.height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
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

// ICO mit PNG-Einträgen (ab Windows Vista üblich).
function makeIco(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(entries.length, 4);
  const dir = Buffer.alloc(16 * entries.length);
  let offset = 6 + 16 * entries.length;
  entries.forEach(function (entry, i) {
    const o = i * 16;
    dir[o] = entry.size >= 256 ? 0 : entry.size;
    dir[o + 1] = entry.size >= 256 ? 0 : entry.size;
    dir[o + 2] = 0;
    dir[o + 3] = 0;
    dir.writeUInt16LE(1, o + 4);
    dir.writeUInt16LE(32, o + 6);
    dir.writeUInt32LE(entry.png.length, o + 8);
    dir.writeUInt32LE(offset, o + 12);
    offset += entry.png.length;
  });
  return Buffer.concat([header, dir].concat(entries.map(function (e) { return e.png; })));
}

// ICNS mit PNG-Blöcken: ic07 = 128, ic08 = 256, ic09 = 512.
function makeIcns(items) {
  const parts = items.map(function (item) {
    const head = Buffer.alloc(8);
    head.write(item.type, 0, 4, 'ascii');
    head.writeUInt32BE(8 + item.png.length, 4);
    return Buffer.concat([head, item.png]);
  });
  const body = Buffer.concat(parts);
  const head = Buffer.alloc(8);
  head.write('icns', 0, 4, 'ascii');
  head.writeUInt32BE(8 + body.length, 4);
  return Buffer.concat([head, body]);
}

function build() {
  const source = decodePng(fs.readFileSync(SOURCE));
  if (source.width !== source.height) throw new Error('Das Quell-Symbol muss quadratisch sein.');
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const pngs = {};
  [32, 128, 256, 512].forEach(function (size) {
    pngs[size] = encodePng(resize(source, size));
  });
  fs.writeFileSync(path.join(OUT_DIR, '32x32.png'), pngs[32]);
  fs.writeFileSync(path.join(OUT_DIR, '128x128.png'), pngs[128]);
  fs.writeFileSync(path.join(OUT_DIR, '128x128@2x.png'), pngs[256]);
  fs.writeFileSync(path.join(OUT_DIR, 'icon.png'), pngs[512]);
  fs.writeFileSync(path.join(OUT_DIR, 'icon.ico'), makeIco([
    { size: 32, png: pngs[32] },
    { size: 128, png: pngs[128] },
    { size: 256, png: pngs[256] },
  ]));
  fs.writeFileSync(path.join(OUT_DIR, 'icon.icns'), makeIcns([
    { type: 'ic07', png: pngs[128] },
    { type: 'ic08', png: pngs[256] },
    { type: 'ic09', png: pngs[512] },
  ]));
  console.log('Tauri-Symbole erzeugt in desktop-tauri/src-tauri/icons (aus ' + source.width + '×' + source.height + ').');
}

if (require.main === module) build();
module.exports = { decodePng: decodePng, resize: resize, encodePng: encodePng, build: build, OUT_DIR: OUT_DIR };
