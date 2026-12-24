/*
 * Exo-Manager – Zeichnen
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 * Alles, was auf dem Canvas passiert: Gelände, Basis, Habitate, Vorschau.
 * Kennt keine Spiellogik-Regeln; der Zustand kommt von außen.
 */
(function (root, factory) {
  'use strict';
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.Exo = root.Exo || {};
    root.Exo.render = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  function tr(text) {
    const i18n = root && root.Exo && root.Exo.i18n;
    return i18n && typeof i18n.t === 'function' ? i18n.t(text) : String(text);
  }

  // Sichtbarer Ausschnitt bei 100 %: 16 × 12 Felder (960 × 720). Die Karte selbst ist
  // 22 × 18 Felder groß (je 3 Felder zusätzlich an jeder Seite), damit man wandern muss.
  const VIEW_W = 960;
  const VIEW_H = 720;
  const MAP_COLS = 22;
  const MAP_ROWS = 18;
  const CELL = 60;
  const W = MAP_COLS * CELL;
  const H = MAP_ROWS * CELL;
  // Startausschnitt bei 100 %: mittig, die Basis liegt wie gewohnt in der Mitte.
  const HOME_PAN_X = (W - VIEW_W) / 2;
  const HOME_PAN_Y = (H - VIEW_H) / 2;
  const MIN_ZOOM = 1;
  const MAX_ZOOM = 3;
  const TERRAIN_MAX_RES = 3;
  const TAU = Math.PI * 2;
  const POP_MS = 460;
  const LANDING_MS = 1850;

  const TOOL_COLORS = {
    home: '#ffb454',
    oxygen: '#5fdcff',
    greenhouse: '#8de28d',
    link: '#e8d8b0',
    fence: '#ffb454',
  };
  const UTILITY_TOOLS = { link: true, fence: true };
  const SIDES = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const NET_OFFSETS = { path: [0, 0], pipe: [3, 3], cable: [-3, -3] };

  const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

  // ---------------------------------------------------------------------------
  // Farb- und Mathe-Helfer
  // ---------------------------------------------------------------------------

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function rgb(c, a) {
    if (a === undefined) return 'rgb(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ')';
    return 'rgba(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ',' + a + ')';
  }

  function mix(a, b, t) {
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  }

  function adjust(c, amount) {
    return amount >= 0 ? mix(c, [255, 255, 255], amount) : mix(c, [0, 0, 0], -amount);
  }

  function hexToRgba(hex, alpha) {
    const value = hex.replace('#', '');
    const r = parseInt(value.substring(0, 2), 16);
    const g = parseInt(value.substring(2, 4), 16);
    const b = parseInt(value.substring(4, 6), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function rr(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function easeOutBack(t) {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  // Sanfte Dauer-Animationen: langsam drehendes Windrad, wechselnde Fensterlichter,
  // kurzes Glimmen an Minen und Bohrturm. Nur betriebsbereite Gebäude bewegen sich.
  const AMBIENT_TYPES = ['wind', 'home', 'mine', 'siliconMine', 'iceDrill', 'wellPump', 'pondPump'];
  function prefersReducedMotion() {
    return Boolean(typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  // Weiches Ein- und Ausschalten zwischen 0 und 1 (Fensterlichter).
  function windowLight(now, seed, offset, period) {
    const t = (now / 1000 + ((seed || 0) * 1.7) + offset) / period;
    const wave = 0.5 + 0.5 * Math.sin(t * TAU);
    if (wave <= 0.3) return 0;
    if (wave >= 0.62) return 1;
    const u = (wave - 0.3) / 0.32;
    return u * u * (3 - 2 * u);
  }
  // Kurzer weicher Glimm-Impuls je Periode: 0 = aus, Spitze 1 = hell.
  function glowPulse(now, seed, period, width) {
    const t = (((now / 1000 + ((seed || 0) * 1.37)) % period) + period) % period;
    const start = period - width;
    if (t < start) return 0;
    return Math.sin(((t - start) / width) * Math.PI);
  }
  function mixColor(a, b, t) {
    return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * t) + ', ' + Math.round(a[1] + (b[1] - a[1]) * t) + ', ' + Math.round(a[2] + (b[2] - a[2]) * t) + ')';
  }

  // ---------------------------------------------------------------------------
  // Gelände (wird einmal pro Spiel in eine Offscreen-Ebene gezeichnet)
  // ---------------------------------------------------------------------------

  const PALETTE = {
    basalt: { top: [61, 69, 89], bottom: [36, 42, 57], light: [128, 140, 165], dark: [16, 20, 31] },
    regolith: { top: [107, 92, 89], bottom: [69, 61, 65], light: [164, 142, 130], dark: [39, 34, 40] },
    sand: { top: [164, 114, 84], bottom: [108, 74, 59], light: [214, 162, 122], dark: [72, 48, 42] },
    crater: { top: [92, 98, 114], bottom: [58, 64, 80], light: [158, 162, 176], dark: [26, 30, 44] },
  };

  // Erdähnlicher Planet: grüne Wiesen, Moos und Waldboden statt Gestein und Staub.
  const GREEN_PALETTE = {
    basalt: { top: [62, 84, 70], bottom: [36, 54, 46], light: [132, 166, 132], dark: [16, 28, 24] },
    regolith: { top: [88, 126, 66], bottom: [52, 82, 46], light: [158, 194, 112], dark: [28, 48, 30] },
    sand: { top: [170, 150, 96], bottom: [112, 96, 62], light: [220, 204, 140], dark: [74, 62, 42] },
    crater: { top: [86, 96, 86], bottom: [52, 62, 56], light: [154, 168, 152], dark: [22, 30, 28] },
  };

  // Vulkanplanet (Erebus-9): dunkles Gestein mit warmen Rosttönen.
  const VOLCANO_PALETTE = {
    basalt: { top: [64, 50, 56], bottom: [34, 26, 32], light: [134, 104, 104], dark: [16, 10, 14] },
    regolith: { top: [98, 70, 66], bottom: [58, 42, 44], light: [158, 118, 104], dark: [34, 22, 26] },
    sand: { top: [148, 92, 70], bottom: [92, 58, 50], light: [208, 142, 106], dark: [60, 34, 32] },
    crater: { top: [86, 66, 70], bottom: [48, 38, 44], light: [148, 124, 124], dark: [22, 16, 22] },
  };

  // Eiswelt (Nyx-4): kalte Blautöne, heller gefrorener Staub.
  const ICE_PALETTE = {
    basalt: { top: [74, 92, 116], bottom: [42, 54, 74], light: [156, 180, 208], dark: [20, 28, 42] },
    regolith: { top: [116, 134, 154], bottom: [70, 86, 106], light: [190, 210, 228], dark: [40, 52, 68] },
    sand: { top: [158, 180, 200], bottom: [100, 122, 144], light: [224, 240, 252], dark: [64, 82, 102] },
    crater: { top: [92, 108, 128], bottom: [56, 70, 90], light: [166, 186, 206], dark: [26, 36, 52] },
  };

  function paletteFor(state) {
    const logic = root && root.Exo && root.Exo.logic;
    const planet = logic && typeof logic.getPlanet === 'function' ? logic.getPlanet(state.planetId) : null;
    if (!planet) return PALETTE;
    if (planet.biome === 'green') return GREEN_PALETTE;
    if (planet.water === 'well') return VOLCANO_PALETTE;
    if (planet.water === 'ice' && planet.atmosphere === false) return ICE_PALETTE;
    return PALETTE;
  }

  // Stil je Planet (Habitat): Farben für Hülle, Zierrat, Lichter und Zaun.
  const THEMES = {
    kepler: {
      key: 'kepler', accent: '#ffb454', accentDark: '#9a642b', glow: '#ffc36d', winWarm: [255, 210, 122],
      wall1: '#f6e6c8', wall2: '#c4a173', wall3: '#745a40', rim: '#4d3d2e',
      postLight: '#f4bd6c', postDark: '#9a642b', blade1: '#f4f8ff', blade2: '#d6e3f5',
      solarTop: '#3f7fc0', solarBottom: '#122d55', solarEdge: 'rgba(155, 222, 255, 0.85)',
    },
    gaia: {
      key: 'gaia', accent: '#8de28d', accentDark: '#3f7a4a', glow: '#b9ffcb', winWarm: [255, 226, 150],
      wall1: '#f3f1d8', wall2: '#b9b98a', wall3: '#5f6b47', rim: '#3d4a2e',
      postLight: '#c79a5c', postDark: '#6e4a28', blade1: '#f2f7ec', blade2: '#cfe4c4',
      solarTop: '#3b6f5c', solarBottom: '#12332c', solarEdge: 'rgba(170, 240, 200, 0.85)',
    },
    nyx: {
      key: 'ice', accent: '#8fd8ff', accentDark: '#3f6f96', glow: '#c9f1ff', winWarm: [176, 232, 255],
      wall1: '#f4fbff', wall2: '#b7d3e8', wall3: '#56789a', rim: '#2f4a66',
      postLight: '#e6f6ff', postDark: '#6f97b8', blade1: '#f6fdff', blade2: '#cfeaff',
      solarTop: '#4f86b8', solarBottom: '#122c4a', solarEdge: 'rgba(200, 240, 255, 0.9)',
    },
    erebus: {
      key: 'volcano', accent: '#ff7a45', accentDark: '#5e2b22', glow: '#ffb36b', winWarm: [255, 160, 90],
      wall1: '#a08d88', wall2: '#6d585a', wall3: '#32272d', rim: '#1f181d',
      postLight: '#b08578', postDark: '#5a3a34', blade1: '#e9dfe0', blade2: '#a6979a',
      solarTop: '#6a4550', solarBottom: '#241722', solarEdge: 'rgba(255, 190, 150, 0.8)',
    },
  };
  let activeTheme = THEMES.kepler;

  function themeForState(state) {
    const logic = root && root.Exo && root.Exo.logic;
    const planet = logic && typeof logic.getPlanet === 'function' ? logic.getPlanet(state && state.planetId) : null;
    return (planet && THEMES[planet.id]) || THEMES.kepler;
  }

  function drawCrack(ctx, rng, px, py) {
    const x = px + 6 + rng() * (CELL - 12);
    const y = py + 5 + rng() * (CELL - 10);
    const len = 10 + rng() * 16;
    const angle = rng() * TAU;
    ctx.save();
    ctx.strokeStyle = 'rgba(8, 11, 19, 0.34)';
    ctx.lineWidth = 1;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(angle) * len * 0.45 + (rng() - 0.5) * 5, y + Math.sin(angle) * len * 0.45 + (rng() - 0.5) * 5);
    ctx.lineTo(x + Math.cos(angle + 0.25) * len, y + Math.sin(angle + 0.25) * len);
    ctx.stroke();
    if (rng() < 0.55) {
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(angle) * len * 0.4, y + Math.sin(angle) * len * 0.4);
      ctx.lineTo(x + Math.cos(angle - 0.8) * len * 0.75, y + Math.sin(angle - 0.8) * len * 0.75);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawSpeckles(ctx, rng, px, py, pal, count) {
    for (let i = 0; i < count; i += 1) {
      const x = px + 2 + rng() * (CELL - 4);
      const y = py + 2 + rng() * (CELL - 4);
      const r = 0.5 + rng() * 1.5;
      const light = rng() < 0.55;
      ctx.fillStyle = light ? rgb(pal.light, 0.14 + rng() * 0.16) : rgb(pal.dark, 0.22 + rng() * 0.18);
      ctx.beginPath();
      ctx.ellipse(x, y, r, r * (0.55 + rng() * 0.45), rng() * Math.PI, 0, TAU);
      ctx.fill();
    }
  }

  function drawCrater(ctx, px, py, rng) {
    const cx = px + CELL / 2 + (rng() - 0.5) * 7;
    const cy = py + CELL / 2 + (rng() - 0.5) * 4;
    const rx = CELL * 0.32 + rng() * 5;
    const ry = rx * (0.76 + rng() * 0.1);

    // Weicher Schatten außerhalb des Kraters
    ctx.fillStyle = 'rgba(0, 0, 0, 0.24)';
    ctx.beginPath();
    ctx.ellipse(cx + 2.5, cy + 3.5, rx + 4, ry + 4, 0, 0, TAU);
    ctx.fill();

    // Kraterrand: oben links hell, unten rechts dunkel
    const rim = ctx.createLinearGradient(cx - rx, cy - ry, cx + rx, cy + ry);
    rim.addColorStop(0, 'rgba(214, 217, 227, 0.62)');
    rim.addColorStop(0.42, 'rgba(136, 142, 158, 0.4)');
    rim.addColorStop(1, 'rgba(22, 27, 41, 0.66)');
    ctx.fillStyle = rim;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx + 2.6, ry + 2.6, 0, 0, TAU);
    ctx.fill();

    // Innenfläche
    const bowl = ctx.createRadialGradient(cx + rx * 0.24, cy + ry * 0.3, rx * 0.08, cx, cy, rx);
    bowl.addColorStop(0, '#1b2131');
    bowl.addColorStop(0.55, '#3d4558');
    bowl.addColorStop(1, '#7b8192');
    ctx.fillStyle = bowl;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx * 0.85, ry * 0.85, 0, 0, TAU);
    ctx.fill();

    // Schattenkante innen oben links
    ctx.strokeStyle = 'rgba(6, 10, 18, 0.46)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx * 0.8, ry * 0.8, 0, Math.PI * 0.92, Math.PI * 1.72);
    ctx.stroke();

    // Lichtkante außen unten rechts
    ctx.strokeStyle = 'rgba(232, 234, 242, 0.34)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx + 1.8, ry + 1.8, 0, -0.12, Math.PI * 0.58);
    ctx.stroke();

    // Kleiner Zentralhügel
    if (rng() < 0.65) {
      ctx.fillStyle = 'rgba(136, 142, 156, 0.48)';
      ctx.beginPath();
      ctx.ellipse(cx - rx * 0.05, cy - ry * 0.04, rx * 0.12, ry * 0.1, 0, 0, TAU);
      ctx.fill();
    }

    // Auswurfspuren
    for (let i = 0; i < 3; i += 1) {
      const a = rng() * TAU;
      const d = rx + 5 + rng() * 6;
      ctx.fillStyle = 'rgba(200, 204, 216, 0.2)';
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.8, 0.8 + rng() * 0.9, 0, TAU);
      ctx.fill();
    }
  }

  function drawTile(ctx, tile, x, y, seed, palette) {
    const px = x * CELL;
    const py = y * CELL;
    const pals = palette || PALETTE;
    const pal = pals[tile.kind] || pals.regolith;
    const rng = mulberry32(((x * 73856093) ^ (y * 19349663) ^ Math.imul(seed + 1, 83492791)) >>> 0);
    const shift = (tile.shade - 0.5) * 0.22;

    const g = ctx.createLinearGradient(px, py, px + CELL, py + CELL);
    g.addColorStop(0, rgb(adjust(pal.top, shift + 0.03)));
    g.addColorStop(1, rgb(adjust(pal.bottom, shift)));
    ctx.fillStyle = g;
    ctx.fillRect(px, py, CELL, CELL);

    ctx.save();
    ctx.beginPath();
    ctx.rect(px, py, CELL, CELL);
    ctx.clip();

    // Unregelmäßige Farbwolken
    for (let i = 0; i < 3; i += 1) {
      const bx = px + rng() * CELL;
      const by = py + rng() * CELL;
      const br = 8 + rng() * 20;
      const light = rng() < 0.5;
      ctx.fillStyle = light ? rgb(pal.light, 0.03 + rng() * 0.035) : rgb(pal.dark, 0.05 + rng() * 0.06);
      ctx.beginPath();
      ctx.ellipse(bx, by, br, br * (0.45 + rng() * 0.5), rng() * Math.PI, 0, TAU);
      ctx.fill();
    }

    if (tile.kind === 'pond') {
      // Teich: klares Wasser mit Wellen und Lichtreflex
      const wg = ctx.createLinearGradient(px, py, px + CELL, py + CELL);
      wg.addColorStop(0, '#4a9db4');
      wg.addColorStop(1, '#164760');
      ctx.fillStyle = wg;
      ctx.fillRect(px, py, CELL, CELL);
      ctx.strokeStyle = 'rgba(206, 244, 252, 0.34)';
      ctx.lineWidth = 1.5;
      ctx.lineCap = 'round';
      for (let i = 0; i < 3; i += 1) {
        const wy = py + 14 + i * 15 + rng() * 4;
        ctx.beginPath();
        ctx.moveTo(px + 8, wy);
        ctx.quadraticCurveTo(px + 20, wy - 4, px + 32, wy);
        ctx.quadraticCurveTo(px + 44, wy + 4, px + 54, wy);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(220, 250, 255, 0.2)';
      ctx.beginPath();
      ctx.ellipse(px + 18, py + 16, 9, 4, -0.4, 0, TAU);
      ctx.fill();
      // Schilf am Uferrand
      ctx.strokeStyle = 'rgba(60, 110, 70, 0.75)';
      ctx.lineWidth = 1.4;
      const rx = px + (rng() < 0.5 ? 7 : CELL - 8);
      ctx.beginPath();
      ctx.moveTo(rx, py + CELL - 6); ctx.lineTo(rx - 2, py + CELL - 17);
      ctx.moveTo(rx + 3, py + CELL - 6); ctx.lineTo(rx + 4, py + CELL - 15);
      ctx.stroke();
    } else if (tile.kind === 'sand') {
      // Dünenlinien
      for (let i = 0; i < 2; i += 1) {
        const baseY = py + 12 + rng() * (CELL - 24);
        const bend = (rng() - 0.5) * 10;
        ctx.lineCap = 'round';
        for (let pass = 0; pass < 2; pass += 1) {
          const off = pass === 0 ? 0 : 2.4;
          ctx.strokeStyle = pass === 0 ? 'rgba(255, 223, 190, 0.16)' : 'rgba(46, 28, 28, 0.18)';
          ctx.lineWidth = pass === 0 ? 1.6 : 1.2;
          ctx.beginPath();
          ctx.moveTo(px - 4, baseY + off + 4);
          ctx.bezierCurveTo(px + CELL * 0.3, baseY - 8 + bend + off, px + CELL * 0.65, baseY + 8 + bend + off, px + CELL + 4, baseY - 3 + off);
          ctx.stroke();
        }
      }
      drawSpeckles(ctx, rng, px, py, pal, 8);
    } else if (tile.kind === 'basalt') {
      // Eckiger Felsbrocken
      const rx = px + 12 + rng() * (CELL - 24);
      const ry = py + 14 + rng() * (CELL - 28);
      const s = 4 + rng() * 4;
      ctx.fillStyle = rgb(pal.dark, 0.4);
      ctx.beginPath();
      ctx.ellipse(rx + 1.5, ry + 3, s + 2, s * 0.75, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = rgb(pal.light, 0.32);
      ctx.beginPath();
      ctx.moveTo(rx - s, ry + s * 0.5);
      ctx.lineTo(rx - s * 0.5, ry - s * 0.7);
      ctx.lineTo(rx + s * 0.55, ry - s * 0.45);
      ctx.lineTo(rx + s, ry + s * 0.45);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.13)';
      ctx.beginPath();
      ctx.moveTo(rx - s * 0.5, ry - s * 0.7);
      ctx.lineTo(rx + s * 0.55, ry - s * 0.45);
      ctx.lineTo(rx, ry - s * 0.1);
      ctx.closePath();
      ctx.fill();
      drawCrack(ctx, rng, px, py);
      drawCrack(ctx, rng, px, py);
      drawSpeckles(ctx, rng, px, py, pal, 7);
    } else if (tile.kind === 'crater') {
      drawCrater(ctx, px, py, rng);
      drawCrack(ctx, rng, px, py);
      drawSpeckles(ctx, rng, px, py, pal, 5);
    } else {
      // Geröll: Kieselsteine und Risse
      for (let i = 0; i < 3; i += 1) {
        const sx = px + 8 + rng() * (CELL - 16);
        const sy = py + 8 + rng() * (CELL - 16);
        const sr = 1.8 + rng() * 2.4;
        ctx.fillStyle = rgb(pal.dark, 0.34);
        ctx.beginPath();
        ctx.ellipse(sx + 1, sy + 1.8, sr + 1, sr * 0.7, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = rgb(pal.light, 0.36);
        ctx.beginPath();
        ctx.ellipse(sx, sy, sr, sr * 0.68, rng() * Math.PI, 0, TAU);
        ctx.fill();
      }
      drawCrack(ctx, rng, px, py);
      drawCrack(ctx, rng, px, py);
      drawSpeckles(ctx, rng, px, py, pal, 8);
    }

    ctx.restore();

    // Ganz dezente Kante pro Feld, damit das Raster nicht auseinanderfällt
    ctx.fillStyle = 'rgba(255, 255, 255, 0.022)';
    ctx.fillRect(px, py, CELL, 1);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
    ctx.fillRect(px, py + CELL - 1, CELL, 1);
  }

  // Rohstoffvorkommen: Erz (orange Brocken), Silizium (helle Kristalle), Eis (blaue Splitter).
  function drawDeposit(ctx, tile, x, y) {
    const px = x * CELL, py = y * CELL;
    const cx = px + CELL / 2, cy = py + CELL / 2 + 5;
    ctx.save();
    ctx.fillStyle = 'rgba(6, 10, 18, 0.36)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 6, 19, 8.5, 0, 0, TAU);
    ctx.fill();
    ctx.lineJoin = 'round';
    if (tile.deposit === 'ore') {
      const nug = [[-10, 2, 6.2], [1, -3, 7.4], [10, 3, 5.4], [-2, 6, 4.4]];
      for (let i = 0; i < nug.length; i += 1) {
        const n = nug[i];
        const g = ctx.createLinearGradient(cx + n[0] - n[2], cy + n[1] - n[2], cx + n[0] + n[2], cy + n[1] + n[2]);
        g.addColorStop(0, '#ffd08a');
        g.addColorStop(0.5, '#e8964c');
        g.addColorStop(1, '#8a4a22');
        ctx.fillStyle = g;
        ctx.strokeStyle = 'rgba(40, 20, 8, 0.82)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.ellipse(cx + n[0], cy + n[1], n[2], n[2] * 0.78, -0.25 + i * 0.3, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 240, 205, 0.72)';
        ctx.beginPath();
        ctx.ellipse(cx + n[0] - n[2] * 0.3, cy + n[1] - n[2] * 0.3, n[2] * 0.32, n[2] * 0.18, -0.4, 0, TAU);
        ctx.fill();
      }
    } else if (tile.deposit === 'silicon') {
      const shards = [[-10, 4, 5, 14, '#b9cdf7'], [9, 4, 5.4, 15, '#d9e6ff'], [0, 2, 6.4, 19, '#f4f8ff']];
      for (let i = 0; i < shards.length; i += 1) {
        const s = shards[i];
        const dx = cx + s[0], dy = cy + s[1], w = s[2], h = s[3];
        ctx.fillStyle = s[4];
        ctx.strokeStyle = 'rgba(30, 42, 80, 0.82)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(dx, dy - h);
        ctx.lineTo(dx + w, dy - h * 0.25);
        ctx.lineTo(dx + w * 0.6, dy + h * 0.55);
        ctx.lineTo(dx - w * 0.6, dy + h * 0.55);
        ctx.lineTo(dx - w, dy - h * 0.25);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.62)';
        ctx.beginPath();
        ctx.moveTo(dx, dy - h);
        ctx.lineTo(dx + w * 0.28, dy - h * 0.2);
        ctx.lineTo(dx, dy + h * 0.4);
        ctx.lineTo(dx - w * 0.3, dy - h * 0.2);
        ctx.closePath();
        ctx.fill();
      }
    } else if (tile.deposit === 'ice') {
      const shards = [[-10, 4, 4.6, 13, -0.45, '#6fd4fb'], [10, 4, 5, 15, 0.4, '#8fe4ff'], [0, 2, 5.6, 18, 0.05, '#d6f6ff']];
      for (let i = 0; i < shards.length; i += 1) {
        const s = shards[i];
        ctx.save();
        ctx.translate(cx + s[0], cy + s[1]);
        ctx.rotate(s[4]);
        ctx.fillStyle = s[5];
        ctx.strokeStyle = 'rgba(10, 60, 95, 0.82)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(0, -s[3]);
        ctx.lineTo(s[2], -s[3] * 0.25);
        ctx.lineTo(s[2] * 0.65, s[3] * 0.45);
        ctx.lineTo(-s[2] * 0.65, s[3] * 0.45);
        ctx.lineTo(-s[2], -s[3] * 0.25);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.beginPath();
        ctx.moveTo(0, -s[3]);
        ctx.lineTo(s[2] * 0.3, -s[3] * 0.2);
        ctx.lineTo(0, s[3] * 0.35);
        ctx.lineTo(-s[2] * 0.35, -s[3] * 0.2);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();
  }

  function drawTerrain(ctx, state) {
    ctx.fillStyle = '#0d111b';
    ctx.fillRect(0, 0, W, H);

    const palette = paletteFor(state);
    for (let y = 0; y < state.rows; y += 1) {
      for (let x = 0; x < state.cols; x += 1) {
        const tile = state.terrain[y * state.cols + x];
        if (tile) drawTile(ctx, tile, x, y, state.seed, palette);
      }
    }
    for (let y = 0; y < state.rows; y += 1) {
      for (let x = 0; x < state.cols; x += 1) {
        const tile = state.terrain[y * state.cols + x];
        if (tile && tile.deposit) drawDeposit(ctx, tile, x, y);
      }
    }

    // Rasterlinien
    ctx.save();
    for (let x = 0; x <= state.cols; x += 1) {
      const major = x % 4 === 0;
      ctx.strokeStyle = major ? 'rgba(4, 8, 16, 0.5)' : 'rgba(4, 8, 16, 0.24)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x * CELL + 0.5, 0);
      ctx.lineTo(x * CELL + 0.5, H);
      ctx.stroke();
    }
    for (let y = 0; y <= state.rows; y += 1) {
      const major = y % 4 === 0;
      ctx.strokeStyle = major ? 'rgba(4, 8, 16, 0.5)' : 'rgba(4, 8, 16, 0.24)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, y * CELL + 0.5);
      ctx.lineTo(W, y * CELL + 0.5);
      ctx.stroke();
    }
    ctx.restore();

    // Vignette: dunkle Ränder, Fokus auf die Mitte
    const vignette = ctx.createRadialGradient(W / 2, H / 2, H * 0.26, W / 2, H / 2, W * 0.7);
    vignette.addColorStop(0, 'rgba(4, 8, 16, 0)');
    vignette.addColorStop(0.72, 'rgba(4, 8, 16, 0.15)');
    vignette.addColorStop(1, 'rgba(2, 5, 11, 0.64)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, W, H);

    const topShade = ctx.createLinearGradient(0, 0, 0, 90);
    topShade.addColorStop(0, 'rgba(3, 6, 12, 0.42)');
    topShade.addColorStop(1, 'rgba(3, 6, 12, 0)');
    ctx.fillStyle = topShade;
    ctx.fillRect(0, 0, W, 90);

    const bottomShade = ctx.createLinearGradient(0, H - 110, 0, H);
    bottomShade.addColorStop(0, 'rgba(3, 6, 12, 0)');
    bottomShade.addColorStop(1, 'rgba(3, 6, 12, 0.5)');
    ctx.fillStyle = bottomShade;
    ctx.fillRect(0, H - 110, W, 110);
  }

  // ---------------------------------------------------------------------------
  // Habitate und Basis (Vektorzeichnungen, keine externen Bilder)
  // ---------------------------------------------------------------------------

  function shadow(ctx, cx, cy, rx, ry, alpha) {
    ctx.fillStyle = 'rgba(0, 0, 0, ' + (alpha === undefined ? 0.36 : alpha) + ')';
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU);
    ctx.fill();
  }

  function drawHome(ctx, cx, cy, anim) {
    const th = activeTheme || THEMES.kepler;
    shadow(ctx, cx, cy + 21, 26, 7, 0.4);

    // Solarflügel links und rechts
    for (let side = -1; side <= 1; side += 2) {
      const x = side < 0 ? cx - 29 : cx + 15;
      const y = cy + 2;
      ctx.fillStyle = 'rgba(8, 18, 34, 0.7)';
      rr(ctx, x - 1, y - 1, 15, 15, 3);
      ctx.fill();
      const pg = ctx.createLinearGradient(x, y, x + 13, y + 13);
      pg.addColorStop(0, '#2c5580');
      pg.addColorStop(1, '#102842');
      ctx.fillStyle = pg;
      rr(ctx, x, y, 13, 13, 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(126, 208, 255, 0.55)';
      ctx.lineWidth = 0.7;
      rr(ctx, x, y, 13, 13, 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + 4.3, y + 1);
      ctx.lineTo(x + 4.3, y + 12);
      ctx.moveTo(x + 8.6, y + 1);
      ctx.lineTo(x + 8.6, y + 12);
      ctx.moveTo(x + 1, y + 4.3);
      ctx.lineTo(x + 12, y + 4.3);
      ctx.moveTo(x + 1, y + 8.6);
      ctx.lineTo(x + 12, y + 8.6);
      ctx.stroke();
      // Strebe zum Dom
      ctx.strokeStyle = 'rgba(180, 196, 218, 0.65)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(side < 0 ? x + 13 : x, y + 7);
      ctx.lineTo(side < 0 ? cx - 14 : cx + 14, y + 7);
      ctx.stroke();
    }

    // Domkörper
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx - 16, cy + 17);
    ctx.lineTo(cx - 16, cy + 3);
    ctx.bezierCurveTo(cx - 16, cy - 13, cx - 8, cy - 20, cx, cy - 20);
    ctx.bezierCurveTo(cx + 8, cy - 20, cx + 16, cy - 13, cx + 16, cy + 3);
    ctx.lineTo(cx + 16, cy + 17);
    ctx.closePath();
    const dg = ctx.createLinearGradient(cx - 14, cy - 18, cx + 14, cy + 18);
    dg.addColorStop(0, th.wall1);
    dg.addColorStop(0.5, th.wall2);
    dg.addColorStop(1, th.wall3);
    ctx.fillStyle = dg;
    ctx.fill();

    // Lichtkante am Dom
    ctx.strokeStyle = 'rgba(255, 244, 220, 0.5)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx - 12, cy + 2);
    ctx.bezierCurveTo(cx - 12, cy - 11, cx - 6, cy - 16, cx - 1, cy - 17);
    ctx.stroke();
    ctx.restore();

    // Umriss
    ctx.strokeStyle = 'rgba(30, 22, 16, 0.7)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx - 16, cy + 17);
    ctx.lineTo(cx - 16, cy + 3);
    ctx.bezierCurveTo(cx - 16, cy - 13, cx - 8, cy - 20, cx, cy - 20);
    ctx.bezierCurveTo(cx + 8, cy - 20, cx + 16, cy - 13, cx + 16, cy + 3);
    ctx.lineTo(cx + 16, cy + 17);
    ctx.stroke();

    // Fensterband: Die Lichter gehen langsam an und aus (jedes Fenster eigener Takt).
    // Ohne Anschluss bleiben die Fenster dunkel.
    const litL = anim ? (anim.on ? windowLight(anim.now, anim.seed, 0, 11) : 0.16) : 1;
    const litR = anim ? (anim.on ? windowLight(anim.now, anim.seed, 4.6, 13) : 0.16) : 1;
    const winDark = [27, 42, 61], winWarm = th.winWarm || [255, 210, 122];
    ctx.save();
    const litMax = Math.max(litL, litR);
    ctx.shadowColor = 'rgba(255, 190, 90, ' + (0.75 * litMax).toFixed(3) + ')';
    ctx.shadowBlur = 9 * litMax;
    ctx.fillStyle = '#1b2a3d';
    rr(ctx, cx - 11, cy - 1, 22, 9, 3.5);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = mixColor(winDark, winWarm, litL);
    rr(ctx, cx - 8.5, cy + 1.2, 5, 4.6, 1.5);
    ctx.fill();
    ctx.fillStyle = mixColor(winDark, winWarm, litR);
    rr(ctx, cx + 3.5, cy + 1.2, 5, 4.6, 1.5);
    ctx.fill();
    ctx.restore();

    // Tür
    ctx.fillStyle = '#1c2a3d';
    rr(ctx, cx - 5, cy + 10, 10, 8, 3.5);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 196, 104, 0.9)';
    rr(ctx, cx - 1.2, cy + 11.5, 2.4, 6, 1.2);
    ctx.fill();

    // Sockelring
    ctx.fillStyle = th.rim;
    rr(ctx, cx - 19, cy + 15.5, 38, 5.5, 2.7);
    ctx.fill();
    ctx.fillStyle = hexToRgba(th.accent, 0.28);
    rr(ctx, cx - 17, cy + 16, 34, 1.4, 0.7);
    ctx.fill();

    // Stil je Planet: Eisdom mit Schnee und Eiszapfen, grüner Dom mit Ranken,
    // Vulkan-Dom mit glühenden Adern.
    if (th.key === 'ice') {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.beginPath();
      ctx.moveTo(cx - 11, cy - 10);
      ctx.quadraticCurveTo(cx - 6, cy - 19.5, cx, cy - 20);
      ctx.quadraticCurveTo(cx + 7, cy - 19.5, cx + 11, cy - 9.5);
      ctx.quadraticCurveTo(cx + 5, cy - 13.5, cx, cy - 13.5);
      ctx.quadraticCurveTo(cx - 5, cy - 13.5, cx - 11, cy - 10);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(190, 232, 255, 0.92)';
      const icicles = [[-13, cy - 4, 5], [-17, cy + 2, 4], [14, cy - 5, 5], [17.5, cy + 1.5, 4]];
      for (let i = 0; i < icicles.length; i += 1) {
        const ic = icicles[i];
        ctx.beginPath();
        ctx.moveTo(ic[0] - 1.6, ic[1]);
        ctx.lineTo(ic[0] + 1.6, ic[1]);
        ctx.lineTo(ic[0], ic[1] + ic[2]);
        ctx.closePath();
        ctx.fill();
      }
    } else if (th.key === 'gaia') {
      ctx.strokeStyle = '#4f9d5c';
      ctx.lineWidth = 1.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx - 13, cy + 14);
      ctx.quadraticCurveTo(cx - 17, cy + 4, cx - 12, cy - 8);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + 13, cy + 14);
      ctx.quadraticCurveTo(cx + 18, cy + 6, cx + 14, cy - 4);
      ctx.stroke();
      drawLeaf(ctx, cx - 15.5, cy + 4, 4.2, 2.2, -0.6, '#7fe08e');
      drawLeaf(ctx, cx - 14, cy - 3, 3.8, 2, -0.9, '#9ff0a2');
      drawLeaf(ctx, cx + 16, cy + 6, 4.2, 2.2, 0.55, '#7fe08e');
      drawLeaf(ctx, cx + 15.5, cy, 3.6, 2, 0.85, '#bdf7b0');
      ctx.fillStyle = '#ffe08a';
      ctx.beginPath();
      ctx.arc(cx - 16.5, cy + 10, 1.4, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#ff9f8a';
      ctx.beginPath();
      ctx.arc(cx + 17.5, cy + 11, 1.4, 0, TAU);
      ctx.fill();
    } else if (th.key === 'volcano') {
      ctx.save();
      ctx.shadowColor = th.glow;
      ctx.shadowBlur = 6;
      ctx.strokeStyle = 'rgba(255, 140, 70, 0.88)';
      ctx.lineWidth = 1.3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx - 9, cy - 12);
      ctx.lineTo(cx - 5, cy - 7);
      ctx.lineTo(cx - 8, cy - 3);
      ctx.moveTo(cx + 6, cy - 14);
      ctx.lineTo(cx + 9, cy - 9);
      ctx.lineTo(cx + 6, cy - 5);
      ctx.stroke();
      ctx.restore();
    }

    // Antenne mit Leuchtpunkt
    ctx.strokeStyle = '#cbd7e8';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx + 10, cy - 12);
    ctx.lineTo(cx + 13, cy - 22);
    ctx.stroke();
    ctx.save();
    ctx.shadowColor = th.glow;
    ctx.shadowBlur = 7;
    ctx.fillStyle = th.glow;
    ctx.beginPath();
    ctx.arc(cx + 13, cy - 22, 2, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function drawOxygen(ctx, cx, cy) {
    shadow(ctx, cx, cy + 21, 25, 7, 0.4);

    // Plattform und Füße
    ctx.fillStyle = '#172c3c';
    rr(ctx, cx - 24, cy + 13, 48, 9, 3.5);
    ctx.fill();
    ctx.fillStyle = 'rgba(114, 210, 245, 0.28)';
    rr(ctx, cx - 21, cy + 14, 42, 1.5, 0.7);
    ctx.fill();
    ctx.fillStyle = '#28495c';
    rr(ctx, cx - 12, cy + 9, 5, 6, 1.5);
    ctx.fill();
    rr(ctx, cx + 7, cy + 9, 5, 6, 1.5);
    ctx.fill();

    // Rohr zu den Gasblasen
    ctx.strokeStyle = '#7fdff7';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx + 11, cy - 9);
    ctx.quadraticCurveTo(cx + 22, cy - 9, cx + 22, cy - 17);
    ctx.stroke();

    // Tank
    const tg = ctx.createLinearGradient(cx - 15, cy - 18, cx + 15, cy + 16);
    tg.addColorStop(0, '#a2efff');
    tg.addColorStop(0.35, '#4fb9dc');
    tg.addColorStop(1, '#1a4e6c');
    ctx.fillStyle = tg;
    rr(ctx, cx - 15, cy - 17, 30, 33, 13);
    ctx.fill();
    ctx.strokeStyle = 'rgba(190, 244, 255, 0.72)';
    ctx.lineWidth = 1.3;
    rr(ctx, cx - 15, cy - 17, 30, 33, 13);
    ctx.stroke();

    // Glanzstreifen
    ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
    rr(ctx, cx - 11.5, cy - 13, 4.5, 13, 2.2);
    ctx.fill();

    // dunkles Band
    ctx.fillStyle = 'rgba(6, 28, 43, 0.32)';
    rr(ctx, cx - 14.5, cy + 7, 29, 4, 1.5);
    ctx.fill();

    // O₂-Schriftzug
    ctx.save();
    ctx.font = '800 13px ' + FONT;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(4, 26, 40, 0.5)';
    ctx.fillText('O₂', cx + 0.8, cy - 1.6);
    ctx.fillStyle = '#f4fdff';
    ctx.fillText('O₂', cx, cy - 2.4);
    ctx.restore();

    // Ventil oben
    ctx.fillStyle = '#8cb3c6';
    rr(ctx, cx - 4, cy - 22.5, 8, 6.5, 2);
    ctx.fill();
    ctx.fillStyle = '#d5eef8';
    rr(ctx, cx - 6, cy - 24.5, 12, 3.2, 1.6);
    ctx.fill();

    // Gasblasen
    ctx.save();
    ctx.shadowColor = 'rgba(110, 228, 255, 0.9)';
    ctx.shadowBlur = 7;
    const bubbles = [
      [cx + 21, cy - 20, 2.7],
      [cx + 16, cy - 24.5, 1.8],
      [cx + 25.5, cy - 12, 1.6],
    ];
    for (let i = 0; i < bubbles.length; i += 1) {
      const b = bubbles[i];
      ctx.fillStyle = 'rgba(130, 232, 255, 0.9)';
      ctx.beginPath();
      ctx.arc(b[0], b[1], b[2], 0, TAU);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.beginPath();
      ctx.arc(b[0] - b[2] * 0.3, b[1] - b[2] * 0.3, b[2] * 0.32, 0, TAU);
      ctx.fill();
    }
    ctx.restore();

    // Statuslicht auf der Plattform
    ctx.save();
    ctx.shadowColor = '#ffd166';
    ctx.shadowBlur = 6;
    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    ctx.arc(cx - 18, cy + 17.5, 1.7, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function drawLeaf(ctx, x, y, rx, ry, rotation, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function drawGreenhouse(ctx, cx, cy) {
    shadow(ctx, cx, cy + 21, 25, 7, 0.4);

    // Dunkler Innenraum
    ctx.beginPath();
    ctx.moveTo(cx - 22, cy + 10);
    ctx.lineTo(cx - 22, cy - 3);
    ctx.quadraticCurveTo(cx - 21, cy - 18, cx, cy - 22);
    ctx.quadraticCurveTo(cx + 21, cy - 18, cx + 22, cy - 3);
    ctx.lineTo(cx + 22, cy + 10);
    ctx.closePath();
    const inner = ctx.createLinearGradient(cx, cy - 20, cx, cy + 10);
    inner.addColorStop(0, '#16382f');
    inner.addColorStop(1, '#0d211c');
    ctx.fillStyle = inner;
    ctx.fill();

    // Pflanzen im Inneren
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx - 22, cy + 10);
    ctx.lineTo(cx - 22, cy - 3);
    ctx.quadraticCurveTo(cx - 21, cy - 18, cx, cy - 22);
    ctx.quadraticCurveTo(cx + 21, cy - 18, cx + 22, cy - 3);
    ctx.lineTo(cx + 22, cy + 10);
    ctx.closePath();
    ctx.clip();

    for (let i = 0; i < 3; i += 1) {
      const bx = cx - 13 + i * 13;
      const topY = cy - 3 - (i === 1 ? 4 : 0);
      ctx.strokeStyle = '#5fce7c';
      ctx.lineWidth = 1.8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(bx, cy + 9);
      ctx.quadraticCurveTo(bx + (i - 1) * 2.5, cy + 2, bx + (i - 1) * 1.5, topY);
      ctx.stroke();
      drawLeaf(ctx, bx - 3.5, cy + 2 - (i === 1 ? 2 : 0), 4.8, 2.5, -0.55, '#7fe08e');
      drawLeaf(ctx, bx + 3.8, cy - 1 - (i === 1 ? 3 : 0), 4.8, 2.5, 0.5, '#9ff0a2');
      drawLeaf(ctx, bx - 3.2, cy - 3 - (i === 1 ? 3 : 0), 4.2, 2.2, -0.7, '#66cf7d');
      if (i === 1) drawLeaf(ctx, bx + 3, cy - 7, 4.2, 2.3, 0.4, '#bdf7b0');
      ctx.fillStyle = i === 1 ? '#ffcf70' : '#ff9f6e';
      ctx.beginPath();
      ctx.arc(bx + (i - 1) * 2.5 - 1.5, topY - 1.5, 1.5, 0, TAU);
      ctx.fill();
    }

    // Lichtreflex auf dem Glas
    ctx.fillStyle = 'rgba(150, 240, 205, 0.16)';
    ctx.beginPath();
    ctx.moveTo(cx - 20, cy + 8);
    ctx.lineTo(cx - 7, cy - 16);
    ctx.lineTo(cx + 1, cy - 16);
    ctx.lineTo(cx - 12, cy + 8);
    ctx.closePath();
    ctx.fill();

    ctx.restore();

    // Glasfront
    const glass = ctx.createLinearGradient(cx, cy - 22, cx, cy + 10);
    glass.addColorStop(0, 'rgba(140, 240, 210, 0.28)');
    glass.addColorStop(1, 'rgba(40, 130, 100, 0.3)');
    ctx.fillStyle = glass;
    ctx.beginPath();
    ctx.moveTo(cx - 22, cy + 10);
    ctx.lineTo(cx - 22, cy - 3);
    ctx.quadraticCurveTo(cx - 21, cy - 18, cx, cy - 22);
    ctx.quadraticCurveTo(cx + 21, cy - 18, cx + 22, cy - 3);
    ctx.lineTo(cx + 22, cy + 10);
    ctx.closePath();
    ctx.fill();

    // Rahmen
    ctx.strokeStyle = '#b6efd1';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx - 22, cy + 10);
    ctx.lineTo(cx - 22, cy - 3);
    ctx.quadraticCurveTo(cx - 21, cy - 18, cx, cy - 22);
    ctx.quadraticCurveTo(cx + 21, cy - 18, cx + 22, cy - 3);
    ctx.lineTo(cx + 22, cy + 10);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(182, 239, 209, 0.55)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 21);
    ctx.lineTo(cx, cy + 9);
    ctx.moveTo(cx - 21, cy - 1);
    ctx.quadraticCurveTo(cx, cy + 5.5, cx + 21, cy - 1);
    ctx.stroke();

    // Glasglanz
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 13, cy - 6);
    ctx.lineTo(cx - 8, cy - 12.5);
    ctx.stroke();

    // Pflanzkasten / Sockel
    ctx.fillStyle = '#1b2b25';
    rr(ctx, cx - 23, cy + 8.5, 46, 10, 3);
    ctx.fill();
    ctx.fillStyle = 'rgba(150, 215, 170, 0.35)';
    rr(ctx, cx - 21, cy + 9.5, 42, 1.5, 0.7);
    ctx.fill();

    // Lüftungskappe
    ctx.fillStyle = '#d8efe1';
    rr(ctx, cx - 4.5, cy - 25, 9, 4.2, 2);
    ctx.fill();

    // Warmes Licht im Kasten
    ctx.save();
    ctx.shadowColor = '#8de28d';
    ctx.shadowBlur = 6;
    ctx.fillStyle = '#9ff0a2';
    ctx.beginPath();
    ctx.arc(cx - 18, cy + 13.5, 1.5, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  // Die Basis ist die gelandete Rakete: Sie steht nach der Landung als Start-Basis auf dem Landefeld.
  const ROCKET_REST_Y = -9;
  function drawPad(ctx, cx, cy) {
    // Landeplattform
    ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 18, 27, 11, 0, 0, TAU);
    ctx.fill();

    const th = activeTheme || THEMES.kepler;
    ctx.fillStyle = '#121a28';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 16, 25, 10, 0, 0, TAU);
    ctx.fill();
    ctx.save();
    ctx.strokeStyle = hexToRgba(th.accent, 0.72);
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.ellipse(cx, cy + 16, 22, 8, 0, 0, TAU);
    ctx.stroke();
    ctx.restore();
  }

  function drawBase(ctx, cx, cy, now) {
    const th = activeTheme || THEMES.kepler;
    const pulse = 0.5 + 0.5 * Math.sin(now / 520);
    drawPad(ctx, cx, cy);

    // Gelandete Rakete
    ctx.save();
    ctx.translate(cx, cy + ROCKET_REST_Y);
    drawRocket(ctx);
    ctx.restore();

    // Leuchtfeuer auf der Spitze
    ctx.save();
    ctx.shadowColor = th.glow;
    ctx.shadowBlur = 6 + pulse * 6;
    ctx.fillStyle = hexToRgba(th.glow, 0.7 + pulse * 0.3);
    ctx.beginPath();
    ctx.arc(cx, cy + ROCKET_REST_Y - 37.5, 2.2, 0, TAU);
    ctx.fill();
    ctx.restore();

    // Beschriftung
    ctx.save();
    ctx.fillStyle = 'rgba(8, 13, 22, 0.78)';
    rr(ctx, cx - 19, cy + 24.5, 38, 11, 5.5);
    ctx.fill();
    ctx.strokeStyle = hexToRgba(th.accent, 0.45);
    ctx.lineWidth = 0.8;
    rr(ctx, cx - 19, cy + 24.5, 38, 11, 5.5);
    ctx.stroke();
    ctx.font = '800 8px ' + FONT;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = th.glow;
    ctx.fillText(tr('BASE'), cx, cy + 30.4);
    ctx.restore();
  }

  function drawSolar(ctx, cx, cy) {
    const th = activeTheme || THEMES.kepler;
    shadow(ctx, cx, cy + 20, 26, 6, 0.4);
    for (let side = -1; side <= 1; side += 2) {
      ctx.save();
      ctx.translate(cx + side * 12, cy - 1);
      ctx.rotate(-0.24);
      const g = ctx.createLinearGradient(-11, -15, 11, 11);
      g.addColorStop(0, th.solarTop);
      g.addColorStop(1, th.solarBottom);
      ctx.fillStyle = g;
      rr(ctx, -11, -15, 22, 27, 3);
      ctx.fill();
      ctx.strokeStyle = th.solarEdge;
      ctx.lineWidth = 1.2;
      rr(ctx, -11, -15, 22, 27, 3);
      ctx.stroke();
      ctx.strokeStyle = th.solarEdge;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      for (let i = -5.5; i <= 5.5; i += 5.5) { ctx.moveTo(i, -13); ctx.lineTo(i, 10); }
      for (let j = -10; j <= 8; j += 6) { ctx.moveTo(-9, j); ctx.lineTo(9, j); }
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.beginPath(); ctx.moveTo(-8, -13); ctx.lineTo(2, -13); ctx.lineTo(-8, 2); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    ctx.strokeStyle = '#c4d2e4';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 9, cy + 9); ctx.lineTo(cx - 9, cy + 17);
    ctx.moveTo(cx + 9, cy + 9); ctx.lineTo(cx + 9, cy + 17);
    ctx.stroke();
    ctx.fillStyle = th.rim;
    rr(ctx, cx - 22, cy + 15, 44, 5, 2.5);
    ctx.fill();
    ctx.save();
    ctx.shadowColor = th.glow; ctx.shadowBlur = 8; ctx.fillStyle = th.glow;
    ctx.beginPath(); ctx.arc(cx - 22, cy - 20, 3.4, 0, TAU); ctx.fill();
    ctx.restore();
  }

  function drawWind(ctx, cx, cy, anim) {
    const th = activeTheme || THEMES.kepler;
    shadow(ctx, cx, cy + 21, 19, 5, 0.36);
    // Langsame Drehung (etwa eine Umdrehung in 10 Sekunden), je Windrad versetzt.
    // Ohne Anschluss steht das Rad still.
    const angle = anim ? (anim.on ? (anim.now / 1000) * 0.6 + (anim.seed || 0) * 1.3 : 0.5 + (anim.seed || 0) * 1.3) : 0.45;
    ctx.fillStyle = th.rim;
    rr(ctx, cx - 17, cy + 14, 34, 7, 3);
    ctx.fill();
    const tg = ctx.createLinearGradient(cx - 4, cy, cx + 4, cy);
    tg.addColorStop(0, th.blade1); tg.addColorStop(1, th.blade2);
    ctx.fillStyle = tg;
    ctx.beginPath(); ctx.moveTo(cx - 2.2, cy + 16); ctx.lineTo(cx - 1.4, cy - 9); ctx.lineTo(cx + 1.4, cy - 9); ctx.lineTo(cx + 2.2, cy + 16); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(20, 34, 52, 0.5)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.save();
    ctx.translate(cx, cy - 10);
    for (let i = 0; i < 3; i += 1) {
      ctx.save();
      ctx.rotate(i * (TAU / 3) + 0.45 + angle);
      ctx.fillStyle = i === 0 ? th.blade1 : th.blade2;
      ctx.beginPath(); ctx.moveTo(0, -2); ctx.quadraticCurveTo(5, -10, 2.2, -17); ctx.quadraticCurveTo(-1.6, -10, -2.4, -2); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(35, 52, 76, 0.45)'; ctx.lineWidth = 0.9; ctx.stroke();
      ctx.restore();
    }
    ctx.shadowColor = th.glow; ctx.shadowBlur = 7;
    ctx.fillStyle = th.accent; ctx.beginPath(); ctx.arc(0, 0, 3.4, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = hexToRgba(th.blade1, 0.6); ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.arc(cx, cy - 10, 9, -2.4, -1.3); ctx.stroke();
  }

  function drawFence(ctx, cx, cy) {
    const th = activeTheme || THEMES.kepler;
    shadow(ctx, cx, cy + 18, 27, 5, 0.34);
    ctx.strokeStyle = th.postDark; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 26, cy + 2); ctx.lineTo(cx + 26, cy + 2); ctx.moveTo(cx - 26, cy + 10); ctx.lineTo(cx + 26, cy + 10); ctx.stroke();
    ctx.strokeStyle = hexToRgba(th.postLight, 0.55); ctx.lineWidth = 1.0;
    ctx.beginPath(); ctx.moveTo(cx - 25, cy + 1); ctx.lineTo(cx + 25, cy + 1); ctx.stroke();
    const posts = [-20, 0, 20];
    for (let i = 0; i < posts.length; i += 1) {
      const px = cx + posts[i];
      const pg = ctx.createLinearGradient(px - 3, 0, px + 3, 0);
      pg.addColorStop(0, th.postLight); pg.addColorStop(1, th.postDark);
      ctx.fillStyle = pg;
      ctx.beginPath(); ctx.moveTo(px - 3.2, cy + 17); ctx.lineTo(px - 3.2, cy - 7); ctx.lineTo(px, cy - 12); ctx.lineTo(px + 3.2, cy - 7); ctx.lineTo(px + 3.2, cy + 17); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(40, 26, 12, 0.55)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = i === 1 ? th.glow : th.accent;
      ctx.beginPath(); ctx.arc(px, cy - 8, 1.7, 0, TAU); ctx.fill();
    }
    ctx.strokeStyle = hexToRgba(th.accent, 0.55); ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(cx - 20, cy + 14); ctx.lineTo(cx - 10, cy + 2); ctx.moveTo(cx, cy + 15); ctx.lineTo(cx + 10, cy + 2); ctx.stroke();
  }

  function drawMine(ctx, cx, cy, anim) {
    shadow(ctx, cx, cy + 20, 27, 6, 0.4);
    const g = ctx.createLinearGradient(cx - 20, cy - 14, cx + 20, cy + 18);
    g.addColorStop(0, '#7d879e'); g.addColorStop(1, '#343d52');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(cx - 26, cy + 16); ctx.lineTo(cx - 17, cy + 0); ctx.lineTo(cx - 8, cy - 6); ctx.lineTo(cx + 1, cy - 16); ctx.lineTo(cx + 12, cy - 8); ctx.lineTo(cx + 21, cy + 1); ctx.lineTo(cx + 26, cy + 16); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(18, 23, 36, 0.6)'; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.13)';
    ctx.beginPath(); ctx.moveTo(cx + 1, cy - 16); ctx.lineTo(cx + 12, cy - 8); ctx.lineTo(cx + 5, cy + 0); ctx.closePath(); ctx.fill();
    // Stollen mit Holzbalken
    ctx.fillStyle = '#0f1420';
    rr(ctx, cx - 10, cy - 1, 20, 18, 7); ctx.fill();
    ctx.strokeStyle = '#c99256'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 12, cy + 16); ctx.lineTo(cx - 12, cy - 1); ctx.lineTo(cx - 6, cy - 7); ctx.moveTo(cx + 12, cy + 16); ctx.lineTo(cx + 12, cy - 1); ctx.lineTo(cx + 6, cy - 7); ctx.stroke();
    ctx.fillStyle = 'rgba(255, 190, 100, 0.85)';
    ctx.beginPath(); ctx.arc(cx, cy + 7, 2.2, 0, TAU); ctx.fill();
    // Erzbrocken
    const ores = [[-20, cy + 12, 2.8], [-17, cy + 7, 1.8], [20, cy + 12, 2.4], [17, cy + 15, 1.6]];
    ctx.fillStyle = '#f2b56b';
    for (let i = 0; i < ores.length; i += 1) { ctx.beginPath(); ctx.arc(ores[i][0], ores[i][1], ores[i][2], 0, TAU); ctx.fill(); }
    // Ab und zu glimmt es warm aus dem Stollen.
    const pulse = anim && anim.on ? glowPulse(anim.now, anim.seed, 9, 2.4) : 0;
    if (pulse > 0.015) {
      ctx.save();
      const gr = ctx.createRadialGradient(cx, cy + 8, 1, cx, cy + 8, 17);
      gr.addColorStop(0, 'rgba(255, 200, 110, ' + (0.8 * pulse).toFixed(3) + ')');
      gr.addColorStop(0.45, 'rgba(255, 150, 60, ' + (0.34 * pulse).toFixed(3) + ')');
      gr.addColorStop(1, 'rgba(255, 140, 50, 0)');
      ctx.fillStyle = gr;
      ctx.beginPath(); ctx.arc(cx, cy + 8, 17, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255, 232, 180, ' + (0.75 * pulse).toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(cx, cy + 7, 2.2 + pulse * 0.9, 0, TAU); ctx.fill();
      ctx.restore();
    }
  }

  function drawSiliconMine(ctx, cx, cy, anim) {
    shadow(ctx, cx, cy + 20, 26, 6, 0.38);
    const steps = [[-24, cy + 4, 28, 13, '#59657f'], [-10, cy - 4, 28, 13, '#7b89a5'], [2, cy - 12, 24, 12, '#a4b2cc']];
    for (let i = 0; i < steps.length; i += 1) {
      const s = steps[i];
      const g = ctx.createLinearGradient(s[0], s[1], s[0] + s[2], s[1] + s[3]);
      g.addColorStop(0, s[4]); g.addColorStop(1, '#2f3850');
      ctx.fillStyle = g; rr(ctx, s[0], s[1], s[2], s[3], 3); ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.2)'; rr(ctx, s[0] + 2, s[1] + 1, s[2] - 4, 2, 1); ctx.fill();
    }
    // Siliziumkristalle
    function crystal(x, y, s, col) {
      ctx.save(); ctx.translate(x, y); ctx.fillStyle = col; ctx.strokeStyle = 'rgba(235, 245, 255, 0.8)'; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.moveTo(0, -s * 1.7); ctx.lineTo(s, -s * 0.2); ctx.lineTo(s * 0.55, s); ctx.lineTo(-s * 0.55, s); ctx.lineTo(-s, -s * 0.2); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.35)'; ctx.beginPath(); ctx.moveTo(0, -s * 1.7); ctx.lineTo(s * 0.25, -s * 0.1); ctx.lineTo(0, s * 0.6); ctx.lineTo(-s * 0.3, -s * 0.1); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    crystal(cx + 9, cy - 16, 5, '#c8d8ff'); crystal(cx + 17, cy - 10, 3.8, '#9fb5ff'); crystal(cx - 4, cy - 15, 4.2, '#e0ecff'); crystal(cx - 16, cy - 3, 3.6, '#b8c9f5');
    ctx.fillStyle = 'rgba(100, 230, 255, 0.9)'; ctx.beginPath(); ctx.arc(cx + 19, cy + 9, 1.8, 0, TAU); ctx.fill();
    // Die Kristalle glimmen selten kühl auf.
    const pulse = anim && anim.on ? glowPulse(anim.now, anim.seed, 11, 2.2) : 0;
    if (pulse > 0.015) {
      ctx.save();
      const gr = ctx.createRadialGradient(cx + 8, cy - 10, 1, cx + 8, cy - 10, 18);
      gr.addColorStop(0, 'rgba(200, 226, 255, ' + (0.6 * pulse).toFixed(3) + ')');
      gr.addColorStop(0.5, 'rgba(120, 190, 255, ' + (0.28 * pulse).toFixed(3) + ')');
      gr.addColorStop(1, 'rgba(120, 190, 255, 0)');
      ctx.fillStyle = gr;
      ctx.beginPath(); ctx.arc(cx + 8, cy - 10, 18, 0, TAU); ctx.fill();
      ctx.restore();
    }
  }

  function drawIceDrill(ctx, cx, cy, anim) {
    shadow(ctx, cx, cy + 20, 24, 6, 0.34);
    // Bohrturm
    ctx.strokeStyle = '#dfeaf5'; ctx.lineWidth = 2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 13, cy + 16); ctx.lineTo(cx, cy - 21); ctx.lineTo(cx + 13, cy + 16); ctx.stroke();
    ctx.strokeStyle = 'rgba(190, 225, 250, 0.75)'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(cx - 8, cy + 3); ctx.lineTo(cx + 8, cy + 3); ctx.moveTo(cx - 4, cy - 7); ctx.lineTo(cx + 4, cy - 7); ctx.moveTo(cx - 11, cy + 9); ctx.lineTo(cx + 11, cy - 3); ctx.moveTo(cx + 11, cy + 9); ctx.lineTo(cx - 11, cy - 3); ctx.stroke();
    // Bohrstange
    ctx.strokeStyle = '#63c7ff'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(cx, cy - 21); ctx.lineTo(cx, cy + 9); ctx.stroke();
    ctx.fillStyle = '#bfefff'; ctx.beginPath(); ctx.moveTo(cx - 4, cy + 8); ctx.lineTo(cx + 4, cy + 8); ctx.lineTo(cx, cy + 18); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#4e7fa0'; rr(ctx, cx - 18, cy + 14, 36, 6, 3); ctx.fill();
    // Eisblöcke
    ctx.fillStyle = 'rgba(178, 236, 255, 0.9)'; rr(ctx, cx - 25, cy + 6, 9, 9, 2); ctx.fill(); rr(ctx, cx + 16, cy + 7, 9, 8, 2); ctx.fill(); rr(ctx, cx - 22, cy + 12, 12, 6, 2); ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)'; rr(ctx, cx - 23, cy + 7, 5, 2, 1); ctx.fill(); rr(ctx, cx + 18, cy + 8, 5, 2, 1); ctx.fill();
    ctx.save(); ctx.shadowColor = '#7fe0ff'; ctx.shadowBlur = 6; ctx.fillStyle = '#aeeeff'; ctx.beginPath(); ctx.arc(cx, cy - 21, 2, 0, TAU); ctx.fill(); ctx.restore();
    // Das Bohrerlicht blitzt ab und zu kühl auf.
    const pulse = anim && anim.on ? glowPulse(anim.now, anim.seed, 8.5, 2) : 0;
    if (pulse > 0.015) {
      ctx.save();
      const gr = ctx.createRadialGradient(cx, cy - 19, 1, cx, cy - 19, 15);
      gr.addColorStop(0, 'rgba(190, 240, 255, ' + (0.75 * pulse).toFixed(3) + ')');
      gr.addColorStop(0.45, 'rgba(110, 210, 255, ' + (0.3 * pulse).toFixed(3) + ')');
      gr.addColorStop(1, 'rgba(110, 210, 255, 0)');
      ctx.fillStyle = gr;
      ctx.beginPath(); ctx.arc(cx, cy - 19, 15, 0, TAU); ctx.fill();
      ctx.restore();
    }
  }

  function drawSmelter(ctx, cx, cy) {
    shadow(ctx, cx, cy + 21, 25, 6, 0.42);
    // Schornstein
    ctx.fillStyle = '#4b4f5e'; rr(ctx, cx - 12, cy - 23, 9, 20, 2); ctx.fill();
    ctx.fillStyle = '#767d90'; rr(ctx, cx - 13.5, cy - 24, 12, 3.5, 1.5); ctx.fill();
    // Ofen
    const g = ctx.createLinearGradient(cx - 18, cy - 4, cx + 18, cy + 18);
    g.addColorStop(0, '#8a5a4b'); g.addColorStop(1, '#3a2b31');
    ctx.fillStyle = g; rr(ctx, cx - 18, cy - 5, 36, 22, 5); ctx.fill();
    ctx.strokeStyle = 'rgba(24, 16, 20, 0.7)'; ctx.lineWidth = 1.2; rr(ctx, cx - 18, cy - 5, 36, 22, 5); ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 190, 140, 0.2)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx - 17, cy + 3); ctx.lineTo(cx + 17, cy + 3); ctx.moveTo(cx - 17, cy + 9); ctx.lineTo(cx + 17, cy + 9); ctx.stroke();
    // Glühende Öffnung
    ctx.save(); ctx.shadowColor = '#ff8a3d'; ctx.shadowBlur = 12;
    const fg = ctx.createLinearGradient(cx - 8, cy + 3, cx + 8, cy + 12); fg.addColorStop(0, '#ffe17a'); fg.addColorStop(1, '#ff6b2c');
    ctx.fillStyle = fg; rr(ctx, cx - 8, cy + 4, 16, 9, 3.5); ctx.fill(); ctx.restore();
    ctx.fillStyle = 'rgba(40, 18, 10, 0.55)'; rr(ctx, cx - 8, cy + 4, 16, 2.2, 1.1); ctx.fill();
    // Funken und Rauch
    ctx.fillStyle = 'rgba(255, 190, 110, 0.85)'; ctx.beginPath(); ctx.arc(cx - 7.5, cy - 27, 1.7, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(190, 196, 210, 0.35)'; ctx.beginPath(); ctx.arc(cx - 9, cy - 31, 3, 0, TAU); ctx.arc(cx - 2, cy - 34, 4, 0, TAU); ctx.fill();
    // Metallbarren
    ctx.fillStyle = '#f2b56b'; rr(ctx, cx + 8, cy + 12, 12, 5, 1.5); ctx.fill(); ctx.fillStyle = '#ffd694'; rr(ctx, cx + 9, cy + 12, 8, 1.5, 0.7); ctx.fill();
  }

  function drawFab(ctx, cx, cy) {
    shadow(ctx, cx, cy + 21, 26, 6, 0.38);
    const g = ctx.createLinearGradient(cx - 22, cy - 8, cx + 22, cy + 18);
    g.addColorStop(0, '#d7d5f5'); g.addColorStop(1, '#5b5f8a');
    ctx.fillStyle = g; rr(ctx, cx - 22, cy - 8, 44, 26, 6); ctx.fill();
    ctx.strokeStyle = 'rgba(28, 30, 58, 0.65)'; ctx.lineWidth = 1.2; rr(ctx, cx - 22, cy - 8, 44, 26, 6); ctx.stroke();
    // Dachtechnik
    ctx.fillStyle = '#4a4e74'; rr(ctx, cx - 16, cy - 15, 14, 8, 2.5); ctx.fill();
    ctx.fillStyle = '#9fa6d9'; rr(ctx, cx - 13, cy - 13, 8, 1.8, 0.9); ctx.fill();
    ctx.fillStyle = '#c7b8ff'; ctx.beginPath(); ctx.arc(cx + 12, cy - 11, 3, 0, TAU); ctx.fill();
    // Wafer
    ctx.save();
    ctx.shadowColor = '#a688ff'; ctx.shadowBlur = 9;
    const wg = ctx.createRadialGradient(cx - 8, cy + 4, 1, cx - 6, cy + 8, 10); wg.addColorStop(0, '#f0e9ff'); wg.addColorStop(0.45, '#9a7cf0'); wg.addColorStop(1, '#3b2f7a');
    ctx.fillStyle = wg; ctx.beginPath(); ctx.arc(cx - 6, cy + 7, 9, 0, TAU); ctx.fill(); ctx.restore();
    ctx.strokeStyle = 'rgba(240, 236, 255, 0.7)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(cx - 6, cy + 7, 5.6, 0, TAU); ctx.moveTo(cx - 15, cy + 7); ctx.lineTo(cx + 3, cy + 7); ctx.moveTo(cx - 6, cy - 2); ctx.lineTo(cx - 6, cy + 16); ctx.stroke();
    // Schaltkreislinien
    ctx.strokeStyle = '#8de28d'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx + 7, cy + 5); ctx.lineTo(cx + 11, cy + 5); ctx.lineTo(cx + 14, cy + 2); ctx.lineTo(cx + 18, cy + 2); ctx.moveTo(cx + 7, cy + 11); ctx.lineTo(cx + 12, cy + 11); ctx.lineTo(cx + 15, cy + 14); ctx.lineTo(cx + 18, cy + 14); ctx.stroke();
    ctx.fillStyle = '#b9ffcb'; ctx.beginPath(); ctx.arc(cx + 18, cy + 2, 1.6, 0, TAU); ctx.arc(cx + 18, cy + 14, 1.6, 0, TAU); ctx.fill();
  }

  function drawWaterPlant(ctx, cx, cy) {
    shadow(ctx, cx, cy + 21, 26, 6, 0.4);
    ctx.fillStyle = '#1c3447'; rr(ctx, cx - 24, cy + 13, 48, 8, 3); ctx.fill();
    // Rohr
    ctx.strokeStyle = '#6fb9e8'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 15, cy + 2); ctx.lineTo(cx - 24, cy + 2); ctx.lineTo(cx - 24, cy - 8); ctx.stroke();
    // Tank
    const g = ctx.createLinearGradient(cx - 15, cy - 17, cx + 15, cy + 15);
    g.addColorStop(0, '#c3edff'); g.addColorStop(0.4, '#57aee0'); g.addColorStop(1, '#1c4a70');
    ctx.fillStyle = g; rr(ctx, cx - 15, cy - 16, 30, 31, 10); ctx.fill();
    ctx.strokeStyle = 'rgba(205, 240, 255, 0.75)'; ctx.lineWidth = 1.3; rr(ctx, cx - 15, cy - 16, 30, 31, 10); ctx.stroke();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.24)'; rr(ctx, cx - 11.5, cy - 12, 4.5, 13, 2.2); ctx.fill();
    // Wassertropfen
    ctx.save(); ctx.shadowColor = '#8fe0ff'; ctx.shadowBlur = 7;
    ctx.fillStyle = '#f1fbff'; ctx.beginPath(); ctx.moveTo(cx, cy - 9); ctx.bezierCurveTo(cx + 4, cy - 3, cx + 7, cy + 1, cx + 7, cy + 4); ctx.arc(cx, cy + 4, 7, 0, Math.PI); ctx.bezierCurveTo(cx - 7, cy + 1, cx - 4, cy - 3, cx, cy - 9); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.fillStyle = 'rgba(50, 130, 180, 0.55)'; ctx.beginPath(); ctx.ellipse(cx - 2.4, cy + 5, 2.2, 2.8, 0.3, 0, TAU); ctx.fill();
    // Tropfen oben rechts
    ctx.fillStyle = '#9fe3ff'; ctx.beginPath(); ctx.arc(cx + 21, cy - 18, 2.4, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(160, 230, 255, 0.7)'; ctx.beginPath(); ctx.arc(cx + 24, cy - 8, 1.5, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(cx - 18, cy + 17, 1.6, 0, TAU); ctx.fill();
  }

  function drawTreatment(ctx, cx, cy) {
    shadow(ctx, cx, cy + 21, 27, 6, 0.4);
    // Rundbecken
    ctx.fillStyle = '#2b4854'; ctx.beginPath(); ctx.ellipse(cx, cy + 9, 25, 13, 0, 0, TAU); ctx.fill();
    const wg = ctx.createRadialGradient(cx - 5, cy + 3, 2, cx, cy + 7, 22);
    wg.addColorStop(0, '#b9f4e6'); wg.addColorStop(0.55, '#4bb7a0'); wg.addColorStop(1, '#1b5c5c');
    ctx.fillStyle = wg; ctx.beginPath(); ctx.ellipse(cx, cy + 6, 21, 11, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(200, 250, 240, 0.55)'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.ellipse(cx, cy + 6, 21, 11, 0, 0, TAU); ctx.stroke();
    // Wasserwirbel
    ctx.strokeStyle = 'rgba(235, 255, 250, 0.65)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(cx, cy + 6, 11, 5.5, 0, 0.3, Math.PI * 1.5); ctx.stroke();
    ctx.fillStyle = 'rgba(235, 255, 250, 0.85)'; ctx.beginPath(); ctx.arc(cx + 2, cy + 6, 2.2, 0, TAU); ctx.fill();
    // Rohr und Beckenrand
    ctx.strokeStyle = '#83b9c9'; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx + 21, cy + 5); ctx.lineTo(cx + 27, cy + 5); ctx.lineTo(cx + 27, cy - 7); ctx.stroke();
    ctx.fillStyle = '#2f5361'; rr(ctx, cx - 22, cy + 15, 44, 6, 3); ctx.fill();
    // Recycling-Pfeile
    ctx.save(); ctx.strokeStyle = '#d9fff4'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx, cy - 11, 8, -2.5, -0.4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 8, cy - 11); ctx.lineTo(cx + 8, cy - 16); ctx.lineTo(cx + 3.5, cy - 13.5); ctx.closePath(); ctx.fillStyle = '#d9fff4'; ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy - 11, 8, 0.64, 2.74); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 8, cy - 11); ctx.lineTo(cx - 8, cy - 6); ctx.lineTo(cx - 3.5, cy - 8.5); ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.save(); ctx.shadowColor = '#6fe0c0'; ctx.shadowBlur = 7; ctx.fillStyle = '#aef7e2'; ctx.beginPath(); ctx.arc(cx + 22, cy + 16, 2.2, 0, TAU); ctx.fill(); ctx.restore();
  }

  function drawRecycler(ctx, cx, cy) {
    shadow(ctx, cx, cy + 21, 27, 6, 0.4);
    // Halle
    const g = ctx.createLinearGradient(cx - 22, cy - 10, cx + 22, cy + 17);
    g.addColorStop(0, '#3f6b55'); g.addColorStop(1, '#1f3d33');
    ctx.fillStyle = g; rr(ctx, cx - 22, cy - 10, 44, 27, 6); ctx.fill();
    ctx.strokeStyle = 'rgba(12, 34, 26, 0.7)'; ctx.lineWidth = 1.2; rr(ctx, cx - 22, cy - 10, 44, 27, 6); ctx.stroke();
    // Dach
    ctx.fillStyle = '#2c5a49'; rr(ctx, cx - 25, cy - 17, 50, 9, 4); ctx.fill();
    ctx.fillStyle = '#9fe8b4'; rr(ctx, cx - 16, cy - 14.5, 32, 4, 2); ctx.fill();
    // Tore
    ctx.fillStyle = '#183029'; rr(ctx, cx - 16, cy + 2, 13, 15, 3); ctx.fill(); rr(ctx, cx + 3, cy + 2, 13, 15, 3); ctx.fill();
    ctx.fillStyle = 'rgba(141, 226, 141, 0.35)'; rr(ctx, cx - 14, cy + 4, 9, 4, 1.5); ctx.fill(); rr(ctx, cx + 5, cy + 4, 9, 4, 1.5); ctx.fill();
    // Recycling-Pfeile über dem Dach
    ctx.save(); ctx.strokeStyle = '#d9ffe6'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx, cy - 25, 6.5, -2.5, -0.4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 6.5, cy - 25); ctx.lineTo(cx + 6.5, cy - 29.5); ctx.lineTo(cx + 2.5, cy - 27.2); ctx.closePath(); ctx.fillStyle = '#d9ffe6'; ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy - 25, 6.5, 0.64, 2.74); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 6.5, cy - 25); ctx.lineTo(cx - 6.5, cy - 20.5); ctx.lineTo(cx - 2.5, cy - 22.8); ctx.closePath(); ctx.fill();
    ctx.restore();
    // Grüne Kontrollleuchte
    ctx.save(); ctx.shadowColor = '#8de28d'; ctx.shadowBlur = 7; ctx.fillStyle = '#b9f7c6'; ctx.beginPath(); ctx.arc(cx + 19, cy + 14, 2.2, 0, TAU); ctx.fill(); ctx.restore();
  }

  function drawClinic(ctx, cx, cy) {
    shadow(ctx, cx, cy + 21, 26, 6, 0.38);
    const g = ctx.createLinearGradient(cx - 21, cy - 12, cx + 21, cy + 17);
    g.addColorStop(0, '#f4fbf9'); g.addColorStop(0.6, '#c5e2dc'); g.addColorStop(1, '#7da9a5');
    ctx.fillStyle = g; rr(ctx, cx - 21, cy - 10, 42, 27, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(24, 52, 52, 0.6)'; ctx.lineWidth = 1.2; rr(ctx, cx - 21, cy - 10, 42, 27, 7); ctx.stroke();
    // Dach mit kleinem Schild
    ctx.fillStyle = '#2f6f70'; rr(ctx, cx - 15, cy - 17, 30, 8, 3); ctx.fill();
    ctx.fillStyle = '#b9fff0'; rr(ctx, cx - 9, cy - 15, 18, 4, 2); ctx.fill();
    // Tür
    ctx.fillStyle = '#224852'; rr(ctx, cx - 16, cy + 4, 10, 13, 3); ctx.fill();
    ctx.fillStyle = 'rgba(140, 230, 225, 0.7)'; rr(ctx, cx - 14, cy + 6, 6, 5, 1.5); ctx.fill();
    // Leuchtendes Kreuz
    ctx.save();
    ctx.shadowColor = '#53e6c0'; ctx.shadowBlur = 10; ctx.fillStyle = '#1fb895';
    rr(ctx, cx + 1, cy - 5, 7, 19, 2.4); ctx.fill(); rr(ctx, cx - 5, cy + 1, 19, 7, 2.4); ctx.fill();
    ctx.restore();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)'; rr(ctx, cx + 2.6, cy - 3.4, 2.2, 7, 1); ctx.fill();
    // kleine Medizinflasche
    ctx.fillStyle = '#ff9f8a'; rr(ctx, cx + 12, cy + 11, 6, 6, 1.6); ctx.fill(); ctx.fillStyle = '#fff'; rr(ctx, cx + 13.4, cy + 9.6, 3.2, 2, 0.8); ctx.fill();
  }

  // Forschungslabor: Kuppel mit Teleskop und lilafarbenen Leuchten.
  function drawLab(ctx, cx, cy) {
    shadow(ctx, cx, cy + 21, 26, 6, 0.38);
    const g = ctx.createLinearGradient(cx - 21, cy - 16, cx + 21, cy + 17);
    g.addColorStop(0, '#efe9ff'); g.addColorStop(0.6, '#c4b6ee'); g.addColorStop(1, '#7d6bb0');
    ctx.fillStyle = g; rr(ctx, cx - 21, cy - 6, 42, 23, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(34, 24, 60, 0.6)'; ctx.lineWidth = 1.2; rr(ctx, cx - 21, cy - 6, 42, 23, 7); ctx.stroke();
    // Kuppel
    ctx.fillStyle = '#57458f'; ctx.beginPath(); ctx.arc(cx - 3, cy - 4, 15, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(180, 140, 255, 0.75)'; ctx.beginPath(); ctx.arc(cx - 3, cy - 4, 9.5, Math.PI, 0); ctx.closePath(); ctx.fill();
    // Teleskop
    ctx.save(); ctx.translate(cx + 14, cy - 12); ctx.rotate(-0.6);
    ctx.fillStyle = '#e8edf5'; rr(ctx, -3, -15, 6, 20, 3); ctx.fill();
    ctx.fillStyle = '#ffb454'; rr(ctx, -4, -17, 8, 4, 1.5); ctx.fill();
    ctx.fillStyle = '#3c2f66'; rr(ctx, -4, 2, 8, 4, 1.5); ctx.fill();
    ctx.restore();
    // Tür und Leuchte
    ctx.fillStyle = '#2d2350'; rr(ctx, cx - 18, cy + 4, 10, 13, 3); ctx.fill();
    ctx.fillStyle = 'rgba(180, 140, 255, 0.8)'; rr(ctx, cx - 16, cy + 6, 6, 5, 1.5); ctx.fill();
    ctx.save(); ctx.shadowColor = '#b48cff'; ctx.shadowBlur = 9; ctx.fillStyle = '#e0d2ff'; ctx.beginPath(); ctx.arc(cx + 18, cy + 15, 2.2, 0, TAU); ctx.fill(); ctx.restore();
  }

  // Tiefbrunnenpumpe (Planeten mit Atmosphäre, trockener Boden): holt Wasser aus der Tiefe.
  function drawWellPump(ctx, cx, cy, anim) {
    const th = activeTheme || THEMES.kepler;
    shadow(ctx, cx, cy + 20, 25, 6, 0.4);
    // Sockel
    ctx.fillStyle = th.rim;
    rr(ctx, cx - 22, cy + 12, 44, 9, 3.5);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    rr(ctx, cx - 20, cy + 13, 40, 1.6, 0.8);
    ctx.fill();
    // Brunnenloch und Steigrohr
    ctx.fillStyle = '#0c1520';
    ctx.beginPath();
    ctx.ellipse(cx - 12, cy + 11, 7, 3, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = th.accent;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 12, cy + 10);
    ctx.lineTo(cx - 12, cy - 6);
    ctx.quadraticCurveTo(cx - 12, cy - 14, cx - 2, cy - 14);
    ctx.lineTo(cx + 4, cy - 14);
    ctx.stroke();
    // Pumpenbock
    ctx.strokeStyle = th.accentDark;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 18, cy + 12);
    ctx.lineTo(cx - 2, cy - 22);
    ctx.lineTo(cx - 2, cy + 12);
    ctx.stroke();
    ctx.strokeStyle = th.accent;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx - 18, cy + 4);
    ctx.lineTo(cx - 2, cy - 4);
    ctx.moveTo(cx - 10, cy - 9);
    ctx.lineTo(cx + 6, cy - 9);
    ctx.stroke();
    // Wassertank
    const g = ctx.createLinearGradient(cx + 2, cy - 20, cx + 20, cy + 12);
    g.addColorStop(0, '#c3edff');
    g.addColorStop(0.45, th.accent);
    g.addColorStop(1, '#17405e');
    ctx.fillStyle = g;
    rr(ctx, cx + 2, cy - 19, 18, 31, 7);
    ctx.fill();
    ctx.strokeStyle = 'rgba(205, 240, 255, 0.75)';
    ctx.lineWidth = 1.2;
    rr(ctx, cx + 2, cy - 19, 18, 31, 7);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    rr(ctx, cx + 4.5, cy - 16, 3.2, 11, 1.6);
    ctx.fill();
    // Wassertropfen am Tank
    ctx.save();
    ctx.shadowColor = th.glow;
    ctx.shadowBlur = 7;
    ctx.fillStyle = '#f1fbff';
    ctx.beginPath();
    ctx.moveTo(cx + 11, cy - 9);
    ctx.bezierCurveTo(cx + 14, cy - 4, cx + 15.5, cy - 1.5, cx + 15.5, cy + 0.5);
    ctx.arc(cx + 11, cy + 0.5, 4.5, 0, Math.PI);
    ctx.bezierCurveTo(cx + 6.5, cy - 1.5, cx + 8, cy - 4, cx + 11, cy - 9);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    // Sanftes Statuslicht
    const pulse = anim && anim.on ? 0.55 + 0.45 * Math.sin((anim.now / 1000 + (anim.seed || 0) * 1.3) * 1.6) : 0.4;
    ctx.save();
    ctx.shadowColor = th.glow;
    ctx.shadowBlur = 8;
    ctx.fillStyle = th.glow;
    ctx.globalAlpha = 0.5 + 0.5 * pulse;
    ctx.beginPath();
    ctx.arc(cx + 20, cy - 22, 2, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  // Teichpumpe (grüner Planet): steht auf einem Teichfeld und pumpt Oberflächenwasser.
  function drawPondPump(ctx, cx, cy, anim) {
    const th = activeTheme || THEMES.kepler;
    // Wellen um die Pumpe
    ctx.save();
    ctx.strokeStyle = 'rgba(200, 240, 250, 0.55)';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 2; i += 1) {
      ctx.beginPath();
      ctx.ellipse(cx, cy + 14, 26 - i * 7, 7 - i * 2, 0, 0, TAU);
      ctx.stroke();
    }
    ctx.restore();
    shadow(ctx, cx, cy + 15, 20, 5, 0.3);
    // Schwimmplattform
    ctx.fillStyle = '#14324a';
    rr(ctx, cx - 22, cy + 8, 44, 9, 4);
    ctx.fill();
    ctx.fillStyle = 'rgba(150, 220, 240, 0.3)';
    rr(ctx, cx - 20, cy + 9, 40, 1.6, 0.8);
    ctx.fill();
    // Saugrohr ins Wasser
    ctx.strokeStyle = th.accent;
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 14, cy + 10);
    ctx.lineTo(cx - 14, cy + 17);
    ctx.stroke();
    // Pumpenhaus
    const g = ctx.createLinearGradient(cx - 16, cy - 14, cx + 16, cy + 10);
    g.addColorStop(0, th.wall1);
    g.addColorStop(0.55, th.wall2);
    g.addColorStop(1, th.wall3);
    ctx.fillStyle = g;
    rr(ctx, cx - 15, cy - 11, 30, 21, 6);
    ctx.fill();
    ctx.strokeStyle = 'rgba(16, 34, 48, 0.6)';
    ctx.lineWidth = 1.2;
    rr(ctx, cx - 15, cy - 11, 30, 21, 6);
    ctx.stroke();
    // Dach
    ctx.fillStyle = th.accentDark;
    rr(ctx, cx - 18, cy - 16, 36, 7, 3);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
    rr(ctx, cx - 15, cy - 15, 30, 1.6, 0.8);
    ctx.fill();
    // Auslaufrohr nach rechts
    ctx.strokeStyle = th.accent;
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx + 15, cy - 1);
    ctx.lineTo(cx + 24, cy - 1);
    ctx.lineTo(cx + 24, cy + 6);
    ctx.stroke();
    // Schaufelrad im Wasser (langsame Drehung)
    const spin = anim && anim.on ? (anim.now / 1000) * 0.9 : 0.6;
    ctx.save();
    ctx.translate(cx - 2, cy + 15);
    ctx.rotate(spin);
    ctx.strokeStyle = 'rgba(220, 248, 255, 0.82)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-6, 0);
    ctx.lineTo(6, 0);
    ctx.moveTo(0, -3.4);
    ctx.lineTo(0, 3.4);
    ctx.stroke();
    ctx.restore();
    // Tropfen am Auslauf und Statuslicht
    ctx.save();
    ctx.shadowColor = th.glow;
    ctx.shadowBlur = 6;
    ctx.fillStyle = '#eafaff';
    ctx.beginPath();
    ctx.arc(cx + 24, cy + 10, 2, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx - 20, cy + 12, 1.6, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  // Kleine Gelände-Details am Fuß jedes Gebäudes, passend zum Planeten.
  function drawPlanetDressing(ctx, cx, cy) {
    const th = activeTheme;
    if (!th) return;
    if (th.key === 'ice') {
      ctx.fillStyle = 'rgba(236, 248, 255, 0.88)';
      ctx.beginPath();
      ctx.ellipse(cx - 17, cy + 18.5, 10, 3.6, -0.12, 0, TAU);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx + 16, cy + 19.5, 8, 3.2, 0.1, 0, TAU);
      ctx.fill();
      ctx.fillStyle = 'rgba(190, 232, 255, 0.9)';
      ctx.beginPath();
      ctx.moveTo(cx - 24, cy + 15); ctx.lineTo(cx - 21, cy + 15); ctx.lineTo(cx - 22.5, cy + 21);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx + 22, cy + 15); ctx.lineTo(cx + 25, cy + 15); ctx.lineTo(cx + 23.5, cy + 20.5);
      ctx.closePath();
      ctx.fill();
    } else if (th.key === 'gaia') {
      const tufts = [[-23, 17], [21, 18], [-15, 20], [24, 12]];
      ctx.strokeStyle = '#3f8f55';
      ctx.lineWidth = 1.2;
      ctx.lineCap = 'round';
      for (let i = 0; i < tufts.length; i += 1) {
        const tx = cx + tufts[i][0], ty = cy + tufts[i][1];
        ctx.beginPath();
        ctx.moveTo(tx, ty); ctx.lineTo(tx - 2, ty - 4.5);
        ctx.moveTo(tx, ty); ctx.lineTo(tx + 1.2, ty - 5);
        ctx.moveTo(tx, ty); ctx.lineTo(tx + 3, ty - 3.2);
        ctx.stroke();
      }
      ctx.fillStyle = '#ffe08a';
      ctx.beginPath();
      ctx.arc(cx - 20, cy + 14.5, 1.5, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#ff9f8a';
      ctx.beginPath();
      ctx.arc(cx + 22.5, cy + 15.5, 1.4, 0, TAU);
      ctx.fill();
    } else if (th.key === 'volcano') {
      ctx.fillStyle = 'rgba(26, 18, 24, 0.75)';
      ctx.beginPath();
      ctx.ellipse(cx - 19, cy + 19, 8, 3, 0.2, 0, TAU);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx + 18, cy + 18.5, 7, 2.8, -0.15, 0, TAU);
      ctx.fill();
      ctx.save();
      ctx.shadowColor = '#ff8a3d';
      ctx.shadowBlur = 6;
      ctx.fillStyle = 'rgba(255, 150, 80, 0.85)';
      ctx.beginPath();
      ctx.arc(cx - 23, cy + 16, 1.4, 0, TAU);
      ctx.arc(cx + 23, cy + 15.5, 1.3, 0, TAU);
      ctx.fill();
      ctx.restore();
    } else {
      // Kepler: warmer Staubsaum am Boden
      ctx.fillStyle = 'rgba(255, 196, 130, 0.22)';
      ctx.beginPath();
      ctx.ellipse(cx - 15, cy + 19.5, 9, 2.8, 0.05, 0, TAU);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx + 16, cy + 19.8, 7, 2.4, -0.05, 0, TAU);
      ctx.fill();
    }
  }

  // Multiplayer: Kolonie eines anderen Spielers (Basis, Gebäude in Spielerfarbe).
  function drawForeignColony(ctx, other, now) {
    if (!other || !other.base) return;
    const items = (other.buildings || []).slice().sort(function (a, b) { return a.y - b.y || a.x - b.x; });
    for (let i = 0; i < items.length; i += 1) {
      const b = items[i];
      const cx = b.x * CELL + CELL / 2;
      const cy = b.y * CELL + CELL / 2;
      ctx.save();
      drawBuilding(ctx, b.type, cx, cy, { now: now, on: false, seed: b.x * 31 + b.y * 17 });
      ctx.restore();
    }
    const bx = other.base.x * CELL + CELL / 2;
    const by = other.base.y * CELL + CELL / 2;
    drawBase(ctx, bx, by, now);
    const color = other.color || '#ffffff';
    ctx.save();
    // Farbrahmen um die fremde Basis
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    rr(ctx, other.base.x * CELL + 4, other.base.y * CELL + 4, CELL - 8, CELL - 8, 8);
    ctx.stroke();
    // Namensschild über der Basis
    const label = String(other.name || '').slice(0, 16);
    if (label) {
      ctx.font = '800 9px ' + FONT;
      const w = ctx.measureText(label).width + 12;
      const lx = Math.max(2, Math.min(W - w - 2, bx - w / 2));
      const ly = Math.max(2, by - 52);
      ctx.fillStyle = 'rgba(8, 13, 22, 0.86)';
      rr(ctx, lx, ly, w, 14, 7);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      rr(ctx, lx, ly, w, 14, 7);
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, lx + w / 2, ly + 7.4);
    }
    ctx.restore();
  }

  function drawBuilding(ctx, type, cx, cy, anim) {
    if (type === 'home') drawHome(ctx, cx, cy, anim);
    else if (type === 'oxygen') drawOxygen(ctx, cx, cy);
    else if (type === 'greenhouse') drawGreenhouse(ctx, cx, cy);
    else if (type === 'solar') drawSolar(ctx, cx, cy);
    else if (type === 'wind') drawWind(ctx, cx, cy, anim);
    else if (type === 'fence') drawFence(ctx, cx, cy);
    else if (type === 'mine') drawMine(ctx, cx, cy, anim);
    else if (type === 'siliconMine') drawSiliconMine(ctx, cx, cy, anim);
    else if (type === 'iceDrill') drawIceDrill(ctx, cx, cy, anim);
    else if (type === 'smelter') drawSmelter(ctx, cx, cy);
    else if (type === 'fab') drawFab(ctx, cx, cy);
    else if (type === 'waterPlant') drawWaterPlant(ctx, cx, cy);
    else if (type === 'wellPump') drawWellPump(ctx, cx, cy, anim);
    else if (type === 'pondPump') drawPondPump(ctx, cx, cy, anim);
    else if (type === 'treatment') drawTreatment(ctx, cx, cy);
    else if (type === 'recycler') drawRecycler(ctx, cx, cy);
    else if (type === 'clinic') drawClinic(ctx, cx, cy);
    else if (type === 'lab') drawLab(ctx, cx, cy);
    if (type !== 'fence' && type !== 'pondPump') drawPlanetDressing(ctx, cx, cy);
  }

  // Anschlussfelder: Jedes Feld traegt Weg, Rohr und Kabel. Die Leitungen laufen von
  // Feldmitte zu Feldmitte und enden an Basis oder Gebaeuden.
  function drawNetworks(ctx, state) {
    if (!state.networks) return;
    const key = function (x, y) { return x + ',' + y; };
    const anchors = new Set();
    anchors.add(key(state.base.x, state.base.y));
    for (let i = 0; i < state.buildings.length; i += 1) anchors.add(key(state.buildings[i].x, state.buildings[i].y));

        const list = state.networks.link || [];
    const own = new Set();

    for (let i = 0; i < list.length; i += 1) own.add(key(list[i].x, list[i].y));
    const passesFor = function (off) {
      const passes = [];
      for (let i = 0; i < list.length; i += 1) {
        const t = list[i];
        const x0 = t.x * CELL + CELL / 2 + off[0];
        const y0 = t.y * CELL + CELL / 2 + off[1];
        if (own.has(key(t.x + 1, t.y))) passes.push([x0, y0, (t.x + 1) * CELL + CELL / 2 + off[0], y0]);
        if (own.has(key(t.x, t.y + 1))) passes.push([x0, y0, x0, (t.y + 1) * CELL + CELL / 2 + off[1]]);
        for (let d = 0; d < SIDES.length; d += 1) {
          const nx = t.x + SIDES[d][0], ny = t.y + SIDES[d][1];
          if (anchors.has(key(nx, ny))) passes.push([x0, y0, nx * CELL + CELL / 2, ny * CELL + CELL / 2]);
        }
      }
      // Gebäude direkt nebeneinander (und Gebäude direkt an der Rakete) sind
      // automatisch verbunden: Die Leitungen laufen über die gemeinsame Kante.
      // Zur Rakete in alle vier Richtungen, denn die Rakete steht nicht in der
      // Gebäudeliste und wird deshalb hier eigens behandelt.
      for (let i = 0; i < state.buildings.length; i += 1) {
        const b = state.buildings[i];
        for (let d = 0; d < SIDES.length; d += 1) {
          const nx = b.x + SIDES[d][0], ny = b.y + SIDES[d][1];
          if (!anchors.has(key(nx, ny))) continue;
          const otherIsBase = nx === state.base.x && ny === state.base.y;
          if (!otherIsBase && !(ny > b.y || (ny === b.y && nx > b.x))) continue;
          passes.push([
            b.x * CELL + CELL / 2 + off[0], b.y * CELL + CELL / 2 + off[1],
            nx * CELL + CELL / 2 + off[0], ny * CELL + CELL / 2 + off[1],
          ]);
        }
      }
      return passes;
    };

    if (!list.length && !state.buildings.some(function (b) { return SIDES.some(function (s) { return anchors.has(key(b.x + s[0], b.y + s[1])); }); })) return;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    function strokePasses(passes, color, width, dash) {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.setLineDash(dash || []);
      ctx.beginPath();
      for (let i = 0; i < passes.length; i += 1) {
        const p = passes[i];
        ctx.moveTo(p[0], p[1]);
        ctx.lineTo(p[2], p[3]);
      }
      ctx.stroke();
    }

    // Weg: breiter heller Belag mit gestrichelter Trittspur
    const pathOff = NET_OFFSETS.path, pipeOff = NET_OFFSETS.pipe, cableOff = NET_OFFSETS.cable;
    const pathPasses = passesFor(pathOff);
    strokePasses(pathPasses, 'rgba(10, 12, 18, 0.34)', 25);
    strokePasses(pathPasses, 'rgba(228, 214, 182, 0.22)', 21);
    strokePasses(pathPasses, 'rgba(255, 244, 214, 0.55)', 1.8, [4, 7]);
    for (let i = 0; i < list.length; i += 1) {
      const cx = list[i].x * CELL + CELL / 2, cy = list[i].y * CELL + CELL / 2;
      ctx.fillStyle = 'rgba(232, 216, 176, 0.16)';
      rr(ctx, cx - 10, cy - 10, 20, 20, 6);
      ctx.fill();
    }

    // Rohr: blaues Rohr mit dunkler Fassung und hellem Glanz
    const pipePasses = passesFor(pipeOff);
    strokePasses(pipePasses, 'rgba(4, 14, 24, 0.85)', 8.6);
    strokePasses(pipePasses, '#3a9fd8', 5.4);
    strokePasses(pipePasses, 'rgba(200, 240, 255, 0.6)', 1.3);
    for (let i = 0; i < list.length; i += 1) {
      const cx = list[i].x * CELL + CELL / 2 + pipeOff[0], cy = list[i].y * CELL + CELL / 2 + pipeOff[1];
      ctx.fillStyle = '#0c2233';
      ctx.beginPath(); ctx.arc(cx, cy, 5.6, 0, TAU); ctx.fill();
      ctx.fillStyle = '#63c7ff';
      ctx.beginPath(); ctx.arc(cx, cy, 3.4, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(225, 247, 255, 0.85)';
      ctx.beginPath(); ctx.arc(cx - 1, cy - 1.2, 1.1, 0, TAU); ctx.fill();
    }

    // Kabel: gelbes Kabel mit dunkler Isolierung
    const cablePasses = passesFor(cableOff);
    strokePasses(cablePasses, 'rgba(6, 10, 18, 0.9)', 6.2);
    strokePasses(cablePasses, '#ffd166', 2.6);
    for (let i = 0; i < list.length; i += 1) {
      const cx = list[i].x * CELL + CELL / 2 + cableOff[0], cy = list[i].y * CELL + CELL / 2 + cableOff[1];
      ctx.fillStyle = 'rgba(6, 10, 18, 0.92)';
      rr(ctx, cx - 4.4, cy - 4.4, 8.8, 8.8, 2.4);
      ctx.fill();
      ctx.fillStyle = '#ffd166';
      rr(ctx, cx - 1.8, cy - 1.8, 3.6, 3.6, 1);
      ctx.fill();
    }
    ctx.restore();
  }

  // Zaun: Zaunfelder schließen sich zu einer durchgehenden Linie zusammen
  // (auch über Ecken). Ein geschlossener Ring umgibt die ganze Kolonie.
  function drawFenceNetwork(ctx, state, connectList) {
    const list = (state.networks && state.networks.fence) || [];
    if (!list.length) return;
    const key = function (x, y) { return x + ',' + y; };
    const own = new Set();
    const full = connectList || list;
    for (let i = 0; i < full.length; i += 1) own.add(key(full[i].x, full[i].y));
    // Gebäude sind Teil der Mauer: Der Zaun wird bis zu einem angrenzenden Gebäude gezogen.
    const buildings = (state.buildings) || [];
    for (let i = 0; i < buildings.length; i += 1) own.add(key(buildings[i].x, buildings[i].y));
    const segs = [];
    for (let i = 0; i < list.length; i += 1) {
      const t = list[i];
      const x0 = t.x * CELL + CELL / 2, y0 = t.y * CELL + CELL / 2;
      for (let dx = -1; dx <= 1; dx += 1) {
        for (let dy = -1; dy <= 1; dy += 1) {
          if (dx === 0 && dy === 0) continue;
          if (dy < 0 || (dy === 0 && dx < 0)) continue;
          if (!own.has(key(t.x + dx, t.y + dy))) continue;
          segs.push([x0, y0, x0 + dx * CELL, y0 + dy * CELL]);
        }
      }
    }
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    function strokeSegs(color, width) {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      for (let i = 0; i < segs.length; i += 1) {
        const s = segs[i];
        ctx.moveTo(s[0], s[1]);
        ctx.lineTo(s[2], s[3]);
      }
      ctx.stroke();
    }
    // Schatten, Latten und helle Kante
    strokeSegs('rgba(8, 8, 12, 0.42)', 10);
    strokeSegs('#7c5429', 6.8);
    strokeSegs('#d59a52', 3.4);
    strokeSegs('rgba(255, 224, 170, 0.6)', 1.1);
    // Pfosten auf jedem Zaunfeld
    for (let i = 0; i < list.length; i += 1) {
      const cx = list[i].x * CELL + CELL / 2, cy = list[i].y * CELL + CELL / 2;
      ctx.fillStyle = 'rgba(6, 8, 14, 0.45)';
      ctx.beginPath();
      ctx.ellipse(cx + 1.5, cy + 10, 8, 3.6, 0, 0, TAU);
      ctx.fill();
      const pg = ctx.createLinearGradient(cx - 5, 0, cx + 5, 0);
      pg.addColorStop(0, '#f4bd6c');
      pg.addColorStop(1, '#8f5a24');
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.moveTo(cx - 5, cy + 11);
      ctx.lineTo(cx - 5, cy - 9);
      ctx.lineTo(cx, cy - 17);
      ctx.lineTo(cx + 5, cy - 9);
      ctx.lineTo(cx + 5, cy + 11);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(40, 26, 12, 0.6)';
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.fillStyle = '#ffdf9a';
      ctx.beginPath();
      ctx.arc(cx, cy - 11, 2.1, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  // Zeichnet nur die Zaunfelder, die auf einem Gebäude sitzen, samt Verbindungen
  // zu benachbarten Zaunfeldern. So wird ein Gebäude sichtbar Teil des Zauns.
  function drawFenceOnBuildings(ctx, state) {
    const all = (state.networks && state.networks.fence) || [];
    if (!all.length || !state.buildings.length) return;
    const bset = new Set();
    for (let i = 0; i < state.buildings.length; i += 1) bset.add(state.buildings[i].x + ',' + state.buildings[i].y);
    const onB = all.filter(function (t) { return bset.has(t.x + ',' + t.y); });
    if (!onB.length) return;
    drawFenceNetwork(ctx, { buildings: state.buildings, networks: { fence: onB } }, all);
  }

  // Hebt ein ausgewähltes Gebäude hervor und zeigt seine direkten Verbindungen
  // zu Nachbargebäuden, zur Basis oder zu Anschlussfeldern.
  function drawSelection(ctx, state, selected) {
    if (!selected) return;
    const key = function (x, y) { return x + ',' + y; };
    const tileSet = new Set();
    tileSet.add(key(state.base.x, state.base.y));
    for (let i = 0; i < state.buildings.length; i += 1) tileSet.add(key(state.buildings[i].x, state.buildings[i].y));
    const list = (state.networks && state.networks.link) || [];
    for (let i = 0; i < list.length; i += 1) tileSet.add(key(list[i].x, list[i].y));

    const px = selected.x * CELL, py = selected.y * CELL;
    const cx = px + CELL / 2, cy = py + CELL / 2;
    const accent = selected.connected ? (TOOL_COLORS[selected.type] || '#ffd27a') : '#ff8f8f';

    // Ring um das Gebäude
    ctx.save();
    ctx.strokeStyle = selected.connected ? '#fff3cf' : '#ffc2c2';
    ctx.lineWidth = 2.4;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 12;
    rr(ctx, px + 3, py + 3, CELL - 6, CELL - 6, 10);
    ctx.stroke();
    ctx.restore();

    // Verbindungspunkte an der gemeinsamen Kante zu verbundenen Nachbarn.
    // Nur bei angeschlossenem Gebäude; sonst bleibt nur der rote Ring.
    for (let d = 0; selected.connected && d < SIDES.length; d += 1) {
      const nx = selected.x + SIDES[d][0], ny = selected.y + SIDES[d][1];
      if (!tileSet.has(key(nx, ny))) continue;
      const mx = cx + SIDES[d][0] * CELL * 0.5, my = cy + SIDES[d][1] * CELL * 0.5;
      ctx.save();
      ctx.lineCap = 'round';
      // kurzer heller Balken über die Kante
      ctx.strokeStyle = 'rgba(8, 12, 20, 0.8)';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(mx - SIDES[d][0] * 10, my - SIDES[d][1] * 10);
      ctx.lineTo(mx + SIDES[d][0] * 10, my + SIDES[d][1] * 10);
      ctx.stroke();
      ctx.strokeStyle = '#ffe9b8';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(mx - SIDES[d][0] * 10, my - SIDES[d][1] * 10);
      ctx.lineTo(mx + SIDES[d][0] * 10, my + SIDES[d][1] * 10);
      ctx.stroke();
      // Knoten auf der Kante
      ctx.shadowColor = '#ffd27a';
      ctx.shadowBlur = 10;
      ctx.fillStyle = '#1b1308';
      ctx.beginPath();
      ctx.arc(mx, my, 6, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = '#ffd27a';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#ffe9b8';
      ctx.beginPath();
      ctx.arc(mx, my, 2.2, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
  }

  // Ruine: verblichene Bauform mit dunklem Schleier, Rissen und Schutt – so bleibt das
  // Gebäude erkennbar, sieht aber zerstört aus.
  function drawRuin(ctx, type, cx, cy) {
    ctx.save();
    ctx.globalAlpha = 0.45;
    try { ctx.filter = 'grayscale(0.9) brightness(0.62)'; } catch (e) { /* Filter nicht verfügbar */ }
    drawBuilding(ctx, type, cx, cy);
    ctx.restore();
    ctx.save();
    rr(ctx, cx - 25, cy - 23, 50, 46, 9);
    ctx.fillStyle = 'rgba(9, 12, 19, 0.46)';
    ctx.fill();
    const chunks = [[-13, 13, 7, 4, -0.3], [-2, 17, 9, 5, 0.2], [11, 15, 6, 4, 0.5], [4, 8, 5, 3, -0.4], [-9, 5, 4, 3, 0.6]];
    chunks.forEach((c, i) => {
      ctx.fillStyle = i % 2 ? 'rgba(96, 104, 120, 0.92)' : 'rgba(142, 148, 162, 0.88)';
      ctx.beginPath();
      ctx.ellipse(cx + c[0], cy + c[1], c[2], c[3], c[4], 0, TAU);
      ctx.fill();
    });
    ctx.strokeStyle = 'rgba(10, 14, 24, 0.68)';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 12, cy - 13); ctx.lineTo(cx - 4, cy - 6); ctx.lineTo(cx - 9, cy + 1); ctx.lineTo(cx - 1, cy + 6);
    ctx.moveTo(cx + 10, cy - 15); ctx.lineTo(cx + 5, cy - 7); ctx.lineTo(cx + 12, cy - 2);
    ctx.stroke();
    ctx.restore();
  }

  // Startanimation: Die Rakete sinkt auf die Basis und bleibt dort stehen.
  // Die Basis selbst wird erst nach der Landung gezeichnet (siehe render).
  function drawRocket(ctx) {
    // Seitenflossen
    ctx.fillStyle = '#c9d3e6';
    ctx.beginPath(); ctx.moveTo(-14, 6); ctx.lineTo(-28, 27); ctx.lineTo(-14, 21); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(14, 6); ctx.lineTo(28, 27); ctx.lineTo(14, 21); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(22, 32, 52, 0.55)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-14, 6); ctx.lineTo(-28, 27); ctx.lineTo(-14, 21); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(14, 6); ctx.lineTo(28, 27); ctx.lineTo(14, 21); ctx.stroke();
    // Körper
    const body = ctx.createLinearGradient(-17, 0, 17, 0);
    body.addColorStop(0, '#f8faff');
    body.addColorStop(0.5, '#dde5f4');
    body.addColorStop(1, '#9eafce');
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.moveTo(0, -37);
    ctx.bezierCurveTo(13, -27, 17, -10, 17, 8);
    ctx.lineTo(17, 24); ctx.lineTo(-17, 24); ctx.lineTo(-17, 8);
    ctx.bezierCurveTo(-17, -10, -13, -27, 0, -37);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(22, 32, 52, 0.6)'; ctx.lineWidth = 1.4; ctx.stroke();
    // Spitze
    ctx.fillStyle = '#ff9f4a';
    ctx.beginPath(); ctx.moveTo(0, -37); ctx.bezierCurveTo(9, -29, 12.5, -20, 13.5, -13); ctx.lineTo(-13.5, -13); ctx.bezierCurveTo(-12.5, -20, -9, -29, 0, -37); ctx.closePath(); ctx.fill();
    // Ring und Bullauge
    ctx.fillStyle = 'rgba(42, 60, 96, 0.6)'; ctx.fillRect(-17, 14, 34, 5);
    ctx.fillStyle = '#1d2b45'; ctx.beginPath(); ctx.arc(0, -2, 8.6, 0, TAU); ctx.fill();
    const glass = ctx.createRadialGradient(-2.6, -4.8, 1, 0, -2, 8.4);
    glass.addColorStop(0, '#e2f7ff'); glass.addColorStop(0.55, '#6fc3f2'); glass.addColorStop(1, '#2b6fa8');
    ctx.fillStyle = glass; ctx.beginPath(); ctx.arc(0, -2, 6.2, 0, TAU); ctx.fill();
    // Düse
    ctx.fillStyle = '#7d8aa5';
    ctx.beginPath(); ctx.moveTo(-12, 24); ctx.lineTo(12, 24); ctx.lineTo(9, 31.5); ctx.lineTo(-9, 31.5); ctx.closePath(); ctx.fill();
  }

  function drawLanding(ctx, landing, now) {
    const t = clamp((now - landing.start) / LANDING_MS, 0, 1);
    const cx = landing.x * CELL + CELL / 2;
    const cy = landing.y * CELL + CELL / 2;
    const drop = 0.7; // Anteil der Zeit für den Sinkflug
    const p = clamp(t / drop, 0, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    const startY = -170;
    const restY = cy + ROCKET_REST_Y;
    const ry = startY + (restY - startY) * ease;
    const q = clamp((t - drop) / (1 - drop), 0, 1); // nach dem Aufsetzen (Staub klingt ab)

    // Lichtschein und Staubwolken beim Aufsetzen
    if (q > 0) {
      const dust = easeOutCubic(clamp(q / 0.6, 0, 1));
      const dustAlpha = (1 - q) * 0.85;
      ctx.save();
      const glowR = 56 + dust * 46;
      const glow = ctx.createRadialGradient(cx, cy + 8, 4, cx, cy + 8, glowR);
      glow.addColorStop(0, hexToRgba('#ffcf8a', 0.5 * (1 - q)));
      glow.addColorStop(1, hexToRgba('#ffcf8a', 0));
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(cx, cy + 8, glowR, 0, TAU); ctx.fill();
      for (let i = 0; i < 8; i += 1) {
        const side = i % 2 === 0 ? -1 : 1;
        const k = (Math.floor(i / 2) + 1) / 4;
        const dx = cx + side * (14 + dust * (30 + k * 30));
        const dy = cy + 15 + (k - 0.5) * 10 - dust * (5 + k * 6);
        const r = (7 + k * 9) * (0.6 + dust * 0.8);
        ctx.fillStyle = hexToRgba('#e8d8c2', dustAlpha * (0.6 - k * 0.2));
        ctx.beginPath(); ctx.ellipse(dx, dy, r, r * 0.62, k * 3, 0, TAU); ctx.fill();
      }
      ctx.restore();
    }

    ctx.save();
    ctx.translate(cx, ry);

    // Antriebsflamme (flackert, nur im Sinkflug)
    if (p < 1) {
      const flick = 0.82 + Math.sin(now / 38) * 0.12 + Math.sin(now / 17) * 0.06;
      const len = (34 + 10 * ease) * flick;
      const flame = ctx.createLinearGradient(0, 26, 0, 26 + len);
      flame.addColorStop(0, 'rgba(255, 246, 200, 0.95)');
      flame.addColorStop(0.35, 'rgba(255, 178, 70, 0.9)');
      flame.addColorStop(1, 'rgba(255, 90, 40, 0)');
      ctx.fillStyle = flame;
      ctx.beginPath();
      ctx.moveTo(-11, 26);
      ctx.quadraticCurveTo(-15, 26 + len * 0.55, 0, 26 + len);
      ctx.quadraticCurveTo(15, 26 + len * 0.55, 11, 26);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255, 250, 225, 0.9)';
      ctx.beginPath();
      ctx.moveTo(-5, 26);
      ctx.quadraticCurveTo(-6, 26 + len * 0.35, 0, 26 + len * 0.62);
      ctx.quadraticCurveTo(6, 26 + len * 0.35, 5, 26);
      ctx.closePath(); ctx.fill();
    }
    drawRocket(ctx);
    ctx.restore();
  }

  function drawHover(ctx, hover, tool, valid) {
    const px = hover.x * CELL;
    const py = hover.y * CELL;
    const accent = tool ? (TOOL_COLORS[tool] || '#ffffff') : '#ffffff';

    ctx.save();
    rr(ctx, px + 2.5, py + 2.5, CELL - 5, CELL - 5, 9);
    if (tool) {
      ctx.fillStyle = valid ? hexToRgba(accent, 0.13) : 'rgba(255, 96, 96, 0.15)';
      ctx.strokeStyle = valid ? hexToRgba(accent, 0.95) : 'rgba(255, 118, 118, 0.95)';
    } else {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.055)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.52)';
    }
    ctx.fill();
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Eckwinkel für ein klares Raster-Gefühl
    ctx.strokeStyle = tool && !valid ? 'rgba(255, 160, 160, 0.95)' : 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    const inset = 7;
    const len = 7;
    const corners = [
      [px + inset, py + inset, 1, 1],
      [px + CELL - inset, py + inset, -1, 1],
      [px + inset, py + CELL - inset, 1, -1],
      [px + CELL - inset, py + CELL - inset, -1, -1],
    ];
    for (let i = 0; i < corners.length; i += 1) {
      const c = corners[i];
      ctx.beginPath();
      ctx.moveTo(c[0] + c[2] * len, c[1]);
      ctx.lineTo(c[0], c[1]);
      ctx.lineTo(c[0], c[1] + c[3] * len);
      ctx.stroke();
    }
    ctx.restore();

    if (tool && valid && !UTILITY_TOOLS[tool]) {
      ctx.save();
      ctx.globalAlpha = 0.64;
      const scale = 0.94;
      ctx.translate(px + CELL / 2, py + CELL / 2 + 5);
      ctx.scale(scale, scale);
      ctx.translate(-(px + CELL / 2), -(py + CELL / 2 + 5));
      drawBuilding(ctx, tool, px + CELL / 2, py + CELL / 2);
      ctx.restore();
    }
  }

  // ---------------------------------------------------------------------------
  // Renderer-Objekt
  // ---------------------------------------------------------------------------

  // ---------------------------------------------------------------------------
  // Umgebung (Tageszeit, Wetter), Rover und Partikel – nur Darstellung
  // ---------------------------------------------------------------------------

  const DAY_MS = 180000;
  const WEATHER_MS = 45000;

  // Tageszeit und Wetter laufen aus der Zeit und dem Spiel-Seed. Sie sind für alle
  // Spieler gleich und ändern keine Spielwerte.
  function environmentFor(state, now) {
    const seed = state && typeof state.seed === 'number' ? state.seed : 0;
    const offset = (seed % 997) * 131;
    const time = (((now + offset) % DAY_MS) + DAY_MS) % DAY_MS;
    const dayPhase = time / DAY_MS; // 0 = Mittag, 0.5 = Mitternacht
    const night = clamp((1 - Math.cos(dayPhase * TAU)) / 2, 0, 1);
    let dayPart = 'night';
    if (dayPhase >= 0.2 && dayPhase < 0.4) dayPart = 'morning';
    else if (dayPhase >= 0.4 && dayPhase < 0.62) dayPart = 'day';
    else if (dayPhase >= 0.62 && dayPhase < 0.8) dayPart = 'evening';
    const segment = Math.floor((now + offset) / WEATHER_MS);
    const roll = mulberry32((seed ^ Math.imul(segment + 1, 2654435761)) >>> 0)();
    const weather = roll < 0.55 ? 'clear' : roll < 0.8 ? 'dust' : 'rain';
    return { dayPart, weather, night };
  }

  function drawEnvironment(ctx, env, now) {
    // Nacht: kühler Schleier, die Karte bleibt gut lesbar.
    if (env.night > 0.02) {
      ctx.save();
      ctx.fillStyle = 'rgba(10,16,44,' + (env.night * 0.28).toFixed(3) + ')';
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
    if (env.weather === 'clear') return;
    const t = now / 1000;
    ctx.save();
    if (env.weather === 'dust') {
      ctx.fillStyle = 'rgba(214,170,110,' + (0.05 + env.night * 0.04).toFixed(3) + ')';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(255,224,170,0.35)';
      for (let i = 0; i < 46; i += 1) {
        const sx = (i * 137.5 + t * (14 + (i % 5) * 4)) % (W + 40) - 20;
        const sy = (i * 89.3 + Math.sin(t * 0.7 + i) * 14 + t * 6) % H;
        ctx.beginPath();
        ctx.arc(sx, sy, 1 + (i % 3) * 0.7, 0, TAU);
        ctx.fill();
      }
    } else {
      ctx.fillStyle = 'rgba(80,120,170,0.07)';
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(190,225,255,0.4)';
      ctx.lineWidth = 1.2;
      for (let i = 0; i < 64; i += 1) {
        const x = (i * 151.3 + t * 160) % (W + 30) - 15;
        const y = (i * 67.7 + t * 520) % (H + 30) - 15;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - 3, y + 11);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // Rover-Ausflug: Der Rover startet am Forschungslabor, fährt über freies Gelände
  // hinaus, erkundet einige Stellen und kehrt zum Labor zurück. Anschlussfelder
  // (Wege/Röhren), Gebäude, Zäune, Gewässer und fremde Felder werden gemieden.
  // Reine Darstellung ohne Einfluss auf Spielwerte.
  const ROVER_CYCLE_MS = 56000;
  const ROVER_TRIP_MS = 22000;
  const ROVER_DWELL_MS = 1100;
  const ROVER_CACHE = { key: '', plan: null };

  function roverCellKey(x, y) { return x + ',' + y; }
  function roverInBounds(x, y) { return x >= 0 && y >= 0 && x < MAP_COLS && y < MAP_ROWS; }

  // Kürzester Weg über freie Felder; Start (Labor) und Ziel dürfen bebaut sein.
  // Diagonale Züge sind nur erlaubt, wenn beide angrenzenden Felder frei sind.
  function roverPath(sx, sy, gx, gy, blocked) {
    if (!roverInBounds(sx, sy) || !roverInBounds(gx, gy)) return null;
    if (sx === gx && sy === gy) return [{ x: sx, y: sy }];
    const startKey = roverCellKey(sx, sy);
    const goalKey = roverCellKey(gx, gy);
    const prev = new Map([[startKey, '']]);
    const queue = [{ x: sx, y: sy }];
    const steps = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
    let head = 0;
    while (head < queue.length) {
      const cur = queue[head++];
      const curKey = roverCellKey(cur.x, cur.y);
      for (let i = 0; i < steps.length; i += 1) {
        const dx = steps[i][0], dy = steps[i][1];
        const nx = cur.x + dx, ny = cur.y + dy;
        if (!roverInBounds(nx, ny)) continue;
        const nextKey = roverCellKey(nx, ny);
        if (prev.has(nextKey)) continue;
        if (nextKey !== goalKey && blocked.has(nextKey)) continue;
        if (dx !== 0 && dy !== 0) {
          if (blocked.has(roverCellKey(cur.x + dx, cur.y)) || blocked.has(roverCellKey(cur.x, cur.y + dy))) continue;
        }
        prev.set(nextKey, curKey);
        if (nextKey === goalKey) {
          const out = [{ x: nx, y: ny }];
          let k = curKey;
          while (k && k !== startKey) {
            const parts = k.split(',');
            out.push({ x: Number(parts[0]), y: Number(parts[1]) });
            k = prev.get(k);
          }
          out.push({ x: sx, y: sy });
          out.reverse();
          return out;
        }
        queue.push({ x: nx, y: ny });
      }
    }
    return null;
  }

  function roverBlockedSet(state, logic) {
    const blocked = new Set();
    if (state.base) blocked.add(roverCellKey(state.base.x, state.base.y));
    const buildings = state.buildings || [];
    for (let i = 0; i < buildings.length; i += 1) blocked.add(roverCellKey(buildings[i].x, buildings[i].y));
    const links = (state.networks && state.networks.link) || [];
    for (let i = 0; i < links.length; i += 1) blocked.add(roverCellKey(links[i].x, links[i].y));
    const fences = (state.networks && state.networks.fence) || [];
    for (let i = 0; i < fences.length; i += 1) blocked.add(roverCellKey(fences[i].x, fences[i].y));
    for (let y = 0; y < MAP_ROWS; y += 1) {
      for (let x = 0; x < MAP_COLS; x += 1) {
        const tile = logic && typeof logic.tileAt === 'function' ? logic.tileAt(state, x, y) : null;
        if (tile && tile.kind === 'pond') blocked.add(roverCellKey(x, y));
        if (logic && typeof logic.isForeignTile === 'function' && logic.isForeignTile(state, x, y)) blocked.add(roverCellKey(x, y));
      }
    }
    return blocked;
  }

  function buildRoverPlan(state, lab, blocked, cycleIndex) {
    const seed = (state.seed || 0) ^ Math.imul(cycleIndex + 1, 2654435761) ^ Math.imul((lab.id || 0) + 1, 40503);
    const rng = mulberry32(seed >>> 0);
    const candidates = [];
    for (let y = 1; y < MAP_ROWS - 1; y += 1) {
      for (let x = 1; x < MAP_COLS - 1; x += 1) {
        const d = Math.abs(x - lab.x) + Math.abs(y - lab.y);
        if (d < 2 || d > 6) continue;
        if (blocked.has(roverCellKey(x, y))) continue;
        candidates.push({ x: x, y: y });
      }
    }
    for (let i = candidates.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = candidates[i]; candidates[i] = candidates[j]; candidates[j] = tmp;
    }
    const route = [{ x: lab.x, y: lab.y }];
    const stopIndices = [];
    const chosen = [];
    let cur = route[0];
    for (let i = 0; i < candidates.length && chosen.length < 3; i += 1) {
      const c = candidates[i];
      if (chosen.some(function (t) { return Math.abs(t.x - c.x) + Math.abs(t.y - c.y) < 3; })) continue;
      const path = roverPath(cur.x, cur.y, c.x, c.y, blocked);
      if (!path || path.length < 2) continue;
      for (let p = 1; p < path.length; p += 1) route.push(path[p]);
      stopIndices.push(route.length - 1);
      chosen.push(c);
      cur = c;
    }
    if (!chosen.length) return null;
    const back = roverPath(cur.x, cur.y, lab.x, lab.y, blocked);
    if (!back || back.length < 2) return null;
    for (let p = 1; p < back.length; p += 1) route.push(back[p]);
    const points = route.map(function (p) {
      return { x: p.x * CELL + CELL / 2, y: p.y * CELL + CELL / 2 };
    });
    const segs = [];
    let totalLen = 0;
    for (let i = 0; i < points.length - 1; i += 1) {
      const a = points[i], b = points[i + 1];
      const dx = b.x - a.x, dy = b.y - a.y;
      const len = Math.hypot(dx, dy);
      if (len < 0.01) continue;
      segs.push({ a: a, b: b, len: len, angle: Math.atan2(dy, dx), toIndex: i + 1, stopAfter: 0, start: 0, end: 0 });
      totalLen += len;
    }
    if (!segs.length || totalLen < 1) return null;
    const stops = new Set(stopIndices);
    const dwellTotal = stops.size * ROVER_DWELL_MS;
    const driveMs = Math.max(2500, ROVER_TRIP_MS - dwellTotal);
    let t = 0;
    for (let i = 0; i < segs.length; i += 1) {
      const seg = segs[i];
      const dur = driveMs * (seg.len / totalLen);
      seg.start = t;
      seg.end = t + dur;
      t = seg.end;
      if (stops.has(seg.toIndex) && i < segs.length - 1) {
        seg.stopAfter = ROVER_DWELL_MS;
        t += seg.stopAfter;
      }
    }
    return { lab: lab, segs: segs, stopIndices: stopIndices };
  }

  function sampleRoverPlan(plan, elapsed) {
    if (!plan || !plan.segs.length || elapsed < 0 || elapsed >= ROVER_TRIP_MS) return null;
    const segs = plan.segs;
    for (let i = 0; i < segs.length; i += 1) {
      const seg = segs[i];
      if (elapsed < seg.start) {
        const prev = segs[i - 1];
        if (!prev) return null;
        const still = clamp(elapsed - prev.end, 0, prev.stopAfter || 0);
        return { x: prev.b.x, y: prev.b.y, angle: prev.angle, scan: prev.stopAfter ? still / prev.stopAfter : 0 };
      }
      if (elapsed <= seg.end) {
        const f = seg.end > seg.start ? (elapsed - seg.start) / (seg.end - seg.start) : 1;
        return { x: seg.a.x + (seg.b.x - seg.a.x) * f, y: seg.a.y + (seg.b.y - seg.a.y) * f, angle: seg.angle, scan: 0 };
      }
    }
    return null;
  }

  function roverExcursion(state, logic, now) {
    if (!state || !state.base || !Array.isArray(state.buildings) || !logic || typeof logic.analyzeNetworks !== 'function') return null;
    const cycleIndex = Math.floor(now / ROVER_CYCLE_MS);
    const elapsed = now - cycleIndex * ROVER_CYCLE_MS;
    if (elapsed < 0 || elapsed >= ROVER_TRIP_MS) return null;
    let net;
    try { net = logic.analyzeNetworks(state); } catch (error) { return null; }
    const labs = [];
    for (let i = 0; i < state.buildings.length; i += 1) {
      const b = state.buildings[i];
      if (!b || b.type !== 'lab') continue;
      const st = net.status ? net.status[b.id] : null;
      if (st && st.operational) labs.push(b);
    }
    if (!labs.length) return null;
    // Bei mehreren Forschungslaboren wechselt der Rover je Ausflug das Labor.
    const lab = labs[Math.abs((state.seed || 0) + cycleIndex) % labs.length];
    const blocked = roverBlockedSet(state, logic);
    const links = (state.networks && state.networks.link) || [];
    const fences = (state.networks && state.networks.fence) || [];
    let key = cycleIndex + '|' + (state.seed || 0) + '|' + lab.id + ',' + lab.x + ',' + lab.y;
    key += '|' + state.buildings.map(function (b) { return b.x + ',' + b.y + ',' + b.type + ',' + (logic.isRuin && logic.isRuin(b) ? 'r' : 'o'); }).join(';');
    key += '|' + links.map(function (t) { return t.x + ',' + t.y; }).join(';');
    key += '|' + fences.map(function (t) { return t.x + ',' + t.y; }).join(';');
    key += '|' + (state.mp && Array.isArray(state.mp.blocked) ? state.mp.blocked.map(function (t) { return t.x + ',' + t.y; }).join(';') : '');
    if (ROVER_CACHE.key !== key) {
      ROVER_CACHE.key = key;
      ROVER_CACHE.plan = buildRoverPlan(state, lab, blocked, cycleIndex);
    }
    return sampleRoverPlan(ROVER_CACHE.plan, elapsed);
  }

  function drawRover(ctx, rover) {
    if (rover.scan > 0) {
      const ring = clamp(rover.scan, 0, 1);
      ctx.save();
      ctx.strokeStyle = 'rgba(95, 220, 255, ' + ((1 - ring) * 0.65).toFixed(3) + ')';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(rover.x, rover.y, 10 + ring * 15, 0, TAU);
      ctx.stroke();
      ctx.restore();
    }
    ctx.save();
    ctx.translate(rover.x, rover.y);
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath();
    ctx.ellipse(0, 6, 11, 4, 0, 0, TAU);
    ctx.fill();
    ctx.rotate(rover.angle);
    ctx.scale(1.35, 1.35);
    ctx.fillStyle = '#e8edf5';
    rr(ctx, -9, -6, 18, 10, 3);
    ctx.fill();
    ctx.fillStyle = '#ffb454';
    rr(ctx, -2, -9, 8, 5, 2);
    ctx.fill();
    ctx.fillStyle = '#1b2436';
    ctx.beginPath();
    ctx.arc(-5, 5, 3, 0, TAU);
    ctx.arc(5, 5, 3, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#5fdcff';
    ctx.beginPath();
    ctx.arc(8, -3, 1.6, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function createRenderer(canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D is not supported.');

    let dpr = 1;
    let terrainLayer = null;
    let terrainDirty = true;
    const particles = [];

    // Kartenausschnitt: zoom = Vergrößerung (1 = 100 %), panX/panY = linke obere
    // Ecke des sichtbaren Ausschnitts in Weltkoordinaten (0..W bzw. 0..H).
    let zoom = 1;
    let panX = HOME_PAN_X;
    let panY = HOME_PAN_Y;

    // Kleiner Funkenregen an einem Feld (z. B. nach dem Bau).
    function burst(tileX, tileY, color, count) {
      if (prefersReducedMotion() || typeof document === 'undefined') return;
      const cx = tileX * CELL + CELL / 2, cy = tileY * CELL + CELL / 2;
      const born = typeof performance !== 'undefined' ? performance.now() : Date.now();
      const total = count || 14;
      for (let i = 0; i < total; i += 1) {
        const a = Math.random() * TAU;
        const speed = 0.03 + Math.random() * 0.1;
        particles.push({
          x: cx, y: cy, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 0.06,
          born: born, life: 520 + Math.random() * 260, size: 2 + Math.random() * 2.4,
          color: color || '#ffd166', square: i % 2 === 0,
        });
      }
      if (particles.length > 240) particles.splice(0, particles.length - 240);
    }

    function celebrate() {
      const colors = ['#ffd166', '#5fdcff', '#8de28d', '#ff9f55', '#b48cff'];
      for (let i = 0; i < 6; i += 1) burst(2 + i * 2.2, 2 + (i % 3) * 3, colors[i % colors.length], 18);
    }

    function drawParticles(now) {
      if (!particles.length) return false;
      let alive = false;
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        const age = now - p.born;
        if (age < 0 || age >= p.life) { if (age >= p.life) particles.splice(i, 1); continue; }
        alive = true;
        const t = age / p.life;
        const x = p.x + p.vx * age, y = p.y + p.vy * age + 0.00018 * age * age;
        ctx.save();
        ctx.globalAlpha = (1 - t) * 0.9;
        ctx.fillStyle = p.color;
        if (p.square) ctx.fillRect(x - p.size / 2, y - p.size / 2, p.size, p.size);
        else { ctx.beginPath(); ctx.arc(x, y, p.size * 0.6, 0, TAU); ctx.fill(); }
        ctx.restore();
      }
      return alive;
    }

    function syncDpr() {
      // Auf großen Displays ist die Karte per CSS breiter als 960 px. Dann die Zeichenauflösung
      // mitwachsen lassen, damit die Karte auch im Vollbild scharf bleibt.
      const cssScale = canvas.clientWidth ? canvas.clientWidth / VIEW_W : 1;
      const next = clamp(Math.max(window.devicePixelRatio || 1, cssScale), 1, 2.5);
      const targetW = Math.round(VIEW_W * next);
      const targetH = Math.round(VIEW_H * next);
      if (next !== dpr || canvas.width !== targetW || canvas.height !== targetH) {
        dpr = next;
        canvas.width = targetW;
        canvas.height = targetH;
        terrainDirty = true;
      }
    }

    function buildTerrainLayer(state) {
      // Beim Hineinzoomen mit höherer Auflösung zeichnen, damit das Gelände scharf bleibt.
      // Die Auflösung ist gedeckelt, damit der Speicherbedarf nicht zu groß wird.
      const res = Math.min(dpr * zoom, TERRAIN_MAX_RES);
      const layer = document.createElement('canvas');
      layer.width = Math.round(W * res);
      layer.height = Math.round(H * res);
      const lctx = layer.getContext('2d');
      lctx.setTransform(res, 0, 0, res, 0, 0);
      drawTerrain(lctx, state);
      terrainLayer = layer;
      terrainDirty = false;
    }

    function invalidateTerrain() {
      terrainDirty = true;
    }

    /**
     * Zeichnet eine vollständige Szene.
     * view = { hover: {x,y}|null, selectedTool: string|null, hoverValid: boolean, now: number }
     * Gibt { fast, ambient } zurück: fast = Platzierungs- oder Startanimation läuft,
     * ambient = langsame Dauer-Animation (Windrad, Lichter) soll weiterlaufen.
     */
    function render(state, view) {
      if (!state) return { fast: false, ambient: false };
      activeTheme = themeForState(state);
      syncDpr();
      if (typeof document === 'undefined') return { fast: false, ambient: false };
      if (terrainDirty || !terrainLayer) buildTerrainLayer(state);
      const reducedMotion = prefersReducedMotion();

      const now = view && typeof view.now === 'number' ? view.now : (typeof performance !== 'undefined' ? performance.now() : 0);
      const hover = view ? view.hover : null;
      const selectedTool = view ? view.selectedTool : null;
      const hoverValid = Boolean(view && view.hoverValid);
      const selected = view ? view.selected : null;
      const env = environmentFor(state, now);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, VIEW_W, VIEW_H);
      // Weltkoordinaten auf den sichtbaren Ausschnitt abbilden (Zoom und Verschiebung).
      ctx.setTransform(dpr * zoom, 0, 0, dpr * zoom, -panX * dpr * zoom, -panY * dpr * zoom);
      ctx.drawImage(terrainLayer, 0, 0, W, H);

      // Multiplayer: zuerst die Kolonien anderer Spieler, dann die eigene darüber.
      const world = view ? view.world : null;
      const others = world && Array.isArray(world.others) ? world.others : [];
      for (let oi = 0; oi < others.length; oi += 1) {
        const other = others[oi];
        const pseudo = { base: other.base, buildings: other.buildings || [], networks: { link: other.links || [], fence: other.fences || [] } };
        if (!pseudo.base) continue;
        drawNetworks(ctx, pseudo);
        drawFenceNetwork(ctx, pseudo);
      }

      // Wege, Rohre und Kabel liegen unter Basis und Gebäuden, der Zaun darüber
      drawNetworks(ctx, state);
      drawFenceNetwork(ctx, state);

      for (let oi = 0; oi < others.length; oi += 1) drawForeignColony(ctx, others[oi], now);

      // Basis: erst nach der Landung sichtbar. Während der Landung ist nur die Landeplattform
      // zu sehen, danach steht die gelandete Rakete als Start-Basis auf dem Feld.
      const bx = state.base.x * CELL + CELL / 2;
      const by = state.base.y * CELL + CELL / 2;
      const landingView = view ? view.landing : null;
      const landingRunning = Boolean(landingView && (now - landingView.start) < LANDING_MS);
      if (landingRunning) {
        drawPad(ctx, bx, by);
      } else {
        drawBase(ctx, bx, by, now);
      }

      // Habitate, nach y sortiert, damit untere Häuser obenauf liegen
      const buildings = state.buildings.slice().sort(function (a, b) {
        return a.y - b.y || a.x - b.x;
      });

      let animating = false;
      let ambient = false; // sanfte Dauer-Animation (Windrad, Lichter, Minenglühen)
      const logic = root && root.Exo && root.Exo.logic;
      const net = logic && typeof logic.analyzeNetworks === 'function' ? logic.analyzeNetworks(state) : null;
      for (let i = 0; i < buildings.length; i += 1) {
        const b = buildings[i];
        const cx = b.x * CELL + CELL / 2;
        const cy = b.y * CELL + CELL / 2;
        const accent = TOOL_COLORS[b.type] || '#ffffff';

        let t = 1;
        if (b.builtAt > 0 && !reducedMotion) {
          t = clamp((now - b.builtAt) / POP_MS, 0, 1);
          if (t < 1) animating = true;
        }

        if (t < 1) {
          // Kurzer Impulsring um das neue Habitat
          const ringT = easeOutCubic(t);
          const inset = 9 - ringT * 6.5;
          ctx.save();
          ctx.strokeStyle = hexToRgba(accent, (1 - t) * 0.8);
          ctx.lineWidth = 2.2;
          rr(ctx, b.x * CELL + inset, b.y * CELL + inset, CELL - inset * 2, CELL - inset * 2, 8);
          ctx.stroke();
          ctx.restore();
        }

        const scale = t < 1 ? 0.55 + 0.45 * easeOutBack(t) : 1;
        const alpha = t < 1 ? 0.35 + 0.65 * clamp(t * 1.8, 0, 1) : 1;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(cx, cy + 5);
        ctx.scale(scale, scale);
        ctx.translate(-cx, -(cy + 5));
        const ruin = Boolean(logic && typeof logic.isRuin === 'function' && logic.isRuin(b));
        const st = net && net.status ? net.status[b.id] : null;
        const working = Boolean(st && st.operational);
        if (ruin) drawRuin(ctx, b.type, cx, cy);
        else drawBuilding(ctx, b.type, cx, cy, { now: now, on: working, seed: b.id });
        if (!ruin && working && AMBIENT_TYPES.indexOf(b.type) !== -1) ambient = true;
        ctx.restore();
      }

      // Zaunfelder auf Gebäuden: eigener Durchgang über den Gebäuden, damit die
      // Außenmauer am Gebäude sichtbar ist.
      drawFenceOnBuildings(ctx, state);

      // Rover: startet ab und zu am Forschungslabor und erkundet das Gelände
      // (nur Darstellung, ohne reduzierte Bewegung)
      const rover = reducedMotion ? null : roverExcursion(state, logic, now);
      if (rover) {
        drawRover(ctx, rover);
        ambient = true;
      }

      // Wetter und Tageszeit als leichter Schleier über der Karte
      drawEnvironment(ctx, env, now);
      if (!reducedMotion && (env.weather !== 'clear' || env.night > 0.02)) ambient = true;

      // Ausgewähltes Gebäude mit seinen Verbindungen hervorheben
      if (selected) drawSelection(ctx, state, selected);

      // Mausvorschau zuletzt, damit sie auch über belegten Feldern lesbar ist
      if (hover) drawHover(ctx, hover, selectedTool, hoverValid);

      // Startanimation: Landekapsel über allem anderen
      const landing = view ? view.landing : null;
      if (landing && !reducedMotion) {
        const lt = clamp((now - landing.start) / LANDING_MS, 0, 1);
        if (lt < 1) {
          drawLanding(ctx, landing, now);
          animating = true;
        }
      }

      // Partikel (Bau-Funken, Konfetti) über allem anderen
      if (drawParticles(now)) animating = true;

      // Sanfte Dauer-Animation läuft nur ohne reduzierte Bewegung.
      const ambientOn = ambient && !reducedMotion;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
      return { fast: animating, ambient: ambientOn, env: env };
    }

    // Bildschirmpunkt (CSS-Pixel im Kartenrahmen) in Weltkoordinaten umrechnen.
    function screenToWorld(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      const sx = ((clientX - rect.left) / rect.width) * VIEW_W;
      const sy = ((clientY - rect.top) / rect.height) * VIEW_H;
      return { x: panX + sx / zoom, y: panY + sy / zoom, sx: sx, sy: sy };
    }

    function getTileAtPoint(clientX, clientY) {
      const p = screenToWorld(clientX, clientY);
      if (!p) return null;
      const x = Math.floor(p.x / CELL);
      const y = Math.floor(p.y / CELL);
      if (x < 0 || y < 0 || x >= W / CELL || y >= H / CELL) return null;
      return { x, y };
    }

    function clampPan() {
      panX = clamp(panX, 0, Math.max(0, W - VIEW_W / zoom));
      panY = clamp(panY, 0, Math.max(0, H - VIEW_H / zoom));
    }

    // Zoom auf einen Wert setzen; der Punkt unter (anchorClientX, anchorClientY) bleibt stehen.
    // Ohne Ankerpunkt wird um die Kartenmitte gezoomt.
    function setZoom(nextZoom, anchorClientX, anchorClientY) {
      const z = clamp(Number(nextZoom) || 1, MIN_ZOOM, MAX_ZOOM);
      if (Math.abs(z - zoom) < 0.0001) return zoom;
      let ax = VIEW_W / 2, ay = VIEW_H / 2;
      if (typeof anchorClientX === 'number' && typeof anchorClientY === 'number') {
        const p = screenToWorld(anchorClientX, anchorClientY);
        if (p) { ax = p.sx; ay = p.sy; }
      }
      const wx = panX + ax / zoom;
      const wy = panY + ay / zoom;
      zoom = z;
      panX = wx - ax / zoom;
      panY = wy - ay / zoom;
      clampPan();
      terrainDirty = true;
      return zoom;
    }

    function zoomBy(factor, anchorClientX, anchorClientY) {
      return setZoom(zoom * (Number(factor) || 1), anchorClientX, anchorClientY);
    }

    // Verschiebung in Bildschirm-Pixeln (positiv = Inhalt nach rechts bzw. unten ziehen).
    // Geht auch bei 100 %, weil die Karte größer als der Ausschnitt ist.
    function panByScreen(dx, dy) {
      panX -= (Number(dx) || 0) / zoom;
      panY -= (Number(dy) || 0) / zoom;
      clampPan();
    }

    // Verschiebung um ganze Felder (1 = ein Feld nach rechts bzw. unten).
    function panByTiles(dx, dy) {
      panX += (Number(dx) || 0) * CELL;
      panY += (Number(dy) || 0) * CELL;
      clampPan();
    }

    // Ausschnitt so verschieben, dass ein Feld sichtbar wird (z. B. Tastatur-Cursor).
    function ensureTileVisible(tileX, tileY) {
      if (!Number.isInteger(tileX) || !Number.isInteger(tileY)) return false;
      const beforeX = panX, beforeY = panY;
      const visW = VIEW_W / zoom, visH = VIEW_H / zoom;
      const left = tileX * CELL, top = tileY * CELL;
      if (left < panX) panX = left;
      else if (left + CELL > panX + visW) panX = left + CELL - visW;
      if (top < panY) panY = top;
      else if (top + CELL > panY + visH) panY = top + CELL - visH;
      clampPan();
      return Math.abs(panX - beforeX) > 0.01 || Math.abs(panY - beforeY) > 0.01;
    }

    function resetView() {
      if (zoom === 1 && panX === HOME_PAN_X && panY === HOME_PAN_Y) return;
      zoom = 1;
      panX = HOME_PAN_X;
      panY = HOME_PAN_Y;
      terrainDirty = true;
    }

    function getView() {
      const maxPanX = Math.max(0, W - VIEW_W / zoom);
      const maxPanY = Math.max(0, H - VIEW_H / zoom);
      return {
        zoom: zoom, panX: panX, panY: panY, minZoom: MIN_ZOOM, maxZoom: MAX_ZOOM,
        canPanLeft: panX > 0.5, canPanRight: panX < maxPanX - 0.5,
        canPanUp: panY > 0.5, canPanDown: panY < maxPanY - 0.5,
        tile: CELL, cols: MAP_COLS, rows: MAP_ROWS,
      };
    }

    syncDpr();

    return {
      render,
      burst,
      celebrate,
      invalidateTerrain,
      getTileAtPoint,
      setZoom,
      zoomBy,
      panByScreen,
      panByTiles,
      ensureTileVisible,
      resetView,
      getView,
      width: W,
      height: H,
      visibleWidth: VIEW_W,
      visibleHeight: VIEW_H,
      cell: CELL,
    };
  }

  return {
    createRenderer,
    TOOL_COLORS,
    MAP_WIDTH: W,
    MAP_HEIGHT: H,
    CELL,
  };
});
