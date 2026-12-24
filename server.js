#!/usr/bin/env node
/*
 * Exo-Manager – Spielserver (Node.js, ohne zusätzliche Pakete)
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 *
 * Liefert die statischen Dateien des Spiels und die Multiplayer-API unter /api/mp/*.
 * Mehrere Spieler landen auf demselben Planeten, bauen um Platz und Vorkommen
 * und handeln mit Rohstoffen. Faire Tausche belohnen beide Seiten, einseitige
 * Angebote kosten Zufriedenheit. Die Runden laufen gemeinsam: Die nächste Runde
 * beginnt, sobald alle Spieler bereit sind.
 *
 * Start:  node server.js        (Port über PORT, Standard 3000)
 * Daten:  data/multiplayer.json (Pfad über EXO_DATA_DIR änderbar)
 */
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const zlib = require('zlib');
const L = require('./js/logic.js');

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '0.0.0.0';
const DATA_DIR = process.env.EXO_DATA_DIR || path.join(ROOT, 'data');
const DATA_FILE = path.join(DATA_DIR, 'multiplayer.json');
// Mods: Daten aus mods/*.json (Pfad über EXO_MODS_DIR änderbar). Gleiche Prüfung
// wie im Browser und im Worker (js/logic.js). Ungültige Dateien werden gemeldet
// und ignoriert; das Spiel läuft mit den übrigen Mods weiter.
const MODS_DIR = process.env.EXO_MODS_DIR || path.join(ROOT, 'mods');
const MODS_LOADED = (function () {
  const files = [];
  try {
    fs.readdirSync(MODS_DIR).filter(function (name) { return /\.json$/i.test(name); }).sort().forEach(function (name) {
      try {
        files.push({ name: name, text: fs.readFileSync(path.join(MODS_DIR, name), 'utf8') });
      } catch (error) {
        files.push({ name: name, data: null });
      }
    });
  } catch (error) { /* kein Mod-Ordner: keine Mods */ }
  return L.loadMods(files);
})();
// Client und Server müssen dieselben Mod-Daten haben. Alte Clients ohne Kennung
// werden nur akzeptiert, wenn der Server selbst keine Mods geladen hat.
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
const OFFLINE_MS = Math.max(500, Number(process.env.EXO_OFFLINE_MS) || 15000);
const OFFLINE_SWEEP_MS = Math.max(200, Math.min(5000, Math.floor(OFFLINE_MS / 3)));

// Sicherheits-Header für alle Antworten. Das JSON-LD im HTML ist per Hash erlaubt.
const CSP = "default-src 'self'; script-src 'self' 'sha256-SUqoiDnp3ALuwwzz4HgDvMNH5GckBMAxTil8D7ROSqI='; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'";
const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Content-Security-Policy': CSP,
};
function withSecurity(headers) { return Object.assign({}, SECURITY_HEADERS, headers || {}); }

// ---------------------------------------------------------------------------
// Speicher
// ---------------------------------------------------------------------------

let db = { rooms: {} };

function loadDb() {
  try {
    const parsed = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    if (parsed && parsed.rooms && typeof parsed.rooms === 'object') db = { rooms: parsed.rooms };
  } catch (error) { db = { rooms: {} }; }
  pruneRooms(true);
}

function saveDb() {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const tmp = DATA_FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(db));
    fs.renameSync(tmp, DATA_FILE);
  } catch (error) { console.error('Speichern fehlgeschlagen:', error.message); }
}

function pruneRooms(silent) {
  const now = Date.now();
  let changed = false;
  Object.keys(db.rooms).forEach(function (code) {
    const room = db.rooms[code];
    if (!room || !Array.isArray(room.players)) { delete db.rooms[code]; changed = true; return; }
    const idle = now - (room.updatedAt || room.createdAt || 0);
    const nobodyActive = !room.players.some(function (p) { return p.active; });
    if (idle > ROOM_TTL_MS || (nobodyActive && idle > 10 * 60 * 1000)) { delete db.rooms[code]; changed = true; }
  });
  const codes = Object.keys(db.rooms);
  if (codes.length > MAX_ROOMS) {
    codes.sort(function (a, b) { return (db.rooms[a].updatedAt || 0) - (db.rooms[b].updatedAt || 0); });
    while (codes.length > MAX_ROOMS) { delete db.rooms[codes.shift()]; changed = true; }
  }
  if (changed && !silent) saveDb();
}

// ---------------------------------------------------------------------------
// Kleine Helfer
// ---------------------------------------------------------------------------

function randomHex(bytes) { return crypto.randomBytes(bytes).toString('hex'); }
function randomCode() {
  const buf = crypto.randomBytes(5);
  let out = '';
  for (let i = 0; i < 5; i += 1) out += ALPHABET[buf[i] % ALPHABET.length];
  return out;
}
function cleanName(value) {
  const name = String(value === undefined || value === null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, 20);
  return name || 'Player';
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
// Live-Verbindungen (Server-Sent Events)
// ---------------------------------------------------------------------------

const streams = new Map(); // room code -> Set(res)

function broadcast(code) {
  const set = streams.get(code);
  if (!set) return;
  set.forEach(function (res) {
    try { res.write('data: change\n\n'); } catch (error) { /* Verbindung ist weg */ }
  });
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
  pruneRooms(false);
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
  saveDb();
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
    saveDb();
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
  saveDb();
  broadcast(room.code);
  return { ok: true, code: room.code, token: player.token, playerId: player.id, view: roomView(room, player) };
}

function leaveRoom(room, player) {
  if (room.status === 'lobby') {
    room.players = room.players.filter(function (p) { return p.id !== player.id; });
    if (!room.players.length) {
      delete db.rooms[room.code];
      saveDb();
      broadcast(room.code);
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
  saveDb();
  broadcast(room.code);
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

  room.seed = (crypto.randomBytes(4).readUInt32BE(0) & 0x7fffffff) >>> 0;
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
  saveDb();
  broadcast(room.code);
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
  // Kolonien der Mitspieler für die Karte (Basis, Gebäude, Leitungen, Zäune).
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
  saveDb();
  broadcast(room.code);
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
  // Ohne einen anwesenden Spieler läuft keine Runde weiter (sonst zählt die Runde
  // weiter, während alle den Browser geschlossen haben).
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

  // 2) Runde für jede Kolonie auflösen. Im freien Spiel endet sie nicht am Ziel;
  //    nur eine Kolonie ohne Einwohner scheidet aus.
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
    saveDb();
    broadcast(room.code);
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
    saveDb();
    broadcast(room.code);
    return Object.assign({ ok: true, unlocked: res.unlocked || [] }, roomView(room, player));
  }

  if (type === 'focus') {
    const focusId = String(action.focus || '');
    if (L.FOCUS_ORDER.indexOf(focusId) === -1) return { ok: false, error: 'focus', view: roomView(room, player) };
    const res = L.setFocus(player.state, focusId);
    if (!res.ok) return { ok: false, error: 'focus', view: roomView(room, player) };
    saveDb();
    broadcast(room.code);
    return Object.assign({ ok: true }, roomView(room, player));
  }

  if (type === 'upgrade') {
    const res = L.buyUpgrade(player.state, String(action.id || ''));
    if (!res.ok) return { ok: false, error: res.error || 'upgrade', view: roomView(room, player) };
    saveDb();
    broadcast(room.code);
    return Object.assign({ ok: true, upgrade: res.upgrade }, roomView(room, player));
  }

  if (type === 'repair') {
    attachBlocked(room, player);
    const res = L.repairBuilding(player.state, Number(action.id));
    if (!res.ok) return { ok: false, error: res.reason || 'repair', view: roomView(room, player) };
    saveDb();
    broadcast(room.code);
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
    saveDb();
    broadcast(room.code);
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
        saveDb();
        broadcast(room.code);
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
    saveDb();
    broadcast(room.code);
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
    saveDb();
    broadcast(room.code);
    return Object.assign({ ok: true }, roomView(room, player));
  }

  return { ok: false, error: 'action', view: roomView(room, player) };
}

// ---------------------------------------------------------------------------
// HTTP-API
// ---------------------------------------------------------------------------

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, withSecurity({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }));
  res.end(body);
}

function readBody(req) {
  return new Promise(function (resolve) {
    let raw = '';
    let tooBig = false;
    req.on('data', function (chunk) {
      raw += chunk;
      if (raw.length > 200000) { tooBig = true; req.destroy(); }
    });
    req.on('end', function () {
      if (tooBig) { resolve(null); return; }
      try { resolve(raw ? JSON.parse(raw) : {}); } catch (error) { resolve(null); }
    });
    req.on('error', function () { resolve(null); });
  });
}

function handleEvents(req, res, room, player) {
  player.lastSeen = Date.now();
  res.writeHead(200, withSecurity({
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-transform',
    'Connection': 'keep-alive',
    'X-Accel-Buffering': 'no',
  }));
  res.write('retry: 2000\n\n');
  res.write('data: change\n\n');
  if (!streams.has(room.code)) streams.set(room.code, new Set());
  streams.get(room.code).add(res);
  const ping = setInterval(function () {
    try { res.write(': ping\n\n'); } catch (error) { /* egal */ }
  }, 20000);
  // Die offene Live-Verbindung hält den Spieler anwesend, auch wenn der Client
  // nur noch selten den Spielstand abfragt.
  const touch = setInterval(function () { player.lastSeen = Date.now(); }, 5000);
  req.on('close', function () {
    clearInterval(ping);
    clearInterval(touch);
    const set = streams.get(room.code);
    if (set) {
      set.delete(res);
      if (!set.size) streams.delete(room.code);
    }
  });
}

async function handleApi(req, res, pathname) {
  if (pathname === '/api/mp/ping' && req.method === 'GET') {
    return sendJson(res, 200, { ok: true, game: 'Exo-Manager', activeRooms: Object.keys(db.rooms).length });
  }
  if (pathname === '/api/mp/rooms' && req.method === 'POST') {
    const body = await readBody(req);
    if (!body) return sendJson(res, 400, { ok: false, error: 'body' });
    return sendJson(res, 200, createRoom(body));
  }
  const m = /^\/api\/mp\/rooms\/([A-Z2-9]{5})\/(join|start|action|leave|state|events)$/.exec(pathname);
  if (!m) return sendJson(res, 404, { ok: false, error: 'notfound' });
  const code = m[1], what = m[2];
  const room = db.rooms[code];
  if (!room) return sendJson(res, 200, { ok: false, error: 'noroom' });

  if (what === 'join' && req.method === 'POST') {
    const body = await readBody(req);
    if (!body) return sendJson(res, 400, { ok: false, error: 'body' });
    return sendJson(res, 200, joinRoom(room, body));
  }

  let token = '';
  let body = null;
  if (req.method === 'GET') {
    // Token nur im Authorization-Header (oder X-MP-Token), nicht in der URL.
    const auth = String(req.headers['authorization'] || '');
    token = /^Bearer\s+/i.test(auth) ? auth.replace(/^Bearer\s+/i, '').trim() : '';
    if (!token) token = String(req.headers['x-mp-token'] || '');
  } else {
    body = await readBody(req);
    if (!body) return sendJson(res, 400, { ok: false, error: 'body' });
    token = String(body.token || '');
  }
  const player = findPlayer(room, token);
  if (!player) return sendJson(res, 200, { ok: false, error: 'token' });
  player.lastSeen = Date.now();

  if (what === 'state' && req.method === 'GET') {
    return sendJson(res, 200, Object.assign({ ok: true, you: { id: player.id, name: player.name, color: player.color, ready: player.ready, active: player.active, eliminated: !!player.eliminated, isHost: player.id === room.hostId } }, roomView(room, player)));
  }
  if (what === 'events' && req.method === 'GET') {
    return handleEvents(req, res, room, player);
  }
  if (what === 'start' && req.method === 'POST') {
    return sendJson(res, 200, startRoom(room, player));
  }
  if (what === 'leave' && req.method === 'POST') {
    return sendJson(res, 200, leaveRoom(room, player));
  }
  if (what === 'action' && req.method === 'POST') {
    return sendJson(res, 200, handleAction(room, player, body.action));
  }
  return sendJson(res, 404, { ok: false, error: 'notfound' });
}

// ---------------------------------------------------------------------------
// Statische Dateien
// ---------------------------------------------------------------------------

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
};

function pickEncoding(req) {
  const header = String(req.headers['accept-encoding'] || '').toLowerCase();
  if (!header) return '';
  const weights = {};
  header.split(',').forEach(function (part) {
    const pieces = part.trim().split(';');
    const name = pieces[0].trim();
    if (!name) return;
    let q = 1;
    for (let i = 1; i < pieces.length; i += 1) {
      const m = /^\s*q\s*=\s*([0-9.]+)\s*$/.exec(pieces[i]);
      if (m) q = Number(m[1]);
    }
    if (!(name in weights)) weights[name] = q;
  });
  if (weights.br > 0) return 'br';
  if (weights.gzip > 0) return 'gzip';
  return '';
}

// Textdateien werden komprimiert ausgeliefert (Brotli, sonst gzip), wenn der
// Browser es annimmt. Bilder bleiben unverändert. Der Inhalt bleibt gleich.
const COMPRESSIBLE = /^(\.html|\.js|\.css|\.json|\.webmanifest|\.svg|\.txt|\.md)$/;

function serveStatic(req, res, pathname) {
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, withSecurity({})); res.end(); return; }
  const rel = pathname === '/' ? '/index.html' : pathname;
  if (rel === '/server.js' || rel === '/data' || rel.indexOf('/data/') === 0 || rel.indexOf('/.git') === 0) {
    res.writeHead(404, withSecurity({ 'Content-Type': 'text/plain; charset=utf-8' }));
    res.end('Not found');
    return;
  }
  const file = path.normalize(path.join(ROOT, rel));
  if (file !== ROOT && file.indexOf(ROOT + path.sep) !== 0) { res.writeHead(403, withSecurity({})); res.end(); return; }
  fs.stat(file, function (err, st) {
    if (err || !st.isFile()) {
      res.writeHead(404, withSecurity({ 'Content-Type': 'text/plain; charset=utf-8' }));
      res.end('Not found');
      return;
    }
    const ext = path.extname(file).toLowerCase();
    const type = MIME[ext] || 'application/octet-stream';
    const compressible = COMPRESSIBLE.test(ext);
    const encoding = compressible && st.size >= 256 ? pickEncoding(req) : '';
    const headers = { 'Content-Type': type, 'Cache-Control': 'no-cache' };
    if (compressible) headers['Vary'] = 'Accept-Encoding';
    if (encoding) headers['Content-Encoding'] = encoding;
    res.writeHead(200, withSecurity(headers));
    if (req.method === 'HEAD') { res.end(); return; }
    const stream = fs.createReadStream(file);
    stream.on('error', function () { res.destroy(); });
    if (encoding === 'br') {
      const br = zlib.createBrotliCompress({ params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } });
      br.on('error', function () { res.destroy(); });
      stream.pipe(br).pipe(res);
    } else if (encoding === 'gzip') {
      const gz = zlib.createGzip();
      gz.on('error', function () { res.destroy(); });
      stream.pipe(gz).pipe(res);
    } else {
      stream.pipe(res);
    }
  });
}

// ---------------------------------------------------------------------------
// Server starten
// ---------------------------------------------------------------------------

const server = http.createServer(function (req, res) {
  let url, pathname;
  try {
    url = new URL(req.url, 'http://localhost');
    pathname = decodeURIComponent(url.pathname);
  } catch (error) { res.writeHead(400); res.end('Bad request'); return; }
  // Nullbytes im Pfad lassen fs.stat abstürzen (z. B. /%00) – sofort ablehnen.
  if (pathname.indexOf('\0') !== -1) { res.writeHead(400); res.end('Bad request'); return; }
  if (pathname.indexOf('/api/mp/') === 0) {
    handleApi(req, res, pathname).catch(function (error) {
      console.error('API-Fehler:', error);
      if (!res.headersSent) sendJson(res, 500, { ok: false, error: 'server' });
      else { try { res.end(); } catch (e) { /* egal */ } }
    });
    return;
  }
  serveStatic(req, res, pathname);
});

// Regelmäßig prüfen: Sind alle übrigen Spieler bereit und nur noch Offline-Spieler
// übrig, läuft die Runde weiter.
setInterval(function () {
  const now = Date.now();
  Object.keys(db.rooms).forEach(function (code) {
    const room = db.rooms[code];
    if (!room || room.status !== 'playing' || !Array.isArray(room.players)) return;
    const waiting = room.players.some(function (p) {
      return p.active && !p.eliminated && p.state && !p.ready && (now - (p.lastSeen || 0) > OFFLINE_MS);
    });
    if (!waiting) return;
    if (maybeAdvance(room)) { saveDb(); broadcast(room.code); }
  });
}, OFFLINE_SWEEP_MS);

loadDb();
server.listen(PORT, HOST, function () {
  console.log('Exo-Manager läuft auf http://' + HOST + ':' + PORT + ' (Daten: ' + DATA_FILE + ')');
});
