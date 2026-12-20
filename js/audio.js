/*
 * Exo-Manager – Klänge
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 * Alle Klänge werden mit der Web Audio API erzeugt. Keine Dateien, keine externen Quellen.
 * Ohne Unterstützung oder bei ausgeschaltetem Ton ist play() einfach still.
 */
(function (root) {
  'use strict';

  let ctx = null;
  let enabled = true;

  // Jeder Klang ist eine kleine Folge von Tönen: f = Frequenz in Hz, t = Start (s),
  // d = Dauer (s), type = Wellenform, g = Lautstärke, slide = Ziel-Frequenz.
  const SOUNDS = {
    click: [{ f: 520, t: 0, d: 0.05, type: 'triangle', g: 0.05 }],
    place: [
      { f: 392, t: 0, d: 0.09, type: 'triangle', g: 0.09 },
      { f: 523, t: 0.07, d: 0.12, type: 'triangle', g: 0.09 },
      { f: 784, t: 0.15, d: 0.16, type: 'sine', g: 0.07 },
    ],
    link: [
      { f: 330, t: 0, d: 0.06, type: 'square', g: 0.045 },
      { f: 440, t: 0.05, d: 0.08, type: 'triangle', g: 0.07 },
    ],
    error: [
      { f: 220, t: 0, d: 0.12, type: 'sawtooth', g: 0.06, slide: 150 },
      { f: 150, t: 0.1, d: 0.16, type: 'sawtooth', g: 0.05, slide: 110 },
    ],
    round: [
      { f: 440, t: 0, d: 0.1, type: 'sine', g: 0.07 },
      { f: 554, t: 0.09, d: 0.14, type: 'sine', g: 0.07 },
    ],
    event: [
      { f: 659, t: 0, d: 0.12, type: 'triangle', g: 0.08 },
      { f: 880, t: 0.11, d: 0.16, type: 'triangle', g: 0.08 },
      { f: 659, t: 0.26, d: 0.18, type: 'sine', g: 0.06 },
    ],
    achievement: [
      { f: 523, t: 0, d: 0.1, type: 'triangle', g: 0.08 },
      { f: 659, t: 0.09, d: 0.1, type: 'triangle', g: 0.08 },
      { f: 784, t: 0.18, d: 0.12, type: 'triangle', g: 0.08 },
      { f: 1047, t: 0.28, d: 0.22, type: 'sine', g: 0.07 },
    ],
    win: [
      { f: 523, t: 0, d: 0.14, type: 'triangle', g: 0.09 },
      { f: 659, t: 0.13, d: 0.14, type: 'triangle', g: 0.09 },
      { f: 784, t: 0.26, d: 0.14, type: 'triangle', g: 0.09 },
      { f: 1047, t: 0.39, d: 0.34, type: 'sine', g: 0.09 },
    ],
    lose: [
      { f: 392, t: 0, d: 0.2, type: 'sine', g: 0.08, slide: 330 },
      { f: 294, t: 0.2, d: 0.26, type: 'sine', g: 0.08, slide: 220 },
      { f: 196, t: 0.48, d: 0.4, type: 'sine', g: 0.08, slide: 147 },
    ],
  };

  function audioContext() {
    if (!enabled) return null;
    const AC = root.AudioContext || root.webkitAudioContext;
    if (!AC) return null;
    try {
      if (!ctx) ctx = new AC();
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') ctx.resume();
      return ctx;
    } catch (error) { return null; }
  }

  function play(name) {
    if (!enabled) return;
    const notes = SOUNDS[name];
    if (!notes) return;
    const c = audioContext();
    if (!c || typeof c.createOscillator !== 'function') return;
    const start = c.currentTime + 0.01;
    notes.forEach(function (note) {
      try {
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = note.type || 'sine';
        osc.frequency.setValueAtTime(note.f, start + note.t);
        if (note.slide) osc.frequency.exponentialRampToValueAtTime(Math.max(20, note.slide), start + note.t + note.d);
        gain.gain.setValueAtTime(0.0001, start + note.t);
        gain.gain.exponentialRampToValueAtTime(note.g || 0.06, start + note.t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + note.t + note.d);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(start + note.t);
        osc.stop(start + note.t + note.d + 0.03);
      } catch (error) { /* einzelner Ton bleibt still */ }
    });
  }

  function setEnabled(value) { enabled = Boolean(value); }
  function isEnabled() { return enabled; }

  root.Exo = root.Exo || {};
  root.Exo.audio = { play: play, setEnabled: setEnabled, isEnabled: isEnabled };
})(typeof globalThis !== 'undefined' ? globalThis : this);
