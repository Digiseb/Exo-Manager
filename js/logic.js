/*
 * Exo-Manager – Spiellogik (Ausbau v2)
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 * Level, Tutorial, Bevölkerung, Rohstoffketten, Ereignisse und Runden.
 * Kein DOM, kein Canvas. Läuft im Browser und in Node.
 */
(function (root, factory) {
  'use strict';
  const api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else { root.Exo = root.Exo || {}; root.Exo.logic = api; }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  // Sprachmodul: Texte werden in der aktuellen Sprache ausgegeben. Englisch ist die Basis.
  const I18N = (root && root.Exo && root.Exo.i18n)
    ? root.Exo.i18n
    : (typeof require === 'function' ? (function () { try { return require('./i18n.js'); } catch (error) { return null; } })() : null);

  function tr(text, params) {
    if (I18N) return I18N.t(text, params);
    if (!params) return String(text === undefined || text === null ? '' : text);
    return String(text).replace(/\{(\w+)\}/g, function (match, name) {
      const value = params[name];
      return value === undefined || value === null ? match : String(value);
    });
  }

  // Die Karte ist größer als der Ausschnitt, den man bei 100 % sieht (16 × 12 Felder):
  // je 3 Felder zusätzlich an jeder Seite, damit man über die Karte wandern muss.
  const COLS = 22;
  const ROWS = 18;
  const MAP_OFFSET = Object.freeze({ x: Math.floor((COLS - 16) / 2), y: Math.floor((ROWS - 12) / 2) });
  const BASE_TILE = Object.freeze({ x: 8 + MAP_OFFSET.x, y: 6 + MAP_OFFSET.y });
  const BASE_CAPACITY = 50;
  const BASE_ENERGY = 20;
  // Spielmodi für freies Spiel und Multiplayer. Sie ändern Startvorräte, Verbrauch
  // und (im Multiplayer) die Rundenzahl. Die Kampagne behält ihre feste Balance.
  const GAME_MODES = Object.freeze({
    fast: Object.freeze({ id: 'fast', name: 'Fast', rounds: 8, startMult: 1.5, consumptionMult: 1.0 }),
    standard: Object.freeze({ id: 'standard', name: 'Standard', rounds: 16, startMult: 1, consumptionMult: 0.6 }),
    hard: Object.freeze({ id: 'hard', name: 'Hard', rounds: 24, startMult: 0.8, consumptionMult: 0.6 }),
    endless: Object.freeze({ id: 'endless', name: 'Endless', rounds: 0, startMult: 1, consumptionMult: 0.6, endless: true }),
  });
  const GAME_MODE_ORDER = Object.freeze(['fast', 'standard', 'hard', 'endless']);
  // Endlos-Modus (nur Einzelspieler): Alle 8 abgeschlossenen Runden steigt die Stufe
  // (höchstens Stufe 11). Jede Stufe macht Zwischenfälle und Krankheiten wahrscheinlicher
  // und härter und erhöht den Verbrauch. Der Multiplayer behält seine feste Rundenzahl.
  const ENDLESS = Object.freeze({ stageRounds: 8, maxStage: 11, chanceStep: 0.12, consumeStep: 0.06, extraDeathStep: 2, maxExtraDeaths: 3 });
  // Startvorräte im freien Spiel und im Multiplayer (Basis für den Modus Standard).
  const SANDBOX_START = Object.freeze({ oxygen: 180, food: 260, water: 240, energy: 80, medicine: 4, ore: 2, silicon: 2, ice: 2, metal: 60, chips: 8, wastewater: 0 });
  function normalizeGameMode(id) {
    return Object.prototype.hasOwnProperty.call(GAME_MODES, id) ? id : 'standard';
  }
  // Im Multiplayer gilt immer eine feste Rundenzahl; „Endlos“ gilt nur im Einzelspieler.
  function normalizeMpGameMode(id) {
    const id2 = normalizeGameMode(id);
    return GAME_MODES[id2].endless ? 'standard' : id2;
  }
  function isEndless(state) {
    if (!state || state.mode !== 'sandbox') return false;
    return Boolean(GAME_MODES[normalizeGameMode(state.gameMode)].endless);
  }
  function endlessStage(state) {
    if (!isEndless(state)) return 1;
    const done = Math.max(0, Math.floor(state.roundsCompleted || 0));
    return Math.min(ENDLESS.maxStage, Math.floor(done / ENDLESS.stageRounds) + 1);
  }
  // Stufe, Fortschritt bis zur nächsten Stufe und die Faktoren der Stufe. Null, wenn
  // das Spiel nicht im Endlos-Modus läuft.
  function endlessInfo(state) {
    if (!isEndless(state)) return null;
    const stage = endlessStage(state);
    const steps = stage - 1;
    const done = Math.max(0, Math.floor(state.roundsCompleted || 0));
    const roundsToNext = stage >= ENDLESS.maxStage ? 0 : (Math.floor(done / ENDLESS.stageRounds) + 1) * ENDLESS.stageRounds - done;
    return {
      stage: stage, max: ENDLESS.maxStage, roundsToNext: roundsToNext,
      chanceMult: 1 + steps * ENDLESS.chanceStep,
      consumeMult: 1 + steps * ENDLESS.consumeStep,
      extraDeaths: Math.min(ENDLESS.maxExtraDeaths, Math.floor(steps / ENDLESS.extraDeathStep)),
    };
  }
  function sandboxStart(modeId) {
    const mode = GAME_MODES[normalizeGameMode(modeId)];
    const start = {};
    Object.keys(SANDBOX_START).forEach(function (key) {
      start[key] = Math.round(SANDBOX_START[key] * mode.startMult);
    });
    return start;
  }
  const CHILDHOOD_ROUNDS = 3;
  const BASE_BIRTH_RATE = 0.06;
  // Erwachsene altern jede Runde um 1. Wer ADULT_LIFESPAN Runden alt wird, stirbt an
  // Altersschwäche. Die Startbevölkerung ist gleichmäßig über diese Spanne verteilt.
  const ADULT_LIFESPAN = 30;
  // Pandemie: Ohne Impfstoff dauert ein Ausbruch mehrere Runden. Quarantäne verkürzt
  // ihn und senkt die Todesfälle, kostet aber massiv Produktivität.
  const PANDEMIC_ROUNDS = 4;
  // Zwischenfälle: kleine Geschichten aus der Kolonie, die auch tödlich enden können.
  const INCIDENT_ORDER = Object.freeze(['accident', 'murder', 'game', 'explosion', 'leak', 'comet', 'quake']);
  // Glücksfälle: positive Ereignisse als Gegenstück zu den Zwischenfällen. Höchstens
  // einer pro Runde und nie in derselben Runde wie ein Zwischenfall, Tierangriff,
  // eine Infektion oder Pandemie.
  const FORTUNE_ORDER = Object.freeze(['freighter', 'harvest', 'meteor', 'wedding', 'festival', 'medics']);
  // Kometenstaub verdunkelt den Himmel für einige Runden: Solaranlagen liefern keinen
  // Strom mehr, nur Windräder und Wohnhabitate speisen die Kolonie.
  const COMET_DUST_ROUNDS = 3;
  const WASTE_NOTICE = 80;
  const WASTE_LIMIT = 100;
  // Belegung: 80–100 % der Wohnkapazität gelten als optimal. Darüber ist Überbelegung.
  const OPTIMAL_OCCUPANCY_MIN = 0.8;

  // Wartung: Jedes betriebsbereite Gebäude braucht alle zwei Runden 1 Metall (versetzt
  // nach Runde und Gebäude-ID). Fehlt das Metall, verschleißt das Gebäude: Der Schaden
  // steigt mit jeder verpassten Wartung, bis der Zustand 0 erreicht ist – dann ist das
  // Gebäude eine Ruine und arbeitet nicht mehr, bis es repariert wird.
  const MAINTENANCE = Object.freeze({ cost: Object.freeze({ metal: 1 }), interval: 2, baseWear: 20 });

  const RESOURCE_NAMES = Object.freeze({
    oxygen: 'Oxygen', food: 'Food', water: 'Water', energy: 'Energy', medicine: 'Medicine',
    ore: 'Ore', silicon: 'Silicon', ice: 'Ice', metal: 'Metal', chips: 'Semiconductors', wastewater: 'Wastewater', waste: 'Waste', research: 'Research',
  });

  const TERRAIN_NAMES = Object.freeze({ basalt: 'Rock', regolith: 'Gravel', sand: 'Sand', crater: 'Crater', pond: 'Pond' });
  const DEPOSIT_NAMES = Object.freeze({ ore: 'ore deposit', silicon: 'silicon deposit', ice: 'ice deposit' });
  const DIRS = Object.freeze([{ dx: 1, dy: 0 }, { dx: -1, dy: 0 }, { dx: 0, dy: 1 }, { dx: 0, dy: -1 }]);

  const CATEGORIES = Object.freeze([
    { id: 'basis', name: 'Basics' },
    { id: 'energie', name: 'Energy' },
    { id: 'rohstoffe', name: 'Raw materials' },
    { id: 'industrie', name: 'Industry' },
    { id: 'schutz', name: 'Protection' },
  ]);

  const FOCUS_ORDER = Object.freeze(['balanced', 'supply', 'industry', 'safety', 'family', 'separation', 'population', 'quarantine']);
  const FOCUSES = Object.freeze({
    balanced: Object.freeze({ id: 'balanced', name: 'Balanced', short: 'No bonuses', description: 'No advantages or disadvantages. The colony runs as normal.' }),
    supply: Object.freeze({ id: 'supply', name: 'Supply', short: '+2 food · +2 water · +1 O₂', description: 'Better logistics: +2 food, +2 water and +1 O₂ per round.', supply: Object.freeze({ food: 2, water: 2, oxygen: 1 }) }),
    industry: Object.freeze({ id: 'industry', name: 'Expansion', short: '+25 % material yield', description: 'Mining and manufacturing run at full tilt: +25 % ore, silicon, ice, metal and semiconductors (rounded up).', industryMult: 1.25 }),
    safety: Object.freeze({ id: 'safety', name: 'Safety', short: '+2 health · better protection', description: 'Guards and prevention: +2 health per round. Wild animal attacks are 2 levels weaker, infections need 1 medicine less (min. 1).', healthBonus: 2, beastReduction: 2, medicineReduction: 1 }),
    family: Object.freeze({ id: 'family', name: 'Family', short: '+50 % births · +1 satisfaction', description: 'Child support: birth progress +50 % and +1 satisfaction per round.', birthMult: 1.5, satisfactionBonus: 1 }),
    separation: Object.freeze({ id: 'separation', name: 'Gender Segregation', short: '−50 % births · −2 satisfaction', description: 'Separate living areas for men and women: birth progress falls by 50 % and satisfaction drops by 2 per round.', birthMult: 0.5, satisfactionBonus: -2 }),
    population: Object.freeze({ id: 'population', name: 'Birth Control', short: '−75 % births · −3 satisfaction', description: 'Strict family planning: birth progress falls by 75 % and satisfaction drops by 3 per round. A political tool against overpopulation.', birthMult: 0.25, satisfactionBonus: -3 }),
    quarantine: Object.freeze({ id: 'quarantine', name: 'Quarantine', short: '−55 % output · −4 satisfaction', description: 'Isolation and quarantine: all facilities work at only 45 % output (−55 % productivity) and satisfaction drops by 4 per round. A pandemic spreads much more slowly and causes far fewer deaths. A political tool against epidemics.', workMult: 0.45, pandemicMult: 0.25, satisfactionBonus: -4 }),
  });

  // Forschungsbaum: dauerhafte Upgrades, die mit Forschungspunkten aus Forschungslaboren
  // gekauft werden. Stufe 2 eines Zweigs setzt Stufe 1 voraus.
  const UPGRADE_BRANCHES = Object.freeze([
    Object.freeze({ id: 'energy', name: 'Energy' }),
    Object.freeze({ id: 'health', name: 'Health' }),
    Object.freeze({ id: 'yield', name: 'Yields' }),
    Object.freeze({ id: 'build', name: 'Building' }),
  ]);
  const UPGRADES = Object.freeze({
    solar1: Object.freeze({ id: 'solar1', branch: 'energy', tier: 1, cost: 6, requires: null, name: 'Solar Efficiency', description: 'Solar arrays produce 25 % more energy.' }),
    grid: Object.freeze({ id: 'grid', branch: 'energy', tier: 2, cost: 10, requires: 'solar1', name: 'Energy Grid', description: 'Wind turbines and habitats produce 25 % more energy.' }),
    vaccine: Object.freeze({ id: 'vaccine', branch: 'health', tier: 1, cost: 6, requires: null, name: 'Vaccine', description: 'Pandemics are half as likely, last 1 round less and cause 1 fewer death (at least 1).' }),
    clinicNet: Object.freeze({ id: 'clinicNet', branch: 'health', tier: 2, cost: 10, requires: 'vaccine', name: 'Clinic Network', description: 'Clinics produce 50 % more medicine and give +1 health each.' }),
    drills: Object.freeze({ id: 'drills', branch: 'yield', tier: 1, cost: 6, requires: null, name: 'Mining Drills', description: 'Ore mines, silicon quarries and ice extractors produce 25 % more.' }),
    ghTech: Object.freeze({ id: 'ghTech', branch: 'yield', tier: 2, cost: 10, requires: 'drills', name: 'Greenhouse Techniques', description: 'Greenhouses produce 25 % more food; recycling stations recover 50 % more metal.' }),
    insulation: Object.freeze({ id: 'insulation', branch: 'build', tier: 1, cost: 6, requires: null, name: 'Insulation', description: 'Residents need 20 % less food, water and oxygen.' }),
    robots: Object.freeze({ id: 'robots', branch: 'build', tier: 2, cost: 10, requires: 'insulation', name: 'Maintenance Robots', description: 'Unpaid maintenance causes only half the wear on buildings.' }),
  });
  const UPGRADE_ORDER = Object.freeze(Object.keys(UPGRADES));

  // Alle Werte gelten pro Runde. "powered" = normale Energieversorgung,
  // "unpowered" = Energiemangel (halbe Kraft).
  const BASE_BUILDINGS = Object.freeze({
    home: Object.freeze({ id: 'home', category: 'basis', name: 'Habitat', cost: { metal: 6, chips: 1 }, workers: 0, energyGen: 15, housing: 10, oxygenUse: 1, waterUse: 1, satisfaction: 2, icon: 'home', accent: '#ffb454', card: '+10 housing · +15 energy · +2 satisfaction', upkeep: '1 O₂ + 1 water', summary: 'Housing, solar power and satisfaction. Children grow up here.' }),
    oxygen: Object.freeze({ id: 'oxygen', category: 'basis', name: 'Oxygen Habitat', cost: { metal: 6, chips: 2 }, workers: 2, energyUse: 6, oxygen: { powered: 40, unpowered: 20 }, icon: 'oxygen', accent: '#5fdcff', card: '+40 O₂ per round', upkeep: '6 energy', summary: 'Splits rock and produces breathable oxygen.' }),
    greenhouse: Object.freeze({ id: 'greenhouse', category: 'basis', name: 'Greenhouse', cost: { metal: 5, chips: 1 }, workers: 2, energyUse: 6, waterUse: { powered: 10, unpowered: 6 }, food: { powered: 40, unpowered: 20 }, oxygen: { powered: 3, unpowered: 0 }, icon: 'greenhouse', accent: '#8de28d', card: '+40 food · +3 O₂', upkeep: '10 water + 6 energy', summary: 'Food for adults and children. Needs water and energy.' }),
    clinic: Object.freeze({ id: 'clinic', category: 'basis', name: 'Clinic & Lab', cost: { metal: 8, chips: 2 }, workers: 2, energyUse: 4, waterUse: { powered: 4, unpowered: 4 }, medicine: 2, healthBonus: { powered: 3, unpowered: 0 }, icon: 'clinic', accent: '#7de3c3', card: '+2 medicine · +3 health', upkeep: '4 water + 4 energy', summary: 'Produces medicine and raises health. Protects against infections.' }),
    solar: Object.freeze({ id: 'solar', category: 'energie', name: 'Solar Array', cost: { metal: 4, chips: 2 }, workers: 1, energyGen: 25, icon: 'solar', accent: '#ffd166', card: '+25 energy per round', upkeep: 'No upkeep', summary: 'Reliable power with no running costs.' }),
    wind: Object.freeze({ id: 'wind', category: 'energie', name: 'Wind Turbine', cost: { metal: 5, chips: 1 }, workers: 1, energyGen: 20, icon: 'wind', accent: '#9bd8ff', card: '+20 energy per round', upkeep: 'No upkeep', summary: 'Cheap in semiconductors, delivers slightly less power than solar.' }),
    mine: Object.freeze({ id: 'mine', category: 'rohstoffe', name: 'Ore Mine', cost: { metal: 6 }, workers: 2, energyUse: 6, ore: { powered: 8, unpowered: 4 }, icon: 'mine', accent: '#f0b27a', card: '+8 ore per round', upkeep: '6 energy', summary: 'Extracts ore for the smelter.' }),
    siliconMine: Object.freeze({ id: 'siliconMine', category: 'rohstoffe', name: 'Silicon Quarry', cost: { metal: 6 }, workers: 2, energyUse: 6, silicon: { powered: 3, unpowered: 2 }, icon: 'siliconMine', accent: '#b9c7ff', card: '+3 silicon per round', upkeep: '6 energy', summary: 'Yields silicon for the semiconductor plant.' }),
    iceDrill: Object.freeze({ id: 'iceDrill', category: 'rohstoffe', name: 'Ice Extractor', cost: { metal: 5 }, workers: 2, energyUse: 6, ice: { powered: 4, unpowered: 2 }, icon: 'iceDrill', accent: '#aee9ff', card: '+4 ice per round', upkeep: '6 energy', summary: 'Drills water ice for the water plant.' }),
    smelter: Object.freeze({ id: 'smelter', category: 'industrie', name: 'Smelter', cost: { metal: 6 }, workers: 2, energyUse: 6, input: 'ore', inputPer: { powered: 4, unpowered: 2 }, output: 'metal', outputPer: { powered: 6, unpowered: 3 }, icon: 'smelter', accent: '#ff9b5e', card: '4 ore → 6 metal · up to 5 runs', upkeep: '4 ore per run + 6 energy', summary: 'Melts ore into metal. Metal is needed for almost every building. Up to 5 runs per round.' }),
    fab: Object.freeze({ id: 'fab', category: 'industrie', name: 'Semiconductor Plant', cost: { metal: 8 }, workers: 2, energyUse: 6, input: 'silicon', inputPer: { powered: 4, unpowered: 4 }, output: 'chips', outputPer: { powered: 1, unpowered: 1 }, icon: 'fab', accent: '#c7b8ff', card: '4 silicon → 1 semiconductor · up to 5 runs', upkeep: '4 silicon per run + 6 energy', summary: 'Makes semiconductors for power, water and medicine. Up to 5 runs per round.' }),
    waterPlant: Object.freeze({ id: 'waterPlant', category: 'industrie', name: 'Water Plant', cost: { metal: 6, chips: 1 }, workers: 2, energyUse: 6, input: 'ice', inputPer: { powered: 2, unpowered: 2 }, output: 'water', outputPer: { powered: 20, unpowered: 10 }, icon: 'waterPlant', accent: '#63c7ff', card: '+20 water per run · up to 5 runs', upkeep: 'input per run + 6 energy', summary: 'Turns ice, well water or pond water into drinking water. Up to 5 runs per round.' }),
    wellPump: Object.freeze({ id: 'wellPump', category: 'industrie', name: 'Deep Well Pump', cost: { metal: 5 }, workers: 2, energyUse: 6, feeds: 'water', icon: 'wellPump', accent: '#4fb8e8', card: '+20 water per round (through a Water Plant)', upkeep: '6 energy', summary: 'Pumps liquid water up from deep underground. A Water Plant turns it into drinking water.' }),
    pondPump: Object.freeze({ id: 'pondPump', category: 'industrie', name: 'Pond Pump', cost: { metal: 5 }, workers: 2, energyUse: 6, feeds: 'water', icon: 'pondPump', accent: '#63d0ff', card: '+20 water per round (through a Water Plant)', upkeep: '6 energy', summary: 'Draws liquid water from a pond. A Water Plant turns it into drinking water.' }),
    treatment: Object.freeze({ id: 'treatment', category: 'industrie', name: 'Wastewater Plant', cost: { metal: 8, chips: 1 }, workers: 2, energyUse: 6, treat: { powered: 120, unpowered: 60 }, recycle: { powered: 80, unpowered: 40 }, icon: 'treatment', accent: '#6fe0c0', card: 'Cleans 120 wastewater → 80 water', upkeep: '6 energy', summary: 'Cleans wastewater, returns water and lowers the infection risk.' }),
    recycler: Object.freeze({ id: 'recycler', category: 'industrie', name: 'Recycling Station', cost: { metal: 8, chips: 1 }, workers: 2, energyUse: 6, wasteTreat: { powered: 60, unpowered: 30 }, wastePerMetal: { powered: 30, unpowered: 60 }, icon: 'recycler', accent: '#8de28d', card: 'Cleans 60 waste → 2 metal', upkeep: '6 energy', summary: 'Recycles waste and recovers metal. Keeps hygiene high.' }),
    lab: Object.freeze({ id: 'lab', category: 'industrie', name: 'Research Lab', cost: { metal: 10, chips: 4 }, workers: 3, energyUse: 8, research: { powered: 3, unpowered: 1 }, icon: 'lab', accent: '#b48cff', card: '+3 research per round', upkeep: '8 energy', summary: 'Runs experiments and collects research points. Spend the points on upgrades in the research tree.' }),
  });
  // Wirksame Tabellen: Mods (mods/*.json) ändern nur diese Kopien, nie die Basis.
  let BUILDINGS = BASE_BUILDINGS;

  const ORDER = Object.freeze(['home', 'oxygen', 'greenhouse', 'clinic', 'solar', 'wind', 'mine', 'siliconMine', 'iceDrill', 'smelter', 'fab', 'lab', 'waterPlant', 'wellPump', 'pondPump', 'treatment', 'recycler']);
  // Jedes Verarbeitungsgebäude (Schmelze, Halbleiterwerk, Wasserwerk) schafft bis zu
  // 5 Durchläufe pro Runde – also die Zulieferung von bis zu 5 Quellen.
  const RUNS_PER_PROCESSOR = 5;

  // Anschluss: Ein Anschlussfeld trägt Weg, Stromkabel und Wasserrohr gemeinsam.
  // Die Basis ist der Startpunkt. Gebäude direkt nebeneinander sind automatisch
  // verbunden und reichen den Anschluss weiter.
  const UTILITIES = Object.freeze({
    link: Object.freeze({ id: 'link', category: 'basis', name: 'Connection', cost: Object.freeze({ metal: 2 }), icon: 'link', accent: '#e8d8b0', card: 'Connects buildings to the base · carries path, power and water', upkeep: 'No upkeep', summary: 'Connects a tile to the base. Each connection tile carries path, power cable and water pipe together. Buildings that stand directly next to each other are connected automatically and pass the connection on.' }),
  });
  const UTILITY_ORDER = Object.freeze(['link']);

  // Zaun: wie der Anschluss ein Feldnetz. Zaunfelder schließen sich automatisch an
  // benachbarte Zaunfelder an. Ein geschlossener Zaun um Basis und alle Gebäude hält
  // wilde Tiere fern. Auf Planeten ohne Tiere wird kein Zaun gebraucht.
  const FENCE = Object.freeze({
    id: 'fence', category: 'schutz', name: 'Safety Fence', cost: Object.freeze({ metal: 4 }), icon: 'fence', accent: '#ffb454',
    card: 'Encloses the colony · keeps animals out', upkeep: 'No upkeep',
    summary: 'Fences join up with fence tiles and buildings next to them. A fence that ends at the edge of the field is closed there. A closed fence around the base and all buildings keeps wild animals out. Closed habitats need no fence around each building. On planets without animals no fence is needed.',
  });
  const TOOL_ORDER = Object.freeze(ORDER.concat(UTILITY_ORDER, ['fence']));

  // Gelände- und Anschlussregeln pro Gebäude.
  // terrain: erlaubte Untergründe (Krater sind immer gesperrt)
  // deposit: benötigtes Vorkommen auf dem Feld
  // connect: braucht eine Verbindung zur Basis (direkt neben der Basis, einem
  // angeschlossenen Gebäude oder einem Anschlussfeld)
  const BUILDING_RULES = Object.freeze({
    home: Object.freeze({ terrain: ['basalt', 'regolith'], connect: true, waterRole: 'consumer' }),
    oxygen: Object.freeze({ terrain: ['basalt'], connect: true }),
    greenhouse: Object.freeze({ terrain: ['regolith', 'sand'], connect: true, waterRole: 'consumer' }),
    clinic: Object.freeze({ terrain: ['basalt', 'regolith'], connect: true, waterRole: 'consumer' }),
    solar: Object.freeze({ terrain: ['sand', 'regolith'], connect: true }),
    wind: Object.freeze({ terrain: ['basalt', 'regolith'], connect: true, needsAtmosphere: true }),
    mine: Object.freeze({ terrain: ['basalt', 'regolith'], connect: true, deposit: 'ore' }),
    siliconMine: Object.freeze({ terrain: ['sand', 'regolith'], connect: true, deposit: 'silicon' }),
    iceDrill: Object.freeze({ terrain: ['basalt', 'regolith'], connect: true, deposit: 'ice', needsWaterSource: 'ice' }),
    smelter: Object.freeze({ terrain: ['basalt', 'regolith'], connect: true }),
    fab: Object.freeze({ terrain: ['basalt', 'regolith'], connect: true }),
    waterPlant: Object.freeze({ terrain: ['basalt', 'regolith'], connect: true, waterRole: 'source' }),
    wellPump: Object.freeze({ terrain: ['basalt', 'regolith', 'sand'], connect: true, waterRole: 'source', needsWaterSource: 'well' }),
    pondPump: Object.freeze({ terrain: ['pond'], connect: true, waterRole: 'source', needsWaterSource: 'pond' }),
    treatment: Object.freeze({ terrain: ['basalt'], connect: true, waterRole: 'source' }),
    recycler: Object.freeze({ terrain: ['basalt', 'regolith'], connect: true }),
    lab: Object.freeze({ terrain: ['basalt', 'regolith'], connect: true }),
  });

  // Gebäude-Baum: Gebäude werden freigespielt. Ein Gebäude ist frei, sobald alle
  // genannten Vorbauten im laufenden Spiel mindestens einmal gebaut wurden. Die
  // Basis liefert Energie und Vorräte; deshalb steht am Anfang nur das
  // Sauerstoff-Habitat bereit. Anschlussfelder sind immer frei.
  const BUILDING_TREE = Object.freeze({
    oxygen: Object.freeze([]),
    home: Object.freeze(['oxygen']),
    greenhouse: Object.freeze(['oxygen']),
    fence: Object.freeze(['oxygen']),
    solar: Object.freeze(['oxygen']),
    waterPlant: Object.freeze(['oxygen']),
    iceDrill: Object.freeze(['oxygen']),
    wellPump: Object.freeze(['oxygen']),
    pondPump: Object.freeze(['oxygen']),
    wind: Object.freeze(['solar']),
    mine: Object.freeze(['home']),
    siliconMine: Object.freeze(['mine']),
    smelter: Object.freeze(['mine']),
    clinic: Object.freeze(['home', 'greenhouse']),
    fab: Object.freeze(['siliconMine', 'smelter']),
    treatment: Object.freeze(['waterPlant', 'home']),
    recycler: Object.freeze(['greenhouse', 'waterPlant']),
    lab: Object.freeze(['fab', 'clinic']),
  });

  // Ereigniskarten für Einzelspieler-Runden. Jede Karte bietet zwei Entscheidungen
  // mit einfachen, immer nicht-tödlichen Folgen.
  const BASE_EVENT_CARDS = Object.freeze([
    Object.freeze({ id: 'dust', title: 'Meteor dust cloud', text: 'A dust cloud from a distant impact drifts over the colony. It carries valuable particles – and a lot of fine grit.', choices: Object.freeze([
      Object.freeze({ label: 'Collect the dust', result: 'Meteor dust collected: valuable raw materials for the colony.', effects: Object.freeze({ silicon: 4, metal: 6 }) }),
      Object.freeze({ label: 'Seal the base and windows', result: 'Base sealed: the settlers stay safe and calm.', effects: Object.freeze({ satisfaction: 3 }) }),
    ]) }),
    Object.freeze({ id: 'trader', title: 'Wandering trader', text: 'A trader in a patched-up shuttle drops by and offers a quick deal: water for building material.', choices: Object.freeze([
      Object.freeze({ label: 'Trade 10 water for 12 metal', result: 'Trade done: fresh metal for the warehouse.', effects: Object.freeze({ water: -10, metal: 12 }) }),
      Object.freeze({ label: 'Politely decline', result: 'The trader moves on. The settlers appreciate the calm routine.', effects: Object.freeze({ satisfaction: 1 }) }),
    ]) }),
    Object.freeze({ id: 'pod', title: 'Drifting supply pod', text: 'An old supply pod drifts into orbit around the planet. It could hold spare parts and medicine.', choices: Object.freeze([
      Object.freeze({ label: 'Bring the pod down', result: 'Pod recovered: spare parts and medicine for the colony.', effects: Object.freeze({ metal: 8, chips: 2, medicine: 1 }) }),
      Object.freeze({ label: 'Let it drift on', result: 'The pod drifts away. The settlers keep their focus on the colony.', effects: Object.freeze({ satisfaction: 2 }) }),
    ]) }),
    Object.freeze({ id: 'festival', title: 'Colony festival', text: 'The settlers ask for an evening off: music, lights and a shared meal in the landing area.', choices: Object.freeze([
      Object.freeze({ label: 'Hold a festival (12 food)', result: 'The festival lifts the mood across the whole colony.', effects: Object.freeze({ food: -12, satisfaction: 8 }) }),
      Object.freeze({ label: 'Keep it small', result: 'A quiet evening – the settlers are content.', effects: Object.freeze({ satisfaction: 2 }) }),
    ]) }),
  ]);
  let EVENT_CARDS = BASE_EVENT_CARDS;

  // ---------------------------------------------------------------------------
  // Tutorial und Level
  // ---------------------------------------------------------------------------

  const TUTORIAL_STEPS = Object.freeze([
    { id: 'oxygen', title: 'Build an Oxygen Habitat.', hint: 'Only on rock. Each colonist breathes 1 O₂ per round. If the stock hits 0, a colonist dies.' },
    { id: 'home', title: 'Build a Habitat.', hint: 'Not in craters or on sand. Right next to the base it is connected automatically.' },
    { id: 'connect', title: 'Connect a building with one click.', hint: 'Buildings directly next to the base or to another connected building need no line. For a gap, pick "Connection" in the "Basics" category and click a tile. Each connection tile carries path, power cable and water pipe together. Buildings directly next to each other share the connection.' },
    { id: 'power', title: 'Build a Solar Array or a Wind Turbine.', hint: 'Both supply energy. Wind turbines only run on planets with an atmosphere. Otherwise you need solar arrays.' },
    { id: 'metal', title: 'Build an Ore Mine and a Smelter.', hint: 'The mine needs an ore deposit (orange chunks). The smelter turns ore into metal.' },
    { id: 'chips', title: 'Build a Silicon Quarry and a Semiconductor Plant.', hint: 'The quarry needs a silicon deposit (bright crystals). Semiconductors are used in many facilities.' },
    { id: 'water', title: 'Get water for the colony.', hint: 'On planets with no or very thin air, build an Ice Extractor and a Water Plant. On other planets, build a Deep Well Pump or a Pond Pump on a pond tile, and a Water Plant. One Water Plant processes up to five sources. All must be connected to the base.' },
    { id: 'food', title: 'Build a Greenhouse.', hint: 'Only on gravel or sand. Food only grows with water, energy and a connection to the base.' },
    { id: 'fence', title: 'Build a Safety Fence.', hint: 'Wild animals attack the colony on planets with an oxygen atmosphere. Fences join up like connections and with buildings. A fence that ends at the edge of the field is closed there. A closed fence around the base and all buildings keeps the animals out.' },
    { id: 'focus', title: 'Pick a policy (e.g. Supply).', hint: 'Policies tell the colony what matters most next.' },
    { id: 'clinic', title: 'Build a Clinic.', hint: 'The clinic produces medicine and improves health. It needs water and a connection to the base.' },
    { id: 'treatment', title: 'Build a Wastewater Plant.', hint: 'Only on rock. It cleans wastewater and returns water to the supply.' },
    { id: 'recycler', title: 'Build a Recycling Station.', hint: 'It recycles waste, recovers metal and keeps hygiene high. Needs energy and a connection.' },
    { id: 'target', title: 'Reach 60 residents.', hint: 'Build more habitats and greenhouses. Children grow up after 3 rounds and then start families.' },
  ]);

  const LEVELS = Object.freeze([
    Object.freeze({
      id: 'landung', index: 0, name: 'Landing', subtitle: 'Tutorial', target: 60, tutorial: true,
      intro: 'Small colony, clear tasks. Get to know terrain, deposits and connections. Buildings next to each other connect automatically.',
      startAdults: 50, startChildren: [], start: { oxygen: 320, food: 480, water: 450, energy: 150, medicine: 8, ore: 2, silicon: 2, ice: 2, metal: 260, chips: 45, wastewater: 0 }, satisfaction: 76, health: 86,
      beastsChance: 0, infectionChance: 0, windfallChance: 0.08, incidentChance: 0, pandemicChance: 0, fortuneChance: 0,
      scriptedEvents: Object.freeze({ 14: 'infection' }),
    }),
    Object.freeze({
      id: 'aufbruch', index: 1, name: 'Breakout', subtitle: 'Level 2', target: 75, tutorial: false,
      intro: 'The colony is growing. Watch the terrain, the deposits and the connections. Buildings next to each other are connected automatically.',
      startAdults: 50, startChildren: [], start: { oxygen: 320, food: 440, water: 420, energy: 140, medicine: 8, ore: 2, silicon: 2, ice: 2, metal: 120, chips: 16, wastewater: 0 }, satisfaction: 74, health: 84,
      startBuildings: Object.freeze([
        { type: 'home', x: 7, y: 5 }, { type: 'greenhouse', x: 7, y: 7 }, { type: 'waterPlant', x: 8, y: 7 }, { type: 'oxygen', x: 9, y: 7 },
        { type: 'solar', x: 9, y: 5 }, { type: 'wind', x: 10, y: 5 }, { type: 'smelter', x: 10, y: 6 }, { type: 'fab', x: 11, y: 6 },
        { type: 'siliconMine', x: 6, y: 5 }, { type: 'mine', x: 6, y: 6 }, { type: 'iceDrill', x: 11, y: 7 }, { type: 'fence', x: 6, y: 7 },
      ]),
      startTerrain: Object.freeze({
        '7,5': { kind: 'regolith' }, '7,7': { kind: 'regolith' }, '8,7': { kind: 'basalt' }, '9,7': { kind: 'basalt' },
        '9,5': { kind: 'sand' }, '10,5': { kind: 'regolith' }, '10,6': { kind: 'basalt' }, '11,6': { kind: 'regolith' },
        '6,5': { kind: 'sand', deposit: 'silicon' }, '6,6': { kind: 'basalt', deposit: 'ore' }, '11,7': { kind: 'regolith', deposit: 'ice' }, '6,7': { kind: 'regolith' },
      }),
      beastsChance: 0.09, infectionChance: 0.07, windfallChance: 0.07, incidentChance: 0.10, pandemicChance: 0.05, fortuneChance: 0.10,
      scriptedEvents: Object.freeze({ 5: 'beasts', 10: 'infection', 15: 'beasts', 20: 'infection', 25: 'beasts' }),
    }),
    Object.freeze({
      id: 'bestaendigkeit', index: 2, name: 'Endurance', subtitle: 'Level 3', target: 90, tutorial: false,
      intro: 'Big colony, harsh conditions. Keep connections, protection and supplies intact.',
      startAdults: 50, startChildren: [], start: { oxygen: 320, food: 420, water: 420, energy: 140, medicine: 8, ore: 4, silicon: 2, ice: 2, metal: 120, chips: 16, wastewater: 40 }, satisfaction: 72, health: 82,
      startBuildings: Object.freeze([
        { type: 'solar', x: 6, y: 4 }, { type: 'home', x: 7, y: 4 }, { type: 'home', x: 9, y: 4 }, { type: 'solar', x: 12, y: 3 }, { type: 'oxygen', x: 12, y: 4 },
        { type: 'solar', x: 6, y: 3 }, { type: 'solar', x: 10, y: 3 },
        { type: 'solar', x: 5, y: 5 }, { type: 'siliconMine', x: 6, y: 5 }, { type: 'iceDrill', x: 10, y: 5 }, { type: 'fab', x: 11, y: 5 },
        { type: 'mine', x: 4, y: 5 }, { type: 'treatment', x: 4, y: 6 }, { type: 'smelter', x: 6, y: 6 }, { type: 'smelter', x: 10, y: 6 }, { type: 'clinic', x: 12, y: 7 }, { type: 'mine', x: 11, y: 4 },
        { type: 'siliconMine', x: 5, y: 7 }, { type: 'waterPlant', x: 6, y: 7 }, { type: 'greenhouse', x: 7, y: 7 }, { type: 'waterPlant', x: 8, y: 7 }, { type: 'greenhouse', x: 9, y: 7 }, { type: 'oxygen', x: 10, y: 7 }, { type: 'iceDrill', x: 11, y: 7 },
        { type: 'fence', x: 7, y: 8 }, { type: 'fence', x: 9, y: 8 },
      ]),
      startTerrain: Object.freeze({
        '6,4': { kind: 'sand' }, '7,4': { kind: 'regolith' }, '9,4': { kind: 'regolith' }, '10,4': { kind: 'sand' }, '12,4': { kind: 'basalt' },
        '6,3': { kind: 'sand' },
        '8,4': { kind: 'regolith' }, '8,3': { kind: 'regolith' }, '8,2': { kind: 'regolith' },
        '11,3': { kind: 'regolith' }, '10,3': { kind: 'regolith' }, '12,3': { kind: 'regolith' }, '11,2': { kind: 'regolith' },
        '5,4': { kind: 'regolith' }, '4,4': { kind: 'regolith' }, '5,3': { kind: 'regolith' }, '4,3': { kind: 'regolith' }, '3,3': { kind: 'regolith' },
        '5,5': { kind: 'sand' }, '6,5': { kind: 'sand', deposit: 'silicon' }, '10,5': { kind: 'regolith', deposit: 'ice' }, '11,5': { kind: 'regolith' },
        '4,5': { kind: 'basalt', deposit: 'ore' }, '11,4': { kind: 'regolith', deposit: 'ore' },
        '4,6': { kind: 'basalt' }, '6,6': { kind: 'basalt' }, '10,6': { kind: 'basalt' }, '12,7': { kind: 'regolith' }, '13,6': { kind: 'regolith' },
        '5,7': { kind: 'sand', deposit: 'silicon' }, '6,7': { kind: 'basalt' }, '7,7': { kind: 'regolith' }, '8,7': { kind: 'basalt' }, '9,7': { kind: 'regolith' }, '10,7': { kind: 'basalt' }, '11,7': { kind: 'regolith', deposit: 'ice' },
        '7,8': { kind: 'regolith' }, '9,8': { kind: 'regolith' },
      }),
      beastsChance: 0.11, infectionChance: 0.09, windfallChance: 0.06, incidentChance: 0.12, pandemicChance: 0.08, fortuneChance: 0.10,
      scriptedEvents: Object.freeze({ 4: 'beasts', 9: 'infection', 13: 'beasts', 17: 'infection', 21: 'beasts', 25: 'infection', 29: 'beasts', 33: 'infection' }),
    }),
  ]);

  // Wählbare Planeten. Die Atmosphäre entscheidet, ob Windräder laufen.
  // water: woher das Wasser kommt – 'ice' (Eis, das geschmolzen wird), 'well'
  // (flüssiges Wasser tief im Boden) oder 'pond' (Teiche an der Oberfläche).
  // Kraterzahl und Vorkommen verändern die Geländeerzeugung.
  const BASE_PLANETS = Object.freeze([
    Object.freeze({
      id: 'kepler', name: 'Kepler-442 b', tag: 'Thin atmosphere', atmosphere: true, oxygen: true, animals: true, atmosphereText: 'thin atmosphere', water: 'ice',
      color: '#ffb454',
      description: 'Temperate world with a thin oxygen atmosphere. The air is too thin for liquid water: ice lies on the ground, and an Ice Extractor and a Water Plant turn it into drinking water. Wind turbines run and animals live here, so a fence must surround the colony. Balanced deposits, 5–7 craters.',
      craterBase: 5, deposits: Object.freeze({ ore: 12, silicon: 9, ice: 9 }),
    }),
    Object.freeze({
      id: 'gaia', name: 'Gaia-7', tag: 'Earth-like', atmosphere: true, oxygen: true, animals: true, atmosphereText: 'breathable atmosphere', water: 'pond',
      color: '#7ddc8a', biome: 'green',
      description: 'Green, Earth-like world with a breathable atmosphere and a mild climate. Water is liquid: ponds cover parts of the land. A Pond Pump draws water from a pond, and a Water Plant turns it into drinking water. Wind turbines run and animals live here, so a fence must surround the colony. Fewer craters (3–6) and slightly richer deposits.',
      craterBase: 3, deposits: Object.freeze({ ore: 12, silicon: 10 }),
    }),
    Object.freeze({
      id: 'erebus', name: 'Erebus-9', tag: 'Dense atmosphere', atmosphere: true, oxygen: false, animals: false, atmosphereText: 'dense atmosphere', water: 'well',
      color: '#ff8a5c',
      description: 'Volcanic world with a dense, oxygen-free atmosphere. The ground is dry: a Deep Well Pump brings liquid water up from deep underground, and a Water Plant turns it into drinking water. Wind turbines run, but there are no animals and no fence is needed. Many craters (8–10), but rich ore deposits (+4 ore).',
      craterBase: 8, deposits: Object.freeze({ ore: 15, silicon: 9 }),
    }),
    Object.freeze({
      id: 'nyx', name: 'Nyx-4', tag: 'No atmosphere', atmosphere: false, oxygen: false, animals: false, atmosphereText: 'no atmosphere – no wind turbines', water: 'ice',
      color: '#8fb7ff',
      description: 'Airless world: wind turbines are locked, only solar arrays supply power. There is no liquid water: ice lies on the ground, and an Ice Extractor and a Water Plant turn it into drinking water. No animals live here, so no fence is needed. Lots of sand and rich silicon deposits (+4 silicon).',
      craterBase: 5, deposits: Object.freeze({ ore: 12, silicon: 12, ice: 9 }),
    }),
  ]);
  let PLANETS = BASE_PLANETS;

  // Woher das Wasser auf einem Planeten kommt: 'ice', 'well' oder 'pond'.
  function planetWater(planet) {
    return (planet && planet.water) || 'ice';
  }

  // Freies Spiel: immer verfügbar, kein Tutorial, kein Ende am Ziel.
  const SANDBOX_LEVEL = Object.freeze({
    id: 'sandbox', index: 3, name: 'Free Play', subtitle: 'Sandbox', target: 100, tutorial: false, sandbox: true,
    intro: 'Free sandbox with no mission constraints. Build at your own pace; from 100 residents the goal counts as reached, but you can keep building.',
    startAdults: 50, startChildren: [], start: { oxygen: 320, food: 480, water: 450, energy: 150, medicine: 6, ore: 4, silicon: 4, ice: 4, metal: 260, chips: 45, wastewater: 0 }, satisfaction: 76, health: 86,
    beastsChance: 0.09, infectionChance: 0.07, windfallChance: 0.08, incidentChance: 0.08, pandemicChance: 0.04, fortuneChance: 0.10,
    scriptedEvents: Object.freeze({}),
  });

  function getPlanet(planetId) {
    for (let i = 0; i < PLANETS.length; i += 1) if (PLANETS[i].id === planetId) return PLANETS[i];
    return PLANETS[0];
  }

  // ---------------------------------------------------------------------------
  // Mods: Daten aus mods/*.json
  // ---------------------------------------------------------------------------
  // Mods sind reine Daten, kein Code. Jede Datei wird geprüft; ungültige Dateien
  // werden mit Meldung abgelehnt, die übrigen Mods und das Spiel laufen weiter.
  // Neue Planeten und Ereigniskarten kommen dazu, Gebäude nur mit geänderten
  // Werten bestehender Typen (Symbole, Baum und Prüfungen sind fest).
  const MOD_ID_RE = /^[a-z][a-z0-9-]{1,31}$/;
  const MOD_PLANET_ID_RE = /^[a-z][a-z0-9-]{1,19}$/;
  const MOD_COLOR_RE = /^#[0-9a-fA-F]{6}$/;
  const MOD_TOP_KEYS = ['id', 'name', 'version', 'description', 'planets', 'buildings', 'events'];
  const MOD_PLANET_KEYS = ['id', 'name', 'tag', 'description', 'atmosphere', 'oxygen', 'animals', 'atmosphereText', 'water', 'color', 'biome', 'craterBase', 'deposits'];
  const MOD_EVENT_KEYS = ['id', 'title', 'text', 'choices'];
  const MOD_CHOICE_KEYS = ['label', 'result', 'effects'];
  const MOD_EVENT_EFFECTS = ['oxygen', 'food', 'water', 'energy', 'medicine', 'ore', 'silicon', 'ice', 'metal', 'chips', 'satisfaction', 'health'];
  const MOD_BUILDING_BLOCKED = ['name', 'icon', 'accent', 'category', 'input', 'output', 'feeds'];
  let MODS = [];
  let MOD_ERRORS = [];
  let MOD_SIGNATURE = '00000000';

  function modIsObject(v) { return Boolean(v) && typeof v === 'object' && !Array.isArray(v); }
  function modHas(obj, key) { return Object.prototype.hasOwnProperty.call(obj, key); }
  function modUnknownKeys(obj, allowed, where, errors) {
    Object.keys(obj).forEach(function (key) {
      if (allowed.indexOf(key) === -1) errors.push(where + ': unknown field "' + key + '"');
    });
  }
  function modNumber(value, field, min, max, integer, errors) {
    if (typeof value !== 'number' || !isFinite(value)) { errors.push(field + ' must be a number'); return null; }
    if (integer && Math.floor(value) !== value) { errors.push(field + ' must be a whole number'); return null; }
    if (value < min || value > max) { errors.push(field + ' must be between ' + min + ' and ' + max); return null; }
    return value;
  }
  function modPlainText(value, field, minLen, maxLen, errors) {
    if (typeof value !== 'string' || value.trim().length < minLen || value.length > maxLen) {
      errors.push(field + ' must be a text with ' + minLen + '\u2013' + maxLen + ' characters');
      return false;
    }
    return true;
  }
  function applyModPlanet(raw, trial, errors, count) {
    const where = 'planet ' + (count + 1);
    if (!modIsObject(raw)) { errors.push(where + ': must be an object'); return; }
    modUnknownKeys(raw, MOD_PLANET_KEYS, where, errors);
    if (typeof raw.id !== 'string' || !MOD_PLANET_ID_RE.test(raw.id)) { errors.push(where + ': id must be 2\u201320 lowercase letters, digits or "-"'); return; }
    const id = raw.id;
    const w = 'planet "' + id + '"';
    let fromBase = false, existing = null;
    for (let i = 0; i < BASE_PLANETS.length; i += 1) if (BASE_PLANETS[i].id === id) { fromBase = true; break; }
    for (let i = 0; i < trial.length; i += 1) if (trial[i].id === id) { existing = trial[i]; break; }
    const isOverride = Boolean(existing);
    if (isOverride && !fromBase) { errors.push(w + ': another mod already defines this planet'); return; }
    const merged = isOverride ? Object.assign({}, existing) : {
      id: id, name: '', tag: '', description: '', atmosphere: true, oxygen: true, animals: true,
      atmosphereText: '', water: 'ice', color: '#9bd8ff', craterBase: 5, deposits: { ore: 12, silicon: 9, ice: 9 },
    };
    if (modHas(raw, 'name')) { if (modPlainText(raw.name, w + ': name', 1, 40, errors)) merged.name = raw.name; }
    else if (!isOverride) errors.push(w + ': name is required');
    if (modHas(raw, 'tag')) { if (modPlainText(raw.tag, w + ': tag', 1, 60, errors)) merged.tag = raw.tag; }
    else if (!isOverride) errors.push(w + ': tag is required');
    if (modHas(raw, 'description')) { if (modPlainText(raw.description, w + ': description', 1, 400, errors)) merged.description = raw.description; }
    else if (!isOverride) errors.push(w + ': description is required');
    if (modHas(raw, 'atmosphereText')) { if (modPlainText(raw.atmosphereText, w + ': atmosphereText', 1, 80, errors)) merged.atmosphereText = raw.atmosphereText; }
    if (modHas(raw, 'color')) {
      if (typeof raw.color === 'string' && MOD_COLOR_RE.test(raw.color)) merged.color = raw.color;
      else errors.push(w + ': color must be a colour like "#ffb454"');
    }
    ['atmosphere', 'oxygen', 'animals'].forEach(function (key) {
      if (!modHas(raw, key)) return;
      if (typeof raw[key] === 'boolean') merged[key] = raw[key];
      else errors.push(w + ': ' + key + ' must be true or false');
    });
    if (!isOverride) {
      if (!modHas(raw, 'oxygen')) merged.oxygen = merged.atmosphere;
      if (!modHas(raw, 'animals')) merged.animals = merged.atmosphere;
    }
    if (modHas(raw, 'water')) {
      if (raw.water === 'ice' || raw.water === 'well' || raw.water === 'pond') merged.water = raw.water;
      else errors.push(w + ': water must be "ice", "well" or "pond"');
    }
    if (modHas(raw, 'biome')) {
      if (raw.biome === 'green') merged.biome = 'green';
      else errors.push(w + ': biome must be "green"');
    }
    if (modHas(raw, 'craterBase')) {
      const n = modNumber(raw.craterBase, w + ': craterBase', 0, 12, true, errors);
      if (n !== null) merged.craterBase = n;
    }
    if (modHas(raw, 'deposits')) {
      if (!modIsObject(raw.deposits)) errors.push(w + ': deposits must be an object like {"ore": 12, "silicon": 9}');
      else {
        const dep = Object.assign({}, merged.deposits);
        Object.keys(raw.deposits).forEach(function (res) {
          if (res !== 'ore' && res !== 'silicon' && res !== 'ice') { errors.push(w + ': deposits has an unknown field "' + res + '"'); return; }
          const n = modNumber(raw.deposits[res], w + ': deposits.' + res, 0, 24, true, errors);
          if (n !== null) dep[res] = n;
        });
        merged.deposits = dep;
      }
    }
    merged.atmosphereText = merged.atmosphereText || merged.tag;
    if (isOverride) {
      for (let i = 0; i < trial.length; i += 1) if (trial[i].id === id) { trial[i] = merged; break; }
    } else {
      trial.push(merged);
    }
  }
  function applyModBuilding(raw, trialBuildings, errors, count) {
    const where = 'building ' + (count + 1);
    if (!modIsObject(raw)) { errors.push(where + ': must be an object'); return; }
    if (typeof raw.id !== 'string' || !modHas(BASE_BUILDINGS, raw.id)) { errors.push(where + ': unknown building id'); return; }
    const id = raw.id, baseDef = BASE_BUILDINGS[id], w = 'building "' + id + '"';
    const merged = Object.assign({}, trialBuildings[id]);
    let changes = 0;
    Object.keys(raw).forEach(function (key) {
      if (key === 'id') return;
      const value = raw[key];
      if (key === 'cost') {
        if (!modIsObject(value)) { errors.push(w + ': cost must be an object'); return; }
        Object.keys(value).forEach(function (res) {
          if (!modHas(baseDef.cost, res)) { errors.push(w + ': cost field "' + res + '" cannot be changed'); return; }
          const n = modNumber(value[res], w + ': cost.' + res, 0, 999, true, errors);
          if (n === null) return;
          merged.cost = Object.assign({}, merged.cost);
          merged.cost[res] = n;
          changes += 1;
        });
        return;
      }
      if (key === 'card' || key === 'upkeep' || key === 'summary') {
        if (modPlainText(value, w + ': ' + key, 1, 300, errors)) { merged[key] = value; changes += 1; }
        return;
      }
      if (!modHas(baseDef, key) || MOD_BUILDING_BLOCKED.indexOf(key) !== -1) { errors.push(w + ': field "' + key + '" cannot be changed'); return; }
      const target = baseDef[key];
      if (typeof target === 'number') {
        const n = modNumber(value, w + ': ' + key, 0, 9999, true, errors);
        if (n !== null) { merged[key] = n; changes += 1; }
        return;
      }
      if (modIsObject(target) && modHas(target, 'powered')) {
        if (!modIsObject(value)) { errors.push(w + ': ' + key + ' must be an object like {"powered": 10, "unpowered": 5}'); return; }
        const next = Object.assign({}, target);
        let used = 0;
        Object.keys(value).forEach(function (part) {
          if (part !== 'powered' && part !== 'unpowered') { errors.push(w + ': ' + key + ' has an unknown field "' + part + '"'); return; }
          const n = modNumber(value[part], w + ': ' + key + '.' + part, 0, 9999, true, errors);
          if (n !== null) { next[part] = n; used += 1; }
        });
        if (used) { merged[key] = next; changes += 1; }
        return;
      }
      errors.push(w + ': field "' + key + '" cannot be changed');
    });
    if (!changes && !errors.length) errors.push(w + ': no value changed');
    if (changes) trialBuildings[id] = merged;
  }
  function applyModEvent(raw, trialEvents, errors, count) {
    const where = 'event ' + (count + 1);
    if (!modIsObject(raw)) { errors.push(where + ': must be an object'); return; }
    modUnknownKeys(raw, MOD_EVENT_KEYS, where, errors);
    if (typeof raw.id !== 'string' || !MOD_ID_RE.test(raw.id)) { errors.push(where + ': id must be 2\u201332 lowercase letters, digits or "-"'); return; }
    const id = raw.id, w = 'event "' + id + '"';
    for (let i = 0; i < trialEvents.length; i += 1) if (trialEvents[i].id === id) { errors.push(w + ': an event with this id already exists'); return; }
    if (!modPlainText(raw.title, w + ': title', 1, 120, errors) || !modPlainText(raw.text, w + ': text', 1, 600, errors)) return;
    if (!Array.isArray(raw.choices) || raw.choices.length < 2 || raw.choices.length > 4) { errors.push(w + ': choices must be a list of 2\u20134 choices'); return; }
    const choices = [];
    raw.choices.forEach(function (choice, index) {
      const cw = w + ': choice ' + (index + 1);
      if (!modIsObject(choice)) { errors.push(cw + ': must be an object'); return; }
      modUnknownKeys(choice, MOD_CHOICE_KEYS, cw, errors);
      modPlainText(choice.label, cw + ': label', 1, 120, errors);
      modPlainText(choice.result, cw + ': result', 1, 200, errors);
      if (!modIsObject(choice.effects) || !Object.keys(choice.effects).length) { errors.push(cw + ': effects must be a non-empty object'); return; }
      const effects = {};
      Object.keys(choice.effects).forEach(function (res) {
        if (MOD_EVENT_EFFECTS.indexOf(res) === -1) { errors.push(cw + ': effect "' + res + '" is not allowed'); return; }
        const n = modNumber(choice.effects[res], cw + ': effects.' + res, -100, 100, true, errors);
        if (n === null) return;
        if (n === 0) { errors.push(cw + ': effects.' + res + ' must not be 0'); return; }
        effects[res] = n;
      });
      choices.push({ label: choice.label, result: choice.result, effects: effects });
    });
    if (errors.length) return;
    trialEvents.push({ id: id, title: raw.title, text: raw.text, choices: choices });
  }
  function validateMod(data, trialPlanets, trialBuildings, trialEvents) {
    const errors = [];
    if (!modIsObject(data)) { errors.push('the file must contain one JSON object'); return errors; }
    modUnknownKeys(data, MOD_TOP_KEYS, 'mod', errors);
    if (typeof data.id !== 'string' || !MOD_ID_RE.test(data.id)) errors.push('mod: id must be 3\u201332 lowercase letters, digits or "-"');
    if (!modPlainText(data.name, 'mod: name', 1, 80, errors)) { /* Meldung steht schon in errors */ }
    if (modHas(data, 'version')) {
      if (modNumber(data.version, 'mod: version', 1, 999, true, errors) === null) { /* Meldung steht schon in errors */ }
    }
    if (modHas(data, 'description') && (typeof data.description !== 'string' || data.description.length > 300)) errors.push('mod: description must be a text with at most 300 characters');
    ['planets', 'buildings', 'events'].forEach(function (key) {
      if (modHas(data, key) && !Array.isArray(data[key])) errors.push('mod: ' + key + ' must be a list');
    });
    const total = (Array.isArray(data.planets) ? data.planets.length : 0) + (Array.isArray(data.buildings) ? data.buildings.length : 0) + (Array.isArray(data.events) ? data.events.length : 0);
    if (!total) errors.push('mod: it has no planets, buildings or events');
    if (errors.length) return errors;
    (data.planets || []).forEach(function (raw, i) { applyModPlanet(raw, trialPlanets, errors, i); });
    (data.buildings || []).forEach(function (raw, i) { applyModBuilding(raw, trialBuildings, errors, i); });
    (data.events || []).forEach(function (raw, i) { applyModEvent(raw, trialEvents, errors, i); });
    return errors;
  }
  function modCanonical(value) {
    if (Array.isArray(value)) return '[' + value.map(modCanonical).join(',') + ']';
    if (modIsObject(value)) return '{' + Object.keys(value).sort().map(function (k) { return JSON.stringify(k) + ':' + modCanonical(value[k]); }).join(',') + '}';
    return JSON.stringify(value);
  }
  function modSignatureFor(list) {
    const text = modCanonical(list);
    let hash = 0x811c9dc5;
    for (let i = 0; i < text.length; i += 1) { hash ^= text.charCodeAt(i); hash = Math.imul(hash, 0x01000193); }
    return ('00000000' + (hash >>> 0).toString(16)).slice(-8);
  }
  // Lädt Dateien [{ name, text }] als Mods. Gibt Kennung, geladene Mod-IDs und
  // Fehler zurück; wirft nie. Die Basiswerte werden vorher wiederhergestellt.
  function loadMods(files) {
    PLANETS = BASE_PLANETS;
    BUILDINGS = BASE_BUILDINGS;
    EVENT_CARDS = BASE_EVENT_CARDS;
    MODS = [];
    MOD_ERRORS = [];
    const list = Array.isArray(files) ? files : [];
    const usedIds = {};
    list.forEach(function (file, index) {
      const name = modIsObject(file) && typeof file.name === 'string' && file.name ? file.name : 'mod-' + (index + 1) + '.json';
      let data;
      try {
        if (modIsObject(file) && typeof file.text === 'string') data = JSON.parse(file.text);
        else if (modIsObject(file) && modHas(file, 'data')) data = file.data;
        else throw new Error('no JSON text');
      } catch (error) {
        MOD_ERRORS.push({ file: name, message: 'Invalid JSON: ' + (error && error.message ? error.message : 'syntax error') });
        return;
      }
      const trialPlanets = PLANETS.slice();
      const trialBuildings = Object.assign({}, BUILDINGS);
      const trialEvents = EVENT_CARDS.slice();
      const errors = validateMod(data, trialPlanets, trialBuildings, trialEvents);
      const modId = modIsObject(data) && typeof data.id === 'string' ? data.id : '';
      if (!errors.length && usedIds[modId]) errors.push('mod: id "' + modId + '" is already used by another file');
      if (errors.length) {
        errors.forEach(function (message) { MOD_ERRORS.push({ file: name, message: message }); });
        return;
      }
      usedIds[modId] = true;
      PLANETS = trialPlanets;
      BUILDINGS = trialBuildings;
      EVENT_CARDS = trialEvents;
      MODS.push(JSON.parse(JSON.stringify(data)));
    });
    MOD_SIGNATURE = modSignatureFor(MODS);
    return { mods: MODS.map(function (m) { return m.id; }), errors: MOD_ERRORS.slice(), signature: MOD_SIGNATURE };
  }
  function resetMods() { return loadMods([]); }
  function modInfo() { return { mods: MODS.map(function (m) { return m.id; }), errors: MOD_ERRORS.slice(), signature: MOD_SIGNATURE, count: MODS.length }; }
  function hasMods() { return MODS.length > 0; }
  function modSignature() { return MOD_SIGNATURE; }
  MOD_SIGNATURE = modSignatureFor(MODS);

  // ---------------------------------------------------------------------------
  // Gelände
  // ---------------------------------------------------------------------------

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hash2(x, y, seed) {
    let h = Math.imul(x + 374761393, 668265263) ^ Math.imul(y + 1274126177, 2246822519);
    h ^= Math.imul(seed | 0, 3266489917);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }
  function smooth(t) { return t * t * (3 - 2 * t); }
  function valueNoise(x, y, seed) {
    const xi = Math.floor(x), yi = Math.floor(y), xf = smooth(x - xi), yf = smooth(y - yi);
    const a = hash2(xi, yi, seed), b = hash2(xi + 1, yi, seed), c = hash2(xi, yi + 1, seed), d = hash2(xi + 1, yi + 1, seed);
    return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
  }

  function tileKey(x, y) { return x + ',' + y; }

  function generateTerrain(seed, level, planet) {
    seed = seed >>> 0;
    planet = planet || PLANETS[0];
    const ns = (seed ^ 0x9e3779b9) >>> 0;
    const tiles = [];
    for (let y = 0; y < ROWS; y += 1) {
      for (let x = 0; x < COLS; x += 1) {
        const broad = valueNoise(x * 0.36 + 3.1, y * 0.4 + 7.7, ns);
        const fine = valueNoise(x * 0.85 + 11.3, y * 0.85 + 2.4, (ns ^ 0x51f15e) >>> 0);
        const value = broad * 0.7 + fine * 0.3;
        let kind = 'regolith';
        if (value < 0.41) kind = 'basalt';
        else if (value > 0.59) kind = 'sand';
        tiles.push({ kind, deposit: null, variant: hash2(x * 3 + 1, y * 5 + 2, (seed ^ 0xabcdef) >>> 0), shade: hash2(x + 17, y + 29, seed) });
      }
    }
    const rng = mulberry32((seed ^ 0x51ed270b) >>> 0);
    const wanted = (planet.craterBase || 5) + Math.floor(rng() * 3);
    const chosen = [];
    let guard = 0, extraUsed = false;
    while (chosen.length < wanted && guard < 200) {
      guard += 1;
      const x = Math.floor(rng() * COLS), y = Math.floor(rng() * ROWS);
      if (Math.abs(x - BASE_TILE.x) <= 2 && Math.abs(y - BASE_TILE.y) <= 2) continue;
      if (chosen.some((c) => Math.max(Math.abs(c.x - x), Math.abs(c.y - y)) < 2)) continue;
      const tile = tiles[y * COLS + x];
      if (tile.kind === 'crater') continue;
      tile.kind = 'crater';
      tile.variant = hash2(x, y, (seed ^ 0x7777) >>> 0);
      chosen.push({ x, y });
      if (!extraUsed) {
        extraUsed = true;
        const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        const d = dirs[Math.floor(rng() * 4)];
        const nx = x + d[0], ny = y + d[1];
        if (nx >= 0 && nx < COLS && ny >= 0 && ny < ROWS && !(Math.abs(nx - BASE_TILE.x) <= 1 && Math.abs(ny - BASE_TILE.y) <= 1)) {
          const n = tiles[ny * COLS + nx];
          n.kind = 'crater';
          n.variant = hash2(nx + 7, ny + 11, (seed ^ 0x7777) >>> 0);
        }
      }
    }

    // Vorbereitete Bauplätze: Gelände und Vorkommen fest vorgeben.
    // Vorbereitete Bauplätze (Koordinaten beziehen sich auf den 16 × 12-Ausschnitt
    // und werden auf die größere Karte mittig verschoben).
    const forced = {};
    const forcedRaw = (level && level.startTerrain) || {};
    Object.keys(forcedRaw).forEach((key) => {
      const parts = key.split(',');
      forced[tileKey(Number(parts[0]) + MAP_OFFSET.x, Number(parts[1]) + MAP_OFFSET.y)] = forcedRaw[key];
    });
    Object.keys(forced).forEach((key) => {
      const parts = key.split(',');
      const x = Number(parts[0]), y = Number(parts[1]);
      if (!inBounds(x, y)) return;
      const spec = forced[key];
      const tile = tiles[y * COLS + x];
      if (spec.kind) tile.kind = spec.kind;
      // Eis gibt es nur auf Planeten, auf denen Wasser gefroren ist.
      if (spec.deposit && (spec.deposit !== 'ice' || planetWater(planet) === 'ice')) tile.deposit = spec.deposit;
      if (spec.kind) tile.variant = hash2(x + 3, y + 5, (seed ^ 0x7777) >>> 0);
    });

    // Rohstoffvorkommen verteilen: Erz auf Gestein/Geröll, Silizium auf Sand/Geröll, Eis auf Gestein/Geröll.
    // Die Vorkommen sind begrenzt und gleichmäßig über die Karte verteilt:
    // - jedes Vorkommen hält mindestens ein Feld Abstand zum nächsten (auch diagonal),
    // - die Felder werden reihum über zwölf Sektoren (4 × 4 Felder) verteilt,
    // - in Basissnähe liegt nur eine kleine Startreserve.
    const forcedBase = forced;
    const startCoords = {};
    ((level && level.startBuildings) || []).forEach((b) => { startCoords[tileKey(b.x + MAP_OFFSET.x, b.y + MAP_OFFSET.y)] = true; });
    const depositTerrains = { ore: ['basalt', 'regolith'], silicon: ['sand', 'regolith'], ice: ['basalt', 'regolith'] };
    // Vorkommen wachsen mit der Kartenfläche mit (Bezug: die alte 16 × 12-Karte).
    const areaScale = Math.max(1, (COLS * ROWS) / 192);
    const baseTargets = Object.assign({ ore: 12, silicon: 9, ice: 9 }, (planet && planet.deposits) || {});
    const targets = {
      ore: Math.ceil(baseTargets.ore * areaScale),
      silicon: Math.ceil(baseTargets.silicon * areaScale),
      ice: Math.ceil(baseTargets.ice * areaScale),
    };
    const nearWanted = Object.assign({ ore: 1, silicon: 1, ice: 1 }, (planet && planet.nearDeposits) || {});
    const depositSeed = (seed ^ 0x0d0e5a11) >>> 0;
    const depositTypes = planetWater(planet) === 'ice' ? ['ore', 'silicon', 'ice'] : ['ore', 'silicon'];
    const marked = [];
    const distBase = (x, y) => Math.abs(x - BASE_TILE.x) + Math.abs(y - BASE_TILE.y);
    const markDeposit = (x, y, tile, type) => {
      tile.deposit = type;
      tile.variant = hash2(x + 3, y + 5, (seed ^ 0x7777) >>> 0);
      marked.push({ x: x, y: y, type: type });
    };
    const isFreeTile = (x, y) => {
      const tile = tiles[y * COLS + x];
      const key = tileKey(x, y);
      if (tile.deposit || tile.kind === 'crater' || tile.kind === 'pond') return false;
      if (key === tileKey(BASE_TILE.x, BASE_TILE.y)) return false;
      if (startCoords[key] || forcedBase[key]) return false;
      return true;
    };
    const spacingOk = (x, y, minDist) => marked.every((mk) => Math.max(Math.abs(mk.x - x), Math.abs(mk.y - y)) >= minDist);

    depositTypes.forEach((type) => {
      let have = 0, nearHave = 0;
      tiles.forEach((tile, i) => {
        if (tile.deposit !== type) return;
        have += 1;
        if (distBase(i % COLS, Math.floor(i / COLS)) <= 5) nearHave += 1;
      });
      if (have >= targets[type]) return;
      const need = () => targets[type] - have;
      const salt = targets[type] * 13 + type.length;
      // Setzt ein Vorkommen auf ein freies Feld mit Abstand. convert = true macht das Gelände
      // bei Bedarf passend (Silizium -> Sand, sonst Gestein/Geröll statt Sand/Krater).
      const placeAt = (x, y, convert) => {
        if (!isFreeTile(x, y) || !spacingOk(x, y, 2)) return false;
        const tile = tiles[y * COLS + x];
        const fits = depositTerrains[type].indexOf(tile.kind) !== -1;
        if (!fits) {
          if (!convert) return false;
          if (type === 'silicon') tile.kind = 'sand';
          else if (tile.kind === 'sand') tile.kind = 'regolith';
        }
        markDeposit(x, y, tile, type);
        have += 1;
        if (distBase(x, y) <= 5) nearHave += 1;
        return true;
      };

      // 1) Kleine Startreserve: ein Vorkommen je Art in Basissnähe.
      if (nearHave < nearWanted[type] && need() > 0) {
        const near = [];
        for (let y = 0; y < ROWS; y += 1) {
          for (let x = 0; x < COLS; x += 1) {
            if (distBase(x, y) > 5 || !isFreeTile(x, y)) continue;
            if (depositTerrains[type].indexOf(tiles[y * COLS + x].kind) === -1) continue;
            near.push({ x: x, y: y, r: hash2(x + 13, y + 41, depositSeed + salt) });
          }
        }
        near.sort((a, b) => a.r - b.r);
        for (let i = 0; i < near.length && nearHave < nearWanted[type] && need() > 0; i += 1) placeAt(near[i].x, near[i].y, false);
      }

      // 2) Rest gleichmäßig über die zwölf Sektoren (4 × 4 Felder) verteilen:
      //    Das nächste Vorkommen geht immer an einen Sektor mit den wenigsten Vorkommen
      //    dieser Art. So unterscheiden sich die Sektoren am Ende um höchstens eins.
      const secCols = Math.ceil(COLS / 4), secRows = Math.ceil(ROWS / 4);
      const sectors = [];
      for (let sy = 0; sy < secRows; sy += 1) {
        for (let sx = 0; sx < secCols; sx += 1) sectors.push({ sx: sx, sy: sy, r: hash2(sx * 5 + 1, sy * 7 + 3, depositSeed + salt + 311) });
      }
      const sectorCount = (sec) => {
        let n = 0;
        for (let y = sec.sy * 4; y < Math.min(ROWS, sec.sy * 4 + 4); y += 1) {
          for (let x = sec.sx * 4; x < Math.min(COLS, sec.sx * 4 + 4); x += 1) {
            if (tiles[y * COLS + x].deposit === type) n += 1;
          }
        }
        return n;
      };
      let guardSec = 0;
      while (need() > 0 && guardSec < 60) {
        guardSec += 1;
        const order = sectors.slice().sort((a, b) => (sectorCount(a) - sectorCount(b)) || (a.r - b.r));
        const fewest = sectorCount(order[0]);
        let placed = false;
        for (let oi = 0; oi < order.length && !placed; oi += 1) {
          const sec = order[oi];
          if (sectorCount(sec) > fewest) break;
          const cands = [];
          for (let y = sec.sy * 4; y < Math.min(ROWS, sec.sy * 4 + 4); y += 1) {
            for (let x = sec.sx * 4; x < Math.min(COLS, sec.sx * 4 + 4); x += 1) {
              if (!isFreeTile(x, y) || !spacingOk(x, y, 2)) continue;
              const tile = tiles[y * COLS + x];
              const fits = depositTerrains[type].indexOf(tile.kind) !== -1 ? 1 : 0;
              const minD = marked.reduce((best, mk) => Math.min(best, Math.max(Math.abs(mk.x - x), Math.abs(mk.y - y))), 99);
              cands.push({ x: x, y: y, fits: fits, score: Math.min(minD, 4), r: hash2(x + 13, y + 41, depositSeed + salt + guardSec * 17) });
            }
          }
          // passendes Gelände zuerst, dann möglichst großer Abstand zu anderen Vorkommen
          cands.sort((a, b) => (b.fits - a.fits) || (b.score - a.score) || (a.r - b.r));
          for (let ci = 0; ci < cands.length; ci += 1) {
            if (placeAt(cands[ci].x, cands[ci].y, cands[ci].fits === 0)) { placed = true; break; }
          }
        }
        if (!placed) break;
      }

      // 3) Notfall: Falls trotzdem etwas fehlt, übrige freie Felder auffüllen (passendes Gelände zuerst).
      if (need() > 0) {
        const rest = [];
        for (let y = 0; y < ROWS; y += 1) {
          for (let x = 0; x < COLS; x += 1) {
            if (!isFreeTile(x, y)) continue;
            rest.push({ x: x, y: y, fits: depositTerrains[type].indexOf(tiles[y * COLS + x].kind) !== -1 ? 1 : 0, r: hash2(x + 13, y + 41, depositSeed + salt + 500) });
          }
        }
        rest.sort((a, b) => (b.fits - a.fits) || (a.r - b.r));
        for (let i = 0; i < rest.length && need() > 0; i += 1) placeAt(rest[i].x, rest[i].y, rest[i].fits === 0);
      }
    });

    // Teiche auf grünen Planeten: kleine Wasserflächen, an denen eine Pond Pump steht.
    if (planetWater(planet) === 'pond') {
      const pondRng = mulberry32((seed ^ 0x70ad5eed) >>> 0);
      const pondTiles = [];
      const pondDirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      let clusters = 0, guardPond = 0;
      while (clusters < 4 && guardPond < 80) {
        guardPond += 1;
        let px = Math.floor(pondRng() * COLS), py = Math.floor(pondRng() * ROWS);
        const key0 = tileKey(px, py);
        const cell0 = tiles[py * COLS + px];
        if (!cell0 || cell0.deposit || cell0.kind === 'crater' || cell0.kind === 'pond') continue;
        if (key0 === tileKey(BASE_TILE.x, BASE_TILE.y) || startCoords[key0] || forcedBase[key0] || distBase(px, py) <= 1) continue;
        if (pondTiles.some((t) => Math.max(Math.abs(t.x - px), Math.abs(t.y - py)) < 3)) continue;
        const size = 2 + Math.floor(pondRng() * 3);
        let placedCount = 0;
        for (let i = 0; i < size; i += 1) {
          if (!inBounds(px, py)) break;
          const key = tileKey(px, py);
          const t = tiles[py * COLS + px];
          const blocked = !t || t.deposit || t.kind === 'crater' || t.kind === 'pond' || startCoords[key] || forcedBase[key] || key === tileKey(BASE_TILE.x, BASE_TILE.y) || distBase(px, py) <= 1;
          if (!blocked) {
            t.kind = 'pond';
            t.variant = hash2(px + 3, py + 5, (seed ^ 0x7777) >>> 0);
            pondTiles.push({ x: px, y: py });
            placedCount += 1;
          }
          const d = pondDirs[Math.floor(pondRng() * 4)];
          px += d[0]; py += d[1];
        }
        if (placedCount > 0) clusters += 1;
      }
    }
    return tiles;
  }

  // ---------------------------------------------------------------------------
  // Zustand
  // ---------------------------------------------------------------------------

  function createGame(levelIndex, seed, options) {
    options = options || {};
    const mode = options.mode === 'sandbox' ? 'sandbox' : 'campaign';
    const idx = mode === 'sandbox' ? 0 : Math.max(0, Math.min(LEVELS.length - 1, Number(levelIndex) || 0));
    const level = mode === 'sandbox' ? SANDBOX_LEVEL : LEVELS[idx];
    const planet = getPlanet(options.planetId);
    const safeSeed = (seed === undefined ? (Date.now() & 0x7fffffff) : seed) >>> 0;
    const gameMode = mode === 'sandbox' ? normalizeGameMode(options.gameMode) : null;
    const state = {
      seed: safeSeed, rngState: (safeSeed ^ 0x51ed270b) >>> 0,
      cols: COLS, rows: ROWS, levelIndex: idx, levelId: level.id, levelTarget: level.target,
      mode: mode, planetId: planet.id, atmosphere: planet.atmosphere, oxygen: planet.oxygen !== false, animals: planet.animals !== false, atmosphereText: planet.atmosphereText,
      manager: String(options.manager || '').slice(0, 32), colonyName: String(options.colonyName || '').slice(0, 36),
      terrain: generateTerrain(safeSeed, level, planet), buildings: [], nextBuildingId: 1,
      networks: { link: [], fence: [] },
      base: { x: BASE_TILE.x, y: BASE_TILE.y },
      round: 1, roundsCompleted: 0, phase: 'playing', lossReason: null, gameMode: gameMode,
      population: { adults: level.startAdults, children: level.startChildren.slice(), adultAges: spreadAdultAges(level.startAdults) },
      resources: Object.assign({ waste: 0, research: 0 }, mode === 'sandbox' ? sandboxStart(gameMode) : level.start),
      pendingEvent: null, pandemic: null, dust: null, built: [],
      satisfaction: level.satisfaction, health: level.health, birthProgress: 0,
      focus: 'balanced', upgrades: [], tutorialStep: 0, log: [],
    };
    // Wasserquelle des Planeten: Auf flüssigen Planeten ersetzen Pumpen den Eis-Zweig
    // (Ice Extractor + Water Plant) aus den vorbereiteten Missionen.
    const waterSource = planetWater(planet);
    (level.startBuildings || []).forEach((b) => {
      if (b.type === 'fence') return;
      let type = b.type;
      const bx = b.x + MAP_OFFSET.x, by = b.y + MAP_OFFSET.y;
      if (type === 'iceDrill' && waterSource !== 'ice') type = waterSource === 'pond' ? 'pondPump' : 'wellPump';
      if (type === 'pondPump') {
        const t = state.terrain[by * COLS + bx];
        if (t) { t.kind = 'pond'; t.deposit = null; }
      }
      state.buildings.push({ id: state.nextBuildingId, type: type, x: bx, y: by, builtRound: 0, builtAt: 0, condition: 100, neglect: 0 });
      state.nextBuildingId += 1;
      if (state.built.indexOf(type) === -1) state.built.push(type);
    });
    // Ohne Eis auf dem Planeten startet das Lager ohne Eisbestand.
    if (waterSource !== 'ice') state.resources.ice = 0;
    // Vorbereitete Missionen mit Zaun: Auf Planeten mit Tieren umgibt ein geschlossener
    // Zaun die Startgebäude. Ohne Tiere wird kein Zaun gebraucht.
    if (planet.animals !== false && (level.startBuildings || []).some((b) => b.type === 'fence')) {
      buildStartFence(state);
      if (state.built.indexOf('fence') === -1) state.built.push('fence');
    }
    if (level.startBuildings && level.startBuildings.length) ensureStartConnected(state);
    syncTutorial(state);
    return state;
  }

  function getLevel(state) {
    if (!state) return LEVELS[0];
    if (state.mode === 'sandbox' || state.levelId === 'sandbox') return SANDBOX_LEVEL;
    return LEVELS[state.levelIndex] || LEVELS[0];
  }
  function levelIndexForId(levelId) {
    for (let i = 0; i < LEVELS.length; i += 1) if (LEVELS[i].id === levelId) return i;
    return -1;
  }
  function getPopulation(state) {
    const adults = state.population.adults;
    const children = state.population.children.length;
    return { adults, children, total: adults + children };
  }
  // Alter der Erwachsenen in Runden. Fehlt die Liste (alte Spielstände), wird sie
  // gleichmäßig über die Lebensspanne verteilt, damit alle Schichten vertreten sind.
  function spreadAdultAges(adults) {
    const count = Math.max(0, Math.floor(adults || 0));
    const out = [];
    for (let i = 0; i < count; i += 1) out.push(Math.floor(i * ADULT_LIFESPAN / Math.max(1, count)));
    return out;
  }
  function adultAgesOf(pop) {
    const adults = Math.max(0, Math.floor((pop && pop.adults) || 0));
    const raw = pop && Array.isArray(pop.adultAges) ? pop.adultAges : null;
    if (!raw || raw.length !== adults) {
      const ages = spreadAdultAges(adults);
      if (raw) {
        // Vorhandene Alter übernehmen und fehlende Erwachsene mit verteilten Altern auffüllen.
        const keep = Math.min(adults, raw.length);
        for (let i = 0; i < keep; i += 1) {
          if (typeof raw[i] === 'number' && isFinite(raw[i])) ages[i] = Math.max(0, Math.min(ADULT_LIFESPAN - 1, Math.floor(raw[i])));
        }
      }
      return ages;
    }
    return raw.map(function (a) { return Math.max(0, Math.min(ADULT_LIFESPAN - 1, Math.floor(typeof a === 'number' && isFinite(a) ? a : 0))); });
  }
  function countBuildings(state) {
    const counts = { total: 0 };
    for (let i = 0; i < ORDER.length; i += 1) counts[ORDER[i]] = 0;
    for (let i = 0; i < state.buildings.length; i += 1) {
      // Ruinen zählen nicht als Gebäude (kein Wohnraum, keine Tutorial-Schritte).
      if (isRuin(state.buildings[i])) continue;
      const t = state.buildings[i].type;
      if (Object.prototype.hasOwnProperty.call(counts, t)) counts[t] += 1;
      counts.total += 1;
    }
    return counts;
  }
  function inBounds(x, y) { return Number.isInteger(x) && Number.isInteger(y) && x >= 0 && x < COLS && y >= 0 && y < ROWS; }
  // Multiplayer: Felder, die ein anderer Spieler belegt (Basis, Gebäude, Anschluss, Zaun).
  function isForeignTile(state, x, y) {
    const blocked = state && state.mp && state.mp.blocked;
    if (!Array.isArray(blocked)) return false;
    for (let i = 0; i < blocked.length; i += 1) {
      if (blocked[i].x === x && blocked[i].y === y) return true;
    }
    return false;
  }
  function tileAt(state, x, y) { return inBounds(x, y) ? state.terrain[y * COLS + x] : null; }
  function isBaseTile(state, x, y) { return state.base.x === x && state.base.y === y; }
  function buildingAt(state, x, y) {
    for (let i = 0; i < state.buildings.length; i += 1) { const b = state.buildings[i]; if (b.x === x && b.y === y) return b; }
    return null;
  }
  function coordLabel(x, y) { return inBounds(x, y) ? String.fromCharCode(65 + x) + (y + 1) : '—'; }
  function terrainName(kind) { return TERRAIN_NAMES[kind] || 'Surface'; }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function signed(n) { return n > 0 ? '+' + n : n < 0 ? '−' + Math.abs(n) : '±0'; }
  // Wilde Tiere gibt es nur auf Planeten mit Sauerstoff-Atmosphäre, auf denen Tiere leben.
  function animalsOn(state) { return Boolean(state && state.animals !== false && state.oxygen !== false); }

  // Zustand eines Gebäudes: 100 = wie neu, 0 = Ruine (defekt).
  function conditionOf(b) { return b && typeof b.condition === 'number' ? b.condition : 100; }
  function isRuin(b) { return conditionOf(b) <= 0; }
  function maintenanceDue(state, b) { return ((state.round + b.id) % MAINTENANCE.interval) === 0; }
  // Reparatur kostet Metall: 1 je angefangene 20 % fehlendem Zustand (höchstens 5).
  function repairCostFor(b) {
    const missing = 100 - conditionOf(b);
    if (missing <= 0) return null;
    return { metal: Math.max(1, Math.ceil(missing / 20)) };
  }

  // ---------------------------------------------------------------------------
  // Tutorial
  // ---------------------------------------------------------------------------

  function tutorialStepDone(state, id) {
    const c = countBuildings(state);
    const pop = getPopulation(state);
    switch (id) {
      case 'home': return c.home >= 1;
      case 'connect': return state.networks.link.length >= 1;
      case 'power': return c.solar + c.wind >= 1;
      case 'metal': return c.mine >= 1 && c.smelter >= 1;
      case 'chips': return c.siliconMine >= 1 && c.fab >= 1;
      case 'water': return (c.iceDrill >= 1 || c.wellPump >= 1 || c.pondPump >= 1) && c.waterPlant >= 1;
      case 'food': return c.greenhouse >= 1;
      case 'oxygen': return c.oxygen >= 1;
      case 'fence': return !animalsOn(state) || ((state.networks && state.networks.fence) || []).length >= 1;
      case 'focus': return state.focus !== 'balanced';
      case 'clinic': return c.clinic >= 1;
      case 'treatment': return c.treatment >= 1;
      case 'recycler': return c.recycler >= 1;
      case 'target': return pop.total >= getLevel(state).target;
      default: return false;
    }
  }

  function syncTutorial(state) {
    if (!getLevel(state).tutorial) return;
    while (state.tutorialStep < TUTORIAL_STEPS.length && tutorialStepDone(state, TUTORIAL_STEPS[state.tutorialStep].id)) {
      state.tutorialStep += 1;
    }
  }

  function tutorialInfo(state) {
    const level = getLevel(state);
    if (!level.tutorial) return null;
    const steps = TUTORIAL_STEPS.map((s, i) => ({ id: s.id, title: s.title, hint: s.hint, done: i < state.tutorialStep, active: i === state.tutorialStep }));
    const active = state.tutorialStep < TUTORIAL_STEPS.length ? TUTORIAL_STEPS[state.tutorialStep] : null;
    return { steps, active, done: Math.min(state.tutorialStep, TUTORIAL_STEPS.length), total: TUTORIAL_STEPS.length, complete: state.tutorialStep >= TUTORIAL_STEPS.length };
  }

  // ---------------------------------------------------------------------------
  // Bauen und Schwerpunkte
  // ---------------------------------------------------------------------------

  function missingCosts(state, type) {
    const def = toolDef(type);
    if (!def) return null;
    const cost = def.cost;
    const missing = {};
    let any = false;
    Object.keys(cost).forEach((res) => {
      const have = state.resources[res] || 0;
      if (have < cost[res]) { missing[res] = cost[res] - have; any = true; }
    });
    return any ? missing : null;
  }

  // ---------------------------------------------------------------------------
  // Anschluss: Felder mit Weg, Kabel und Rohr. Ein Feld trägt alle drei gemeinsam.
  function isUtility(type) { return Object.prototype.hasOwnProperty.call(UTILITIES, type); }
  function isNetTool(type) { return isUtility(type) || type === 'fence'; }
  function toolDef(type) {
    if (typeof type !== 'string') return null;
    if (Object.prototype.hasOwnProperty.call(BUILDINGS, type)) return BUILDINGS[type];
    if (Object.prototype.hasOwnProperty.call(UTILITIES, type)) return UTILITIES[type];
    return type === 'fence' ? FENCE : null;
  }
  // Welche Gebäude gibt es auf welchem Planeten? Der Wasser-Zweig hängt vom Planeten ab.
  function toolAvailable(state, type) {
    const source = planetWater(getPlanet(state && state.planetId));
    if (type === 'iceDrill') return source === 'ice';
    if (type === 'wellPump') return source === 'well';
    if (type === 'pondPump') return source === 'pond';
    return true;
  }

  // Gebäude-Baum: alles, was im laufenden Spiel schon gebaut wurde oder war.
  function earnedSet(state) {
    const earned = new Set();
    if (state && Array.isArray(state.built)) state.built.forEach((t) => { if (typeof t === 'string' && toolDef(t)) earned.add(t); });
    // Sicherheitsnetz: vorhandene Gebäude zählen immer als gebaut (alte Spielstände).
    if (state && Array.isArray(state.buildings)) state.buildings.forEach((b) => { if (b && toolDef(b.type)) earned.add(b.type); });
    return earned;
  }
  function unlockedSet(state) {
    const earned = earnedSet(state);
    const unlocked = new Set(earned);
    const keys = Object.keys(BUILDING_TREE);
    for (let i = 0; i < keys.length; i += 1) {
      const req = BUILDING_TREE[keys[i]];
      if (!req.length || req.every((r) => earned.has(r))) unlocked.add(keys[i]);
    }
    return unlocked;
  }
  function toolRequires(type) {
    return Object.prototype.hasOwnProperty.call(BUILDING_TREE, type) ? BUILDING_TREE[type] : [];
  }
  // Welches Gebäude fehlt noch? null = frei.
  function missingRequirement(state, type) {
    const req = toolRequires(type);
    if (!req.length) return null;
    const earned = earnedSet(state);
    if (earned.has(type)) return null;
    for (let i = 0; i < req.length; i += 1) if (!earned.has(req[i])) return req[i];
    return null;
  }
  function toolLocked(state, type) {
    return missingRequirement(state, type) !== null;
  }
  function markBuilt(state, type) {
    if (!Array.isArray(state.built)) state.built = [];
    if (state.built.indexOf(type) === -1) state.built.push(type);
  }
  function newlyUnlocked(before, state) {
    const after = unlockedSet(state);
    const newly = [];
    after.forEach((t) => {
      if (!before.has(t) && Object.prototype.hasOwnProperty.call(BUILDING_TREE, t)) newly.push(t);
    });
    return newly;
  }

  function utilityAt(state, x, y) {
    const list = (state.networks && state.networks.link) || [];
    for (let i = 0; i < list.length; i += 1) {
      if (list[i].x === x && list[i].y === y) return { x: list[i].x, y: list[i].y, kind: 'link' };
    }
    return null;
  }

  function fenceAt(state, x, y) {
    const list = (state.networks && state.networks.fence) || [];
    for (let i = 0; i < list.length; i += 1) {
      if (list[i].x === x && list[i].y === y) return { x: list[i].x, y: list[i].y, kind: 'fence' };
    }
    return null;
  }

  // Alle Felder, die über eine durchgehende Kette orthogonal benachbarter Felder mit
  // der Basis verbunden sind: Basis, Anschlussfelder und Gebäude. Gebäude reichen den
  // Anschluss weiter, deshalb sind direkt nebeneinander stehende Gebäude automatisch
  // miteinander verbunden.
  function connectedSet(state) {
    const linked = new Set();
    const baseKey = tileKey(state.base.x, state.base.y);
    linked.add(baseKey);
    for (let i = 0; i < state.buildings.length; i += 1) linked.add(tileKey(state.buildings[i].x, state.buildings[i].y));
    const list = (state.networks && state.networks.link) || [];
    for (let i = 0; i < list.length; i += 1) linked.add(tileKey(list[i].x, list[i].y));
    const seen = new Set([baseKey]);
    const queue = [{ x: state.base.x, y: state.base.y }];
    while (queue.length) {
      const t = queue.shift();
      for (let d = 0; d < DIRS.length; d += 1) {
        const nx = t.x + DIRS[d].dx, ny = t.y + DIRS[d].dy;
        const key = tileKey(nx, ny);
        if (linked.has(key) && !seen.has(key)) { seen.add(key); queue.push({ x: nx, y: ny }); }
      }
    }
    return seen;
  }

  function analyzeNetworks(state) {
    const connected = connectedSet(state);
    const status = {};
    const disconnected = [];
    let offlineCount = 0, cutOffCount = 0;
    for (let i = 0; i < state.buildings.length; i += 1) {
      const b = state.buildings[i];
      const rule = BUILDING_RULES[b.type];
      const ok = !rule.connect || connected.has(tileKey(b.x, b.y));
      // Multiplayer: Ein Vorkommen kann aufgebraucht sein. Dann steht die Mine still.
      const tile = tileAt(state, b.x, b.y);
      const exhausted = Boolean(rule.deposit && (!tile || tile.deposit !== rule.deposit));
      // Eine Ruine ist angeschlossen, arbeitet aber nicht, bis sie repariert ist.
      status[b.id] = { connected: ok, operational: ok && !isRuin(b) && !exhausted, ruin: isRuin(b), exhausted: exhausted };
      if (!ok) { offlineCount += 1; disconnected.push({ id: b.id, type: b.type, x: b.x, y: b.y }); }
      if (b.type === 'home' && !ok) cutOffCount += 1;
    }
    return { connected, status, disconnected, offlineCount, cutOffCount };
  }

  // Zaun: Zaunfelder und Gebäude sind Wände. Der Spielfeldrand wirkt wie eine
  // Außenmauer: Ein Zaun, der am Rand endet oder an einem Gebäude am Rand anliegt,
  // ist dort geschlossen. Die Kolonie ist sicher, wenn Basis und alle Gebäude in
  // einem Bereich liegen, der durch Zaun oder Rand vom Rest des Feldes getrennt ist.
  function analyzeFence(state) {
    const list = (state.networks && state.networks.fence) || [];
    const walls = new Set();
    for (let i = 0; i < list.length; i += 1) walls.add(tileKey(list[i].x, list[i].y));
    for (let i = 0; i < state.buildings.length; i += 1) walls.add(tileKey(state.buildings[i].x, state.buildings[i].y));
    // Bereiche der freien Felder (ohne Zaun und ohne Gebäude).
    const comp = new Map();
    let compCount = 0;
    for (let y = 0; y < ROWS; y += 1) {
      for (let x = 0; x < COLS; x += 1) {
        const k = tileKey(x, y);
        if (walls.has(k) || comp.has(k)) continue;
        const id = compCount;
        compCount += 1;
        const queue = [{ x, y }];
        comp.set(k, id);
        for (let qi = 0; qi < queue.length; qi += 1) {
          const cur = queue[qi];
          for (let d = 0; d < DIRS.length; d += 1) {
            const nx = cur.x + DIRS[d].dx, ny = cur.y + DIRS[d].dy;
            if (!inBounds(nx, ny)) continue;
            const nk = tileKey(nx, ny);
            if (walls.has(nk) || comp.has(nk)) continue;
            comp.set(nk, id);
            queue.push({ x: nx, y: ny });
          }
        }
      }
    }
    const baseComp = comp.get(tileKey(state.base.x, state.base.y));
    const touchesBaseComp = (x, y) => {
      for (let d = 0; d < DIRS.length; d += 1) {
        if (comp.get(tileKey(x + DIRS[d].dx, y + DIRS[d].dy)) === baseComp) return true;
      }
      return false;
    };
    // Mauern (Zaun und Gebäude), die an den Bereich der Basis grenzen oder über
    // eine Kette benachbarter Mauern daran hängen, gehören zur Kolonie. Zaun auf
    // Gebäude und Gebäude auf Zaun wirken dabei gleich: Beide sind Teil der Mauer.
    const reach = new Set();
    const q = [];
    for (let i = 0; i < list.length; i += 1) {
      const k = tileKey(list[i].x, list[i].y);
      if (!reach.has(k) && touchesBaseComp(list[i].x, list[i].y)) { reach.add(k); q.push({ x: list[i].x, y: list[i].y }); }
    }
    for (let i = 0; i < state.buildings.length; i += 1) {
      const b = state.buildings[i];
      const k = tileKey(b.x, b.y);
      if (!reach.has(k) && touchesBaseComp(b.x, b.y)) { reach.add(k); q.push({ x: b.x, y: b.y }); }
    }
    for (let qi = 0; qi < q.length; qi += 1) {
      const cur = q[qi];
      for (let d = 0; d < DIRS.length; d += 1) {
        const nx = cur.x + DIRS[d].dx, ny = cur.y + DIRS[d].dy;
        const nk = tileKey(nx, ny);
        if (reach.has(nk) || !walls.has(nk)) continue;
        reach.add(nk);
        q.push({ x: nx, y: ny });
      }
    }
    let outside = 0;
    for (let i = 0; i < state.buildings.length; i += 1) {
      const b = state.buildings[i];
      if (!reach.has(tileKey(b.x, b.y))) outside += 1;
    }
    // Steht die Basis im Bereich, der das ganze Feld umfasst (alle vier Ecken),
    // dann trennt kein Zaun die Kolonie ab (z. B. ein leerer Zaunring anderswo).
    const corners = [[0, 0], [COLS - 1, 0], [0, ROWS - 1], [COLS - 1, ROWS - 1]];
    let cornersInBase = 0;
    for (let i = 0; i < corners.length; i += 1) {
      if (comp.get(tileKey(corners[i][0], corners[i][1])) === baseComp) cornersInBase += 1;
    }
    // Ein einzelner Zaun an der Feldkante (z. B. Ecke 0,0) trennt nichts ab:
    // Dann ist der Bereich der Basis der einzige freie Bereich auf dem Feld.
    // Geschlossen ist der Zaun nur, wenn es noch freies Land außerhalb gibt.
    const enclosed = list.length > 0 && outside === 0 && baseComp !== undefined && cornersInBase < 4 && compCount > 1;
    // "Drinnen" sind freie Felder im Bereich der Basis und Gebäude an der Mauer.
    const inside = (x, y) => comp.get(tileKey(x, y)) === baseComp || (reach.has(tileKey(x, y)) && Boolean(buildingAt(state, x, y)));
    return { tiles: list.length, enclosed: enclosed, outside: outside, inside: inside, walls: walls, reach: reach };
  }

  // Geschlossener Startzaun um Basis und alle Startgebäude (für vorbereitete Missionen).
  // Krater auf dem Zaunring werden verfüllt.
  function buildStartFence(state) {
    const min = { x: state.base.x, y: state.base.y }, max = { x: state.base.x, y: state.base.y };
    for (let i = 0; i < state.buildings.length; i += 1) {
      const b = state.buildings[i];
      if (b.x < min.x) min.x = b.x;
      if (b.x > max.x) max.x = b.x;
      if (b.y < min.y) min.y = b.y;
      if (b.y > max.y) max.y = b.y;
    }
    const x0 = min.x - 1, x1 = max.x + 1, y0 = min.y - 1, y1 = max.y + 1;
    if (x0 < 0 || y0 < 0 || x1 >= COLS || y1 >= ROWS) return 0;
    if (!state.networks) state.networks = { link: [], fence: [] };
    if (!Array.isArray(state.networks.fence)) state.networks.fence = [];
    let added = 0;
    const add = (x, y) => {
      if (isBaseTile(state, x, y) || buildingAt(state, x, y) || fenceAt(state, x, y)) return;
      const tile = tileAt(state, x, y);
      if (tile && tile.kind === 'crater') {
        tile.kind = 'regolith';
        tile.deposit = null;
        tile.variant = hash2(x + 3, y + 5, (state.seed ^ 0x7777) >>> 0);
      }
      state.networks.fence.push({ x, y });
      added += 1;
    };
    for (let x = x0; x <= x1; x += 1) { add(x, y0); add(x, y1); }
    for (let y = y0 + 1; y < y1; y += 1) { add(x0, y); add(x1, y); }
    return added;
  }

  // Sucht für ein nicht angeschlossenes Gebäude die kürzeste Kette neuer Anschlussfelder
  // ab dem bereits angeschlossenen Bereich. Vorkommen werden nach Möglichkeit gemieden.
  function findConnectChain(state, connected) {
    const linked = new Set(connected);
    const targets = new Set();
    for (let i = 0; i < state.buildings.length; i += 1) {
      const b = state.buildings[i];
      if (!connected.has(tileKey(b.x, b.y))) targets.add(tileKey(b.x, b.y));
    }
    if (!targets.size) return null;
    for (let attempt = 0; attempt < 2; attempt += 1) {
      const avoidDeposits = attempt === 0;
      const passable = (x, y) => {
        if (!inBounds(x, y) || isBaseTile(state, x, y)) return false;
        const tile = tileAt(state, x, y);
        if (tile.kind === 'crater' || tile.kind === 'pond') return false;
        if (avoidDeposits && tile.deposit) return false;
        return true;
      };
      const prev = new Map();
      const queue = [];
      const pushStart = (x, y) => {
        if (!passable(x, y)) return;
        const key = tileKey(x, y);
        if (prev.has(key)) return;
        prev.set(key, null);
        queue.push({ x, y });
      };
      connected.forEach((key) => {
        const parts = key.split(',');
        const cx = Number(parts[0]), cy = Number(parts[1]);
        for (let d = 0; d < DIRS.length; d += 1) pushStart(cx + DIRS[d].dx, cy + DIRS[d].dy);
      });
      let goal = null;
      for (let qi = 0; qi < queue.length && !goal; qi += 1) {
        const cur = queue[qi];
        for (let d = 0; d < DIRS.length; d += 1) {
          if (targets.has(tileKey(cur.x + DIRS[d].dx, cur.y + DIRS[d].dy))) { goal = cur; break; }
        }
        if (goal) break;
        for (let d = 0; d < DIRS.length; d += 1) {
          const nx = cur.x + DIRS[d].dx, ny = cur.y + DIRS[d].dy;
          if (!passable(nx, ny)) continue;
          const key = tileKey(nx, ny);
          if (prev.has(key)) continue;
          prev.set(key, cur);
          queue.push({ x: nx, y: ny });
        }
      }
      if (!goal) continue;
      const found = [];
      let step = goal;
      while (step) {
        if (!linked.has(tileKey(step.x, step.y))) found.push({ x: step.x, y: step.y });
        step = prev.get(tileKey(step.x, step.y));
      }
      found.reverse();
      if (found.length) return found;
    }
    return null;
  }

  // Verbindet Gebäude automatisch über Anschlussfelder mit der Basis (für vorbereitete Missionen und Tests).
  // free = true: Kosten werden nicht berechnet (Startaufbau).
  function autoConnect(state, free) {
    if (!state.networks || !Array.isArray(state.networks.link)) migrateState(state);
    if (!Array.isArray(state.networks.fence)) state.networks.fence = [];
    let placed = 0;
    const price = UTILITIES.link.cost.metal || 0;
    for (let guard = 0; guard < state.buildings.length + 2; guard += 1) {
      const chain = findConnectChain(state, connectedSet(state));
      if (!chain) break;
      const cost = chain.length * price;
      if (!free && (state.resources.metal || 0) < cost) break;
      if (!free && cost > 0) state.resources.metal -= cost;
      for (let i = 0; i < chain.length; i += 1) {
        state.networks.link.push({ x: chain[i].x, y: chain[i].y });
        placed += 1;
      }
    }
    return placed;
  }

  // Karte gewachsen (16 × 12 → 22 × 18): Alte Spielstände bekommen die neue Karte
  // mit demselben Startwert. Basis, Gebäude, Anschluss und Zaun rücken um denselben
  // Versatz nach innen, damit die Kolonie mittig bleibt.
  function migrateMapSize(state) {
    const oldBase = state.base && Number.isInteger(state.base.x) && Number.isInteger(state.base.y) ? state.base : { x: 8, y: 6 };
    const dx = BASE_TILE.x - oldBase.x, dy = BASE_TILE.y - oldBase.y;
    const shift = (p) => {
      if (!p || !Number.isInteger(p.x) || !Number.isInteger(p.y)) return;
      p.x += dx; p.y += dy;
    };
    state.terrain = generateTerrain(state.seed, getLevel(state), getPlanet(state.planetId));
    state.base = { x: BASE_TILE.x, y: BASE_TILE.y };
    state.cols = COLS;
    state.rows = ROWS;
    (state.buildings || []).forEach(shift);
    if (state.networks) {
      (state.networks.link || []).forEach(shift);
      (state.networks.fence || []).forEach(shift);
    }
    // Gebäude müssen auf passendem Gelände stehen; Anschluss und Zaun nicht in Kratern oder Teichen.
    (state.buildings || []).forEach((b) => {
      const rule = BUILDING_RULES[b.type];
      const tile = tileAt(state, b.x, b.y);
      if (!rule || !tile) return;
      if (rule.needsWaterSource === 'pond') tile.kind = 'pond';
      else if (tile.kind === 'crater' || tile.kind === 'pond' || rule.terrain.indexOf(tile.kind) === -1) tile.kind = rule.terrain[0];
      if (rule.deposit) tile.deposit = rule.deposit;
    });
    if (state.networks) {
      (state.networks.link || []).concat(state.networks.fence || []).forEach((t) => {
        const tile = tileAt(state, t.x, t.y);
        if (tile && (tile.kind === 'crater' || tile.kind === 'pond')) tile.kind = 'regolith';
      });
    }
    return state;
  }

  // Ältere Spielstände hatten drei getrennte Netze (Wege, Kabel, Rohre). Sie werden
  // zu einem gemeinsamen Anschluss zusammengeführt.
  function migrateState(state) {
    if (!state || typeof state !== 'object') return state;
    const nets = state.networks;
    if (nets && !Array.isArray(nets.link)) {
      const seen = new Set();
      const link = [];
      ['path', 'cable', 'pipe'].forEach((kind) => {
        const list = Array.isArray(nets[kind]) ? nets[kind] : [];
        list.forEach((t) => {
          if (!t || !Number.isInteger(t.x) || !Number.isInteger(t.y)) return;
          const key = t.x + ',' + t.y;
          if (seen.has(key)) return;
          seen.add(key);
          link.push({ x: t.x, y: t.y });
        });
      });
      state.networks = { link, fence: [] };
    }
    if (state.networks && !Array.isArray(state.networks.fence)) state.networks.fence = [];
    // Kaputte Zahlenwerte sanieren (z. B. aus beschädigten Spielständen).
    const num = (v, lo, hi, fallback) => (typeof v === 'number' && isFinite(v) ? clamp(v, lo, hi) : fallback);
    if (state.mode === 'sandbox') state.gameMode = normalizeGameMode(state.gameMode);
    // Forschungsbaum: alte Spielstände haben keine Upgrades. Nur bekannte Kennungen,
    // keine Doppelten; die Reihenfolge bleibt erhalten.
    if (!Array.isArray(state.upgrades)) state.upgrades = [];
    else {
      const kept = [];
      for (let i = 0; i < state.upgrades.length; i += 1) {
        const id = state.upgrades[i];
        if (Object.prototype.hasOwnProperty.call(UPGRADES, id) && kept.indexOf(id) === -1) kept.push(id);
      }
      state.upgrades = kept;
    }
    state.round = Math.floor(num(state.round, 1, 1e6, 1));
    state.roundsCompleted = Math.floor(num(state.roundsCompleted, 0, 1e6, Math.max(0, state.round - 1)));
    if (!Object.prototype.hasOwnProperty.call(FOCUSES, state.focus)) state.focus = 'balanced';
    state.satisfaction = num(state.satisfaction, 0, 100, 50);
    state.health = num(state.health, 0, 100, 50);
    if (state.pendingEvent && !eventCardFor(state.pendingEvent.id)) state.pendingEvent = null;
    if (!Object.prototype.hasOwnProperty.call(state, 'pendingEvent')) state.pendingEvent = null;
    if (state.resources && typeof state.resources === 'object') {
      Object.keys(RESOURCE_NAMES).forEach((key) => { state.resources[key] = num(state.resources[key], 0, 1e9, 0); });
    }
    if (state.population && typeof state.population === 'object') {
      state.population.adults = Math.floor(num(state.population.adults, 0, 1e6, 0));
      state.population.adultAges = adultAgesOf(state.population);
    }
    // Alte Spielstände hatten Zäune als Gebäude. Sie werden zu Zaunfeldern.
    if (Array.isArray(state.buildings) && state.networks) {
      const keep = [];
      let moved = 0;
      for (let i = 0; i < state.buildings.length; i += 1) {
        const b = state.buildings[i];
        if (b && b.type === 'fence') {
          if (Number.isInteger(b.x) && Number.isInteger(b.y) && !fenceAt(state, b.x, b.y)) {
            state.networks.fence.push({ x: b.x, y: b.y });
            moved += 1;
          }
        } else {
          keep.push(b);
        }
      }
      if (moved > 0) state.buildings = keep;
    }
    if (state.networks && typeof state.animals !== 'boolean') {
      const planet = getPlanet(state.planetId);
      state.animals = planet.animals !== false;
      if (typeof state.oxygen !== 'boolean') state.oxygen = planet.oxygen !== false;
    }
    // Alte Spielstände: Geburtsfortschritt bleibt zwischen 0 und 1.
    if (typeof state.birthProgress !== 'number' || !isFinite(state.birthProgress) || state.birthProgress < 0) state.birthProgress = 0;
    else state.birthProgress = Math.min(state.birthProgress, 0.999);
    // Alte Spielstände: keine laufende Pandemie. Eine laufende Pandemie braucht eine
    // gültige Rundenzahl.
    if (!state.pandemic || typeof state.pandemic !== 'object' || typeof state.pandemic.roundsLeft !== 'number' || !isFinite(state.pandemic.roundsLeft) || state.pandemic.roundsLeft <= 0) {
      state.pandemic = null;
    } else {
      state.pandemic.roundsLeft = Math.min(PANDEMIC_ROUNDS, Math.ceil(state.pandemic.roundsLeft));
    }
    // Alte Spielstände: kein Kometenstaub. Staub braucht eine gültige Rundenzahl.
    if (!state.dust || typeof state.dust !== 'object' || typeof state.dust.roundsLeft !== 'number' || !isFinite(state.dust.roundsLeft) || state.dust.roundsLeft <= 0) {
      state.dust = null;
    } else {
      state.dust.roundsLeft = Math.min(COMET_DUST_ROUNDS, Math.ceil(state.dust.roundsLeft));
    }
    // Alte Spielstände: Gebäude starten in gutem Zustand. Fehlt nextBuildingId, wird sie
    // aus den Gebäude-ids abgeleitet; sonst bekämen neue Gebäude doppelte ids.
    if (Array.isArray(state.buildings)) {
      let maxBuildingId = 0;
      for (let i = 0; i < state.buildings.length; i += 1) {
        const b = state.buildings[i];
        if (b && typeof b.condition !== 'number') b.condition = 100;
        if (b && typeof b.neglect !== 'number') b.neglect = 0;
        if (b && Number.isInteger(b.id) && b.id > maxBuildingId) maxBuildingId = b.id;
      }
      if (!Number.isInteger(state.nextBuildingId) || state.nextBuildingId <= maxBuildingId) state.nextBuildingId = maxBuildingId + 1;
    }
    // Gebäude-Baum: Alte Spielstände behalten alles, was sie schon gebaut haben.
    if (!Array.isArray(state.built)) state.built = [];
    if (Array.isArray(state.buildings)) {
      state.buildings.forEach((b) => { if (b && toolDef(b.type) && state.built.indexOf(b.type) === -1) state.built.push(b.type); });
    }
    if (state.networks && Array.isArray(state.networks.fence) && state.networks.fence.length && state.built.indexOf('fence') === -1) state.built.push('fence');
    if (state.cols !== COLS || state.rows !== ROWS) migrateMapSize(state);
    return state;
  }

  // Für vorbereitete Missionen: Falls Krater den Weg versperren, werden die Krater
  // auf dem kürzesten Korridor zu einem nicht angeschlossenen Gebäude verfüllt.
  function ensureStartConnected(state) {
    for (let attempt = 0; attempt < 16; attempt += 1) {
      autoConnect(state, true);
      const net = analyzeNetworks(state);
      if (net.offlineCount === 0) break;
      const target = net.disconnected[0];
      let goal = null, bestPrev = null, allowedDeposits = false;
      // Vier Varianten: Vorkommen meiden / erlauben, Krater gesperrt / verfüllbar.
      for (let mode = 0; mode < 4 && !goal; mode += 1) {
        const avoidDeposits = mode < 2;
        const allowCraters = mode >= 2;
        const passable = (x, y) => {
          if (!inBounds(x, y) || isBaseTile(state, x, y)) return false;
          const tile = tileAt(state, x, y);
          if (!allowCraters && tile.kind === 'crater') return false;
          if (tile.kind === 'pond') return false;
          if (avoidDeposits && tile.deposit) return false;
          return true;
        };
        const prev = new Map();
        const queue = [];
        const pushStart = (x, y) => {
          if (!passable(x, y)) return;
          const key = tileKey(x, y);
          if (prev.has(key)) return;
          prev.set(key, null);
          queue.push({ x, y });
        };
        for (let d = 0; d < DIRS.length; d += 1) pushStart(state.base.x + DIRS[d].dx, state.base.y + DIRS[d].dy);
        for (let qi = 0; qi < queue.length && !goal; qi += 1) {
          const cur = queue[qi];
          if (Math.abs(cur.x - target.x) + Math.abs(cur.y - target.y) === 1) { goal = cur; bestPrev = prev; allowedDeposits = !avoidDeposits; break; }
          for (let d = 0; d < DIRS.length; d += 1) {
            const nx = cur.x + DIRS[d].dx, ny = cur.y + DIRS[d].dy;
            if (!passable(nx, ny)) continue;
            const key = tileKey(nx, ny);
            if (prev.has(key)) continue;
            prev.set(key, cur);
            queue.push({ x: nx, y: ny });
          }
        }
      }
      if (!goal) break;
      let step = goal;
      while (step) {
        const tile = tileAt(state, step.x, step.y);
        if (tile && tile.kind === 'crater') {
          tile.kind = 'regolith';
          tile.deposit = null;
          tile.variant = hash2(step.x + 3, step.y + 5, (state.seed ^ 0x7777) >>> 0);
        }
        step = bestPrev.get(tileKey(step.x, step.y));
      }
    }
    return state;
  }

  // ---------------------------------------------------------------------------
  // Bauen und Schwerpunkte
  // ---------------------------------------------------------------------------

  function canPlace(state, type, x, y) {
    if (state.phase !== 'playing') return { ok: false, reason: 'phase' };
    const isNet = isNetTool(type);
    const def = toolDef(type);
    if (!def) return { ok: false, reason: 'unknown' };
    if (toolLocked(state, type)) return { ok: false, reason: 'locked', requires: missingRequirement(state, type) };
    if (!inBounds(x, y)) return { ok: false, reason: 'bounds' };
    if (isBaseTile(state, x, y)) return { ok: false, reason: 'base' };
    // Multiplayer: Felder, auf denen ein anderer Spieler schon baut, sind belegt.
    if (isForeignTile(state, x, y)) return { ok: false, reason: 'foreign' };
    // Regeln für belegte Felder:
    // - Ein Gebäude darf auf ein Anschlussfeld oder ein Zaunfeld gebaut werden
    //   (Anschluss und Zaun bleiben darunter und wirken weiter; das Gebäude wird
    //   damit Teil des Zauns).
    // - Ein Zaunfeld darf auf ein Gebäude gesetzt werden: Das Gebäude wird zur
    //   Außenmauer und zählt als Teil des Zauns.
    // - Auf ein Gebäude darf kein Anschlussfeld und kein zweiter Zaun. Gebäude reichen
    //   den Anschluss an Nachbarn weiter und werden nie abgerissen. Ein Anschlussfeld
    //   darf unter einem Zaunfeld hindurchlaufen (Weg, Kabel und Rohr unter dem Zaun).
    if (buildingAt(state, x, y) && type !== 'fence') return { ok: false, reason: 'occupied' };
    if (fenceAt(state, x, y) && type === 'fence') return { ok: false, reason: 'fenceTaken' };
    if (type === 'link' && utilityAt(state, x, y)) return { ok: false, reason: 'utility' };
    const tile = tileAt(state, x, y);
    if (isNet) {
      // Ein Zaun auf einem Gebäude ist erlaubt – auch auf einer Teichpumpe im Teich.
      const onBuilding = type === 'fence' && Boolean(buildingAt(state, x, y));
      if (!onBuilding && (tile.kind === 'crater' || tile.kind === 'pond')) return { ok: false, reason: 'terrain', terrain: tile.kind, network: true };
    } else {
      const rule = Object.prototype.hasOwnProperty.call(BUILDING_RULES, type) ? BUILDING_RULES[type] : null;
      if (!rule) return { ok: false, reason: 'unknown' };
      if (tile.kind === 'crater' || rule.terrain.indexOf(tile.kind) === -1) return { ok: false, reason: 'terrain', terrain: tile.kind, allowed: rule.terrain };
      if (rule.needsAtmosphere && state.atmosphere === false) return { ok: false, reason: 'atmosphere' };
      if (rule.needsWaterSource && planetWater(getPlanet(state.planetId)) !== rule.needsWaterSource) return { ok: false, reason: 'waterSource', waterSource: rule.needsWaterSource };
      if (rule.deposit && tile.deposit !== rule.deposit) return { ok: false, reason: 'deposit', deposit: rule.deposit, found: tile.deposit || null };
    }
    const missing = missingCosts(state, type);
    if (missing) return { ok: false, reason: 'cost', missing };
    return { ok: true };
  }

  function placeBuilding(state, type, x, y, now) {
    const check = canPlace(state, type, x, y);
    if (!check.ok) return { ok: false, check };
    const before = unlockedSet(state);
    const def = toolDef(type);
    Object.keys(def.cost).forEach((res) => { state.resources[res] -= def.cost[res]; });
    if (isNetTool(type)) {
      const tile = { x, y };
      if (type === 'fence') {
        if (!Array.isArray(state.networks.fence)) state.networks.fence = [];
        state.networks.fence.push(tile);
        markBuilt(state, 'fence');
      } else {
        state.networks.link.push(tile);
      }
      syncTutorial(state);
      return { ok: true, network: true, kind: type, tile, added: [type], unlocked: newlyUnlocked(before, state) };
    }
    const building = { id: state.nextBuildingId, type, x, y, builtRound: state.round, builtAt: typeof now === 'number' ? now : 0, condition: 100, neglect: 0 };
    state.nextBuildingId += 1;
    state.buildings.push(building);
    markBuilt(state, type);
    syncTutorial(state);
    return { ok: true, building, unlocked: newlyUnlocked(before, state) };
  }

  function setFocus(state, focusId) {
    if (state.phase !== 'playing' || typeof focusId !== 'string' || !Object.prototype.hasOwnProperty.call(FOCUSES, focusId)) return { ok: false, focus: state.focus };
    state.focus = focusId;
    syncTutorial(state);
    return { ok: true, focus: focusId };
  }

  function hasUpgrade(state, id) {
    return Boolean(state && Array.isArray(state.upgrades) && state.upgrades.indexOf(id) !== -1);
  }

  // Wirkung aller gekauften Upgrades als Schalter für die Rundenströme.
  function upgradeEffects(state) {
    return {
      solar: hasUpgrade(state, 'solar1'), grid: hasUpgrade(state, 'grid'),
      vaccine: hasUpgrade(state, 'vaccine'), clinic: hasUpgrade(state, 'clinicNet'),
      drills: hasUpgrade(state, 'drills'), greenhouse: hasUpgrade(state, 'ghTech'),
      insulation: hasUpgrade(state, 'insulation'), robots: hasUpgrade(state, 'robots'),
    };
  }

  // Kauft ein Upgrade mit Forschungspunkten. Fehler: phase, upgradeUnknown,
  // upgradeOwned, upgradeRequires, upgradePoints.
  function buyUpgrade(state, id) {
    if (!state || state.phase !== 'playing') return { ok: false, error: 'phase' };
    const def = Object.prototype.hasOwnProperty.call(UPGRADES, id) ? UPGRADES[id] : null;
    if (!def) return { ok: false, error: 'upgradeUnknown' };
    if (!Array.isArray(state.upgrades)) state.upgrades = [];
    if (state.upgrades.indexOf(id) !== -1) return { ok: false, error: 'upgradeOwned' };
    if (def.requires && state.upgrades.indexOf(def.requires) === -1) return { ok: false, error: 'upgradeRequires' };
    const points = Math.max(0, Math.floor((state.resources && state.resources.research) || 0));
    if (points < def.cost) return { ok: false, error: 'upgradePoints' };
    state.resources.research = points - def.cost;
    state.upgrades.push(id);
    return { ok: true, upgrade: id, cost: def.cost };
  }

  // ---------------------------------------------------------------------------
  // Rundenströme
  // ---------------------------------------------------------------------------

  function industry(amount, focus, mult) {
    if (amount <= 0) return 0;
    let value = focus.industryMult ? amount * focus.industryMult : amount;
    if (mult && mult !== 1) value *= mult;
    return Math.ceil(value - 1e-9);
  }

  function computeFlow(state) {
    const counts = countBuildings(state);
    const pop = getPopulation(state);
    const focus = FOCUSES[state.focus] || FOCUSES.balanced;
    const r = state.resources;
    const level = getLevel(state);
    const net = analyzeNetworks(state);
    const status = net.status;
    const fence = analyzeFence(state);
    // Verbrauch je Person: nur im freien Spiel und im Multiplayer über den Modus
    // geregelt; die Kampagne bleibt bei ihren festen Werten.
    const modeDef = state.mode === 'sandbox' ? GAME_MODES[normalizeGameMode(state.gameMode)] : null;
    const endless = endlessInfo(state);
    const up = upgradeEffects(state);
    const consume = (base) => Math.max(0, Math.ceil(base * (modeDef ? modeDef.consumptionMult : 1) * (endless ? endless.consumeMult : 1) * (up.insulation ? 0.8 : 1) - 1e-9));

    // Nur angeschlossene Gebäude arbeiten. "on" zählt die betriebsbereiten Anlagen je Typ.
    const on = {};
    for (let i = 0; i < ORDER.length; i += 1) on[ORDER[i]] = 0;
    let energyGeneration = BASE_ENERGY;
    let energyDemand = 0;
    // Arbeitskräfte: Jede betriebsbereite Anlage braucht ihre Arbeiter. Reichen die
    // Erwachsenen nicht, bleiben die zuletzt gebauten Anlagen unbesetzt und stehen still.
    const work = { adults: pop.adults, jobs: 0, staffedJobs: 0, idleAdults: 0, efficiency: 1, productivity: 100, shortage: false };
    let energyHome = 0, energyVar = 0, solarGenSum = 0, windGenSum = 0;
    for (let i = 0; i < state.buildings.length; i += 1) {
      const b = state.buildings[i];
      if (!status[b.id].operational) continue;
      const d = BUILDINGS[b.type];
      work.jobs += d.workers || 0;
      on[b.type] += 1;
      if (d.energyGen) {
        let gen = d.energyGen;
        if (b.type === 'solar' && up.solar) gen *= 1.25;
        if (b.type === 'wind' && up.grid) gen *= 1.25;
        if (b.type === 'home' && up.grid) gen *= 1.25;
        if (b.type === 'home') energyHome += gen;
        else {
          energyVar += gen;
          if (b.type === 'solar') solarGenSum += gen;
          if (b.type === 'wind') windGenSum += gen;
        }
      }
      if (d.energyUse) energyDemand += d.energyUse;
    }
    // Arbeitskräfte verteilen sich auf alle Arbeitsplätze. Sind es weniger Erwachsene
    // als Arbeitsplätze, sinkt die Produktivität aller Anlagen anteilig. Die Politik
    // Quarantäne (Isolation) senkt die Produktivität zusätzlich massiv.
    const staffEff = work.jobs > 0 ? Math.min(1, pop.adults / work.jobs) : 1;
    const quarantineMult = focus.workMult || 1;
    work.efficiency = staffEff * quarantineMult;
    work.staffEfficiency = staffEff;
    work.quarantineMult = quarantineMult;
    work.productivity = Math.round(work.efficiency * 100);
    work.shortage = work.jobs > pop.adults;
    work.staffedJobs = Math.min(work.jobs, pop.adults);
    work.idleAdults = Math.max(0, pop.adults - work.jobs);
    const eff = work.efficiency;
    const scale = (value) => Math.floor(value * eff + 1e-9);
    // Energie hängt nur an der Personaldecke, nicht an der Quarantäne.
    const scaleStaff = (value) => Math.floor(value * staffEff + 1e-9);
    // Windräder liefern nur auf Planeten mit Atmosphäre Strom.
    const windIdle = state.atmosphere === false ? on.wind : 0;
    if (windIdle > 0) energyVar -= windGenSum;
    // Kometenstaub verdunkelt den Himmel: Solaranlagen liefern keinen Strom.
    const dustActive = Boolean(state.dust && state.dust.roundsLeft > 0);
    const solarIdle = dustActive ? on.solar : 0;
    if (solarIdle > 0) energyVar -= solarGenSum;
    energyGeneration = BASE_ENERGY + Math.floor(energyHome) + scaleStaff(energyVar);
    const powerShortage = r.energy + energyGeneration < energyDemand;
    const mode = powerShortage ? 'unpowered' : 'powered';

    // Müll: entsteht durch Menschen und laufende Anlagen. Die Recycling-Station
    // verwertet ihn und gewinnt Metall zurück. Zu viel Müll senkt die Hygiene.
    const rc = BUILDINGS.recycler;
    const nonHomeOperational = ORDER.reduce((n, t) => n + (t === 'home' ? 0 : on[t]), 0);
    const wasteProduced = Math.ceil(pop.total * 0.5) + Math.ceil(nonHomeOperational * 0.5);
    const wasteCap = scale(on.recycler * rc.wasteTreat[mode]);
    const wasteTreated = Math.min(r.waste + wasteProduced, wasteCap);
    const wasteAfter = r.waste + wasteProduced - wasteTreated;
    let recycledMetal = wasteTreated > 0 ? Math.floor(wasteTreated / rc.wastePerMetal[mode]) : 0;
    if (up.greenhouse && recycledMetal > 0) recycledMetal = Math.ceil(recycledMetal * 1.5);
    const wasteOver = Math.max(0, wasteAfter - WASTE_LIMIT);
    const wastePenalty = Math.min(40, Math.ceil(wasteOver / 10));

    // Rohstoffe fördern und verarbeiten (nur betriebsbereite Anlagen)
    const drillMult = up.drills ? 1.25 : 1;
    const oreMined = industry(scale(on.mine * BUILDINGS.mine.ore[mode]), focus, drillMult);
    const siliconMined = industry(scale(on.siliconMine * BUILDINGS.siliconMine.silicon[mode]), focus, drillMult);
    const iceMined = industry(scale(on.iceDrill * BUILDINGS.iceDrill.ice[mode]), focus, drillMult);

    const sm = BUILDINGS.smelter;
    const smIn = sm.inputPer[mode], smOut = sm.outputPer[mode];
    // Jede Schmelze schafft bis zu RUNS_PER_PROCESSOR Durchläufe pro Runde.
    const smelterRuns = Math.min(scale(on.smelter * RUNS_PER_PROCESSOR), Math.floor((r.ore + oreMined) / smIn));
    const oreUsed = smelterRuns * smIn;
    const metalProduced = industry(smelterRuns * smOut, focus);

    // Wartung: betriebsbereite Gebäude zahlen alle zwei Runden 1 Metall (versetzt nach
    // Runde und ID). Reicht das Metall nicht, werden die übrigen Gebäude diese Runde
    // nicht gewartet und verschleißen; der Schaden steigt mit jeder verpassten Wartung.
    let metalLeft = r.metal + metalProduced + recycledMetal;
    const maintenance = { due: 0, paid: 0, paidMetal: 0, unpaid: [], dueIds: [], unpaidIds: [] };
    for (let i = 0; i < state.buildings.length; i += 1) {
      const b = state.buildings[i];
      if (!status[b.id].operational || !maintenanceDue(state, b)) continue;
      maintenance.due += 1;
      maintenance.dueIds.push(b.id);
      const cost = MAINTENANCE.cost.metal;
      if (metalLeft >= cost) {
        metalLeft -= cost;
        maintenance.paid += 1;
        maintenance.paidMetal += cost;
      } else {
        const wear = Math.min(100, MAINTENANCE.baseWear * (up.robots ? 0.5 : 1) * (1 + (b.neglect || 0)));
        maintenance.unpaid.push({ id: b.id, type: b.type, wear: wear, next: Math.max(0, conditionOf(b) - wear) });
        maintenance.unpaidIds.push(b.id);
      }
    }

    const fb = BUILDINGS.fab;
    const fabIn = fb.inputPer[mode], fabOut = fb.outputPer[mode];
    const fabRuns = Math.min(scale(on.fab * RUNS_PER_PROCESSOR), Math.floor((r.silicon + siliconMined) / fabIn));
    const siliconUsed = fabRuns * fabIn;
    const chipsProduced = industry(fabRuns * fabOut, focus);

    // Abwasser reinigen: Bestand plus Zulauf dieser Runde, höchstens die Kapazität.
    // Wie bei der Recycling-Station wird also auch das Abwasser gereinigt, das in
    // derselben Runde entsteht. Das zurückgewonnene Wasser fließt in die Verteilung
    // dieser Runde; weil mehr Wasser mehr Abwasser erzeugen kann, wird die
    // Verteilung wiederholt, bis sich die Werte nicht mehr ändern.
    const tr = BUILDINGS.treatment;
    const treatCap = scale(on.treatment * tr.treat[mode]);
    const recycleCap = scale(on.treatment * tr.recycle[mode]);

    // Wasserwerk
    // Wasserwerk: bis zu RUNS_PER_PROCESSOR Durchläufe pro Runde. Auf Eisplaneten
    // verarbeitet es Eis (2 Eis je Durchlauf), auf Planeten mit Atmosphäre liefert
    // jede Pumpe (Tiefbrunnen oder Teich) einen Durchlauf Rohwasser.
    const wp = BUILDINGS.waterPlant;
    const wpIn = wp.inputPer[mode], wpOut = wp.outputPer[mode];
    const waterSource = planetWater(getPlanet(state.planetId));
    const pumpSources = on.wellPump + on.pondPump;
    const wpCap = scale(on.waterPlant * RUNS_PER_PROCESSOR);
    const waterPlantRuns = waterSource === 'ice'
      ? Math.min(wpCap, Math.floor((r.ice + iceMined) / wpIn))
      : Math.min(wpCap, pumpSources);
    const iceUsed = waterSource === 'ice' ? waterPlantRuns * wpIn : 0;
    const waterFromIce = waterSource === 'ice' ? waterPlantRuns * wpOut : 0;
    const waterFromPumps = waterSource === 'ice' ? 0 : waterPlantRuns * wpOut;

    const supplyBonus = focus.supply || { food: 0, water: 0, oxygen: 0 };
    const waterFromSources = waterFromIce + waterFromPumps + supplyBonus.water;

    // Wasserzuteilung: Menschen zuerst, dann Wohnungen, Gewächshäuser, Kliniken.
    // Trinkwasser erreicht nur Bewohner in Wohnhabitäten, die über Weg und Rohr angeschlossen sind.
    const capacity = BASE_CAPACITY + counts.home * BUILDINGS.home.housing;
    const servedCapacity = BASE_CAPACITY + on.home * BUILDINGS.home.housing;
    const cutOffHomes = net.cutOffCount;
    // Trinkwasser richtet sich nach den Personen in versorgten Wohnhabitäten, nicht
    // nach der Wohnfläche: Ein abgeschnittenes Habitat senkt den Bedarf der übrigen nicht.
    const servedPeople = Math.min(pop.total, servedCapacity);
    const connectedShare = pop.total > 0 ? servedPeople / pop.total : 1;
    // Belegung: Wohnkapazität gegen tatsächliche Bevölkerung.
    // 80–100 % gelten als optimal, darüber ist Überbelegung (schlechte Hygiene).
    const housingUsed = pop.total;
    const housingExcess = Math.max(0, housingUsed - servedCapacity);
    const overcrowdRatio = servedCapacity > 0 ? housingExcess / servedCapacity : 0;
    const overcrowded = housingExcess > 0;
    const optimalOccupancy = !overcrowded && housingUsed >= Math.ceil(servedCapacity * OPTIMAL_OCCUPANCY_MIN);
    const freeUsable = Math.max(0, servedCapacity - housingUsed);
    const hygieneOvercrowd = overcrowded ? Math.round(overcrowdRatio * 160) + 15 : 0;
    const hygiene = clamp(100 - hygieneOvercrowd - wastePenalty, 0, 100);
    const needPeople = consume(pop.adults * 2 + pop.children * 1);
    const needPeopleServed = Math.ceil(needPeople * connectedShare);
    const needHomes = on.home;
    const ghWaterPer = BUILDINGS.greenhouse.waterUse[mode];
    const clinicWaterPer = BUILDINGS.clinic.waterUse[mode];
    const needGH = on.greenhouse * ghWaterPer;
    const needClinics = on.clinic * clinicWaterPer;

    // Wasserzuteilung: Menschen zuerst, dann Wohnungen, Gewächshäuser, Kliniken.
    // Das zurückgewonnene Wasser der Kläranlage kommt zur Verfügbarkeit dazu.
    const allocateWater = (recycled) => {
      let rem = r.water + waterFromSources + recycled;
      const people = Math.min(rem, needPeopleServed); rem -= people;
      const homes = Math.min(rem, needHomes); rem -= homes;
      const fundedGreenhouses = Math.min(on.greenhouse, Math.floor(rem / ghWaterPer)); rem -= fundedGreenhouses * ghWaterPer;
      const fundedClinicCount = Math.min(on.clinic, Math.floor(rem / clinicWaterPer)); rem -= fundedClinicCount * clinicWaterPer;
      return { people, homes, fundedGreenhouses, fundedClinicCount, remaining: rem };
    };
    let recycledWater = 0, treated = 0;
    let allocation = allocateWater(0);
    for (let pass = 0; pass < 12; pass += 1) {
      const producedNow = allocation.people + allocation.homes;
      const nextTreated = Math.min(r.wastewater + producedNow, treatCap);
      const nextRecycled = nextTreated <= 0 ? 0 : (nextTreated >= treatCap ? recycleCap : Math.min(recycleCap, Math.floor(nextTreated * 0.6)));
      if (nextTreated === treated && nextRecycled === recycledWater) break;
      treated = nextTreated;
      recycledWater = nextRecycled;
      allocation = allocateWater(recycledWater);
    }
    const waterProduction = waterFromIce + waterFromPumps + recycledWater + supplyBonus.water;
    const waterPeople = allocation.people;
    const waterHomes = allocation.homes;
    const fundedGH = allocation.fundedGreenhouses;
    const waterGH = fundedGH * ghWaterPer;
    const fundedClinics = allocation.fundedClinicCount;
    const waterClinics = fundedClinics * clinicWaterPer;

    const waterUsed = waterPeople + waterHomes + waterGH + waterClinics;
    const waterAfter = allocation.remaining;
    // Abwasser entsteht nur durch Menschen und Wohnungen. Gewächshäuser und
    // Kliniken nutzen Wasser, das nicht in die Kanalisation fließt.
    const wastewaterProduced = waterPeople + waterHomes;
    const wastewaterAfter = r.wastewater + wastewaterProduced - treated;
    // Kläranlagen einzeln zählen: Nur angeschlossene, keine Ruinen und mit Strom
    // erhöhen die Kapazität. Die Aufschlüsselung zeigt, warum eine zusätzliche Anlage
    // nichts bringt.
    let plantsBuilt = 0, plantsUnconnected = 0, plantsRuins = 0;
    for (let i = 0; i < state.buildings.length; i += 1) {
      const b = state.buildings[i];
      if (!b || b.type !== 'treatment') continue;
      plantsBuilt += 1;
      const st = status[b.id];
      if (st && st.ruin) plantsRuins += 1;
      else if (!st || !st.operational) plantsUnconnected += 1;
    }

    const ghFoodBase = scale(fundedGH * BUILDINGS.greenhouse.food[mode]);
    const ghFood = up.greenhouse && ghFoodBase > 0 ? Math.ceil(ghFoodBase * 1.25 - 1e-9) : ghFoodBase;
    const ghOxygen = scale(fundedGH * BUILDINGS.greenhouse.oxygen[mode]);
    const oxygenProduction = scale(on.oxygen * BUILDINGS.oxygen.oxygen[mode]) + ghOxygen + supplyBonus.oxygen;
    const oxygenConsumption = consume(pop.total) + on.home * BUILDINGS.home.oxygenUse;
    const oxygenNet = oxygenProduction - oxygenConsumption;
    const oxygenRaw = r.oxygen + oxygenNet;
    const oxygenAfter = Math.max(0, oxygenRaw);

    const foodProduction = ghFood + supplyBonus.food;
    const foodConsumption = consume(pop.adults * 2 + pop.children * 1);
    const foodNet = foodProduction - foodConsumption;
    const foodRaw = r.food + foodNet;
    const foodAfter = Math.max(0, foodRaw);

    const medicineBase = scale(fundedClinics * BUILDINGS.clinic.medicine);
    const medicineProduced = up.clinic && medicineBase > 0 ? Math.ceil(medicineBase * 1.5 - 1e-9) : medicineBase;
    const researchProduced = scale(on.lab * BUILDINGS.lab.research[mode]);
    const healthFromClinics = scale(fundedClinics * BUILDINGS.clinic.healthBonus[mode]) + (up.clinic ? fundedClinics : 0);
    const energyStockAfter = powerShortage ? 0 : r.energy + energyGeneration - energyDemand;
    const waterShortagePeople = waterPeople < needPeopleServed || cutOffHomes > 0;

    return {
      counts, operational: on, population: pop, focus, powerShortage, mode,
      network: {
        offlineCount: net.offlineCount, cutOffCount: cutOffHomes, disconnected: net.disconnected,
        connected: net.connected, status: status, tiles: state.networks.link.length,
      },
      energy: { generation: energyGeneration, demand: energyDemand, net: energyGeneration - energyDemand, stockBefore: r.energy, stockAfter: energyStockAfter, windIdle, solarIdle, dust: dustActive },
      oxygen: { production: oxygenProduction, consumption: oxygenConsumption, net: oxygenNet, raw: oxygenRaw, after: oxygenAfter, shortage: oxygenRaw <= 0 },
      food: { production: foodProduction, consumption: foodConsumption, net: foodNet, raw: foodRaw, after: foodAfter, shortage: foodRaw <= 0 },
      water: {
        fromIce: waterFromIce, fromPumps: waterFromPumps, recycled: recycledWater, supplyBonus: supplyBonus.water, production: waterProduction,
        available: r.water + waterProduction, used: waterUsed, totalNeed: needPeople + needHomes + needGH + needClinics,
        needPeople, needPeopleServed, after: waterAfter, net: waterAfter - r.water, shortagePeople: waterShortagePeople,
        greenhouseWaterMet: fundedGH === on.greenhouse, clinicsWaterMet: fundedClinics === on.clinic,
        peopleWater: waterPeople, run: waterPlantRuns, fundedGH, fundedClinics, cutOffHomes,
      },
      wastewater: { before: r.wastewater, produced: wastewaterProduced, capacity: treatCap, treated, recycled: recycledWater, after: wastewaterAfter, net: wastewaterAfter - r.wastewater,
        plants: { built: plantsBuilt, active: on.treatment, unconnected: plantsUnconnected, ruins: plantsRuins, fullPower: !powerShortage, staffed: work.efficiency } },
      waste: { before: r.waste, produced: wasteProduced, capacity: wasteCap, treated: wasteTreated, after: wasteAfter, net: wasteAfter - r.waste, metal: recycledMetal, limit: WASTE_LIMIT, hygienePenalty: wastePenalty, over: wasteOver },
      hygiene: { total: hygiene, overcrowdPenalty: hygieneOvercrowd, wastePenalty, wasteOver },
      medicine: { produced: medicineProduced, clinics: fundedClinics },
      research: { produced: researchProduced },
      upgrades: up,
      healthFromClinics,
      ore: { mined: oreMined, used: oreUsed, net: oreMined - oreUsed, after: r.ore + oreMined - oreUsed },
      silicon: { mined: siliconMined, used: siliconUsed, net: siliconMined - siliconUsed, after: r.silicon + siliconMined - siliconUsed },
      ice: { mined: iceMined, used: iceUsed, net: iceMined - iceUsed, after: r.ice + iceMined - iceUsed },
      metal: { produced: metalProduced, recycled: recycledMetal, after: metalLeft },
      maintenance: { due: maintenance.due, paid: maintenance.paid, paidMetal: maintenance.paidMetal, unpaid: maintenance.unpaid, dueIds: maintenance.dueIds, unpaidIds: maintenance.unpaidIds },
      chips: { produced: chipsProduced, after: r.chips + chipsProduced },
      work,
      housing: {
        capacity, servedCapacity, used: housingUsed, free: freeUsable, connectedFree: freeUsable,
        builtFree: Math.max(0, capacity - housingUsed), occupancy: servedCapacity > 0 ? housingUsed / servedCapacity : 1,
        optimal: optimalOccupancy, overcrowded, excess: housingExcess, overcrowdRatio, optimalMin: OPTIMAL_OCCUPANCY_MIN, hygiene,
      },
      fence: { tiles: fence.tiles, enclosed: fence.enclosed, outside: fence.outside },
      raw: { smelterRuns, fabRuns, waterPlantRuns, fundedGH, fundedClinics, treated, recycledWater },
    };
  }

  function satisfactionDeltaFor(flow, focus) {
    let d = 0;
    const calm = !flow.oxygen.shortage && !flow.food.shortage && !flow.water.shortagePeople && !flow.powerShortage;
    if (calm) d += flow.operational.home * BUILDINGS.home.satisfaction;
    if (flow.oxygen.shortage) d -= 25;
    if (flow.food.shortage) d -= 15;
    if (flow.water.shortagePeople) d -= 15;
    if (flow.powerShortage) d -= 8;
    if (flow.network.cutOffCount > 0) d -= 8;
    // Optimale Belegung hebt die Zufriedenheit, Überbelegung senkt sie massiv.
    if (flow.housing.optimal && calm && !flow.housing.overcrowded) d += 8;
    // Überbelegung kostet Zufriedenheit; je mehr Menschen zu viel, desto stärker.
    if (flow.housing.overcrowded) d -= Math.min(58, Math.ceil(flow.housing.overcrowdRatio * 180));
    if (focus.satisfactionBonus) d += focus.satisfactionBonus;
    return clamp(d, -60, 60);
  }

  function healthDeltaFor(flow, focus) {
    let d = flow.healthFromClinics;
    const calm = !flow.oxygen.shortage && !flow.food.shortage && !flow.water.shortagePeople && !flow.powerShortage;
    if (calm) d += 1;
    if (flow.oxygen.shortage) d -= 15;
    if (flow.food.shortage) d -= 8;
    if (flow.water.shortagePeople) d -= 10;
    if (flow.powerShortage) d -= 3;
    if (flow.network.cutOffCount > 0) d -= 2;
    // Schlechte Hygiene durch Überbelegung belastet die Gesundheit.
    // Überbelegung belastet die Gesundheit; leichte Überbelegung ist erträglich,
    // extreme Überbevölkerung führt in den Gesundheitskollaps.
    if (flow.housing.overcrowded) d -= Math.min(25, 2 + Math.ceil(flow.housing.overcrowdRatio * 50));
    // Zu viel Müll belastet die Gesundheit zusätzlich.
    if (flow.waste && flow.waste.hygienePenalty > 0) d -= Math.min(4, Math.floor(flow.waste.hygienePenalty / 10));
    if (focus.healthBonus) d += focus.healthBonus;
    return clamp(d, -45, 45);
  }

  // Erwartete Todesfälle durch die Pandemie in einer Runde. Quarantäne senkt sie
  // auf ein Viertel; die Politik Sicherheit und der Impfstoff senken sie um je 1
  // (mindestens 1).
  function pandemicDeathsFor(popTotal, tier, focus, vaccine) {
    const base = Math.max(1, 1 + tier + Math.floor(popTotal / 30) - (focus && focus.id === 'safety' ? 1 : 0) - (vaccine ? 1 : 0));
    return focus && focus.pandemicMult ? Math.max(0, Math.floor(base * focus.pandemicMult)) : base;
  }

  function eventInfoFor(state, flow) {
    const level = getLevel(state);
    const focus = FOCUSES[state.focus] || FOCUSES.balanced;
    const scripted = level.scriptedEvents[state.round] || null;
    let nextScriptedB = null, nextScriptedI = null;
    Object.keys(level.scriptedEvents).map(Number).sort((a, b) => a - b).forEach((r) => {
      if (r <= state.round) return;
      const type = level.scriptedEvents[r];
      if (type === 'beasts' && nextScriptedB === null) nextScriptedB = r;
      if (type === 'infection' && nextScriptedI === null) nextScriptedI = r;
    });
    const popTotal = flow.population.total;
    const safety = focus.id === 'safety';
    const animals = animalsOn(state);
    // Freies Spiel und Multiplayer laufen ohne Missionsstufe: Ereignisse bleiben mild.
    const tier = level.sandbox ? 0 : level.index;
    // Endlos-Modus: Ab Stufe 2 steigen Ereignischance, Angriffsstärke, Verbrauch und
    // die Zahl der Todesfälle bei Zwischenfällen.
    const end = endlessInfo(state);
    const danger = end ? end.chanceMult : 1;
    const up = upgradeEffects(state);
    const strength = Math.max(1, 4 + tier * 2 + Math.floor(popTotal / 8) + Math.floor(state.round / 6) + (end ? end.stage - 1 : 0) - (safety ? focus.beastReduction : 0));
    const enclosed = Boolean(flow.fence && flow.fence.enclosed);
    const needed = Math.max(1, 1 + tier + Math.floor(popTotal / 25) - (safety ? focus.medicineReduction : 0));
    const available = state.resources.medicine + flow.medicine.produced;
    const beastsChance = (!animals || level.tutorial) ? 0 : clamp((level.beastsChance + Math.min(0.1, popTotal * 0.003)) * danger, 0, 0.6);
    // Überbelegung bedeutet schlechte Hygiene und erhöht die Ansteckungsgefahr deutlich.
    const wasteHygieneRisk = Math.min(0.15, (flow.waste ? flow.waste.hygienePenalty : 0) * 0.004);
    const hygieneRisk = Math.min(0.35, flow.housing.overcrowdRatio * 0.7) + (flow.housing.overcrowded ? 0.05 : 0) + wasteHygieneRisk;
    const wasteRisk = Math.min(0.25, Math.max(0, flow.wastewater.after - WASTE_NOTICE) / 500);
    const infectionChance = level.tutorial ? 0 : clamp(level.infectionChance * danger + wasteRisk + hygieneRisk + (flow.water.shortagePeople ? 0.1 : 0) + (flow.counts.clinic === 0 ? 0.02 : 0), 0, 0.8);
    // Zwischenfälle: kleine Katastrophen (Unfall, Mord, tödliches Spiel, Explosion,
    // Sauerstoffleck). Die Politik Sicherheit senkt das Risiko.
    const incidentChance = level.tutorial ? 0 : clamp(((level.incidentChance || 0) + Math.min(0.05, popTotal * 0.001)) * danger, 0, 0.45) * (safety ? 0.6 : 1);
    // Pandemie: bricht ohne Impfstoff aus und dauert mehrere Runden. Überbelegung und
    // schlechte Hygiene erhöhen das Risiko. Die Politik Quarantäne senkt Todesfälle
    // und verkürzt den Ausbruch, kostet aber massiv Produktivität.
    const pandemicActive = Boolean(state.pandemic && state.pandemic.roundsLeft > 0);
    // Glücksfälle: positives Gegenstück zu den Zwischenfällen. Kein Glücksfall im
    // Tutorial, in Runden mit festem Ereignis oder während einer Pandemie.
    const fortuneChance = level.tutorial ? 0 : (scripted || pandemicActive ? 0 : (level.fortuneChance || 0));
    const pandemicChance = level.tutorial ? 0 : clamp((level.pandemicChance || 0) * danger * (up.vaccine ? 0.5 : 1) + Math.min(0.12, flow.housing.overcrowdRatio * 0.25) + wasteHygieneRisk + (flow.hygiene && flow.hygiene.total < 60 ? 0.04 : 0), 0, 0.6);
    const pandemicDeaths = pandemicActive ? pandemicDeathsFor(popTotal, level.sandbox ? 0 : level.index, focus, up.vaccine) : 0;
    return {
      scripted, nextBeastsRound: nextScriptedB, nextInfectionRound: nextScriptedI,
      beasts: { chance: scripted ? (scripted === 'beasts' && animals ? 1 : 0) : beastsChance, strength, enclosed, safe: !animals || enclosed, animals },
      infection: { chance: scripted ? (scripted === 'infection' ? 1 : 0) : infectionChance, needed, available, safe: available >= needed, hygieneRisk, hygiene: flow.housing.hygiene, wasteHygieneRisk },
      windfall: { chance: scripted ? 0 : level.windfallChance },
      incident: { chance: scripted ? 0 : incidentChance, kinds: INCIDENT_ORDER.slice(), safety },
      fortune: { chance: fortuneChance, kinds: FORTUNE_ORDER.slice() },
      pandemic: {
        chance: pandemicActive ? 1 : (scripted ? 0 : pandemicChance), active: pandemicActive,
        roundsLeft: pandemicActive ? state.pandemic.roundsLeft : 0, deaths: pandemicDeaths,
        quarantined: Boolean(focus.pandemicMult), safe: pandemicActive ? pandemicDeaths === 0 : false,
      },
      endless: end,
      wastewaterHigh: flow.wastewater.after > WASTE_NOTICE,
      wasteRisk,
    };
  }

  function forecast(state) {
    const flow = computeFlow(state);
    const focus = flow.focus;
    const satisfactionDelta = satisfactionDeltaFor(flow, focus);
    const healthDelta = healthDeltaFor(flow, focus);
    const satisfactionAfter = clamp(state.satisfaction + satisfactionDelta, 0, 100);
    const healthAfter = clamp(state.health + healthDelta, 0, 100);
    const events = eventInfoFor(state, flow);
    // In Runden mit möglichen Todesfällen durch Tiere oder Infektion wird nicht geboren.
    const deathRisk = Boolean((events.beasts.chance > 0 && !events.beasts.safe) || (events.infection.chance > 0 && !events.infection.safe));
    const pandemicActive = Boolean(state.pandemic && state.pandemic.roundsLeft > 0);
    const birthReady = !pandemicActive && !deathRisk && !flow.oxygen.shortage && !flow.food.shortage && !flow.water.shortagePeople && !flow.powerShortage && flow.network.cutOffCount === 0 && satisfactionAfter >= 50 && healthAfter >= 40 && !(getLevel(state).tutorial && state.tutorialStep < TUTORIAL_STEPS.length - 1);
    // Bevölkerungsvorschau: Wer erwachsen wird, wie viele Erwachsene an Altersschwäche
    // sterben und wie viele Geburten zu erwarten sind (Geburten hängen nicht vom
    // freien Wohnraum ab – Überbelegung ist möglich).
    const childrenAges = Array.isArray(state.population.children) ? state.population.children : [];
    let matured = 0;
    for (let i = 0; i < childrenAges.length; i += 1) if (childrenAges[i] <= 1) matured += 1;
    const ages = adultAgesOf(state.population);
    let oldAge = 0;
    for (let i = 0; i < ages.length; i += 1) if (ages[i] + 1 >= ADULT_LIFESPAN) oldAge += 1;
    let expectedBirths = 0;
    if (birthReady) {
      const adultsNext = Math.max(0, flow.population.adults + matured - oldAge);
      const satFactor = 0.7 + satisfactionAfter / 200;
      const healthFactor = 0.6 + healthAfter / 200;
      expectedBirths = Math.floor(state.birthProgress + adultsNext * BASE_BIRTH_RATE * (focus.birthMult || 1) * satFactor * healthFactor);
    }
    return Object.assign({}, flow, {
      satisfactionDelta, healthDelta, satisfactionAfter, healthAfter,
      events,
      birthReady,
      birthsPossible: birthReady,
      demography: { births: expectedBirths, oldAge, matured },
      healthCollapse: healthAfter <= 0,
    });
  }

  // ---------------------------------------------------------------------------
  // Rundenabschluss
  // ---------------------------------------------------------------------------

  function nextRandom(state) {
    state.rngState = (state.rngState + 0x6d2b79f5) | 0;
    let t = state.rngState;
    t = Math.imul(t ^ (t >>> 15), 1 | t);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  function killFromPop(pop, amount) {
    const total = pop.adults + pop.children.length;
    const actual = Math.min(Math.max(0, amount), total);
    if (actual <= 0) return 0;
    let childrenKilled = Math.min(pop.children.length, Math.round(actual * pop.children.length / total));
    let adultsKilled = actual - childrenKilled;
    if (adultsKilled > pop.adults) {
      const over = adultsKilled - pop.adults;
      adultsKilled = pop.adults;
      childrenKilled = Math.min(pop.children.length, childrenKilled + over);
    }
    pop.adults -= adultsKilled;
    if (Array.isArray(pop.adultAges)) {
      const removed = Math.min(adultsKilled, pop.adultAges.length);
      if (removed > 0) pop.adultAges.splice(pop.adultAges.length - removed, removed);
    }
    pop.children.splice(pop.children.length - childrenKilled, childrenKilled);
    return adultsKilled + childrenKilled;
  }

  function resolveRound(state) {
    if (state.phase !== 'playing') return null;
    const level = getLevel(state);
    const round = state.round;
    const before = Object.assign({}, state.resources);
    const popBefore = getPopulation(state);
    const satBefore = state.satisfaction, healthBefore = state.health;
    const flow = computeFlow(state);
    const focus = flow.focus;
    const info = eventInfoFor(state, flow);
    const up = upgradeEffects(state);

    // Arbeitswerte nach Produktion und Verbrauch
    let oxygen = flow.oxygen.after, food = flow.food.after, water = flow.water.after, energy = flow.energy.stockAfter;
    let medicine = before.medicine + flow.medicine.produced;
    let metal = Math.max(0, before.metal + flow.metal.produced + flow.metal.recycled - flow.maintenance.paidMetal);
    let chips = before.chips + flow.chips.produced;
    // Forschungspunkte sind eine Währung für den Forschungsbaum. Sie bleiben als
    // Bestand erhalten, bis ein Upgrade gekauft wird (kein automatischer Durchbruch).
    let research = (before.research || 0) + flow.research.produced;
    const breakthroughs = 0;
    let satisfactionDelta = satisfactionDeltaFor(flow, focus);
    let healthDelta = healthDeltaFor(flow, focus);
    let bonusBirths = 0;
    const pop = { adults: state.population.adults, children: state.population.children.slice(), adultAges: adultAgesOf(state.population) };
    const dustWasActive = Boolean(state.dust && state.dust.roundsLeft > 0);

    // Ereignis würfeln. Eine laufende Pandemie hat Vorrang: Sie bestimmt die Runde,
    // bis der Ausbruch vorbei ist.
    let eventType = null;
    if (state.pandemic && state.pandemic.roundsLeft > 0) {
      eventType = 'pandemic';
    } else {
      eventType = level.scriptedEvents[round] || null;
      if (eventType === 'beasts' && !animalsOn(state)) eventType = null;
      if (!eventType) {
        const roll = nextRandom(state);
        const p1 = info.beasts.chance, p2 = info.infection.chance, p3 = info.windfall.chance;
        const p4 = info.incident.chance, p5 = info.pandemic.chance;
        if (roll < p1) eventType = 'beasts';
        else if (roll < p1 + p2) eventType = 'infection';
        else if (roll < p1 + p2 + p3) eventType = 'windfall';
        else if (roll < p1 + p2 + p3 + p4) eventType = 'incident';
        else if (roll < p1 + p2 + p3 + p4 + p5) eventType = 'pandemic';
      }
      // Glücksfall nur in Runden ohne anderes Ereignis.
      if (!eventType && info.fortune.chance > 0 && nextRandom(state) < info.fortune.chance) eventType = 'fortune';
    }

    let event = null;
    if (eventType === 'beasts') {
      const strength = info.beasts.strength, enclosed = info.beasts.enclosed;
      if (enclosed) {
        event = { type: 'beasts', outcome: 'repelled', title: 'Wild animal attack repelled', strength, enclosed: true, deaths: 0 };
      } else {
        const wanted = Math.max(1, Math.floor(strength / 3));
        const deaths = killFromPop(pop, wanted);
        event = { type: 'beasts', outcome: 'breach', title: 'Wild animal attack', strength, enclosed: false, deaths };
        healthDelta -= 6; satisfactionDelta -= 8;
      }
    } else if (eventType === 'infection') {
      const needed = info.infection.needed;
      if (medicine >= needed) {
        medicine -= needed;
        event = { type: 'infection', outcome: 'contained', title: 'Infection contained', needed, used: needed, missing: 0, deaths: 0 };
        healthDelta -= 3;
      } else {
        const missing = needed - medicine;
        event = { type: 'infection', outcome: 'uncontrolled', title: 'Infection out of control', needed, used: medicine, missing, deaths: 0 };
        medicine = 0;
        event.deaths = killFromPop(pop, missing);
        healthDelta -= 12; satisfactionDelta -= 8;
      }
    } else if (eventType === 'windfall') {
      const bonus = { metal: 20 + level.index * 10, chips: 3 + level.index * 2, medicine: 2 };
      metal += bonus.metal; chips += bonus.chips; medicine += bonus.medicine;
      event = { type: 'windfall', outcome: 'found', title: 'Supply capsule recovered', bonus, deaths: 0 };
    } else if (eventType === 'fortune') {
      // Glücksfälle: positive Geschichten als Gegenstück zu den Zwischenfällen.
      const tier = level.sandbox ? 0 : level.index;
      const kind = FORTUNE_ORDER[Math.floor(nextRandom(state) * FORTUNE_ORDER.length) % FORTUNE_ORDER.length];
      if (kind === 'freighter') {
        const bonus = { food: 60 + tier * 20, water: 50 + tier * 20, medicine: 2, satisfaction: 6 };
        food += bonus.food; water += bonus.water; medicine += bonus.medicine;
        satisfactionDelta += bonus.satisfaction;
        event = { type: 'fortune', kind, outcome: 'bonus', title: 'A freighter from Earth has arrived!', bonus, deaths: 0 };
      } else if (kind === 'harvest') {
        const bonus = { food: 50 + tier * 20, satisfaction: 4 };
        food += bonus.food;
        satisfactionDelta += bonus.satisfaction;
        event = { type: 'fortune', kind, outcome: 'bonus', title: 'Harvest blessing!', bonus, deaths: 0 };
      } else if (kind === 'meteor') {
        const bonus = { metal: 25 + tier * 10, chips: 3 + tier * 2 };
        metal += bonus.metal; chips += bonus.chips;
        event = { type: 'fortune', kind, outcome: 'bonus', title: 'Meteor shower!', bonus, deaths: 0 };
      } else if (kind === 'wedding') {
        bonusBirths += 2 + tier;
        const bonus = { satisfaction: 8, births: 2 + tier };
        satisfactionDelta += bonus.satisfaction;
        event = { type: 'fortune', kind, outcome: 'bonus', title: 'Wedding boom!', bonus, deaths: 0 };
      } else if (kind === 'festival') {
        const eaten = Math.min(Math.max(0, food), 15 + tier * 5);
        food -= eaten;
        const bonus = { satisfaction: 10 };
        satisfactionDelta += bonus.satisfaction;
        event = { type: 'fortune', kind, outcome: 'bonus', title: 'Spontaneous festival!', bonus, foodUsed: eaten, deaths: 0 };
      } else {
        const bonus = { medicine: 3, health: 8 + tier * 2, satisfaction: 3 };
        medicine += bonus.medicine; healthDelta += bonus.health;
        satisfactionDelta += bonus.satisfaction;
        event = { type: 'fortune', kind, outcome: 'bonus', title: 'Medical team from Earth!', bonus, deaths: 0 };
      }
    } else if (eventType === 'incident') {
      // Zwischenfälle: kleine Geschichten aus der Kolonie. Manche enden tödlich.
      // Ein zweiter Kometeneinschlag während des Staubs wird zum Unfall.
      // Im Endlos-Modus kosten Zwischenfälle ab höheren Stufen mehr als einen Bewohner.
      const incidentHurt = 1 + (info.endless ? info.endless.extraDeaths : 0);
      let kinds = INCIDENT_ORDER;
      if (dustWasActive) kinds = INCIDENT_ORDER.filter(function (k) { return k !== 'comet'; });
      const pick = kinds[Math.floor(nextRandom(state) * kinds.length) % kinds.length];
      const safety = focus.id === 'safety';
      if (pick === 'murder') {
        if (safety) {
          event = { type: 'incident', kind: 'murder', outcome: 'caught', title: 'Murderer caught', deaths: 0 };
          satisfactionDelta -= 2;
        } else {
          const deaths = killFromPop(pop, incidentHurt);
          event = { type: 'incident', kind: 'murder', outcome: 'killed', title: 'Murder in the colony', deaths };
          satisfactionDelta -= 10; healthDelta -= 2;
        }
      } else if (pick === 'explosion') {
        const targets = state.buildings.filter(function (b) {
          const st = flow.network.status[b.id];
          return b && st && st.operational && !isRuin(b);
        });
        if (targets.length) {
          const victim = targets[Math.floor(nextRandom(state) * targets.length) % targets.length];
          victim.condition = 0; victim.neglect = 0;
          const deaths = killFromPop(pop, incidentHurt);
          event = { type: 'incident', kind: 'explosion', outcome: 'blown', title: 'Explosion', deaths, building: { id: victim.id, type: victim.type } };
          satisfactionDelta -= 7;
        } else {
          const deaths = killFromPop(pop, incidentHurt);
          event = { type: 'incident', kind: 'accident', outcome: 'killed', title: 'Workplace accident', deaths };
          satisfactionDelta -= 5;
        }
      } else if (pick === 'leak') {
        const tier = level.sandbox ? 0 : level.index;
        const loss = Math.min(oxygen, 20 + tier * 10);
        oxygen -= loss;
        event = { type: 'incident', kind: 'leak', outcome: 'leak', title: 'Oxygen leak', deaths: 0, loss };
        satisfactionDelta -= 4;
      } else if (pick === 'comet') {
        // Kometeneinschlag: Der Staub verdunkelt den Himmel für einige Runden.
        state.dust = { roundsLeft: COMET_DUST_ROUNDS };
        satisfactionDelta -= 6; healthDelta -= 3;
        event = { type: 'incident', kind: 'comet', outcome: 'impact', title: 'Comet impact', deaths: 0, roundsLeft: COMET_DUST_ROUNDS };
      } else if (pick === 'quake') {
        // Erdbeben: Viele Gebäude werden beschädigt, manche sind danach Ruinen.
        const damaged = [];
        for (let i = 0; i < state.buildings.length; i += 1) {
          const b = state.buildings[i];
          if (!b || isRuin(b)) continue;
          if (nextRandom(state) >= 0.55) continue;
          const dmg = 40 + Math.floor(nextRandom(state) * 55);
          b.condition = Math.max(0, conditionOf(b) - dmg);
          // Schwer getroffene Gebäude stürzen ein und sind danach Ruinen.
          if (b.condition < 20) b.condition = 0;
          damaged.push({ id: b.id, type: b.type, ruined: b.condition <= 0 });
        }
        if (!damaged.length) {
          for (let i = 0; i < state.buildings.length; i += 1) {
            const b = state.buildings[i];
            if (!b || isRuin(b)) continue;
            b.condition = Math.max(0, conditionOf(b) - 60);
            if (b.condition < 20) b.condition = 0;
            damaged.push({ id: b.id, type: b.type, ruined: b.condition <= 0 });
            break;
          }
        }
        let ruinedCount = 0;
        for (let i = 0; i < damaged.length; i += 1) if (damaged[i].ruined) ruinedCount += 1;
        const deaths = killFromPop(pop, incidentHurt);
        satisfactionDelta -= 8; healthDelta -= 3;
        event = { type: 'incident', kind: 'quake', outcome: 'quake', title: 'Earthquake', deaths, damaged, ruined: ruinedCount };
      } else if (pick === 'game') {
        const deaths = killFromPop(pop, incidentHurt);
        event = { type: 'incident', kind: 'game', outcome: 'deadly', title: 'Dangerous game', deaths };
        satisfactionDelta -= 6; healthDelta -= 3;
      } else {
        const deaths = killFromPop(pop, incidentHurt);
        event = { type: 'incident', kind: 'accident', outcome: 'killed', title: 'Workplace accident', deaths };
        satisfactionDelta -= 5;
      }
    } else if (eventType === 'pandemic') {
      // Pandemie ohne Impfstoff: mehrere Runden. Quarantäne senkt Todesfälle und
      // verkürzt den Ausbruch, kostet aber massiv Produktivität.
      const tier = level.sandbox ? 0 : level.index;
      const quarantined = Boolean(focus.pandemicMult);
      if (state.pandemic && state.pandemic.roundsLeft > 0) {
        const deaths = killFromPop(pop, pandemicDeathsFor(flow.population.total, tier, focus, up.vaccine));
        state.pandemic.roundsLeft -= quarantined ? 2 : 1;
        if (quarantined) { healthDelta -= 2; satisfactionDelta -= 8; }
        else { healthDelta -= 8; satisfactionDelta -= 6; }
        let outcome = quarantined ? 'contained' : 'ongoing';
        if (state.pandemic.roundsLeft <= 0) { state.pandemic = null; outcome = 'over'; }
        event = { type: 'pandemic', outcome, title: 'Pandemic', deaths, quarantined, roundsLeft: state.pandemic ? state.pandemic.roundsLeft : 0 };
      } else {
        state.pandemic = { roundsLeft: up.vaccine ? PANDEMIC_ROUNDS - 1 : PANDEMIC_ROUNDS };
        healthDelta -= 6; satisfactionDelta -= 6;
        event = { type: 'pandemic', outcome: 'outbreak', title: 'Pandemic outbreak', deaths: 0, quarantined, roundsLeft: state.pandemic.roundsLeft };
      }
    }

    const eventDeaths = event ? event.deaths : 0;

    // Todesfälle durch Mangel
    let oxygenDeaths = 0, healthDeaths = 0;
    if (flow.oxygen.shortage) oxygenDeaths = killFromPop(pop, 1);
    const satisfaction = clamp(state.satisfaction + satisfactionDelta, 0, 100);
    const health = clamp(state.health + healthDelta, 0, 100);
    const healthCollapse = health <= 0;
    if (healthCollapse) healthDeaths = killFromPop(pop, 1);
    const totalDeaths = eventDeaths + oxygenDeaths + healthDeaths;

    // Kinder altern lassen
    let matured = 0;
    const nextChildren = [];
    for (let i = 0; i < pop.children.length; i += 1) {
      if (pop.children[i] <= 1) matured += 1;
      else nextChildren.push(pop.children[i] - 1);
    }
    pop.children = nextChildren;
    pop.adults += matured;
    for (let i = 0; i < matured; i += 1) pop.adultAges.push(0);

    // Erwachsene altern. Wer ADULT_LIFESPAN erreicht, stirbt an Altersschwäche.
    let oldAgeDeaths = 0;
    const agedAdults = [];
    for (let i = 0; i < pop.adultAges.length; i += 1) {
      const age = pop.adultAges[i] + 1;
      if (age >= ADULT_LIFESPAN) oldAgeDeaths += 1;
      else agedAdults.push(age);
    }
    pop.adultAges = agedAdults;
    pop.adults = Math.max(0, pop.adults - oldAgeDeaths);

    // Geburten: Kinder werden immer geboren, auch ohne freien Wohnraum. Zu viele
    // Geburten führen zu Überbelegung (Zufriedenheit, Gesundheit, Hygiene); dagegen
    // hilft eine Politik wie Geburtenkontrolle.
    const calm = totalDeaths === 0 && !state.pandemic && !flow.oxygen.shortage && !flow.food.shortage && !flow.water.shortagePeople && !flow.powerShortage && flow.network.cutOffCount === 0;
    const tutorialGate = level.tutorial && state.tutorialStep < TUTORIAL_STEPS.length - 1; // Zuzug erst, wenn die Grundversorgung steht
    let births = 0;
    let birthProgress = state.birthProgress;
    if (calm && !tutorialGate && satisfaction >= 50 && health >= 40) {
      const satFactor = 0.7 + satisfaction / 200;
      const healthFactor = 0.6 + health / 200;
      let pool = birthProgress + pop.adults * BASE_BIRTH_RATE * (focus.birthMult || 1) * satFactor * healthFactor + bonusBirths;
      births = Math.max(0, Math.floor(pool));
      pool -= births;
      for (let i = 0; i < births; i += 1) pop.children.push(CHILDHOOD_ROUNDS);
      birthProgress = pool;
    }

    const popAfter = { adults: pop.adults, children: pop.children.length, total: pop.adults + pop.children.length };

    // Wartung anwenden: bezahlte Gebäude sind gepflegt, unbezahlte verschleißen.
    // Der Schaden wächst mit jeder verpassten Wartung, bis das Gebäude zur Ruine wird.
    const decayed = [], ruined = [];
    for (let i = 0; i < state.buildings.length; i += 1) {
      const b = state.buildings[i];
      b.condition = conditionOf(b);
      if (typeof b.neglect !== 'number') b.neglect = 0;
      // Eine Explosion in dieser Runde hat das Gebäude schon zur Ruine gemacht.
      if (b.condition <= 0) { b.neglect = 0; continue; }
      const st = flow.network.status[b.id];
      if (!st || !st.operational || !maintenanceDue(state, b)) continue;
      if (flow.maintenance.unpaidIds.indexOf(b.id) === -1) { b.neglect = 0; continue; }
      const wear = Math.min(100, MAINTENANCE.baseWear * (up.robots ? 0.5 : 1) * (1 + b.neglect));
      b.neglect += 1;
      b.condition = Math.max(0, b.condition - wear);
      decayed.push({ id: b.id, type: b.type });
      if (b.condition <= 0) ruined.push({ id: b.id, type: b.type });
    }

    // Kometenstaub: Jede Runde, in der er aktiv war, sinkt die Rundenzahl.
    if (dustWasActive && state.dust) {
      state.dust.roundsLeft -= 1;
      if (state.dust.roundsLeft <= 0) state.dust = null;
    }
    const dustCleared = dustWasActive && !state.dust;

    // Zustand schreiben
    state.resources = {
      oxygen, food, water, energy, medicine,
      ore: flow.ore.after, silicon: flow.silicon.after, ice: flow.ice.after, metal, chips,
      wastewater: flow.wastewater.after, waste: flow.waste.after, research,
    };
    state.population = pop;
    state.satisfaction = satisfaction;
    state.health = health;
    state.birthProgress = birthProgress;
    state.roundsCompleted += 1;

    if (popAfter.total === 0) {
      state.phase = 'lost';
      state.lossReason = oxygenDeaths > 0 || flow.oxygen.shortage ? 'oxygen' : (eventDeaths > 0 ? 'event' : 'health');
    } else if (!level.sandbox && popAfter.total >= level.target) {
      state.phase = 'won';
    }

    const result = {
      round, flow, before, after: Object.assign({}, state.resources), popBefore, popAfter,
      event, births, matured, birthProgress, oldAge: oldAgeDeaths,
      dust: state.dust ? { roundsLeft: state.dust.roundsLeft } : null, dustCleared,
      deaths: { total: totalDeaths + oldAgeDeaths, event: eventDeaths, oxygen: oxygenDeaths, health: healthDeaths, oldAge: oldAgeDeaths },
      oxygenShortage: flow.oxygen.shortage, foodShortage: flow.food.shortage, waterShortage: flow.water.shortagePeople,
      powerShortage: flow.powerShortage, healthCollapse,
      satisfactionDelta, healthDelta, satisfactionBefore: satBefore, healthBefore,
      satisfactionAfter: satisfaction, healthAfter: health,
      capacity: flow.housing.servedCapacity, housing: flow.housing, focus: focus.id, phase: state.phase, levelTarget: level.target,
      work: flow.work, waste: flow.waste, hygiene: flow.hygiene,
      roundsCompleted: state.roundsCompleted, breakthroughs,
      maintenance: { paidMetal: flow.maintenance.paidMetal, paid: flow.maintenance.paid, due: flow.maintenance.due, decayed: decayed, ruined: ruined },
    };

    if (state.phase === 'playing') state.round += 1;
    result.roundAfter = state.round;
    // Ereigniskarte für die neue Runde ziehen: nur im Einzelspieler und nicht im Tutorial.
    state.pendingEvent = null;
    if (state.phase === 'playing' && !state.mp && !level.tutorial && state.round >= 2) {
      if (nextRandom(state) < 0.32) {
        const pick = Math.floor(nextRandom(state) * EVENT_CARDS.length) % EVENT_CARDS.length;
        state.pendingEvent = { id: EVENT_CARDS[pick].id };
      }
    }

    let msg = describeRound(result);
    if (getLevel(state).tutorial && state.phase === 'playing') {
      const tip = tutorialInfo(state).active;
      if (tip) msg = { tone: msg.tone, text: msg.text, key: msg.key || null, params: msg.params || null, detail: tr('{detail} Next goal: {goal}', { detail: msg.detail, goal: tr(tip.title) }) };
    }
    result.message = msg;
    state.log.push({ round, tone: msg.tone, text: msg.text, key: msg.key || null, params: msg.params || null });
    if (state.log.length > 5) state.log.shift();
    syncTutorial(state);
    return result;
  }

  function eventCardFor(id) {
    for (let i = 0; i < EVENT_CARDS.length; i += 1) if (EVENT_CARDS[i].id === id) return EVENT_CARDS[i];
    return null;
  }

  // Wendet die gewählte Ereigniskarte an. Vorräte sinken nie unter 0,
  // Zufriedenheit und Gesundheit bleiben zwischen 0 und 100.
  function applyEventChoice(state, choiceIndex) {
    if (!state || !state.pendingEvent) return null;
    const card = eventCardFor(state.pendingEvent.id);
    const choice = card && card.choices[choiceIndex];
    if (!choice) return null;
    const deltas = {};
    Object.keys(choice.effects).forEach(function (key) {
      const change = choice.effects[key];
      if (key === 'satisfaction' || key === 'health') {
        const before = state[key];
        state[key] = clamp(before + change, 0, 100);
        deltas[key] = state[key] - before;
      } else {
        const before = state.resources[key] || 0;
        state.resources[key] = Math.max(0, before + change);
        deltas[key] = state.resources[key] - before;
      }
    });
    state.pendingEvent = null;
    return { card, choice, deltas };
  }

  // ---------------------------------------------------------------------------
  // Hinweistexte
  // ---------------------------------------------------------------------------

  function balanceText(result) {
    return tr('Balance: O₂ {oxygen} · Food {food} · Water {water} · Energy {energy}', {
      oxygen: signed(result.after.oxygen - result.before.oxygen),
      food: signed(result.after.food - result.before.food),
      water: signed(result.after.water - result.before.water),
      energy: signed(result.after.energy - result.before.energy),
    });
  }

  function roundMessage(tone, key, params, detail) {
    return { tone, text: tr(key, params), key, params: params || null, detail };
  }

  function describeRound(result) {
    const d = result.deaths;
    const balance = balanceText(result);
    const count = result.popAfter.total;
    const extras = [];
    if (result.births > 0) extras.push(result.births === 1 ? tr('1 child born') : tr('{count} children born', { count: result.births }));
    if (result.matured > 0) extras.push(result.matured === 1 ? tr('1 child grown up') : tr('{count} children grown up', { count: result.matured }));
    if (result.oldAge > 0) extras.push(tr('{count} residents died of old age', { count: result.oldAge }));
    if (result.event && result.event.type === 'pandemic' && result.event.deaths > 0) extras.push(tr('{count} residents died of the disease', { count: result.event.deaths }));
    if (result.event && result.event.type === 'incident' && result.event.deaths > 0) extras.push(tr('{count} residents died in the incident', { count: result.event.deaths }));
    if (result.dustCleared) extras.push(tr('The dust has cleared – the sun is back.').replace(/\.\s*$/, ''));
    const mnt = result.maintenance || { decayed: [], ruined: [] };
    const maintenanceNames = (list) => {
      const names = [];
      list.forEach((d) => { const n = tr(BUILDINGS[d.type].name); if (names.indexOf(n) === -1) names.push(n); });
      return names.join(', ');
    };
    // Verschleiß ohne Ruine hängen wir an jede Rundenmeldung an, damit er nie untergeht.
    if (mnt.decayed.length > 0 && mnt.ruined.length === 0) extras.push(tr('{names}: no metal for maintenance – wearing out', { names: maintenanceNames(mnt.decayed) }));
    if (result.breakthroughs > 0) extras.push(tr('Research breakthrough ×{count}: bonus metal, semiconductors, medicine and satisfaction.', { count: result.breakthroughs }));
    const extra = extras.length ? ' ' + extras.join(', ') + '.' : '';

    if (result.phase === 'lost') {
      let why = tr('The supplies and health were used up.');
      if (result.event && result.event.deaths > 0 && result.event.type === 'beasts') why = tr('Wild animals overran the defenceless colony.');
      else if (result.event && result.event.deaths > 0) why = tr('An infection wiped out the colony.');
      else if (result.oxygenShortage) why = tr('Oxygen was at 0.');
      else if (result.healthCollapse) why = tr('Health was at 0.');
      return roundMessage('bad', 'The colony is lost – nobody survived.', null, tr('{reason} Round {round}.', { reason: why, round: result.round }));
    }

    if (result.phase === 'won') {
      return roundMessage('good', 'Mission complete – {count} residents!', { count }, tr('Target population reached after {rounds} rounds. {balance}.', { rounds: result.roundsCompleted, balance }));
    }

    // Pandemie und Zwischenfälle: die kleinen und großen Geschichten der Kolonie.
    if (result.event && result.event.type === 'pandemic') {
      const pe = result.event;
      if (pe.outcome === 'outbreak') {
        return roundMessage('bad', 'Pandemic outbreak – no vaccine yet!', null,
          tr('A dangerous disease is spreading through the colony. There is no vaccine yet. Order the Quarantine policy to slow the spread (−55 % output), or keep production running and accept deaths. The outbreak lasts {rounds} rounds.', { rounds: pe.roundsLeft }) + extra);
      }
      if (pe.outcome === 'over') {
        return roundMessage('good', 'The pandemic is over!', null,
          tr('The disease has burnt out. High hygiene and clinics protect the colony.') + extra);
      }
      if (pe.outcome === 'contained') {
        return roundMessage('warn', 'Quarantine slows the pandemic.', null,
          tr('Quarantine reduces deaths and shortens the outbreak. {rounds} rounds left.', { rounds: pe.roundsLeft }) + extra);
      }
      return roundMessage('bad', 'Pandemic out of control!', null,
        tr('Order the Quarantine policy to slow the spread at −55 % output. {rounds} rounds left.', { rounds: pe.roundsLeft }) + extra);
    }
    if (result.event && result.event.type === 'incident') {
      const ie = result.event;
      if (ie.kind === 'murder' && ie.outcome === 'caught') {
        return roundMessage('good', 'Murderer caught!', null,
          tr('The guards caught the culprit before anyone else was hurt. The Safety policy protects the colony.') + extra);
      }
      if (ie.kind === 'murder') {
        return roundMessage('bad', 'Murder in the colony!', null,
          tr('A settler was killed in a quarrel. Choose the Safety policy: the guards catch a murderer before more people die.') + extra);
      }
      if (ie.kind === 'game') {
        return roundMessage('bad', 'A dangerous game ended in death!', null,
          tr('Young settlers played a dare game outside the base. One of them did not survive. More festivals lift the mood.') + extra);
      }
      if (ie.kind === 'explosion') {
        return roundMessage('bad', 'Explosion in a building!', null,
          tr('{name} exploded and is now a ruin. Repair it in its building panel. The Safety policy lowers the risk.', { name: tr(BUILDINGS[ie.building.type].name) }) + extra);
      }
      if (ie.kind === 'comet') {
        return roundMessage('bad', 'Comet impact!', null,
          tr('A comet hit the surface near the colony. Dust darkens the sky for {rounds} rounds: solar arrays produce no power, only wind turbines and habitats still supply energy.', { rounds: ie.roundsLeft }) + extra);
      }
      if (ie.kind === 'quake') {
        return roundMessage('bad', 'Earthquake – {count} buildings damaged!', { count: ie.damaged.length },
          tr('Some buildings are damaged or destroyed. Ruins: {ruined}. Repair them in their building panels. The Safety policy lowers the risk.', { ruined: ie.ruined }) + extra);
      }
      if (ie.kind === 'leak') {
        return roundMessage('warn', 'Oxygen leak!', null,
          tr('A leaking line lost {loss} O₂. Check your oxygen stock and keep a reserve.', { loss: ie.loss }) + extra);
      }
      return roundMessage('bad', 'Workplace accident!', null,
        tr('A worker was killed in an accident on the surface. The Safety policy lowers the risk of accidents.') + extra);
    }

    // Tödliche Ereignisse zuerst
    if (result.event && result.event.deaths > 0) {
      const n = result.event.deaths;
      if (result.event.type === 'beasts') {
        return roundMessage('bad', n === 1 ? 'Wild animals attack – 1 colonist killed!' : 'Wild animals attack – {count} colonists killed!', n === 1 ? null : { count: n },
          tr('Attack strength {strength}. Close the fence around the base and all buildings – or connect it to the edge of the field.', { strength: result.event.strength }) +
            (d.oxygen > 0 ? tr(' In addition, 1 death from lack of oxygen.') : '') + extra);
      }
      return roundMessage('bad', n === 1 ? 'Infection out of control – 1 colonist died!' : 'Infection out of control – {count} colonists died!', n === 1 ? null : { count: n },
        tr('{count} medicine was missing. A clinic produces medicine every round.', { count: result.event.missing }) +
          (d.oxygen > 0 ? tr(' In addition, 1 death from lack of oxygen.') : '') + extra);
    }

    if (d.oxygen > 0) {
      return roundMessage('bad', 'Oxygen at 0 – 1 colonist died!', null,
        tr('{balance}. Build an oxygen habitat.', { balance }) + (result.waterShortage ? tr(' Water is running short too.') : '') + (result.foodShortage ? tr(' Food is running short too.') : ''));
    }
    if (d.health > 0) {
      return roundMessage('bad', 'Health at 0 – 1 colonist died!', null,
        tr('{balance}. Secure food, water and medical care.', { balance }) + extra);
    }

    if (result.event && result.event.type === 'beasts') {
      return roundMessage('good', 'Wild animal attack repelled!', null, tr('The fence around the colony held: attack strength {strength}.', { strength: result.event.strength }) + extra);
    }
    if (result.event && result.event.type === 'infection') {
      return roundMessage('good', 'Infection contained!', null, tr('{count} {medicine} used. The colony stays healthy.', { count: result.event.used, medicine: tr(result.event.used === 1 ? 'medicine' : 'medicines') }) + extra);
    }
    if (result.event && result.event.type === 'windfall') {
      const b = result.event.bonus;
      return roundMessage('good', 'Supply capsule recovered!', null, tr('+{metal} metal, +{chips} semiconductors', { metal: b.metal, chips: b.chips }) + (b.medicine ? tr(', +{count} medicine', { count: b.medicine }) : '') + tr(' from old stockpiles.') + extra);
    }
    if (result.event && result.event.type === 'fortune') {
      const fe = result.event, b = fe.bonus || {};
      if (fe.kind === 'freighter') {
        return roundMessage('good', 'A freighter from Earth has arrived!', null,
          tr('It brings +{food} food and +{water} water – and sweets for everyone. Satisfaction rises by {mood}.', { food: b.food, water: b.water, mood: b.satisfaction }) + extra);
      }
      if (fe.kind === 'harvest') {
        return roundMessage('good', 'Harvest blessing!', null,
          tr('The greenhouses deliver a bumper crop: +{food} food. Satisfaction rises by {mood}.', { food: b.food, mood: b.satisfaction }) + extra);
      }
      if (fe.kind === 'meteor') {
        return roundMessage('good', 'Meteor shower!', null,
          tr('The colony collects valuable meteor dust: +{metal} metal and +{chips} semiconductors.', { metal: b.metal, chips: b.chips }) + extra);
      }
      if (fe.kind === 'wedding') {
        return roundMessage('good', 'Wedding boom!', null,
          tr('Couples in the colony are getting married. Satisfaction rises by {mood} – and the birth progress gets a boost.', { mood: b.satisfaction }) + extra);
      }
      if (fe.kind === 'festival') {
        return roundMessage('good', 'Spontaneous festival!', null,
          tr('The settlers celebrate together: satisfaction rises by {mood}. The festival uses {food} food.', { mood: b.satisfaction, food: fe.foodUsed || 0 }) + extra);
      }
      return roundMessage('good', 'Medical team from Earth!', null,
        tr('The medics bring medicine and help the sick: +{medicine} medicine and +{health} health.', { medicine: b.medicine, health: b.health }) + extra);
    }

    // Wartung: Ruinen und Verschleiß melden, wenn nichts Dringenderes vorliegt.
    if (mnt.ruined.length > 0) {
      return roundMessage('bad', mnt.ruined.length === 1 ? '{count} building broke down into a ruin!' : '{count} buildings broke down into ruins!', { count: mnt.ruined.length },
        tr('No metal for maintenance: {names}. Repair the ruins in their building panel and expand the metal supply.', { names: maintenanceNames(mnt.ruined) }) + extra);
    }
    if (mnt.decayed.length > 0) {
      return roundMessage('warn', mnt.decayed.length === 1 ? '{count} building is wearing out!' : '{count} buildings are wearing out!', { count: mnt.decayed.length },
        tr('No metal for maintenance. Repair worn buildings in their building panel and expand the metal supply.') + extra);
    }

    const offlineBuildings = result.flow && result.flow.network ? result.flow.network.disconnected : [];
    if (offlineBuildings.length > 0) {
      const names = [];
      offlineBuildings.slice(0, 3).forEach((d) => { const n = tr(BUILDINGS[d.type].name); if (names.indexOf(n) === -1) names.push(n); });
      return roundMessage('warn', offlineBuildings.length === 1 ? '{count} building is not connected!' : '{count} buildings are not connected!', { count: offlineBuildings.length },
        tr('Without a connection they do not work: {names}{more}. Pick a connection tile in the Basics category and lay tiles from the base to the building. Buildings that stand directly next to each other are connected automatically.', { names: names.join(', '), more: offlineBuildings.length > 3 ? ' …' : '' }) + extra);
    }
    if (result.energy && result.energy.dust && !result.powerShortage) {
      return roundMessage('warn', 'Dust darkens the sky – solar arrays are idle!', null,
        tr('Comet dust blocks the sun: {rounds} rounds left. Solar arrays produce no power – only wind turbines and habitats still supply energy.', { rounds: result.dust ? result.dust.roundsLeft : 0 }) + extra);
    }
    if (result.powerShortage) {
      return roundMessage('bad', 'Power shortage – many facilities only run at half power!', null, tr('{balance}. Check the connections and build a solar array, a wind turbine or a habitat.', { balance }) +
        (result.energy && result.energy.dust ? ' ' + tr('Comet dust blocks the sun: only wind turbines and habitats supply power for {rounds} more rounds.', { rounds: result.dust ? result.dust.roundsLeft : 0 }) : '') + extra);
    }
    if (result.waterShortage) {
      return roundMessage('bad', 'Water shortage – satisfaction is falling!', null, tr('{balance}. Check the connections and build a water source with a water plant, or a wastewater plant.', { balance }) + extra);
    }
    if (result.foodShortage) {
      return roundMessage('bad', 'Food shortage – satisfaction is falling!', null, tr('{balance}. A greenhouse supplies +40 food per round.', { balance }) + extra);
    }
    if (result.housing && result.housing.overcrowded) {
      return roundMessage('bad', 'Overcrowded housing – satisfaction and hygiene are falling!', null,
        tr('{excess} people have no proper housing. Build habitats: overcrowding causes dissatisfaction, illness and infections.', { excess: result.housing.excess }) + extra);
    }
    if (result.waste && result.waste.hygienePenalty > 0) {
      return roundMessage('bad', 'Too much waste – hygiene is suffering!', null,
        tr('Waste stock {after} · Build a recycling station to keep the colony clean.', { after: result.waste.after }) + extra);
    }
    if (result.work && result.work.shortage) {
      return roundMessage('warn', 'Understaffed – facilities run at {percent} % output!', { percent: result.work.productivity },
        tr('{adults} adults cover {jobs} jobs. Build habitats so more colonists move in.', { adults: result.work.adults, jobs: result.work.jobs }) + extra);
    }

    if (result.births > 0) {
      const b = result.births;
      return roundMessage('good', b === 1 ? 'A child was born!' : '{count} children were born!', b === 1 ? null : { count: b },
        tr(b === 1 ? 'It will grow up after {rounds} rounds and then start a family.' : 'They will grow up after {rounds} rounds and then start families.', { rounds: CHILDHOOD_ROUNDS }) + extra);
    }
    if (result.matured > 0) {
      return roundMessage('good', result.matured === 1 ? 'A child has grown up!' : '{count} children have grown up!', result.matured === 1 ? null : { count: result.matured },
        tr('Adults can now start families of their own. {balance}.', { balance }));
    }

    const dO2 = result.after.oxygen - result.before.oxygen;
    const dFood = result.after.food - result.before.food;
    const dWater = result.after.water - result.before.water;
    const dEnergy = result.after.energy - result.before.energy;
    if (dO2 < 0) return roundMessage('warn', 'Oxygen is falling!', null, tr('{balance} · Stock: {value} O₂.', { balance, value: result.after.oxygen }));
    if (dWater < 0) return roundMessage('warn', 'Water is falling!', null, tr('{balance} · Stock: {value} water.', { balance, value: result.after.water }));
    if (dFood < 0) return roundMessage('warn', 'Food is falling!', null, tr('{balance} · Stock: {value} food.', { balance, value: result.after.food }));
    if (dEnergy < 0) return roundMessage('info', 'Energy is falling.', null, tr('{balance} · Stock: {value} energy.', { balance, value: result.after.energy }));

    let growthNote = '';
    if (result.popAfter.total > result.capacity) growthNote = tr('Overcrowded ({total} / {capacity}) – build habitats or ease births with a policy.', { total: result.popAfter.total, capacity: result.capacity });
    else if (result.popAfter.total >= result.capacity) growthNote = tr('Housing is full ({total} / {capacity}). Build a habitat.', { total: result.popAfter.total, capacity: result.capacity });
    else if (result.satisfactionAfter < 50) growthNote = tr('Growing the population needs satisfaction of at least 50.');
    else if (result.healthAfter < 40) growthNote = tr('Growing the population needs health of at least 40.');
    else growthNote = tr('Birth progress: {percent} %.', { percent: Math.floor(result.birthProgress * 100) });
    return roundMessage('good', 'Round {round} was stable.', { round: result.round }, balance + '. ' + growthNote);
  }

  function terrainList(kinds) { return (kinds || []).map((k) => tr(TERRAIN_NAMES[k] || k)).join(', '); }
  function depositPhrase(kind) {
    if (kind === 'ore') return tr('an ore deposit');
    if (kind === 'silicon') return tr('a silicon deposit');
    if (kind === 'ice') return tr('an ice deposit');
    return tr('a deposit');
  }
  function describePlacementFailure(check, state, type) {
    const def = toolDef(type);
    const isNet = isNetTool(type);
    const name = def ? tr(def.name) : tr('Structure');
    if (check.reason === 'locked') {
      const req = check.requires || (state ? missingRequirement(state, type) : null);
      const reqName = req && BUILDINGS[req] ? tr(BUILDINGS[req].name) : tr('Oxygen Habitat');
      return { tone: 'warn', text: tr('{name} is locked.', { name }), detail: tr('Build {required} first to unlock {name}.', { required: reqName, name }) };
    }
    if (check.reason === 'cost') {
      const parts = Object.keys(check.missing).map((res) => check.missing[res] + ' ' + tr(RESOURCE_NAMES[res]));
      return { tone: 'warn', text: tr('Not enough building material for {name}.', { name }), detail: tr('Missing: {parts}. Build production facilities or wait one round.', { parts: parts.join(', ') }) };
    }
    if (check.reason === 'base') return { tone: 'info', text: tr('The landing site is occupied.'), detail: tr('The base stands on this tile and every network starts here. Choose another tile.') };
    if (check.reason === 'occupied') {
      const detail = isUtility(type)
        ? tr('A building already stands on this tile and passes the connection on. Choose a free tile.')
        : tr('A building already stands on this tile. Choose a free tile.');
      return { tone: 'info', text: tr('This tile is occupied.'), detail: detail };
    }
    if (check.reason === 'utility') {
      return { tone: 'info', text: tr('A connection is already on this tile.'), detail: tr('This tile is already connected. Choose a free tile.') };
    }
    if (check.reason === 'fenceTaken') {
      return { tone: 'info', text: tr('A fence is already on this tile.'), detail: tr('Each tile can hold only one fence.') };
    }
    if (check.reason === 'bounds') return { tone: 'info', text: tr('This tile is outside the map.'), detail: tr('Choose a tile inside the grid.') };
    if (check.reason === 'phase') return { tone: 'info', text: tr('The mission has already ended.'), detail: tr('Start a new colony to keep building.') };
    if (check.reason === 'atmosphere') {
      return { tone: 'warn', text: tr('Wind turbines need an atmosphere.'), detail: (state && state.atmosphere === false ? tr('This planet has no atmosphere. ') : '') + tr('Build solar arrays for power instead.') };
    }
    if (check.reason === 'waterSource') {
      let detail = tr('Water on this planet comes from deep wells. Build a Deep Well Pump.');
      if (check.waterSource === 'pond') detail = tr('On this planet water comes from ponds. Build a Pond Pump on a pond tile.');
      else if (check.waterSource === 'ice') detail = tr('This planet has liquid water. Build a pump instead: Deep Well Pump or Pond Pump.');
      return { tone: 'warn', text: tr('{name} cannot be built on this planet.', { name }), detail: detail + ' ' + tr('Look for the water buildings in the Industry category.') };
    }
    if (check.reason === 'deposit') {
      const need = depositPhrase(check.deposit);
      const found = check.found
        ? tr('There is only {found} here.', { found: depositPhrase(check.found) })
        : tr('There is no {need} on this tile.', { need });
      return { tone: 'warn', text: tr('{name} needs {need}.', { name, need }), detail: found + ' ' + tr('Look for a tile with the matching symbol on the map.') };
    }
    if (check.reason === 'terrain') {
      if (isNet) {
        if (check.terrain === 'pond') return { tone: 'warn', text: tr('{name} cannot cross a pond.', { name }), detail: tr('Route the connection around the pond over rock, gravel or sand.') };
        return { tone: 'warn', text: tr('{name} cannot be placed in a crater.', { name }), detail: tr('Craters are locked. Choose a tile of rock, gravel or sand.') };
      }
      if (check.terrain === 'pond') {
        return { tone: 'warn', text: tr('{name} cannot be built on a pond.', { name }), detail: tr('Only a Pond Pump can stand on a pond tile. Choose a tile of rock, gravel or sand.') };
      }
      if (check.terrain === 'crater') {
        return { tone: 'warn', text: tr('{name} cannot be built in a crater.', { name }), detail: tr('Craters are locked for all structures. Allowed here: {allowed}.', { allowed: terrainList(check.allowed) }) };
      }
      return { tone: 'warn', text: tr('{name} cannot be built here.', { name }), detail: tr('This tile is {terrain}. Allowed: {allowed}.', { terrain: tr(TERRAIN_NAMES[check.terrain] || 'unsuitable'), allowed: terrainList(check.allowed) }) };
    }
    if (check.reason === 'foreign') return { tone: 'warn', text: tr('Another player has already built here.'), detail: tr('This tile is taken. Choose a free tile or trade with the other players.') };
    return { tone: 'warn', text: tr('This structure cannot be built here.'), detail: tr('Choose a free tile and a known structure.') };
  }

  function costText(def) {
    const keys = Object.keys(def.cost);
    if (!keys.length) return tr('Free');
    return keys.map((res) => def.cost[res] + ' ' + tr(RESOURCE_NAMES[res])).join(' · ');
  }

  function describeSelection(type, state) {
    const def = toolDef(type);
    if (!def) return { tone: 'info', text: tr('Choose a structure.'), detail: '' };
    if (toolLocked(state, type)) return describePlacementFailure({ ok: false, reason: 'locked', requires: missingRequirement(state, type) }, state, type);
    if (type === 'fence') {
      return { tone: 'info', text: tr('{name} selected.', { name: tr(def.name) }), detail: tr('{summary} Click an open tile or an existing building (not the base or a crater). Each fenced tile costs {cost}.', { summary: tr(def.summary), cost: costText(def) }) };
    }
    if (isUtility(type)) {
      return { tone: 'info', text: tr('{name} selected.', { name: tr(def.name) }), detail: tr('{summary} Click a free tile (not the base, a crater or a building). A building can later be built on a connection tile. Cost: {cost}.', { summary: tr(def.summary), cost: costText(def) }) };
    }
    const rule = BUILDING_RULES[type];
    const missing = missingCosts(state, type);
    if (missing) return describePlacementFailure({ ok: false, reason: 'cost', missing }, state, type);
    let detail = type === 'pondPump' ? tr('Only on a pond tile, not on land.') : tr('Only on {terrain}, not in a crater.', { terrain: terrainList(rule.terrain) });
    if (rule.deposit) detail += ' ' + tr('Needs {deposit}.', { deposit: depositPhrase(rule.deposit) });
    if (rule.needsAtmosphere && state && state.atmosphere === false) detail += ' ' + tr('This planet has no atmosphere – wind turbines are locked.');
    detail += ' ' + (rule.connect ? tr('Needs a connection to the base. Directly next to the base or next to a connected building it needs no line.') : tr('No connection needed.'));
    detail += ' ' + tr('Cost: {cost} · {card}.', { cost: costText(def), card: tr(def.card) });
    return { tone: 'info', text: tr('{name} selected.', { name: tr(def.name) }), detail: detail };
  }

  // ---------------------------------------------------------------------------
  // Gebäude-Info: alles Wichtige zu einem Gebäude (Klick auf das Gebäude)

  const INPUT_ICONS = Object.freeze({ ore: 'i-ore', silicon: 'i-silicon', ice: 'i-ice', water: 'i-water' });

  function modeValue(value, mode) {
    if (typeof value === 'number') return value;
    return value ? (value[mode] || 0) : 0;
  }

  function buildingInfo(state, id) {
    const found = state.buildings.filter(function (x) { return x.id === id; });
    if (!found.length) return null;
    const b = found[0];
    const def = BUILDINGS[b.type];
    const rule = BUILDING_RULES[b.type];
    const f = forecast(state);
    const st = (f.network.status && f.network.status[b.id]) || { connected: false, operational: false };
    const connected = Boolean(st.connected);
    const staffed = !(f.work && f.work.shortage && (def.workers || 0) > 0);
    const running = Boolean(st.operational);
    const eff = def.workers ? (f.work ? f.work.efficiency : 1) : 1;
    const sf = (v) => (eff >= 1 ? v : Math.floor(v * eff + 1e-9));
    const exhausted = Boolean(st.exhausted);
    const condition = conditionOf(b);
    const ruin = condition <= 0;
    const mode = f.mode;
    const tile = tileAt(state, b.x, b.y);
    const outputs = [];
    const costs = [];

    // Rang unter den betriebsbereiten Gebäuden desselben Typs (in Baureihenfolge).
    // Damit lässt sich die tatsächliche Erzeugung zuordnen, wenn nicht alle Gebäude
    // eines Typs versorgt werden können (Wasser, Erz, Silizium, Eis, Abwasser).
    let rank = 0;
    for (let i = 0; i < state.buildings.length; i += 1) {
      const other = state.buildings[i];
      if (other.id === b.id) break;
      if (other.type === b.type && f.network.status[other.id] && f.network.status[other.id].operational) rank += 1;
    }
    const calm = running && !f.oxygen.shortage && !f.food.shortage && !f.water.shortagePeople && !f.powerShortage;
    const notes = [];
    if (st.operational && !staffed) notes.push(tr('Understaffed: running at {percent} % output.', { percent: f.work.productivity }));
    let waterOk = true; // false, wenn dieses Gebäude kein Wasser bekommt und deshalb stillsteht

    // Ohne Anschluss: „—“. Angeschlossen, aber ohne Versorgung: „±0“ mit Hinweis.
    function addOut(icon, label, active, text) {
      if (!running) { outputs.push({ icon: icon, label: tr(label), value: '—', tone: 'muted' }); return; }
      outputs.push({ icon: icon, label: tr(label), value: active ? text : '±0', tone: active ? 'ok' : 'muted' });
    }
    function addCost(icon, label, n) {
      costs.push({ icon: icon, label: tr(label), value: n > 0 ? '−' + n : '±0', tone: 'cost' });
    }

    // Erzeugung je Runde: tatsächliche Werte (bei Energiemangel mit halber Kraft)
    if (def.energyGen) {
      const gen = (b.type === 'wind' && state.atmosphere === false) ? 0 : sf(def.energyGen);
      addOut('i-energy', 'Energy', gen > 0, '+' + gen);
    }
    if (def.oxygen) {
      const n = sf(modeValue(def.oxygen, mode));
      const funded = def.food ? rank < f.water.fundedGH : true;
      if (def.food || n > 0) addOut('i-oxygen', 'Oxygen', funded && n > 0, '+' + n);
    }
    if (def.food) {
      const n = sf(modeValue(def.food, mode));
      const funded = rank < f.water.fundedGH;
      waterOk = funded;
      addOut('i-food', 'Food', funded && n > 0, '+' + n);
      if (running && !funded) notes.push(tr('Not enough water: this building is not producing.'));
    }
    if (def.output === 'water') {
      const n = modeValue(def.outputPer, mode);
      // Dieses Wasserwerk bekommt bis zu RUNS_PER_PROCESSOR Durchläufe (nach Baureihenfolge).
      const runs = Math.max(0, Math.min(RUNS_PER_PROCESSOR, f.raw.waterPlantRuns - rank * RUNS_PER_PROCESSOR));
      const g = runs * n;
      addOut('i-water', 'Water', runs > 0 && g > 0, '+' + g);
      if (running && runs <= 0) notes.push(tr('No water source or not enough ice: this building is not producing.'));
    }
    if (def.feeds === 'water') {
      // Pumpen liefern Rohwasser für ein Wasserwerk. Jede Pumpe zählt als ein Durchlauf.
      const n = modeValue(BUILDINGS.waterPlant.outputPer, mode);
      const active = rank < f.raw.waterPlantRuns;
      addOut('i-water', 'Water', active && n > 0, '+' + n);
      if (running && !active) notes.push(tr('No free capacity in a Water Plant. Build a Water Plant.'));
    }
    if (def.medicine) {
      const funded = rank < f.water.fundedClinics;
      waterOk = funded;
      const g = sf(def.medicine);
      addOut('i-med', 'Medicine', funded && g > 0, '+' + g);
      if (running && !funded) notes.push(tr('Not enough water: this building is not producing.'));
    }
    if (def.ore) { const n = sf(modeValue(def.ore, mode)); addOut('i-ore', 'Ore', n > 0, '+' + n); }
    if (def.silicon) { const n = sf(modeValue(def.silicon, mode)); addOut('i-silicon', 'Silicon', n > 0, '+' + n); }
    if (def.ice) { const n = sf(modeValue(def.ice, mode)); addOut('i-ice', 'Ice', n > 0, '+' + n); }
    if (def.output === 'metal') {
      const n = modeValue(def.outputPer, mode);
      const runs = Math.max(0, Math.min(RUNS_PER_PROCESSOR, f.raw.smelterRuns - rank * RUNS_PER_PROCESSOR));
      const g = runs * n;
      addOut('i-metal', 'Metal', runs > 0 && g > 0, '+' + g);
      if (running && runs <= 0) notes.push(tr('Not enough ore: this building is not producing.'));
    }
    if (def.output === 'chips') {
      const n = modeValue(def.outputPer, mode);
      const runs = Math.max(0, Math.min(RUNS_PER_PROCESSOR, f.raw.fabRuns - rank * RUNS_PER_PROCESSOR));
      const g = runs * n;
      addOut('i-chips', 'Semiconductors', runs > 0 && g > 0, '+' + g);
      if (running && runs <= 0) notes.push(tr('Not enough silicon: this building is not producing.'));
    }
    if (def.treat) {
      const cap = modeValue(def.treat, mode);
      const cleaned = Math.max(0, Math.min(cap, f.wastewater.treated - rank * cap));
      addOut('i-wastewater', 'Wastewater', cleaned > 0, tr('{n} cleaned', { n: cleaned }));
      if (running && cleaned <= 0) notes.push(tr('No wastewater to clean.'));
    }
    if (def.recycle) {
      const cap = modeValue(def.treat, mode);
      const cleaned = Math.max(0, Math.min(cap, f.wastewater.treated - rank * cap));
      const rec = cleaned <= 0 ? 0 : (cleaned >= cap ? modeValue(def.recycle, mode) : Math.floor(cleaned * 0.6));
      addOut('i-water', 'Water', rec > 0, '+' + rec);
    }
    if (def.wasteTreat) {
      const cap = modeValue(def.wasteTreat, mode);
      const cleaned = Math.max(0, Math.min(cap, f.waste.treated - rank * cap));
      addOut('i-recycle', 'Waste', cleaned > 0, tr('{n} cleaned', { n: cleaned }));
      const rec = cleaned <= 0 ? 0 : Math.floor(cleaned / modeValue(def.wastePerMetal, mode));
      addOut('i-metal', 'Metal', rec > 0, '+' + rec);
      if (running && cleaned <= 0) notes.push(tr('No waste to recycle.'));
    }
    if (def.housing) addOut('i-home', 'Housing', true, '+' + def.housing);
    if (def.satisfaction) addOut('i-satisfaction', 'Satisfaction', calm, '+' + def.satisfaction);
    if (def.healthBonus) {
      const g = sf(modeValue(def.healthBonus, mode));
      addOut('i-health', 'Health', rank < f.water.fundedClinics && g > 0, '+' + g);
    }

    // Verbrauch je Runde
    if (def.energyUse) addCost('i-energy', 'Energy', def.energyUse);
    if (def.waterUse) addCost('i-water', 'Water', waterOk ? modeValue(def.waterUse, mode) : 0);
    if (def.oxygenUse) addCost('i-oxygen', 'Oxygen', def.oxygenUse);
    if (def.input && def.inputPer) {
      // Auf Planeten mit Atmosphäre verarbeitet das Wasserwerk Pumpenwasser, kein Eis.
      const icePlanet = planetWater(getPlanet(state.planetId)) === 'ice';
      if (!(def.id === 'waterPlant' && !icePlanet)) {
        // Verbrauch = alle Durchläufe dieses Gebäudes in dieser Runde.
        let runs = 1;
        if (def.output === 'metal') runs = Math.max(0, Math.min(RUNS_PER_PROCESSOR, f.raw.smelterRuns - rank * RUNS_PER_PROCESSOR));
        else if (def.output === 'chips') runs = Math.max(0, Math.min(RUNS_PER_PROCESSOR, f.raw.fabRuns - rank * RUNS_PER_PROCESSOR));
        else if (def.id === 'waterPlant') runs = Math.max(0, Math.min(RUNS_PER_PROCESSOR, f.raw.waterPlantRuns - rank * RUNS_PER_PROCESSOR));
        addCost(INPUT_ICONS[def.input] || 'i-ore', RESOURCE_NAMES[def.input], runs * modeValue(def.inputPer, mode));
      }
    }
    // Wartung: 1 Metall alle 2 Runden, versetzt. Eine Ruine braucht keine Wartung.
    const dueNow = maintenanceDue(state, b);
    const maintMetal = MAINTENANCE.cost.metal;
    if (!ruin) {
      costs.push({
        icon: 'i-metal', label: tr('Maintenance'),
        value: dueNow ? tr('{n} · due this round', { n: '−' + maintMetal }) : tr('{n} every 2 rounds', { n: '−' + maintMetal }),
        tone: 'cost',
      });
    }

    // Straße, Strom und Wasser kommen gemeinsam über den Anschluss.
    const connectionRows = [];
    if (rule.connect) {
      [['i-path', 'Road'], ['i-cable', 'Power cable'], ['i-pipe', 'Water pipe']].forEach(function (row) {
        connectionRows.push({ icon: row[0], label: tr(row[1]), value: tr(connected ? 'Connected' : 'Not connected'), ok: connected });
      });
    }

    if (rule.connect && !connected) notes.push(tr('Without a connection this building does not work.'));
    if (exhausted) notes.push(tr('The deposit on this tile is used up. The mine no longer produces.'));
    if (rule.connect && connected && f.powerShortage && def.energyUse) notes.push(tr('Power shortage: this building runs at reduced power.'));
    if (ruin) notes.push(tr('Broken – only a ruin is left. Repair the building to use it again.'));
    else if (condition < 100) notes.push(tr('Wearing out. Repair the building to restore it.'));

    // Direkt angrenzende Gebäude, Basis oder Anschlussfelder (nur bei Anschluss)
    const links = [];
    if (connected) {
      for (let d = 0; d < DIRS.length; d += 1) {
        const nx = b.x + DIRS[d].dx, ny = b.y + DIRS[d].dy;
        if (isBaseTile(state, nx, ny)) { links.push(tr('Base camp')); continue; }
        const nb = buildingAt(state, nx, ny);
        if (nb) { links.push(tr(BUILDINGS[nb.type].name)); continue; }
        if (utilityAt(state, nx, ny)) links.push(tr(UTILITIES.link.name));
      }
    }

    return {
      id: b.id, type: b.type, name: tr(def.name), icon: def.icon, accent: def.accent,
      coord: coordLabel(b.x, b.y), terrain: tr(terrainName(tile ? tile.kind : 'regolith')),
      summary: tr(def.summary), needsConnection: Boolean(rule.connect), connected: connected, operational: running,
      statusText: ruin ? tr('Ruined') : exhausted ? tr('Deposit exhausted') : (!rule.connect ? tr('No connection needed') : (!connected ? tr('Not connected') : (!staffed ? tr('Understaffed') : tr('Connected')))),
      statusTone: ruin || exhausted ? 'bad' : (!rule.connect ? 'muted' : (!connected ? 'bad' : (!staffed ? 'warn' : 'good'))),
      condition: condition, ruin: ruin, repairCost: repairCostFor(b), maintenanceDue: dueNow, maintenanceCost: maintMetal,
      notes: notes, connectionRows: connectionRows, links: links,
      workers: def.workers || 0, workforce: f.work ? f.work.idleAdults + f.work.staffedJobs : getPopulation(state).adults, staffed: staffed, jobs: f.work ? f.work.jobs : 0,
      outputs: outputs, costs: costs,
    };
  }

  // Repariert ein Gebäude in der Gebäudeinfo: kostet Metall je nach fehlendem Zustand
  // (1 je angefangene 20 %, höchstens 5) und setzt den Zustand auf 100 %.
  function repairBuilding(state, id) {
    if (!state || state.phase !== 'playing') return { ok: false, reason: 'phase' };
    const found = state.buildings.filter((x) => x.id === id);
    if (!found.length) return { ok: false, reason: 'missing' };
    const b = found[0];
    const cost = repairCostFor(b);
    if (!cost) return { ok: false, reason: 'ok' };
    const have = state.resources.metal || 0;
    if (have < cost.metal) return { ok: false, reason: 'cost', cost: cost, missing: { metal: cost.metal - have } };
    state.resources.metal -= cost.metal;
    b.condition = 100;
    b.neglect = 0;
    syncTutorial(state);
    return { ok: true, building: b, cost: cost };
  }

  function describeNetworkPlacement(kind, state) {
    const def = UTILITIES[kind];
    const net = analyzeNetworks(state);
    const tiles = state.networks.link.length;
    const served = state.buildings.filter((b) => net.connected.has(tileKey(b.x, b.y))).length;
    return {
      tone: 'good', text: tr('{name} laid.', { name: tr(def.name) }),
      detail: tr('Connection tiles: {tiles} · supplied buildings: {served}. Buildings directly next to each other are connected automatically and pass the connection on.', { tiles, served }),
    };
  }

  function describePlacement(type, state) {
    if (type === 'fence') {
      const f = analyzeFence(state);
      return {
        tone: f.enclosed ? 'good' : 'info', text: tr('Fence tile placed.'),
        detail: f.enclosed ? tr('The fence is closed around the colony. Wild animals cannot get in.') : tr('The fence is not closed yet. It must surround the base and all buildings – or connect to the edge of the field.'),
      };
    }
    if (isUtility(type)) return describeNetworkPlacement(type, state);
    const def = BUILDINGS[type];
    const name = tr(def.name);
    const f = forecast(state);
    const base = tr('{summary} Running: {card} ({upkeep}).', { summary: tr(def.summary), card: tr(def.card), upkeep: tr(def.upkeep) });
    const st = f.network.status[state.nextBuildingId - 1];
    if (st && !st.operational) {
      return {
        tone: 'warn', text: tr('{name} built – not connected yet.', { name }),
        detail: tr('Connect it with tiles from the base in the Basics category, or place it directly next to the base or a connected building.'),
      };
    }
    if (f.powerShortage) {
      return { tone: 'bad', text: tr('{name} built – not enough power!', { name }), detail: tr('Forecast: power shortage. Check the power cables and build a solar array or a habitat.') };
    }
    if (f.oxygen.shortage && state.population.adults + state.population.children.length > 0) {
      return { tone: 'warn', text: tr('{name} built – but oxygen is running out!', { name }), detail: tr('Forecast: oxygen falls to 0 next round. Build an oxygen habitat.') };
    }
    if (f.water.shortagePeople) {
      return { tone: 'warn', text: tr('{name} built – but there is not enough water!', { name }), detail: tr('Forecast: drinking water shortage. Check the water pipes and build a water source with a water plant, or a wastewater plant.') };
    }
    if (f.food.shortage) {
      return { tone: 'warn', text: tr('{name} built – but there is not enough food!', { name }), detail: tr('Forecast: food shortage. A greenhouse supplies +40 food per round.') };
    }
    if (animalsOn(state)) {
      const fence = analyzeFence(state);
      if (fence.tiles > 0 && !fence.enclosed) {
        return { tone: 'warn', text: tr('{name} built – the fence is not closed!', { name }), detail: tr('Wild animals can get in. Extend the fence so it surrounds the base and all buildings, or connect it to the edge of the field.') };
      }
    }
    return { tone: 'good', text: tr('{name} built.', { name }), detail: base };
  }

  return {
    COLS, ROWS, BASE_TILE, MAP_OFFSET, BASE_CAPACITY, BASE_ENERGY, CHILDHOOD_ROUNDS, BASE_BIRTH_RATE, ADULT_LIFESPAN, PANDEMIC_ROUNDS, INCIDENT_ORDER, FORTUNE_ORDER, COMET_DUST_ROUNDS, WASTE_NOTICE, WASTE_LIMIT, OPTIMAL_OCCUPANCY_MIN,
    GAME_MODES, GAME_MODE_ORDER, ENDLESS, SANDBOX_START, normalizeGameMode, normalizeMpGameMode, isEndless, endlessStage, endlessInfo, sandboxStart,
    UPGRADE_BRANCHES, UPGRADES, UPGRADE_ORDER, hasUpgrade, upgradeEffects, buyUpgrade,
    RESOURCE_NAMES, TERRAIN_NAMES, DEPOSIT_NAMES, CATEGORIES, FOCUS_ORDER, FOCUSES, BUILDING_RULES, BUILDING_TREE, ORDER, UTILITIES, UTILITY_ORDER, FENCE, TOOL_ORDER, TUTORIAL_STEPS, LEVELS, SANDBOX_LEVEL,
    get BUILDINGS() { return BUILDINGS; }, get PLANETS() { return PLANETS; }, get EVENT_CARDS() { return EVENT_CARDS; },
    loadMods, resetMods, modInfo, modSignature, hasMods, modCanonical,
    planetWater, toolAvailable, toolRequires, missingRequirement, toolLocked, unlockedSet, RUNS_PER_PROCESSOR,
    createGame, getLevel, getPlanet, levelIndexForId, getPopulation, countBuildings, inBounds, isForeignTile, tileAt, isBaseTile, buildingAt, coordLabel, terrainName,
    MAINTENANCE, conditionOf, isRuin, maintenanceDue, repairCostFor, repairBuilding,
    isUtility, isNetTool, toolDef, utilityAt, fenceAt, connectedSet, analyzeNetworks, analyzeFence, buildStartFence, autoConnect, ensureStartConnected, migrateState, tileKey, buildingInfo,
    tutorialStepDone, syncTutorial, tutorialInfo, missingCosts, canPlace, placeBuilding, setFocus,
    computeFlow, forecast, resolveRound, describeRound, describePlacementFailure, describeSelection, describePlacement,
    eventCardFor, applyEventChoice,
    balanceText, signed, costText, generateTerrain,
  };
});
