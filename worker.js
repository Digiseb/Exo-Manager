/*
 * Exo-Manager – Cloudflare-Worker für die veröffentlichte Website
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 *
 * Liefert die statischen Dateien (env.ASSETS) aus und stellt dieselbe
 * Multiplayer-API wie server.js unter /api/mp/* bereit. Die Räume liegen in
 * der D1-Datenbank (env.DB), damit sie über alle Worker-Instanzen gültig sind.
 * Lokal (Node) übernimmt weiterhin server.js.
 */
import './js/logic.js';
import './js/mods-data.js';

const L = globalThis.Exo.logic;
// Mods aus js/mods-data.js (erzeugt von scripts/build.js aus mods/*.json).
L.loadMods((globalThis.Exo && globalThis.Exo.modData) || []);
function modsMatch(body) {
  const sig = body && typeof body.mods === 'string' ? body.mods : '';
  if (sig === L.modSignature()) return true;
  return sig === '' && !L.hasMods();
}
const COLS = L.COLS, ROWS = L.ROWS;
const MIN_PLAYERS = 2, MAX_PLAYERS = 4;
function roundsForGameMode(id) { return L.GAME_MODES[L.normalizeMpGameMode(id)].rounds; }
const COLORS = ['#ffb454', '#5fdcff', '#8de28d', '#ff8fa3'];
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const TRADE_RESOURCES = ['ore', 'silicon', 'ice', 'metal', 'chips', 'food', 'water', 'oxygen', 'energy', 'medicine'];
// Gemeinsames Spiel: Faire Tausche belohnen beide Seiten. Einseitige Angebote
// (mehr Wert verlangt als gegeben) kosten den Absender Zufriedenheit.
const TRADE_VALUE = { ore: 1, silicon: 1, ice: 1, metal: 2, chips: 4, food: 2, water: 1, oxygen: 2, energy: 1, medicine: 4 };
const TRADE_FAIR_RANGE = 1.5;
const TRADE_COOP_BONUS = 3;
const TRADE_GREED_PENALTY = 5;
// Gemeinsame Forschung: Jede abgegebene Halbleiter-Einheit zählt. Ist das Ziel
// erreicht, bekommen alle Beitragenden Zufriedenheit gutgeschrieben.
const RESEARCH_COOP_BONUS = 4;
function tradeFairness(give, giveAmount, want, wantAmount) {
  const giveValue = (TRADE_VALUE[give] || 1) * giveAmount;
  const wantValue = (TRADE_VALUE[want] || 1) * wantAmount;
  return wantValue > giveValue * TRADE_FAIR_RANGE ? 'oneSided' : 'fair';
}
function addSatisfaction(player, delta) {
  if (!player || !player.state) return;
  const value = Number(player.state.satisfaction) || 0;
  player.state.satisfaction = Math.max(0, Math.min(100, Math.round(value + delta)));
}
// Gemeinsame Forschung: Ziel und Beitragsstand eines Raums.
function roomResearch(room) {
  if (!room.research || typeof room.research !== 'object') room.research = { pot: 0, done: 0, byPlayer: {} };
  if (!room.research.byPlayer || typeof room.research.byPlayer !== 'object') room.research.byPlayer = {};
  return room.research;
}
function researchGoal(room) {
  const active = room.players.filter(function (p) { return p.active && !p.eliminated && p.state; }).length;
  return Math.max(2, active * 3);
}
function researchView(room) {
  const r = roomResearch(room);
  const by = [];
  room.players.forEach(function (p) {
    const amount = Number(r.byPlayer[p.id]) || 0;
    if (amount > 0) by.push({ id: p.id, name: p.name, amount: amount });
  });
  return { goal: researchGoal(room), pot: Number(r.pot) || 0, done: Number(r.done) || 0, by: by };
}
const DEPOSIT_RESERVE = { ore: 24, silicon: 24, ice: 24 };
const BASE_SLOTS = {
  2: [{ x: 3, y: 3 }, { x: 12, y: 8 }],
  3: [{ x: 3, y: 3 }, { x: 12, y: 3 }, { x: 7, y: 8 }],
  4: [{ x: 3, y: 3 }, { x: 12, y: 3 }, { x: 3, y: 8 }, { x: 12, y: 8 }],
};
const MAX_ROOMS = 60;
const ROOM_TTL_MS = 24 * 60 * 60 * 1000;
const OFFLINE_MS = 15000;

// Cloudflare fügt auf Freebuff Sites ein Analyse-Skript ein. Es ist hier erlaubt,
// damit die Konsole keine CSP-Fehler zeigt; die eigene App bleibt auf 'self'.
const CSP = "default-src 'self'; script-src 'self' 'sha256-SUqoiDnp3ALuwwzz4HgDvMNH5GckBMAxTil8D7ROSqI=' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://cloudflareinsights.com; object-src 'none'; base-uri 'self'; form-action 'self'";

function securityHeaders(extra) {
  const h = new Headers(extra || {});
  if (!h.has('X-Content-Type-Options')) h.set('X-Content-Type-Options', 'nosniff');
  if (!h.has('Referrer-Policy')) h.set('Referrer-Policy', 'no-referrer');
  if (!h.has('Content-Security-Policy')) h.set('Content-Security-Policy', CSP);
  return h;
}

// ---------------------------------------------------------------------------
// Kleine Helfer
// ---------------------------------------------------------------------------

function randomHex(bytes) {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return Array.from(arr, function (b) { return b.toString(16).padStart(2, '0'); }).join('');
}
function randomCode() {
  const buf = new Uint8Array(5);
  crypto.getRandomValues(buf);
  let out = '';
  for (let i = 0; i < 5; i += 1) out += ALPHABET[buf[i] % ALPHABET.length];
  return out;
}
function randomSeed() {
  const b = new Uint8Array(4);
  crypto.getRandomValues(b);
  return (((b[0] << 24) | (b[1] << 16) | (b[2] << 8) | b[3]) & 0x7fffffff) >>> 0;
}
function cleanKey(value) {
  const key = String(value === undefined || value === null ? '' : value).trim();
  return /^[A-Za-z0-9_-]{8,64}$/.test(key) ? key : '';
}
function clampInt(value) {
  const n = Math.floor(Number(value));
  if (!Number.isFinite(n) || n < 1 || n > 99) return 0;
  return n;
}
function tileKey(x, y) { return x + ',' + y; }
function findPlayer(room, token) {
  const t = String(token || '');
  if (!t) return null;
  for (let i = 0; i < room.players.length; i += 1) if (room.players[i].token === t) return room.players[i];
  return null;
}

// ---------------------------------------------------------------------------
// Speicher (D1)
// ---------------------------------------------------------------------------

let db = { rooms: {} };
let schemaReady = false;

function saveDb() { /* Speicherung übernimmt runRoom/createRoomInEnv */ }
function broadcast() { /* Live-Hinweis kommt über den SSE-Endpunkt */ }

async function ensureSchema(env) {
  if (schemaReady) return;
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS rooms (code TEXT PRIMARY KEY, data TEXT NOT NULL, version INTEGER NOT NULL, updated_at INTEGER NOT NULL, created_at INTEGER NOT NULL)').run();
  schemaReady = true;
}

async function pruneDb(env) {
  const now = Date.now();
  try {
    await env.DB.prepare('DELETE FROM rooms WHERE updated_at < ?').bind(now - ROOM_TTL_MS).run();
  } catch (error) { /* egal */ }
  const all = await env.DB.prepare('SELECT code FROM rooms ORDER BY updated_at ASC').all();
  const list = (all.results || []).map(function (r) { return r.code; });
  if (list.length >= MAX_ROOMS) {
    const excess = list.slice(0, list.length - (MAX_ROOMS - 1));
    for (let i = 0; i < excess.length; i += 1) {
      await env.DB.prepare('DELETE FROM rooms WHERE code = ?').bind(excess[i]).run();
    }
  }
}

// Lädt einen Raum, führt die Funktion aus und schreibt ihn zurück. Bei
// gleichzeitigem Schreiben versucht es der Vorgang mit frischem Stand erneut.
async function runRoom(env, code, handler) {
  await ensureSchema(env);
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const row = await env.DB.prepare('SELECT data, version FROM rooms WHERE code = ?').bind(code).first();
    if (!row) {
      db = { rooms: {} };
      return handler(null);
    }
    const room = JSON.parse(row.data);
    db = { rooms: {} };
    db.rooms[code] = room;
    const result = await handler(room);
    if (!db.rooms[code]) {
      const del = await env.DB.prepare('DELETE FROM rooms WHERE code = ? AND version = ?').bind(code, row.version).run();
      if (del.meta && del.meta.changes === 1) return result;
      continue;
    }
    const payload = JSON.stringify(db.rooms[code]);
    if (payload === row.data) return result;
    const now = Date.now();
    const upd = await env.DB.prepare('UPDATE rooms SET data = ?, version = version + 1, updated_at = ?, created_at = ? WHERE code = ? AND version = ?')
      .bind(payload, room.updatedAt || now, room.createdAt || now, code, row.version).run();
    if (upd.meta && upd.meta.changes === 1) return result;
  }
  return sendJson(503, { ok: false, error: 'busy' });
}

async function createRoomInEnv(env, body) {
  await ensureSchema(env);
  await pruneDb(env);
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const all = await env.DB.prepare('SELECT code FROM rooms').all();
    db = { rooms: {} };
    (all.results || []).forEach(function (r) { db.rooms[r.code] = { players: [] }; });
    const res = createRoom(body);
    if (!res.ok) return sendJson(200, res);
    const room = db.rooms[res.code];
    db = { rooms: {} };
    try {
      await env.DB.prepare('INSERT INTO rooms (code, data, version, updated_at, created_at) VALUES (?, ?, 0, ?, ?)')
        .bind(res.code, JSON.stringify(room), room.updatedAt, room.createdAt).run();
      return sendJson(200, res);
    } catch (error) {
      if (attempt === 5) throw error;
    }
  }
  return sendJson(503, { ok: false, error: 'busy' });
}

// ---------------------------------------------------------------------------
// Raumverwaltung
// ---------------------------------------------------------------------------

function makePlayer(name, key, slot) {
  return {
    id: 'p' + randomHex(5), key: key, name: name, token: randomHex(16),
    color: COLORS[slot % COLORS.length], slot: slot,
    base: null, state: null, ready: false, active: true, eliminated: false,
    joinedAt: Date.now(), lastSeen: Date.now(),
  };
}

function createRoom(body) {
  const name = String(body.name === undefined || body.name === null ? '' : body.name).replace(/\s+/g, ' ').trim().slice(0, 20);
  const key = cleanKey(body.playerKey);
  if (!name) return { ok: false, error: 'name' };
  if (!key) return { ok: false, error: 'playerkey' };
  if (!modsMatch(body)) return { ok: false, error: 'modsMismatch' };
  const planet = L.getPlanet(body.planetId);
  const maxPlayers = Math.max(MIN_PLAYERS, Math.min(MAX_PLAYERS, Math.floor(Number(body.maxPlayers) || MAX_PLAYERS)));
  const gameMode = L.normalizeMpGameMode(body.gameMode);
  let code = '';
  do { code = randomCode(); } while (db.rooms[code]);
  const player = makePlayer(name, key, 0);
  const room = {
    code: code, planetId: planet.id, seed: 0, status: 'lobby', hostId: player.id,
    maxPlayers: maxPlayers, roundsTotal: roundsForGameMode(gameMode), gameMode: gameMode, round: 1,
    mods: L.modSignature(),
    createdAt: Date.now(), updatedAt: Date.now(), endedAt: 0,
    players: [player], deposits: {}, trades: [], events: [], ranking: null,
  };
  db.rooms[code] = room;
  return { ok: true, code: code, token: player.token, playerId: player.id, view: roomView(room, player) };
}

function joinRoom(room, body) {
  const key = cleanKey(body.playerKey);
  if (!key) return { ok: false, error: 'playerkey' };
  if (!modsMatch(body)) return { ok: false, error: 'modsMismatch' };
  const name = String(body.name === undefined || body.name === null ? '' : body.name).replace(/\s+/g, ' ').trim().slice(0, 20);
  let player = room.players.filter(function (p) { return p.key === key; })[0];
  if (player) {
    // Zurück im Raum (z. B. nach Neuladen): gleiche Sitzung weiterverwenden.
    player.lastSeen = Date.now();
    if (name && room.status === 'lobby') player.name = name;
    return { ok: true, code: room.code, token: player.token, playerId: player.id, view: roomView(room, player) };
  }
  if (room.status !== 'lobby') return { ok: false, error: 'started' };
  if (room.players.filter(function (p) { return p.active; }).length >= room.maxPlayers) return { ok: false, error: 'full' };
  const used = {};
  room.players.forEach(function (p) { used[p.slot] = true; });
  let slot = 0;
  while (used[slot]) slot += 1;
  player = makePlayer(name || ('Player ' + (slot + 1)), key, slot);
  room.players.push(player);
  room.updatedAt = Date.now();
  room.events.push({ at: Date.now(), type: 'join', name: player.name });
  if (room.events.length > 80) room.events.shift();
  return { ok: true, code: room.code, token: player.token, playerId: player.id, view: roomView(room, player) };
}

function leaveRoom(room, player) {
  if (room.status === 'lobby') {
    room.players = room.players.filter(function (p) { return p.id !== player.id; });
    if (!room.players.length) {
      delete db.rooms[room.code];
      return { ok: true, closed: true };
    }
    if (room.hostId === player.id) room.hostId = room.players[0].id;
    room.players.forEach(function (p, i) { p.slot = i; p.color = COLORS[i % COLORS.length]; });
  } else if (room.status === 'playing') {
    player.active = false;
    player.ready = true;
    room.events.push({ at: Date.now(), type: 'left', name: player.name });
    if (room.events.length > 80) room.events.shift();
    room.updatedAt = Date.now();
    maybeAdvance(room);
  } else {
    player.active = false;
  }
  return { ok: true };
}

// Freies Feld in der Nähe des Wunschplatzes suchen (kein Krater, möglichst kein Vorkommen).
function pickBase(terrain, wanted, taken) {
  function free(x, y, allowDeposit) {
    if (x < 0 || y < 0 || x >= COLS || y >= ROWS) return false;
    const t = terrain[y * COLS + x];
    if (!t || t.kind === 'crater') return false;
    if (!allowDeposit && t.deposit) return false;
    for (let i = 0; i < taken.length; i += 1) if (taken[i].x === x && taken[i].y === y) return false;
    return true;
  }
  for (let phase = 0; phase < 2; phase += 1) {
    const allowDeposit = phase === 1;
    for (let r = 0; r <= 6; r += 1) {
      for (let dy = -r; dy <= r; dy += 1) {
        for (let dx = -r; dx <= r; dx += 1) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
          if (free(wanted.x + dx, wanted.y + dy, allowDeposit)) return { x: wanted.x + dx, y: wanted.y + dy };
        }
      }
    }
  }
  return { x: Math.max(0, Math.min(COLS - 1, wanted.x)), y: Math.max(0, Math.min(ROWS - 1, wanted.y)) };
}

function startRoom(room, player) {
  if (player.id !== room.hostId) return { ok: false, error: 'host' };
  if (room.status !== 'lobby') return { ok: false, error: 'started' };
  if (room.mods && room.mods !== L.modSignature()) return { ok: false, error: 'modsMismatch' };
  const members = room.players.filter(function (p) { return p.active; });
  if (members.length < MIN_PLAYERS) return { ok: false, error: 'players' };

  room.seed = randomSeed();
  const states = members.map(function (p) {
    return L.createGame(0, room.seed, { planetId: room.planetId, mode: 'sandbox', gameMode: room.gameMode, manager: p.name, colonyName: p.name });
  });
  const template = states[0];
  const slots = BASE_SLOTS[members.length] || BASE_SLOTS[MAX_PLAYERS];
  const taken = [];
  members.forEach(function (p, i) {
    p.base = pickBase(template.terrain, slots[i] || BASE_SLOTS[MAX_PLAYERS][i], taken);
    taken.push(p.base);
  });
  // Auf den Basis-Feldern liegt kein Vorkommen (auch nicht für andere Spieler).
  states.forEach(function (state) {
    taken.forEach(function (b) {
      const tile = state.terrain[b.y * COLS + b.x];
      if (tile) tile.deposit = null;
    });
  });
  members.forEach(function (p, i) {
    p.slot = i;
    p.color = COLORS[i % COLORS.length];
    p.state = states[i];
    p.state.base = { x: p.base.x, y: p.base.y };
    p.state.colonyName = p.name;
    p.state.phase = 'playing';
    p.state.round = 1;
    p.state.roundsCompleted = 0;
    p.ready = false;
    p.eliminated = false;
  });
  // Gemeinsame Vorräte der Vorkommen: Alle Spieler schürfen aus demselben Topf.
  room.deposits = {};
  const terrain = members[0].state.terrain;
  for (let i = 0; i < terrain.length; i += 1) {
    const t = terrain[i];
    if (!t.deposit) continue;
    const x = i % COLS, y = Math.floor(i / COLS);
    const capacity = DEPOSIT_RESERVE[t.deposit] || 30;
    room.deposits[tileKey(x, y)] = { kind: t.deposit, left: capacity, capacity: capacity };
  }
  room.trades = [];
  room.ranking = null;
  room.round = 1;
  room.status = 'playing';
  room.endedAt = 0;
  room.updatedAt = Date.now();
  room.events = [{ at: Date.now(), type: 'start' }];
  return { ok: true, view: roomView(room, player) };
}

// ---------------------------------------------------------------------------
// Sicht auf den Raum
// ---------------------------------------------------------------------------

// Alle belegten Felder: Basis, Gebäude, Anschluss und Zaun aller Spieler.
function occupancy(room) {
  const map = new Map();
  room.players.forEach(function (p) {
    if (!p.state || !p.active) return;
    map.set(tileKey(p.base.x, p.base.y), { p: p, kind: 'base' });
    p.state.buildings.forEach(function (b) { map.set(tileKey(b.x, b.y), { p: p, kind: 'building' }); });
    (p.state.networks.link || []).forEach(function (t) { const k = tileKey(t.x, t.y); if (!map.has(k)) map.set(k, { p: p, kind: 'link' }); });
    (p.state.networks.fence || []).forEach(function (t) { const k = tileKey(t.x, t.y); if (!map.has(k)) map.set(k, { p: p, kind: 'fence' }); });
  });
  return map;
}

// Fremde Felder in den eigenen Zustand schreiben, damit canPlace sie ablehnt.
function attachBlocked(room, player) {
  if (!player.state) return;
  const blocked = [];
  occupancy(room).forEach(function (cell, key) {
    if (cell.p.id === player.id) return;
    const parts = key.split(',');
    blocked.push({ x: Number(parts[0]), y: Number(parts[1]), owner: cell.p.name });
  });
  const others = room.players.filter(function (p) { return p.id !== player.id && p.state && p.base; }).map(function (p) {
    return {
      id: p.id, name: p.name, color: p.color, base: p.base,
      buildings: p.state.buildings.map(function (b) { return { type: b.type, x: b.x, y: b.y }; }),
      links: (p.state.networks.link || []).map(function (t) { return { x: t.x, y: t.y }; }),
      fences: (p.state.networks.fence || []).map(function (t) { return { x: t.x, y: t.y }; }),
    };
  });
  player.state.mp = { blocked: blocked, playerId: player.id, color: player.color, name: player.name, world: { others: others } };
}

function roomView(room, player) {
  const now = Date.now();
  const players = room.players.filter(function (p) { return p.active || p.state; }).map(function (p) {
    const pop = p.state ? (p.state.population.adults + p.state.population.children.length) : 0;
    return {
      id: p.id, name: p.name, color: p.color, isHost: p.id === room.hostId, ready: p.ready,
      active: p.active, eliminated: !!p.eliminated, online: (now - p.lastSeen) < OFFLINE_MS,
      population: pop, satisfaction: p.state ? p.state.satisfaction : 0, health: p.state ? p.state.health : 0,
      coords: p.base ? L.coordLabel(p.base.x, p.base.y) : '',
      base: p.base,
      buildings: p.state ? p.state.buildings.map(function (b) { return { type: b.type, x: b.x, y: b.y }; }) : [],
      links: p.state ? p.state.networks.link.map(function (t) { return { x: t.x, y: t.y }; }) : [],
      fences: p.state ? p.state.networks.fence.map(function (t) { return { x: t.x, y: t.y }; }) : [],
      isYou: p.id === player.id,
    };
  });
  let state = null;
  if (player.state) {
    attachBlocked(room, player);
    state = player.state;
  }
  const trades = room.trades.slice(-40).map(function (t) {
    return {
      id: t.id, from: t.from, fromName: t.fromName, give: t.give, giveAmount: t.giveAmount,
      want: t.want, wantAmount: t.wantAmount, status: t.status, to: t.to || null, toName: t.toName || '',
      createdAt: t.createdAt, resolvedAt: t.resolvedAt || 0, counterOf: t.counterOf || null,
      fairness: t.fairness || tradeFairness(t.give, t.giveAmount, t.want, t.wantAmount),
    };
  });
  return {
    room: {
      code: room.code, status: room.status, planetId: room.planetId, planetName: L.getPlanet(room.planetId).name,
      hostId: room.hostId, maxPlayers: room.maxPlayers, roundsTotal: room.roundsTotal, gameMode: room.gameMode || 'standard', round: room.round,
      deposits: room.deposits,
    },
    you: {
      id: player.id, name: player.name, color: player.color, ready: player.ready,
      active: player.active, eliminated: !!player.eliminated, isHost: player.id === room.hostId,
    },
    players: players,
    state: state,
    trades: trades,
    research: researchView(room),
    events: room.events.slice(-25),
    ranking: room.ranking,
  };
}

// ---------------------------------------------------------------------------
// Runden und Spielende
// ---------------------------------------------------------------------------

function endRoom(room) {
  room.status = 'ended';
  room.endedAt = Date.now();
  const list = room.players.filter(function (p) { return p.state; }).map(function (p) {
    const pop = p.state.population.adults + p.state.population.children.length;
    return {
      playerId: p.id, name: p.name, color: p.color, population: pop,
      adults: p.state.population.adults, children: p.state.population.children.length,
      satisfaction: p.state.satisfaction, health: p.state.health,
      eliminated: !!p.eliminated, buildings: p.state.buildings.length,
    };
  });
  // Gemeinsames Ergebnis: keine Rangliste mit Sieger, nur eine neutrale Übersicht.
  list.sort(function (a, b) { return a.name.localeCompare(b.name); });
  room.ranking = list;
  room.players.forEach(function (p) { p.ready = false; });
  room.updatedAt = Date.now();
  room.events.push({ at: Date.now(), type: 'ended' });
  if (room.events.length > 80) room.events.splice(0, room.events.length - 80);
}

// Ein Spieler, der den Browser geschlossen hat, meldet sich nicht mehr. Nach
// OFFLINE_MS gilt er für den Rundenfortschritt als bereit, damit die Runde nicht hängt.
function playerReady(p, now) {
  return p.ready || (now - (p.lastSeen || 0) > OFFLINE_MS);
}

function maybeAdvance(room) {
  if (room.status !== 'playing') return false;
  const need = room.players.filter(function (p) { return p.active && !p.eliminated && p.state; });
  if (!need.length) { endRoom(room); return false; }
  const now = Date.now();
  // Ohne einen anwesenden Spieler läuft keine Runde weiter.
  const anyOnline = need.some(function (p) { return (now - (p.lastSeen || 0)) <= OFFLINE_MS; });
  if (!anyOnline) return false;
  const allReady = need.every(function (p) { return playerReady(p, now); });
  if (!allReady) return false;
  advanceRound(room);
  return true;
}

function advanceRound(room) {
  const need = room.players.filter(function (p) { return p.active && !p.eliminated && p.state; });

  // 1) Vorkommen: Verbrauch dieser Runde von den gemeinsamen Vorräten abziehen.
  const consume = {};
  need.forEach(function (p) {
    const f = L.forecast(p.state);
    const net = L.analyzeNetworks(p.state);
    p.state.buildings.forEach(function (b) {
      const rule = L.BUILDING_RULES[b.type];
      if (!rule || !rule.deposit) return;
      const st = net.status[b.id];
      if (!st || !st.operational) return;
      const def = L.BUILDINGS[b.type];
      const rate = def[rule.deposit];
      const amount = rate ? (rate[f.mode] || 0) : 0;
      if (amount <= 0) return;
      const key = tileKey(b.x, b.y);
      consume[key] = (consume[key] || 0) + amount;
    });
  });
  const exhausted = [];
  Object.keys(consume).forEach(function (key) {
    const pool = room.deposits[key];
    if (!pool) return;
    pool.left = Math.max(0, pool.left - consume[key]);
    if (pool.left <= 0) exhausted.push(key);
  });

  // 2) Runde für jede Kolonie auflösen.
  need.forEach(function (p) {
    L.resolveRound(p.state);
    if (p.state.phase !== 'playing') {
      const total = p.state.population.adults + p.state.population.children.length;
      if (total <= 0) {
        p.eliminated = true;
        p.state.phase = 'lost';
        room.events.push({ at: Date.now(), type: 'eliminated', name: p.name });
      } else {
        p.state.phase = 'playing';
      }
    }
  });

  // 3) Erschöpfte Vorkommen auf allen Karten entfernen.
  exhausted.forEach(function (key) {
    const parts = key.split(',');
    const x = Number(parts[0]), y = Number(parts[1]);
    room.players.forEach(function (p) {
      if (!p.state) return;
      const tile = p.state.terrain[y * COLS + x];
      if (tile) tile.deposit = null;
    });
    const pool = room.deposits[key];
    room.events.push({ at: Date.now(), type: 'deposit', kind: pool ? pool.kind : '', x: x, y: y, round: room.round });
  });

  room.round += 1;
  room.updatedAt = Date.now();
  const stillAlive = room.players.filter(function (p) { return p.active && !p.eliminated && p.state; });
  if (room.round > room.roundsTotal || !stillAlive.length) { endRoom(room); return; }
  room.players.forEach(function (p) { p.ready = false; });
  room.events.push({ at: Date.now(), type: 'round', round: room.round });
  if (room.events.length > 80) room.events.splice(0, room.events.length - 80);
}

// Offline-Spieler als bereit behandeln. Läuft bei jeder Anfrage eines Raums,
// weil aktive Browser den Zustand regelmäßig abfragen.
function sweepRoom(room) {
  if (!room || room.status !== 'playing' || !Array.isArray(room.players)) return;
  const now = Date.now();
  const waiting = room.players.some(function (p) {
    return p.active && !p.eliminated && p.state && !p.ready && (now - (p.lastSeen || 0) > OFFLINE_MS);
  });
  if (!waiting) return;
  maybeAdvance(room);
}

// ---------------------------------------------------------------------------
// Aktionen eines Spielers
// ---------------------------------------------------------------------------

function handleAction(room, player, action) {
  if (!action || typeof action !== 'object') return { ok: false, error: 'action' };
  const type = String(action.type || '');
  player.lastSeen = Date.now();

  if (type === 'ready') {
    if (room.status !== 'playing' || !player.active || player.eliminated) return { ok: false, error: 'phase', view: roomView(room, player) };
    player.ready = true;
    room.updatedAt = Date.now();
    maybeAdvance(room);
    return Object.assign({ ok: true }, roomView(room, player));
  }
  if (room.status !== 'playing') return { ok: false, error: 'phase', view: roomView(room, player) };
  if (!player.active || player.eliminated) return { ok: false, error: 'inactive', view: roomView(room, player) };

  if (type === 'place') {
    const tool = String(action.tool || '');
    const x = Number(action.x), y = Number(action.y);
    if (!L.toolDef(tool)) return { ok: false, error: 'tool', view: roomView(room, player) };
    attachBlocked(room, player);
    const check = L.canPlace(player.state, tool, x, y);
    if (!check.ok) return { ok: false, error: check.reason || 'place', view: roomView(room, player) };
    const res = L.placeBuilding(player.state, tool, x, y, Date.now());
    if (!res.ok) return { ok: false, error: (res.check && res.check.reason) || 'place', view: roomView(room, player) };
    room.updatedAt = Date.now();
    return Object.assign({ ok: true, unlocked: res.unlocked || [] }, roomView(room, player));
  }

  if (type === 'focus') {
    const focusId = String(action.focus || '');
    if (L.FOCUS_ORDER.indexOf(focusId) === -1) return { ok: false, error: 'focus', view: roomView(room, player) };
    const res = L.setFocus(player.state, focusId);
    if (!res.ok) return { ok: false, error: 'focus', view: roomView(room, player) };
    return Object.assign({ ok: true }, roomView(room, player));
  }

  if (type === 'upgrade') {
    const res = L.buyUpgrade(player.state, String(action.id || ''));
    if (!res.ok) return { ok: false, error: res.error || 'upgrade', view: roomView(room, player) };
    return Object.assign({ ok: true, upgrade: res.upgrade }, roomView(room, player));
  }

  if (type === 'repair') {
    attachBlocked(room, player);
    const res = L.repairBuilding(player.state, Number(action.id));
    if (!res.ok) return { ok: false, error: res.reason || 'repair', view: roomView(room, player) };
    return Object.assign({ ok: true }, roomView(room, player));
  }

  if (type === 'tradeOffer') {
    const give = String(action.give || ''), want = String(action.want || '');
    const giveAmount = clampInt(action.giveAmount), wantAmount = clampInt(action.wantAmount);
    if (TRADE_RESOURCES.indexOf(give) === -1 || TRADE_RESOURCES.indexOf(want) === -1 || give === want) {
      return { ok: false, error: 'tradeRes', view: roomView(room, player) };
    }
    if (!giveAmount || !wantAmount) return { ok: false, error: 'tradeAmount', view: roomView(room, player) };
    if ((player.state.resources[give] || 0) < giveAmount) return { ok: false, error: 'tradeStock', view: roomView(room, player) };
    // Angebot an einen bestimmten Spieler (Anfrage) oder an alle.
    let target = null;
    const toId = String(action.to || '');
    if (toId) {
      target = room.players.filter(function (p) { return p.id === toId; })[0];
      if (!target || target.id === player.id || !target.state || !target.active) {
        return { ok: false, error: 'tradeTarget', view: roomView(room, player) };
      }
    }
    // Gegenangebot: Antwort auf ein offenes Angebot, das an mich gerichtet ist.
    let counterOf = null;
    const counterId = String(action.counterOf || '');
    if (counterId) {
      const base = room.trades.filter(function (t) { return t.id === counterId; })[0];
      if (!base || base.status !== 'open' || base.to !== player.id) {
        return { ok: false, error: 'tradeGone', view: roomView(room, player) };
      }
      if (target && target.id !== base.from) return { ok: false, error: 'tradeTarget', view: roomView(room, player) };
      if (!target) target = room.players.filter(function (p) { return p.id === base.from; })[0];
      if (!target || !target.state || !target.active) return { ok: false, error: 'tradeGone', view: roomView(room, player) };
      counterOf = base.id;
    }
    const openOwn = room.trades.filter(function (t) { return t.status === 'open' && t.from === player.id; }).length;
    if (openOwn >= 5) return { ok: false, error: 'tradeMany', view: roomView(room, player) };
    room.trades.push({
      id: 't' + randomHex(5), from: player.id, fromName: player.name,
      give: give, giveAmount: giveAmount, want: want, wantAmount: wantAmount,
      fairness: tradeFairness(give, giveAmount, want, wantAmount),
      status: 'open', to: target ? target.id : null, toName: target ? target.name : '', counterOf: counterOf,
      createdAt: Date.now(), resolvedAt: 0,
    });
    if (room.trades.length > 120) room.trades.splice(0, room.trades.length - 120);
    room.updatedAt = Date.now();
    return Object.assign({ ok: true }, roomView(room, player));
  }

  if (type === 'tradeAccept' || type === 'tradeCancel') {
    const offer = room.trades.filter(function (t) { return t.id === String(action.tradeId || ''); })[0];
    if (!offer || offer.status !== 'open') return { ok: false, error: 'tradeGone', view: roomView(room, player) };
    if (type === 'tradeCancel') {
      if (offer.from !== player.id) return { ok: false, error: 'tradeOwn', view: roomView(room, player) };
      offer.status = 'cancelled';
      offer.resolvedAt = Date.now();
    } else {
      if (offer.from === player.id) return { ok: false, error: 'tradeOwn', view: roomView(room, player) };
      if (offer.to && offer.to !== player.id) return { ok: false, error: 'tradeTarget', view: roomView(room, player) };
      const giver = room.players.filter(function (p) { return p.id === offer.from; })[0];
      if (!giver || !giver.state || !giver.active) return { ok: false, error: 'tradeGone', view: roomView(room, player) };
      const rGive = giver.state.resources, rWant = player.state.resources;
      if ((rGive[offer.give] || 0) < offer.giveAmount) {
        offer.status = 'failed';
        offer.resolvedAt = Date.now();
        room.updatedAt = Date.now();
        return { ok: false, error: 'tradeStockFrom', view: roomView(room, player) };
      }
      if ((rWant[offer.want] || 0) < offer.wantAmount) return { ok: false, error: 'tradeStock', view: roomView(room, player) };
      rGive[offer.give] -= offer.giveAmount;
      rWant[offer.give] = (rWant[offer.give] || 0) + offer.giveAmount;
      rWant[offer.want] -= offer.wantAmount;
      rGive[offer.want] = (rGive[offer.want] || 0) + offer.wantAmount;
      const fairness = tradeFairness(offer.give, offer.giveAmount, offer.want, offer.wantAmount);
      let bonus = 0, penalty = 0;
      if (fairness === 'oneSided') {
        penalty = TRADE_GREED_PENALTY;
        addSatisfaction(giver, -penalty);
      } else {
        bonus = TRADE_COOP_BONUS;
        addSatisfaction(giver, bonus);
        addSatisfaction(player, bonus);
      }
      offer.status = 'accepted';
      offer.fairness = fairness;
      offer.to = player.id;
      offer.toName = player.name;
      offer.resolvedAt = Date.now();
      room.events.push({
        at: Date.now(), type: 'trade', from: offer.fromName, to: player.name,
        give: offer.give, giveAmount: offer.giveAmount, want: offer.want, wantAmount: offer.wantAmount,
        fairness: fairness, bonus: bonus, penalty: penalty,
      });
      if (room.events.length > 80) room.events.splice(0, room.events.length - 80);
    }
    room.updatedAt = Date.now();
    return Object.assign({ ok: true }, roomView(room, player));
  }

  if (type === 'researchGive') {
    const amount = clampInt(action.amount);
    if (!amount || amount < 1 || amount > 5) return { ok: false, error: 'tradeAmount', view: roomView(room, player) };
    if ((player.state.resources.chips || 0) < amount) return { ok: false, error: 'researchStock', view: roomView(room, player) };
    const r = roomResearch(room);
    player.state.resources.chips -= amount;
    r.byPlayer[player.id] = (Number(r.byPlayer[player.id]) || 0) + amount;
    r.pot = (Number(r.pot) || 0) + amount;
    if (r.pot >= researchGoal(room)) {
      const names = [];
      room.players.forEach(function (p) {
        if ((Number(r.byPlayer[p.id]) || 0) > 0 && p.state) { addSatisfaction(p, RESEARCH_COOP_BONUS); names.push(p.name); }
      });
      r.pot = 0;
      r.byPlayer = {};
      r.done = (Number(r.done) || 0) + 1;
      room.events.push({ at: Date.now(), type: 'research', names: names, bonus: RESEARCH_COOP_BONUS });
      if (room.events.length > 80) room.events.splice(0, room.events.length - 80);
    }
    room.updatedAt = Date.now();
    return Object.assign({ ok: true }, roomView(room, player));
  }

  return { ok: false, error: 'action', view: roomView(room, player) };
}

// ---------------------------------------------------------------------------
// HTTP-API
// ---------------------------------------------------------------------------

function sendJson(status, obj) { return { status: status, json: obj }; }

async function readBody(request) {
  try {
    const raw = await request.text();
    if (raw.length > 200000) return null;
    if (!raw) return {};
    const value = JSON.parse(raw);
    return value && typeof value === 'object' ? value : null;
  } catch (error) { return null; }
}

// Live-Verbindung für einen Raum: hält eine einzelne SSE-Anfrage offen und
// beobachtet die Raum-Version in der Datenbank. So bekommen alle Spieler
// Änderungen in Echtzeit, ohne dass der Client ständig neu verbinden muss.
const WATCH_POLL_MS = 1000;
const WATCH_MAX_MS = 20000;
const WATCH_TOUCH_MS = 5000;

async function watchRoom(env, request, code) {
  await ensureSchema(env);
  const auth = String(request.headers.get('authorization') || '');
  const bearer = /^Bearer\s+/i.test(auth) ? auth.replace(/^Bearer\s+/i, '').trim() : '';
  const token = bearer || String(request.headers.get('x-mp-token') || '');
  const first = await env.DB.prepare('SELECT data, version FROM rooms WHERE code = ?').bind(code).first();
  if (!first) return sendJson(200, { ok: false, error: 'noroom' });
  let room = JSON.parse(first.data);
  let player = findPlayer(room, token);
  if (!player) return sendJson(200, { ok: false, error: 'token' });

  const encoder = new TextEncoder();
  let closed = false;
  let timer = 0;
  let version = first.version;
  let lastTouch = player.lastSeen || 0;
  const started = Date.now();

  const stream = new ReadableStream({
    start(controller) {
      function finish() {
        if (closed) return;
        closed = true;
        if (timer) { clearTimeout(timer); timer = 0; }
        try { controller.close(); } catch (error) { /* schon zu */ }
      }
      function send(text) {
        if (closed) return;
        try { controller.enqueue(encoder.encode(text)); } catch (error) { finish(); }
      }
      async function tick() {
        timer = 0;
        if (closed) return;
        if (Date.now() - started >= WATCH_MAX_MS) {
          // Sanfter Abschluss: Der Client verbindet sich danach sofort neu.
          send('event: bye\ndata: bye\n\n');
          finish();
          return;
        }
        try {
          const row = await env.DB.prepare('SELECT data, version FROM rooms WHERE code = ?').bind(code).first();
          if (!row) { finish(); return; }
          if (row.version !== version) {
            version = row.version;
            room = JSON.parse(row.data);
            player = findPlayer(room, token);
            if (!player) { finish(); return; }
            lastTouch = player.lastSeen || lastTouch;
            send('data: change\n\n');
          } else if (Date.now() - lastTouch >= WATCH_TOUCH_MS) {
            // Anwesenheit auffrischen, ohne die Raum-Version zu erhöhen
            // (sonst würden sich die Spieler gegenseitig Änderungen melden).
            const fresh = JSON.parse(row.data);
            const me = findPlayer(fresh, token);
            if (!me) { finish(); return; }
            lastTouch = Date.now();
            me.lastSeen = lastTouch;
            await env.DB.prepare('UPDATE rooms SET data = ? WHERE code = ? AND version = ?')
              .bind(JSON.stringify(fresh), code, row.version).run();
          }
        } catch (error) { finish(); return; }
        if (!closed) timer = setTimeout(tick, WATCH_POLL_MS);
      }
      if (request.signal) {
        try { request.signal.addEventListener('abort', finish); } catch (error) { /* egal */ }
      }
      send('retry: 2000\n\ndata: change\n\n');
      timer = setTimeout(tick, WATCH_POLL_MS);
    },
    cancel() {
      closed = true;
      if (timer) { clearTimeout(timer); timer = 0; }
    },
  });
  return { stream: stream, headers: { 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-cache, no-transform' } };
}

async function handleApi(request, env, pathname) {
  if (pathname === '/api/mp/ping' && request.method === 'GET') {
    await ensureSchema(env);
    const row = await env.DB.prepare('SELECT COUNT(*) AS n FROM rooms').first();
    return sendJson(200, { ok: true, game: 'Exo-Manager', activeRooms: row ? Number(row.n) : 0 });
  }
  if (pathname === '/api/mp/rooms' && request.method === 'POST') {
    const body = await readBody(request);
    if (!body) return sendJson(400, { ok: false, error: 'body' });
    return createRoomInEnv(env, body);
  }
  const m = /^\/api\/mp\/rooms\/([A-Z2-9]{5})\/(join|start|action|leave|state|events)$/.exec(pathname);
  if (!m) return sendJson(404, { ok: false, error: 'notfound' });
  const code = m[1], what = m[2];
  if (what === 'events' && request.method === 'GET') return watchRoom(env, request, code);
  return runRoom(env, code, async function (room) {
    if (!room) return sendJson(200, { ok: false, error: 'noroom' });
    sweepRoom(room);

    if (what === 'join' && request.method === 'POST') {
      const body = await readBody(request);
      if (!body) return sendJson(400, { ok: false, error: 'body' });
      return sendJson(200, joinRoom(room, body));
    }

    let token = '';
    let body = null;
    if (request.method === 'GET') {
      const auth = String(request.headers.get('authorization') || '');
      const bearer = /^Bearer\s+/i.test(auth) ? auth.replace(/^Bearer\s+/i, '').trim() : '';
      token = bearer || String(request.headers.get('x-mp-token') || '');
    } else {
      body = await readBody(request);
      if (!body) return sendJson(400, { ok: false, error: 'body' });
      token = String(body.token || '');
    }
    const player = findPlayer(room, token);
    if (!player) return sendJson(200, { ok: false, error: 'token' });
    player.lastSeen = Date.now();

    if (what === 'state' && request.method === 'GET') {
      return sendJson(200, Object.assign({ ok: true, you: { id: player.id, name: player.name, color: player.color, ready: player.ready, active: player.active, eliminated: !!player.eliminated, isHost: player.id === room.hostId } }, roomView(room, player)));
    }
    if (what === 'start' && request.method === 'POST') {
      return sendJson(200, startRoom(room, player));
    }
    if (what === 'leave' && request.method === 'POST') {
      return sendJson(200, leaveRoom(room, player));
    }
    if (what === 'action' && request.method === 'POST') {
      return sendJson(200, handleAction(room, player, body.action));
    }
    return sendJson(404, { ok: false, error: 'notfound' });
  });
}

// ---------------------------------------------------------------------------
// Worker-Einstieg
// ---------------------------------------------------------------------------

function plainError(status, text) {
  return new Response(text, { status: status, headers: securityHeaders({ 'Content-Type': 'text/plain; charset=utf-8' }) });
}

function assetCacheControl(pathname, versioned) {
  if (pathname === '/sw.js') return 'no-cache';
  if (pathname === '/' || pathname === '/index.html' || pathname.slice(-5) === '.html') return 'no-cache';
  if (versioned && (pathname.indexOf('/js/') === 0 || pathname === '/styles.css' || pathname.indexOf('/docs/') === 0)) {
    return 'public, max-age=31536000, immutable';
  }
  if (pathname.indexOf('/docs/') === 0) return 'public, max-age=86400';
  if (pathname.indexOf('/images/') === 0) return 'public, max-age=86400';
  return 'public, max-age=3600';
}

export default {
  async fetch(request, env) {
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(request.url).pathname);
    } catch (error) { return plainError(400, 'Bad request'); }
    if (pathname.indexOf('\0') !== -1) return plainError(400, 'Bad request');

    if (pathname.indexOf('/api/mp/') === 0) {
      try {
        const out = await handleApi(request, env, pathname);
        if (out && out.stream) {
          return new Response(out.stream, { status: 200, headers: securityHeaders(out.headers || {}) });
        }
        return new Response(JSON.stringify(out.json), { status: out.status, headers: securityHeaders({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }) });
      } catch (error) {
        console.error('API-Fehler:', error && error.message);
        return new Response(JSON.stringify({ ok: false, error: 'server' }), { status: 500, headers: securityHeaders({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }) });
      }
    }

    // Interne Dateien nicht ausliefern.
    if (pathname === '/server.js' || pathname === '/worker.js' || pathname === '/data' || pathname.indexOf('/data/') === 0 || pathname.indexOf('/.git') === 0 || pathname.indexOf('/.freebuff') === 0 || pathname.indexOf('/site-manifest') === 0) {
      return plainError(404, 'Not found');
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('', { status: 405, headers: securityHeaders({}) });
    if (!env.ASSETS) return plainError(500, 'No assets');

    let assetRes = await env.ASSETS.fetch(request);
    if (assetRes.status === 404 && pathname === '/') {
      assetRes = await env.ASSETS.fetch(new Request(new URL('/index.html', request.url), request));
    }
    const headers = securityHeaders({});
    assetRes.headers.forEach(function (value, key) {
      headers.set(key, value);
    });
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.set('Referrer-Policy', 'no-referrer');
    headers.set('Content-Security-Policy', CSP);
    // Selten geänderte Dateien lange im Browser halten. HTML bleibt kurz
    // geprüft; Skripte, CSS und Anleitung tragen eine Versionsnummer (?v=).
    let versioned = false;
    try { versioned = new URL(request.url).searchParams.has('v'); } catch (error) { versioned = false; }
    headers.set('Cache-Control', assetCacheControl(pathname, versioned));
    return new Response(assetRes.body, { status: assetRes.status, statusText: assetRes.statusText, headers: headers });
  },
};
