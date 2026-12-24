/*
 * Exo-Manager – Benutzerkonten, Profil und Speicherstände
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 * Jeder Spieler hat einen Benutzernamen und einen Code (Passwort).
 * Profil, freigeschaltete Missionen und gespeicherte Spiele gelten je Konto.
 * Nutzt localStorage; ohne Speicher (z. B. in Node) bleibt alles im Arbeitsspeicher.
 */
(function (root, factory) {
  'use strict';
  const api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else { root.Exo = root.Exo || {}; root.Exo.profile = api; }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  const KEY_USERS = 'exo.users.v1';
  const KEY_SESSION = 'exo.session.v1';
  // Alte Schlüssel (aus der Zeit ohne Konten): werden beim ersten Konto übernommen.
  const KEY_PROFILE = 'exo.profile.v1';
  const KEY_SAVES = 'exo.saves.v1';
  const KEY_AUTO = 'exo.autosave.v1';
  const MAX_SAVES = 10;
  const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const CODE_LENGTH = 8;
  const memory = {};

  function logic() {
    if (root && root.Exo && root.Exo.logic) return root.Exo.logic;
    if (typeof require === 'function') return require('./logic.js');
    return null;
  }

  function storage() {
    try {
      if (root && root.localStorage) {
        const probe = '__exo_probe__';
        root.localStorage.setItem(probe, '1');
        root.localStorage.removeItem(probe);
        return root.localStorage;
      }
    } catch (error) { /* Speicher gesperrt: Ausweichlösung im Arbeitsspeicher */ }
    return null;
  }
  function readJson(key, fallback) {
    try {
      const store = storage();
      const raw = store ? store.getItem(key) : memory[key];
      if (!raw) return fallback;
      const value = JSON.parse(raw);
      return value === null || value === undefined ? fallback : value;
    } catch (error) { return fallback; }
  }
  function writeJson(key, value) {
    try {
      const raw = JSON.stringify(value);
      const store = storage();
      if (store) store.setItem(key, raw); else memory[key] = raw;
      return true;
    } catch (error) { return false; }
  }
  function removeKey(key) {
    try {
      const store = storage();
      if (store) store.removeItem(key); else delete memory[key];
    } catch (error) { /* nichts zu tun */ }
  }

  function cleanText(value, max) {
    return String(value === undefined || value === null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, max);
  }

  // ---------------------------------------------------------------------------
  // Benutzerkonten
  // ---------------------------------------------------------------------------

  const LANGUAGES = ['en', 'de', 'fr', 'es', 'tr', 'ar', 'ru', 'zh', 'ja', 'eo', 'tlh', 'it', 'uk', 'el', 'la', 'sw', 'hi', 'ha', 'am', 'pt', 'tpi', 'fj', 'sm', 'mi', 'id', 'bn', 'he', 'sv', 'fi', 'pl', 'da', 'nl', 'et', 'lv', 'lt', 'mt', 'sk', 'sl', 'cs', 'hu', 'bg', 'ga', 'ro', 'hr'];

  function cleanUsername(value) {
    const clean = cleanText(value, 64);
    return typeof clean.normalize === 'function' ? clean.normalize('NFC') : clean;
  }
  // Buchstaben aller Sprachen (auch Arabisch, Hindi, Chinesisch, Kyrillisch), Ziffern, '.', '_' und '-'.
  // Zeichen wie kombinierende Akzente (z. B. Hindi-Matras) gehören zum Buchstaben und sind erlaubt.
  // Ältere Engines ohne Unicode-Eigenschaften fallen auf lateinische Buchstaben und Umlaute zurück.
  let USERNAME_RE;
  try { USERNAME_RE = new RegExp('^[\\p{L}\\p{M}\\p{N}._-]+$', 'u'); }
  catch (error) { USERNAME_RE = /^[A-Za-z0-9ÄÖÜäöüß._-]+$/; }
  function isValidUsername(name) {
    const clean = cleanUsername(name);
    const length = Array.from(clean).length;
    return length >= 3 && length <= 20 && USERNAME_RE.test(clean);
  }
  function userKey(name) { return cleanUsername(name).toLowerCase(); }

  // Schlüssel je Konto, damit sich Spieler auf demselben Gerät nicht vermischen.
  function profileKey(key) { return 'exo.user.' + encodeURIComponent(key) + '.profile.v1'; }
  function savesKey(key) { return 'exo.user.' + encodeURIComponent(key) + '.saves.v1'; }
  function autoKey(key) { return 'exo.user.' + encodeURIComponent(key) + '.autosave.v1'; }

  function readUsers() {
    const raw = readJson(KEY_USERS, null);
    if (!raw || typeof raw !== 'object' || !raw.users || typeof raw.users !== 'object') return { users: {} };
    return { users: raw.users };
  }
  function writeUsers(store) { return writeJson(KEY_USERS, { users: store.users || {} }); }

  function getSessionKey() {
    const key = readJson(KEY_SESSION, '');
    if (typeof key !== 'string' || !key) return '';
    return readUsers().users[key] ? key : '';
  }
  function currentUser() {
    const key = getSessionKey();
    return key ? readUsers().users[key].name : '';
  }
  function normalizeCode(code) {
    return String(code === undefined || code === null ? '' : code).toUpperCase().replace(/[^A-Z0-9]/g, '');
  }
  function formatCode(code) {
    const norm = normalizeCode(code);
    return norm.length === CODE_LENGTH ? norm.slice(0, 4) + '-' + norm.slice(4) : norm;
  }
  function randomCode() {
    const bytes = new Uint8Array(CODE_LENGTH);
    const c = root && root.crypto;
    if (c && typeof c.getRandomValues === 'function') c.getRandomValues(bytes);
    else { for (let i = 0; i < CODE_LENGTH; i += 1) bytes[i] = Math.floor(Math.random() * 256); }
    let out = '';
    for (let i = 0; i < CODE_LENGTH; i += 1) out += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
    return formatCode(out);
  }

  function fnv1a(text, seed) {
    let h = seed >>> 0;
    for (let i = 0; i < text.length; i += 1) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return ('00000000' + h.toString(16)).slice(-8);
  }
  function fallbackHash(code) {
    const text = 'exo-manager:' + normalizeCode(code);
    return fnv1a(text, 0x811c9dc5) + fnv1a(text, 0x9e3779b9);
  }
  // Hash des Codes: SHA-256, wo der Browser es erlaubt; sonst ein einfacher Fallback.
  // Beide Werte werden gespeichert, damit die Anmeldung auch ohne SHA-256 noch klappt.
  function hashCode(code) {
    const fallback = fallbackHash(code);
    const subtle = root && root.crypto && root.crypto.subtle;
    if (subtle && typeof TextEncoder !== 'undefined' && typeof Promise !== 'undefined') {
      try {
        return Promise.resolve(subtle.digest('SHA-256', new TextEncoder().encode('exo-manager:' + normalizeCode(code)))).then(function (buf) {
          const hex = Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
          return { scheme: 'sha256', hash: hex, fallback: fallback };
        }, function () {
          return { scheme: 'fnv', hash: fallback, fallback: fallback };
        });
      } catch (error) { /* Fallback unten */ }
    }
    return Promise.resolve({ scheme: 'fnv', hash: fallback, fallback: fallback });
  }

  // Konto anlegen (noch nicht gespeichert): liefert den Code im Klartext zurück.
  // Erst commitAccount schreibt das Konto und meldet den Spieler an.
  function createAccount(name) {
    const clean = cleanUsername(name);
    if (!isValidUsername(clean)) return Promise.resolve({ ok: false, error: 'invalid' });
    const key = userKey(clean);
    if (readUsers().users[key]) return Promise.resolve({ ok: false, error: 'exists' });
    const code = randomCode();
    return hashCode(code).then(function (hashed) {
      return {
        ok: true,
        name: clean,
        key: key,
        code: code,
        record: {
          name: clean,
          key: key,
          codeHash: hashed.scheme === 'sha256' ? hashed.hash : '',
          codeHashFallback: hashed.fallback,
          scheme: hashed.scheme,
          createdAt: Date.now(),
        },
      };
    });
  }

  function adoptLegacy(key) {
    const legacyProfile = readJson(KEY_PROFILE, null);
    const legacySaves = readJson(KEY_SAVES, null);
    const legacyAuto = readJson(KEY_AUTO, null);
    if (legacyProfile && readJson(profileKey(key), null) === null) writeJson(profileKey(key), legacyProfile);
    if (Array.isArray(legacySaves) && legacySaves.length && readJson(savesKey(key), null) === null) writeJson(savesKey(key), legacySaves);
    if (legacyAuto && readJson(autoKey(key), null) === null) writeJson(autoKey(key), legacyAuto);
    removeKey(KEY_PROFILE);
    removeKey(KEY_SAVES);
    removeKey(KEY_AUTO);
  }

  function commitAccount(created) {
    if (!created || !created.record || !created.key) return false;
    const store = readUsers();
    if (store.users[created.key]) return false;
    store.users[created.key] = created.record;
    if (!writeUsers(store)) return false;
    adoptLegacy(created.key);
    const prof = normalizeProfile(readJson(profileKey(created.key), null));
    if (!prof.manager) prof.manager = created.record.name;
    writeJson(profileKey(created.key), prof);
    writeJson(KEY_SESSION, created.key);
    return true;
  }

  function loginUser(name, code) {
    const clean = cleanUsername(name);
    if (!clean) return Promise.resolve({ ok: false, error: 'invalid' });
    const key = userKey(clean);
    const account = readUsers().users[key];
    if (!account) return Promise.resolve({ ok: false, error: 'unknown' });
    const norm = normalizeCode(code);
    if (norm.length !== CODE_LENGTH) return Promise.resolve({ ok: false, error: 'badcode' });
    return hashCode(norm).then(function (hashed) {
      const strongOk = hashed.scheme === 'sha256' && account.codeHash && hashed.hash === account.codeHash;
      const fallbackOk = account.codeHashFallback && hashed.fallback === account.codeHashFallback;
      if (!strongOk && !fallbackOk) return { ok: false, error: 'badcode' };
      writeJson(KEY_SESSION, key);
      return { ok: true, name: account.name, key: key };
    });
  }

  function logoutUser() { removeKey(KEY_SESSION); }

  // ---------------------------------------------------------------------------
  // Profil (je Konto)
  // ---------------------------------------------------------------------------

  function defaultProfile() {
    return { manager: '', colonyName: '', planetId: 'kepler', completed: {}, lang: '', gameMode: 'standard', sound: true, achievements: {}, stats: {} };
  }

  function normalizeProfile(raw) {
    const base = defaultProfile();
    if (!raw || typeof raw !== 'object') return base;
    const L = logic();
    const planets = (L && L.PLANETS) || [];
    base.manager = cleanText(raw.manager, 32);
    base.colonyName = cleanText(raw.colonyName, 36);
    base.planetId = planets.some(function (p) { return p.id === raw.planetId; }) ? raw.planetId : 'kepler';
    base.lang = LANGUAGES.indexOf(raw.lang) !== -1 ? raw.lang : '';
    base.gameMode = (L && L.GAME_MODES && L.GAME_MODES[raw.gameMode]) ? raw.gameMode : 'standard';
    if (raw.completed && typeof raw.completed === 'object') {
      Object.keys(raw.completed).forEach(function (id) { if (raw.completed[id]) base.completed[id] = true; });
    }
    base.sound = raw.sound !== false;
    if (raw.achievements && typeof raw.achievements === 'object') {
      Object.keys(raw.achievements).forEach(function (id) { if (raw.achievements[id]) base.achievements[id] = true; });
    }
    if (raw.stats && typeof raw.stats === 'object') {
      Object.keys(raw.stats).forEach(function (id) {
        const value = raw.stats[id];
        if (typeof value === 'number' && isFinite(value) && value >= 0) base.stats[id] = Math.floor(value);
      });
    }
    return base;
  }

  function loadProfile() {
    const key = getSessionKey();
    if (!key) return defaultProfile();
    return normalizeProfile(readJson(profileKey(key), null));
  }
  function saveProfile(profile) {
    const clean = normalizeProfile(profile);
    const key = getSessionKey();
    if (key) writeJson(profileKey(key), clean);
    return clean;
  }

  // Eine Mission ist frei, wenn es die erste ist oder die vorherige abgeschlossen wurde.
  function isLevelUnlocked(profile, index) {
    const L = logic();
    if (!L || index <= 0) return true;
    const prev = L.LEVELS[index - 1];
    return Boolean(prev && profile && profile.completed && profile.completed[prev.id]);
  }

  // Nächste offene, freigeschaltete Mission; sind alle fertig, wird die erste vorgeschlagen.
  function nextCampaignIndex(profile) {
    const L = logic();
    if (!L) return 0;
    for (let i = 0; i < L.LEVELS.length; i += 1) {
      if (!profile.completed[L.LEVELS[i].id] && isLevelUnlocked(profile, i)) return i;
    }
    return 0;
  }

  function markLevelWon(profile, levelId) {
    const L = logic();
    const before = {};
    (L ? L.LEVELS : []).forEach(function (level, index) { before[level.id] = isLevelUnlocked(profile, index); });
    if (profile.completed[levelId]) return { newlyCompleted: false, unlocked: null };
    profile.completed[levelId] = true;
    let unlocked = null;
    if (L) {
      L.LEVELS.forEach(function (level, index) {
        if (!before[level.id] && isLevelUnlocked(profile, index)) unlocked = level.id;
      });
    }
    return { newlyCompleted: true, unlocked: unlocked };
  }

  // ---------------------------------------------------------------------------
  // Speicherstände (je Konto)
  // ---------------------------------------------------------------------------

  function clone(value) { return JSON.parse(JSON.stringify(value)); }

  // Prüft einen Spielstand, ohne ihn zu verändern. Die Migration läuft auf einer Kopie.
  function isValidState(state) {
    const L = logic();
    if (!state || typeof state !== 'object') return false;
    if (!Array.isArray(state.terrain) || state.terrain.length !== ((L && L.COLS * L.ROWS) || 192)) return false;
    if (!Array.isArray(state.buildings) || !state.networks || typeof state.networks !== 'object') return false;
    let probe;
    try { probe = clone(state); } catch (error) { return false; }
    if (L && typeof L.migrateState === 'function') L.migrateState(probe);
    if (!probe.networks || typeof probe.networks !== 'object') return false;
    if (!Array.isArray(probe.networks.link) || !Array.isArray(probe.networks.fence)) return false;
    if (!probe.resources || typeof probe.resources !== 'object' || !probe.population || typeof probe.population !== 'object') return false;
    if (!Array.isArray(probe.population.children)) return false;
    if (typeof probe.phase !== 'string' || typeof probe.round !== 'number') return false;
    if (probe.phase !== 'playing') return false;
    return true;
  }

  function makeRecord(state, id) {
    const L = logic();
    const level = L.getLevel(state);
    const planet = L.getPlanet(state.planetId);
    const pop = L.getPopulation(state);
    return {
      id: id,
      savedAt: Date.now(),
      manager: cleanText(state.manager, 32),
      colonyName: cleanText(state.colonyName, 36),
      planetId: planet.id,
      planetName: planet.name,
      mode: state.mode === 'sandbox' ? 'sandbox' : 'campaign',
      levelIndex: state.levelIndex,
      levelName: level.name,
      target: level.target,
      round: state.round,
      roundsCompleted: state.roundsCompleted,
      population: pop.total,
      state: clone(state),
    };
  }

  function sortNewestFirst(list) {
    return list.slice().sort(function (a, b) { return (b.savedAt || 0) - (a.savedAt || 0); });
  }

  function listSaves() {
    const key = getSessionKey();
    if (!key) return [];
    const raw = readJson(savesKey(key), []);
    if (!Array.isArray(raw)) return [];
    return sortNewestFirst(raw.filter(function (rec) { return rec && typeof rec === 'object' && isValidState(rec.state); }));
  }

  function saveGame(state) {
    const key = getSessionKey();
    if (!key || !isValidState(state)) return null;
    const record = makeRecord(state, 's' + Date.now() + '-' + Math.floor(Math.random() * 1e6));
    const saves = listSaves();
    saves.unshift(record);
    if (!writeJson(savesKey(key), saves.slice(0, MAX_SAVES))) return null;
    return record;
  }

  function deleteSave(id) {
    const key = getSessionKey();
    if (!key) return;
    const saves = listSaves().filter(function (rec) { return rec.id !== id; });
    writeJson(savesKey(key), saves);
  }

  function getAutosave() {
    const key = getSessionKey();
    if (!key) return null;
    const rec = readJson(autoKey(key), null);
    if (!rec || typeof rec !== 'object' || !isValidState(rec.state)) return null;
    return rec;
  }

  function setAutosave(state) {
    const key = getSessionKey();
    if (!key || !isValidState(state)) return null;
    const record = makeRecord(state, 'auto');
    if (!writeJson(autoKey(key), record)) return null;
    return record;
  }

  function clearAutosave() {
    const key = getSessionKey();
    if (key) removeKey(autoKey(key));
  }

  // Alle wiederaufnehmbaren Stände: Autosave zuerst, danach manuelle Stände.
  function listResumable() {
    const items = [];
    const auto = getAutosave();
    if (auto) { auto.isAuto = true; items.push(auto); }
    listSaves().forEach(function (rec) { rec.isAuto = false; items.push(rec); });
    return items;
  }

  // ---------------------------------------------------------------------------
  // Sicherung: Export und Import als JSON
  // ---------------------------------------------------------------------------

  const BACKUP_FORMAT = 'exo-manager-backup';
  const BACKUP_VERSION = 1;

  // Kennung eines Spielstands für den Vergleich beim Import (gleicher Stand = gleiche Kennung).
  function backupSignature(rec) {
    return [rec.savedAt || 0, rec.round || 0, rec.colonyName || '', rec.manager || '', rec.population || 0].join('|');
  }

  // Sicherung des angemeldeten Kontos: Profil, Autosave und eigene Spielstände.
  // Ohne Konto gibt es nichts zu sichern.
  function exportBackup() {
    const key = getSessionKey();
    if (!key) return null;
    const auto = getAutosave();
    return {
      format: BACKUP_FORMAT,
      version: BACKUP_VERSION,
      exportedAt: new Date().toISOString(),
      user: currentUser(),
      profile: loadProfile(),
      autosave: auto ? { savedAt: auto.savedAt, state: auto.state } : null,
      saves: listSaves().map(function (rec) { return { savedAt: rec.savedAt, state: rec.state }; }),
    };
  }

  // Übernimmt eine Sicherung in das angemeldete Konto.
  // Vorhandene Spielstände bleiben; gleiche Stände werden nicht doppelt übernommen.
  // Autosave wird nur ergänzt, wenn noch keiner da ist. Profilfortschritt wird nur
  // ergänzt (Missionen und Erfolge zusammengeführt, Statistik behält den höheren Wert).
  function importBackup(raw) {
    const key = getSessionKey();
    if (!key) return { ok: false, error: 'login' };
    if (!raw || typeof raw !== 'object' || raw.format !== BACKUP_FORMAT) return { ok: false, error: 'format' };
    const saves = listSaves();
    const original = {};
    saves.forEach(function (rec) { original[backupSignature(rec)] = true; });
    const seen = Object.assign({}, original);
    let newCount = 0;
    (Array.isArray(raw.saves) ? raw.saves : []).forEach(function (entry) {
      if (!entry || typeof entry !== 'object' || !isValidState(entry.state)) return;
      const rec = makeRecord(entry.state, 's' + Date.now() + '-' + Math.floor(Math.random() * 1e6));
      if (typeof entry.savedAt === 'number' && isFinite(entry.savedAt) && entry.savedAt > 0) rec.savedAt = entry.savedAt;
      const sig = backupSignature(rec);
      if (seen[sig]) return;
      seen[sig] = true;
      saves.push(rec);
      newCount += 1;
    });
    // Neueste zuerst, höchstens MAX_SAVES behalten.
    const kept = sortNewestFirst(saves).slice(0, MAX_SAVES);
    const imported = kept.filter(function (rec) { return !original[backupSignature(rec)]; }).length;
    const skipped = Math.max(0, newCount - imported);
    if (imported > 0) writeJson(savesKey(key), kept);
    let autoImported = false;
    if (raw.autosave && typeof raw.autosave === 'object' && isValidState(raw.autosave.state) && !getAutosave()) {
      const rec = makeRecord(raw.autosave.state, 'auto');
      if (typeof raw.autosave.savedAt === 'number' && isFinite(raw.autosave.savedAt) && raw.autosave.savedAt > 0) rec.savedAt = raw.autosave.savedAt;
      if (writeJson(autoKey(key), rec)) autoImported = true;
    }
    let profileMerged = false;
    if (raw.profile && typeof raw.profile === 'object') {
      const cur = loadProfile();
      const inc = normalizeProfile(raw.profile);
      if (!cur.manager && inc.manager) cur.manager = inc.manager;
      if (!cur.colonyName && inc.colonyName) cur.colonyName = inc.colonyName;
      Object.keys(inc.completed).forEach(function (id) { if (inc.completed[id]) cur.completed[id] = true; });
      Object.keys(inc.achievements).forEach(function (id) { if (inc.achievements[id]) cur.achievements[id] = true; });
      Object.keys(inc.stats).forEach(function (id) { if (!cur.stats[id] || inc.stats[id] > cur.stats[id]) cur.stats[id] = inc.stats[id]; });
      saveProfile(cur);
      profileMerged = true;
    }
    return { ok: true, imported: imported, skipped: skipped, autosave: autoImported, profile: profileMerged };
  }

  return {
    KEY_USERS, KEY_SESSION, KEY_PROFILE, KEY_SAVES, KEY_AUTO,
    cleanText, cleanUsername, isValidUsername, currentUser, normalizeCode, formatCode,
    createAccount, commitAccount, loginUser, logoutUser,
    defaultProfile, loadProfile, saveProfile,
    isLevelUnlocked, nextCampaignIndex, markLevelWon,
    isValidState, listSaves, saveGame, deleteSave, getAutosave, setAutosave, clearAutosave, listResumable,
    BACKUP_FORMAT, exportBackup, importBackup,
  };
});
