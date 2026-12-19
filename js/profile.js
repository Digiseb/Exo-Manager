/*
 * Exo-Manager – Profil und Speicherstände
 * Verwaltet Manager-Profil, freigeschaltete Kampagnen und gespeicherte Spiele.
 * Nutzt localStorage; ohne Speicher (z. B. in Node) bleibt alles im Arbeitsspeicher.
 */
(function (root, factory) {
  'use strict';
  const api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else { root.Exo = root.Exo || {}; root.Exo.profile = api; }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  const KEY_PROFILE = 'exo.profile.v1';
  const KEY_SAVES = 'exo.saves.v1';
  const KEY_AUTO = 'exo.autosave.v1';
  const MAX_SAVES = 10;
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

  // ---------------------------------------------------------------------------
  // Profil
  // ---------------------------------------------------------------------------

  function cleanText(value, max) {
    return String(value === undefined || value === null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, max);
  }

  const LANGUAGES = ['en', 'de', 'fr', 'es'];

  function defaultProfile() {
    return { manager: '', colonyName: '', planetId: 'kepler', completed: {}, lang: '' };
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
    if (raw.completed && typeof raw.completed === 'object') {
      Object.keys(raw.completed).forEach(function (id) { if (raw.completed[id]) base.completed[id] = true; });
    }
    return base;
  }

  function loadProfile() { return normalizeProfile(readJson(KEY_PROFILE, null)); }
  function saveProfile(profile) {
    const clean = normalizeProfile(profile);
    writeJson(KEY_PROFILE, clean);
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
  // Speicherstände
  // ---------------------------------------------------------------------------

  function clone(value) { return JSON.parse(JSON.stringify(value)); }

  function isValidState(state) {
    const L = logic();
    if (!state || typeof state !== 'object') return false;
    if (!Array.isArray(state.terrain) || state.terrain.length !== ((L && L.COLS * L.ROWS) || 192)) return false;
    if (!Array.isArray(state.buildings) || !state.networks || typeof state.networks !== 'object') return false;
    if (L && typeof L.migrateState === 'function') L.migrateState(state);
    if (!Array.isArray(state.networks.link) || !Array.isArray(state.networks.fence)) return false;
    if (!state.resources || typeof state.resources !== 'object' || !state.population || typeof state.population !== 'object') return false;
    if (!Array.isArray(state.population.children)) return false;
    if (typeof state.phase !== 'string' || typeof state.round !== 'number') return false;
    if (state.phase !== 'playing') return false;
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
    const raw = readJson(KEY_SAVES, []);
    if (!Array.isArray(raw)) return [];
    return sortNewestFirst(raw.filter(function (rec) { return rec && typeof rec === 'object' && isValidState(rec.state); }));
  }

  function saveGame(state) {
    if (!isValidState(state)) return null;
    const record = makeRecord(state, 's' + Date.now() + '-' + Math.floor(Math.random() * 1e6));
    const saves = listSaves();
    saves.unshift(record);
    writeJson(KEY_SAVES, saves.slice(0, MAX_SAVES));
    return record;
  }

  function deleteSave(id) {
    const saves = listSaves().filter(function (rec) { return rec.id !== id; });
    writeJson(KEY_SAVES, saves);
  }

  function getAutosave() {
    const rec = readJson(KEY_AUTO, null);
    if (!rec || typeof rec !== 'object' || !isValidState(rec.state)) return null;
    return rec;
  }

  function setAutosave(state) {
    if (!isValidState(state)) return null;
    const record = makeRecord(state, 'auto');
    writeJson(KEY_AUTO, record);
    return record;
  }

  function clearAutosave() { removeKey(KEY_AUTO); }

  // Alle wiederaufnehmbaren Stände: Autosave zuerst, danach manuelle Stände.
  function listResumable() {
    const items = [];
    const auto = getAutosave();
    if (auto) { auto.isAuto = true; items.push(auto); }
    listSaves().forEach(function (rec) { rec.isAuto = false; items.push(rec); });
    return items;
  }

  function resetAll() {
    removeKey(KEY_PROFILE);
    removeKey(KEY_SAVES);
    removeKey(KEY_AUTO);
  }

  return {
    KEY_PROFILE, KEY_SAVES, KEY_AUTO,
    cleanText, defaultProfile, loadProfile, saveProfile,
    isLevelUnlocked, nextCampaignIndex, markLevelWon,
    isValidState, listSaves, saveGame, deleteSave, getAutosave, setAutosave, clearAutosave, listResumable, resetAll,
  };
});
