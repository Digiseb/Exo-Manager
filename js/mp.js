/*
 * Exo-Manager – Multiplayer-Client
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 * Spricht mit dem Spielserver (server.js) über /api/mp/*.
 * Ohne Server (z. B. auf GitHub Pages) meldet available() false.
 */
(function (root) {
  'use strict';

  const KEY_PLAYER = 'exo.mp.playerKey.v1';
  const KEY_SESSION = 'exo.mp.session.v1';
  let availableCache = null;

  function storage() {
    try { return root.localStorage || null; } catch (error) { return null; }
  }
  function randomHex(bytes) {
    const arr = new Uint8Array(bytes);
    const c = root.crypto;
    if (c && typeof c.getRandomValues === 'function') c.getRandomValues(arr);
    else { for (let i = 0; i < bytes; i += 1) arr[i] = Math.floor(Math.random() * 256); }
    return Array.prototype.map.call(arr, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
  }
  // Feste Kennung dieses Browsers für die Teilnahme an Multiplayer-Spielen.
  function playerKey() {
    const s = storage();
    let key = s ? s.getItem(KEY_PLAYER) : '';
    if (!key) {
      key = randomHex(12);
      if (s) s.setItem(KEY_PLAYER, key);
    }
    return key;
  }
  function getSession() {
    const s = storage();
    if (!s) return null;
    try {
      const raw = s.getItem(KEY_SESSION);
      const value = raw ? JSON.parse(raw) : null;
      return value && value.code && value.token ? value : null;
    } catch (error) { return null; }
  }
  function setSession(code, token) {
    const s = storage();
    if (s) s.setItem(KEY_SESSION, JSON.stringify({ code: code, token: token }));
  }
  function clearSession() {
    const s = storage();
    if (s) s.removeItem(KEY_SESSION);
  }
  // Sitzungslink: Raumcode und Token stehen im URL-Fragment (#mp=CODE:TOKEN).
  // Das Fragment wird nicht an den Server geschickt und landet nicht in Server-Logs.
  function parseSessionLink(hash) {
    const m = /^#mp=([A-Z2-9]{5}):([a-f0-9]{32})$/i.exec(String(hash || ''));
    if (!m) return null;
    return { code: m[1].toUpperCase(), token: m[2].toLowerCase() };
  }
  function sessionLink(code, token) {
    const origin = root.location ? (root.location.origin + root.location.pathname) : '';
    return origin + '#mp=' + encodeURIComponent(String(code || '').toUpperCase()) + ':' + encodeURIComponent(String(token || ''));
  }
  // Beim Laden einen Sitzungslink übernehmen und aus der Adresszeile entfernen.
  function captureSessionLink() {
    if (!root.location) return null;
    const parsed = parseSessionLink(root.location.hash);
    if (!parsed) return null;
    setSession(parsed.code, parsed.token);
    try {
      if (root.history && typeof root.history.replaceState === 'function') root.history.replaceState(null, '', root.location.pathname + root.location.search);
    } catch (error) { /* Adresszeile bleibt, falls der Browser es nicht erlaubt */ }
    return parsed;
  }

  async function request(path, options) {
    const opts = Object.assign({ method: 'GET', headers: { Accept: 'application/json' } }, options || {});
    if (opts.body !== undefined) {
      opts.headers = Object.assign({}, opts.headers, { 'Content-Type': 'application/json' });
      opts.body = JSON.stringify(opts.body);
    }
    let res;
    try { res = await fetch(path, opts); } catch (error) { return { ok: false, error: 'network' }; }
    let data = null;
    try { data = await res.json(); } catch (error) { data = null; }
    if (!res.ok) {
      if (data && typeof data === 'object') {
        data.ok = false;
        if (!data.error) data.error = 'http';
        return data;
      }
      return { ok: false, error: res.status === 404 ? 'notfound' : 'http' };
    }
    if (!data || typeof data !== 'object') return { ok: false, error: 'badresponse' };
    return data;
  }

  function roomPath(code, suffix) {
    return '/api/mp/rooms/' + encodeURIComponent(String(code || '').toUpperCase()) + '/' + suffix;
  }
  // Kennung der geladenen Mod-Daten; der Server lehnt Räume mit anderen Daten ab.
  function modSignature() {
    const logic = root.Exo && root.Exo.logic;
    return logic && typeof logic.modSignature === 'function' ? logic.modSignature() : '';
  }

  async function available() {
    if (availableCache !== null) return availableCache;
    const res = await request('/api/mp/ping');
    availableCache = Boolean(res && res.ok);
    return availableCache;
  }

  root.Exo = root.Exo || {};
  root.Exo.mp = {
    playerKey, getSession, setSession, clearSession, available, parseSessionLink, sessionLink, captureSessionLink,
    createRoom: function (name, planetId, maxPlayers, gameMode) {
      return request('/api/mp/rooms', { method: 'POST', body: { name: name, playerKey: playerKey(), planetId: planetId, maxPlayers: maxPlayers, gameMode: gameMode || 'standard', mods: modSignature() } });
    },
    joinRoom: function (code, name) {
      return request(roomPath(code, 'join'), { method: 'POST', body: { name: name, playerKey: playerKey(), mods: modSignature() } });
    },
    sync: function (code, token) {
      return request(roomPath(code, 'state'), { headers: { Accept: 'application/json', Authorization: 'Bearer ' + token } });
    },
    act: function (code, token, action) {
      return request(roomPath(code, 'action'), { method: 'POST', body: { token: token, action: action } });
    },
    start: function (code, token) {
      return request(roomPath(code, 'start'), { method: 'POST', body: { token: token } });
    },
    leave: function (code, token) {
      return request(roomPath(code, 'leave'), { method: 'POST', body: { token: token } });
    },
    // Live-Hinweis: Der Server schickt "change", sobald sich im Raum etwas ändert.
    // Das Token geht im Authorization-Header mit, nicht in der URL (Logs, Verlauf).
    // onState('live' | 'down') meldet, ob die Live-Verbindung gerade steht.
    // Ein kurzer Abbruch wird mit wachsendem Abstand erneut versucht (Backoff);
    // eine gesunde, lange Verbindung wird sofort wieder aufgebaut.
    subscribe: function (code, token, onChange, onState) {
      if (typeof fetch !== 'function' || typeof AbortController === 'undefined') return function () {};
      const MIN_DELAY = 1500, MAX_DELAY = 20000, HEALTHY_MS = 4000;
      let stopped = false;
      let ctrl = null;
      let retryTimer = 0;
      let quickFails = 0;
      let pauseUntil = 0;
      function report(state) {
        if (typeof onState !== 'function') return;
        try { onState(state); } catch (error) { /* Zuhörer ignorieren */ }
      }
      function schedule(delay) {
        if (stopped) return;
        if (retryTimer) clearTimeout(retryTimer);
        retryTimer = setTimeout(connect, Math.max(0, delay));
      }
      async function connect() {
        retryTimer = 0;
        if (stopped) return;
        const now = Date.now();
        if (now < pauseUntil) { report('down'); schedule(pauseUntil - now); return; }
        ctrl = new AbortController();
        const openedAt = Date.now();
        let opened = false;
        try {
          const res = await fetch(roomPath(code, 'events'), {
            method: 'GET',
            headers: { Accept: 'text/event-stream', Authorization: 'Bearer ' + token },
            cache: 'no-store',
            signal: ctrl.signal,
          });
          const type = res.headers ? String(res.headers.get('content-type') || '') : '';
          if (!res.ok || !res.body || typeof res.body.getReader !== 'function' || type.indexOf('text/event-stream') === -1 || stopped) throw new Error('stream');
          opened = true;
          report('live');
          const reader = res.body.getReader();
          const decoder = typeof TextDecoder !== 'undefined' ? new TextDecoder() : null;
          let buffer = '';
          while (!stopped) {
            const part = await reader.read();
            if (part.done) break;
            if (!decoder) continue;
            buffer += decoder.decode(part.value, { stream: true });
            let idx;
            while ((idx = buffer.indexOf('\n\n')) !== -1) {
              const block = buffer.slice(0, idx);
              buffer = buffer.slice(idx + 2);
              const data = block.split('\n').filter(function (line) { return line.indexOf('data:') === 0; })
                .map(function (line) { return line.slice(5).trim(); }).join('\n');
              if (data === 'change') {
                try { onChange(); } catch (error) { /* Zuhörer ignorieren */ }
              }
            }
          }
        } catch (error) { /* Verbindung weg oder abgelehnt */ }
        if (stopped) return;
        if (ctrl) { try { ctrl.abort(); } catch (error) { /* egal */ } ctrl = null; }
        const lived = Date.now() - openedAt;
        if (opened && lived >= HEALTHY_MS) {
          // Der Server beendet die Verbindung nach kurzer Pause selbst (z. B. Verbindungswechsel).
          quickFails = 0;
          report('down');
          schedule(200 + Math.random() * 300);
          return;
        }
        // Sehr kurze Verbindung: sanft warten. Nach drei Fehlern in Folge pausiert der Versuch.
        quickFails += 1;
        report('down');
        if (quickFails >= 3) {
          quickFails = 0;
          pauseUntil = Date.now() + 60000;
          schedule(60000);
          return;
        }
        const base = Math.min(MAX_DELAY, MIN_DELAY * Math.pow(2, quickFails - 1));
        schedule(Math.round(base * (0.8 + Math.random() * 0.4)));
      }
      connect();
      return function () {
        stopped = true;
        if (retryTimer) clearTimeout(retryTimer);
        if (ctrl) { try { ctrl.abort(); } catch (error) { /* egal */ } ctrl = null; }
      };
    },
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
