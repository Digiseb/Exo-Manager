/* Exo-Manager 1.12.0 – gebündelte Browser-Skripte (erzeugt von scripts/build.js) */
/* ---- js/i18n.js ---- */
/*
 * Exo-Manager – Sprachen (i18n)
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 * Englisch ist die Basissprache: Alle Texte im Code stehen auf Englisch.
 * Weitere Sprachen liegen in js/lang/<code>.js und werden über add() ergänzt.
 */
(function (root, factory) {
  'use strict';
  const api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else { root.Exo = root.Exo || {}; root.Exo.i18n = api; }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  const LANGS = Object.freeze([
    Object.freeze({ id: 'en', label: 'English' }),
    Object.freeze({ id: 'de', label: 'Deutsch' }),
    Object.freeze({ id: 'fr', label: 'Français' }),
    Object.freeze({ id: 'es', label: 'Español' }),
  ]);
  const STORAGE_KEY = 'exo.lang.v1';
  const packs = { en: {}, de: {}, fr: {}, es: {} };
  let current = 'en';
  const listeners = [];

  function normalizeLanguage(value) {
    const tag = String(value === undefined || value === null ? '' : value).toLowerCase().trim();
    for (let i = 0; i < LANGS.length; i += 1) {
      const id = LANGS[i].id;
      if (tag === id || tag.indexOf(id + '-') === 0 || tag.indexOf(id + '_') === 0) return id;
    }
    return 'en';
  }

  function detectLanguage() {
    try {
      const store = root && root.localStorage;
      const saved = store && store.getItem(STORAGE_KEY);
      if (saved) return normalizeLanguage(saved);
    } catch (error) { /* Speicher gesperrt */ }
    try {
      const nav = root && root.navigator;
      const tag = (nav && ((nav.languages && nav.languages[0]) || nav.language)) || 'en';
      return normalizeLanguage(tag);
    } catch (error) { return 'en'; }
  }

  function langLabel(id) {
    const key = normalizeLanguage(id);
    for (let i = 0; i < LANGS.length; i += 1) if (LANGS[i].id === key) return LANGS[i].label;
    return 'English';
  }

  // Neue Sprachpakete ergänzen; vorhandene Schlüssel der Sprache werden überschrieben.
  function add(lang, pack) {
    const id = normalizeLanguage(lang);
    if (!packs[id]) packs[id] = {};
    if (pack && typeof pack === 'object') {
      Object.keys(pack).forEach(function (key) {
        if (typeof pack[key] === 'string') packs[id][key] = pack[key];
      });
    }
    return id;
  }

  function getLanguage() { return current; }

  function setLanguage(lang) {
    const next = normalizeLanguage(lang);
    current = next;
    try {
      const store = root && root.localStorage;
      if (store) store.setItem(STORAGE_KEY, next);
    } catch (error) { /* Speicher gesperrt */ }
    for (let i = 0; i < listeners.length; i += 1) {
      try { listeners[i](next); } catch (error) { /* Zuhörer ignorieren */ }
    }
    return next;
  }

  function interpolate(text, params) {
    return String(text).replace(/\{(\w+)\}/g, function (match, name) {
      const value = params[name];
      return value === undefined || value === null ? match : String(value);
    });
  }

  // Text in der aktuellen Sprache. Fehlt eine Übersetzung, bleibt der englische Basistext stehen.
  function t(text, params) {
    if (text === undefined || text === null) return '';
    const key = String(text);
    let out = key;
    if (current !== 'en') {
      const pack = packs[current];
      if (pack && Object.prototype.hasOwnProperty.call(pack, key)) out = pack[key];
    }
    return params ? interpolate(out, params) : out;
  }

  function has(text) {
    const key = String(text);
    if (current === 'en') return true;
    const pack = packs[current];
    return Boolean(pack && Object.prototype.hasOwnProperty.call(pack, key));
  }

  // Übersetzt alle Elemente mit data-i18n* im Dokument (oder in rootEl).
  function apply(rootEl) {
    const doc = rootEl || (typeof document !== 'undefined' ? document : null);
    if (!doc || !doc.querySelectorAll) return;
    if (doc.documentElement) doc.documentElement.lang = current;
    const list = function (selector) { return Array.prototype.slice.call(doc.querySelectorAll(selector)); };
    list('[data-i18n]').forEach(function (node) { node.textContent = t(node.getAttribute('data-i18n')); });
    [['data-i18n-placeholder', 'placeholder'], ['data-i18n-title', 'title'], ['data-i18n-aria-label', 'aria-label'], ['data-i18n-content', 'content']].forEach(function (pair) {
      list('[' + pair[0] + ']').forEach(function (node) { node.setAttribute(pair[1], t(node.getAttribute(pair[0]))); });
    });
  }

  function formatWhen(ts) {
    const date = new Date(ts || Date.now());
    try {
      return new Intl.DateTimeFormat(current === 'en' ? 'en-GB' : current, {
        day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit',
      }).format(date);
    } catch (error) {
      return date.toLocaleString();
    }
  }

  function formatNumber(n) {
    try { return new Intl.NumberFormat(current === 'en' ? 'en-GB' : current).format(n); } catch (error) { return String(n); }
  }

  function onChange(fn) { if (typeof fn === 'function') listeners.push(fn); }

  function coverage(lang) {
    const id = normalizeLanguage(lang);
    const keys = Object.keys(packs.en || {});
    const missing = keys.filter(function (key) { return !Object.prototype.hasOwnProperty.call(packs[id] || {}, key); });
    return { total: keys.length, missing: missing };
  }

  return {
    LANGS, STORAGE_KEY, add, getLanguage, setLanguage, normalizeLanguage, detectLanguage, langLabel,
    t, has, apply, formatWhen, formatNumber, onChange, coverage,
  };
});

/* ---- js/lang/en.js ---- */
/*
 * Exo-Manager – English base catalogue (reference for all translations)
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 */
(function (root) {
  'use strict';
  const i18n = root.Exo && root.Exo.i18n;
  if (!i18n) return;
  i18n.add('en', {
    "Condition": "Condition",
    "Ruined": "Ruined",
    "Repair for {cost}": "Repair for {cost}",
    "Repair ruin for {cost}": "Repair ruin for {cost}",
    "{name} repaired.": "{name} repaired.",
    "Condition is back at 100 %. Cost: {cost}.": "Condition is back at 100 %. Cost: {cost}.",
    "Not enough building material for the repair.": "Not enough building material for the repair.",
    "Missing: {parts}.": "Missing: {parts}.",
    "Not enough metal for the repair.": "Not enough metal for the repair.",
    "Maintenance": "Maintenance",
    "{n} · due this round": "{n} · due this round",
    "{n} every 2 rounds": "{n} every 2 rounds",
    "Broken – only a ruin is left. Repair the building to use it again.": "Broken – only a ruin is left. Repair the building to use it again.",
    "Wearing out. Repair the building to restore it.": "Wearing out. Repair the building to restore it.",
    "{count} building broke down into a ruin!": "{count} building broke down into a ruin!",
    "{count} buildings broke down into ruins!": "{count} buildings broke down into ruins!",
    "{count} building is wearing out!": "{count} building is wearing out!",
    "{count} buildings are wearing out!": "{count} buildings are wearing out!",
    "No metal for maintenance: {names}. Repair the ruins in their building panel and expand the metal supply.": "No metal for maintenance: {names}. Repair the ruins in their building panel and expand the metal supply.",
    "No metal for maintenance. Repair worn buildings in their building panel and expand the metal supply.": "No metal for maintenance. Repair worn buildings in their building panel and expand the metal supply.",
    "{names}: no metal for maintenance – wearing out": "{names}: no metal for maintenance – wearing out",
    "Earth-like": "Earth-like",
    "breathable atmosphere": "breathable atmosphere",
    "Four worlds with their own deposits": "Four worlds with their own deposits",
    "A building already stands on this tile and passes the connection on. Choose a free tile.": "A building already stands on this tile and passes the connection on. Choose a free tile.",
    "{summary} Click a free tile (not the base, a crater or a building). A building can later be built on a connection tile. Cost: {cost}.": "{summary} Click a free tile (not the base, a crater or a building). A building can later be built on a connection tile. Cost: {cost}.",
    "Not enough water: this building is not producing.": "Not enough water: this building is not producing.",
    "Not enough ore: this building is not producing.": "Not enough ore: this building is not producing.",
    "Not enough silicon: this building is not producing.": "Not enough silicon: this building is not producing.",
    "{n} cleaned": "{n} cleaned",
    "No wastewater to clean.": "No wastewater to clean.",
    "No animals": "No animals",
    "Food, water or energy shortages drove health to 0. Check that all buildings are connected to the base, extend the fence if needed, and expand the supply.": "Food, water or energy shortages drove health to 0. Check that all buildings are connected to the base, extend the fence if needed, and expand the supply.",
    "Exo-Manager: a free browser base-building strategy game. Found a colony on an alien planet, build habitats and connections, keep animals out with a fence, protect your settlers and start the campaign or free play.": "Exo-Manager: a free browser base-building strategy game. Found a colony on an alien planet, build habitats and connections, keep animals out with a fence, protect your settlers and start the campaign or free play.",
    "Attack strength {strength}. Close the fence around the base and all buildings – or connect it to the edge of the field.": "Attack strength {strength}. Close the fence around the base and all buildings.",
    "The fence around the colony held: attack strength {strength}.": "The fence around the colony held: attack strength {strength}.",
    "A fence is already on this tile.": "A fence is already on this tile.",
    "Each tile can hold only one fence.": "Fence tiles cannot be built over. Choose a free tile.",
    "{summary} Click an open tile or an existing building (not the base or a crater). Each fenced tile costs {cost}.": "{summary} Click an empty tile (not the base or a crater). Each fenced tile costs {cost}.",
    "Fence tile placed.": "Fence tile placed.",
    "The fence is closed around the colony. Wild animals cannot get in.": "The fence is closed around the colony. Wild animals cannot get in.",
    "The fence is not closed yet. It must surround the base and all buildings – or connect to the edge of the field.": "The fence is not closed yet. It must surround the base and all buildings.",
    "{name} built – the fence is not closed!": "{name} built – the fence is not closed!",
    "Wild animals can get in. Extend the fence so it surrounds the base and all buildings, or connect it to the edge of the field.": "Wild animals can get in. Extend the fence so it surrounds the base and all buildings.",
    "No animals on this planet – no fence needed.": "No animals on this planet – no fence needed.",
    "Fence closed around the colony – attack strength {strength} cannot get in.": "Fence closed around the colony – attack strength {strength} cannot get in.",
    "Fence not closed – {n} deaths threaten (attack strength {strength}).": "Fence not closed – {n} deaths threaten (attack strength {strength}).",
    "Encloses the colony · keeps animals out": "Encloses the colony · keeps animals out",
    "Fences join up with fence tiles and buildings next to them. A fence that ends at the edge of the field is closed there. A closed fence around the base and all buildings keeps wild animals out. Closed habitats need no fence around each building. On planets without animals no fence is needed.": "Fences join up with fence tiles next to them. A closed fence around the base and all buildings keeps wild animals out. Closed habitats need no fence around each building. On planets without animals no fence is needed.",
    "Wild animals attack the colony on planets with an oxygen atmosphere. Fences join up like connections and with buildings. A fence that ends at the edge of the field is closed there. A closed fence around the base and all buildings keeps the animals out.": "Wild animals attack the colony on planets with an oxygen atmosphere. Fences join up like connections. A closed fence around the base and all buildings keeps the animals out.",
    "Without a connection this building does not work.": "Without a connection this building does not work.",
    "Power shortage: this building runs at reduced power.": "Power shortage: this building runs at reduced power.",
    "Base camp": "Base camp",
    "Workers": "Workers",
    "Workforce: {n} adults in the colony": "Workforce: {n} adults in the colony",
    "Output per round": "Output per round",
    "Running costs per round": "Running costs per round",
    "Connections": "Connections",
    "Field {coord} · {terrain}": "Field {coord} · {terrain}",
    "Building": "Building",
    "Close": "Close",
    "Connected": "Connected",
    "Not connected": "Not connected",
    "Road": "Road",
    "Power cable": "Power cable",
    "Water pipe": "Water pipe",
    "Without a connection they do not work: {names}{more}. Pick a connection tile in the Basics category and lay tiles from the base to the building. Buildings that stand directly next to each other are connected automatically.": "Without a connection they do not work: {names}{more}. Pick a connection tile in the Basics category and lay tiles from the base to the building. Buildings that stand directly next to each other are connected automatically.",
    "{balance}. Check the connections and build a solar array, a wind turbine or a habitat.": "{balance}. Check the connections and build a solar array, a wind turbine or a habitat.",
    "A connection is already on this tile.": "A connection is already on this tile.",
    "This tile is already connected. Choose a free tile.": "This tile is already connected. Choose a free tile.",
    "Needs a connection to the base. Directly next to the base or next to a connected building it needs no line.": "Needs a connection to the base. Directly next to the base or next to a connected building it needs no line.",
    "Connection tiles: {tiles} · supplied buildings: {served}. Buildings directly next to each other are connected automatically and pass the connection on.": "Connection tiles: {tiles} · supplied buildings: {served}. Buildings directly next to each other are connected automatically and pass the connection on.",
    "Connect it with tiles from the base in the Basics category, or place it directly next to the base or a connected building.": "Connect it with tiles from the base in the Basics category, or place it directly next to the base or a connected building.",
    "Needs a connection": "Needs a connection",
    "{n} without a connection": "{n} without a connection",
    "Buildings next to each other connect automatically": "Buildings next to each other connect automatically",
    "Connect a building with one click.": "Connect a building with one click.",
    "Connects buildings to the base · carries path, power and water": "Connects buildings to the base · carries path, power and water",
    "Connects a tile to the base. Each connection tile carries path, power cable and water pipe together. Buildings that stand directly next to each other are connected automatically and pass the connection on.": "Connects a tile to the base. Each connection tile carries path, power cable and water pipe together. Buildings that stand directly next to each other are connected automatically and pass the connection on.",
    "Buildings directly next to the base or to another connected building need no line. For a gap, pick \"Connection\" in the \"Basics\" category and click a tile. Each connection tile carries path, power cable and water pipe together. Buildings directly next to each other share the connection.": "Buildings directly next to the base or to another connected building need no line. For a gap, pick \"Connection\" in the \"Basics\" category and click a tile. Each connection tile carries path, power cable and water pipe together. Buildings directly next to each other share the connection.",
    "Only on gravel or sand. Food only grows with water, energy and a connection to the base.": "Only on gravel or sand. Food only grows with water, energy and a connection to the base.",
    "The clinic produces medicine and improves health. It needs water and a connection to the base.": "The clinic produces medicine and improves health. It needs water and a connection to the base.",
    "Only on rock. It cleans wastewater and returns water to the supply.": "Only on rock. It cleans wastewater and returns water to the supply.",
    "Small colony, clear tasks. Get to know terrain, deposits and connections. Buildings next to each other connect automatically.": "Small colony, clear tasks. Get to know terrain, deposits and connections. Buildings next to each other connect automatically.",
    "The colony is growing. Watch the terrain, the deposits and the connections. Buildings next to each other are connected automatically.": "The colony is growing. Watch the terrain, the deposits and the connections. Buildings next to each other are connected automatically.",
    "Big colony, harsh conditions. Keep connections, protection and supplies intact.": "Big colony, harsh conditions. Keep connections, protection and supplies intact.",
    "{count} building is not connected!": "{count} building is not connected!",
    "{count} buildings are not connected!": "{count} buildings are not connected!",
    "It will grow up after {rounds} rounds and then start a family.": "It will grow up after {rounds} rounds and then start a family.",
    "They will grow up after {rounds} rounds and then start families.": "They will grow up after {rounds} rounds and then start families.",
    " Food is running short too.": " Food is running short too.",
    " from old stockpiles.": " from old stockpiles.",
    " In addition, 1 death from lack of oxygen.": " In addition, 1 death from lack of oxygen.",
    " Water is running short too.": " Water is running short too.",
    ", +{count} medicine": ", +{count} medicine",
    "\"{colony}\" · {level} · Round {round}. You can find it on the start page under \"Saved games\".": "\"{colony}\" · {level} · Round {round}. You can find it on the start page under \"Saved games\".",
    "{adults} adults · {children} children": "{adults} adults · {children} children",
    "{balance} · Stock: {value} energy.": "{balance} · Stock: {value} energy.",
    "{balance} · Stock: {value} food.": "{balance} · Stock: {value} food.",
    "{balance} · Stock: {value} O₂.": "{balance} · Stock: {value} O₂.",
    "{balance} · Stock: {value} water.": "{balance} · Stock: {value} water.",
    "{balance}. Build an oxygen habitat.": "{balance}. Build an oxygen habitat.",
    "{balance}. Secure food, water and medical care.": "{balance}. Secure food, water and medical care.",
    "{connection} · Ongoing: {upkeep}": "{connection} · Ongoing: {upkeep}",
    "{count} {medicine} used. The colony stays healthy.": "{count} {medicine} used. The colony stays healthy.",
    "{count} children born": "{count} children born",
    "{count} children grown up": "{count} children grown up",
    "{count} children have grown up!": "{count} children have grown up!",
    "{count} children were born!": "{count} children were born!",
    "{count} medicine was missing. A clinic produces medicine every round.": "{count} medicine was missing. A clinic produces medicine every round.",
    "{detail} Next goal: {goal}": "{detail} Next goal: {goal}",
    "{done} of {total} missions completed": "{done} of {total} missions completed",
    "{level} · Round {round} · {planet}.": "{level} · Round {round} · {planet}.",
    "{mode} · Goal {target}": "{mode} · Goal {target}",
    "{n} more inhabitants": "{n} more inhabitants",
    "{name} built – but oxygen is running out!": "{name} built – but oxygen is running out!",
    "{name} built – but there is not enough food!": "{name} built – but there is not enough food!",
    "{name} built – but there is not enough water!": "{name} built – but there is not enough water!",
    "{name} built – not connected yet.": "{name} built – not connected yet.",
    "{name} built – not enough power!": "{name} built – not enough power!",
    "{name} built.": "{name} built.",
    "{name} cannot be built here.": "{name} cannot be built here.",
    "{name} cannot be built in a crater.": "{name} cannot be built in a crater.",
    "{name} cannot be placed in a crater.": "{name} cannot be placed in a crater.",
    "{name} laid.": "{name} laid.",
    "{name} needs {need}.": "{name} needs {need}.",
    "{name} selected.": "{name} selected.",
    "{pop}/{target} inhabitants": "{pop}/{target} inhabitants",
    "{reason} Round {round}.": "{reason} Round {round}.",
    "{summary} Running: {card} ({upkeep}).": "{summary} Running: {card} ({upkeep}).",
    "+{metal} metal, +{chips} semiconductors": "+{metal} metal, +{chips} semiconductors",
    "+{n} manufactured": "+{n} manufactured",
    "+{n} smelted": "+{n} smelted",
    "+2 medicine · +3 health": "+2 medicine · +3 health",
    "+2 food · +2 water · +1 O₂": "+2 food · +2 water · +1 O₂",
    "+2 health · better protection": "+2 health · better protection",
    "+25 % material yield": "+25 % material yield",
    "+3 silicon per round": "+3 silicon per round",
    "+50 % births · +1 satisfaction": "+50 % births · +1 satisfaction",
    "−50 % births · −2 satisfaction": "−50 % births · −2 satisfaction",
    "1 child born": "1 child born",
    "1 child grown up": "1 child grown up",
    "1 O₂ + 1 water": "1 O₂ + 1 water",
    "16 × 12 tiles · {atmosphere}": "16 × 12 tiles · {atmosphere}",
    "A building already stands on this tile. Choose a free tile.": "A building already stands on this tile. Choose a free tile.",
    "A child has grown up!": "A child has grown up!",
    "A child was born!": "A child was born!",
    "a deposit": "a deposit",
    "A new sky, an empty planet and you right in the middle. Found your colony, bring water, air and power to the people and watch a small landing craft turn into a home.": "A new sky, an empty planet and you right in the middle. Found your colony, bring water, air and power to the people and watch a small landing craft turn into a home.",
    "a silicon deposit": "a silicon deposit",
    "Adults": "Adults",
    "Adults can now start families of their own. {balance}.": "Adults can now start families of their own. {balance}.",
    "Again": "Again",
    "All steps done – good luck growing!": "All steps done – good luck growing!",
    "All texts were switched immediately.": "All texts were switched immediately.",
    "an ice deposit": "an ice deposit",
    "An infection wiped out the colony.": "An infection wiped out the colony.",
    "an ore deposit": "an ore deposit",
    "Automatic": "Automatic",
    "Back to the start page (the game is saved automatically)": "Back to the start page (the game is saved automatically)",
    "Balance per round": "Balance per round",
    "Balance: O₂ {oxygen} · Food {food} · Water {water} · Energy {energy}": "Balance: O₂ {oxygen} · Food {food} · Water {water} · Energy {energy}",
    "Balanced": "Balanced",
    "BASE": "BASE",
    "Basics": "Basics",
    "Better logistics: +2 food, +2 water and +1 O₂ per round.": "Better logistics: +2 food, +2 water and +1 O₂ per round.",
    "Birth progress": "Birth progress",
    "Birth progress: {percent} %.": "Birth progress: {percent} %.",
    "Both supply energy. Wind turbines only run on planets with an atmosphere. Otherwise you need solar arrays.": "Both supply energy. Wind turbines only run on planets with an atmosphere. Otherwise you need solar arrays.",
    "Breakout": "Breakout",
    "Browser storage is not available or the save is incomplete.": "Browser storage is not available or the save is incomplete.",
    "Build": "Build",
    "Build a Clinic.": "Build a Clinic.",
    "Build a Greenhouse.": "Build a Greenhouse.",
    "Build a Habitat.": "Build a Habitat.",
    "Build a Safety Fence.": "Build a Safety Fence.",
    "Build a Silicon Quarry and a Semiconductor Plant.": "Build a Silicon Quarry and a Semiconductor Plant.",
    "Build a Solar Array or a Wind Turbine.": "Build a Solar Array or a Wind Turbine.",
    "Build a Wastewater Plant.": "Build a Wastewater Plant.",
    "Build an Ore Mine and a Smelter.": "Build an Ore Mine and a Smelter.",
    "Build an Oxygen Habitat.": "Build an Oxygen Habitat.",
    "Build bar and round controls": "Build bar and round controls",
    "Build more habitats and greenhouses. Children grow up after 3 rounds and then start families.": "Build more habitats and greenhouses. Children grow up after 3 rounds and then start families.",
    "Build solar arrays for power instead.": "Build solar arrays for power instead.",
    "Building categories": "Building categories",
    "Building costs stock · Facilities need a connection": "Building costs stock · Facilities need a connection",
    "Buildings": "Buildings",
    "Campaign": "Campaign",
    "Campaign with three missions or free play": "Campaign with three missions or free play",
    "Canvas could not be started.": "Canvas could not be started.",
    "Category \"{name}\" opened.": "Category \"{name}\" opened.",
    "Cheap in semiconductors, delivers slightly less power than solar.": "Cheap in semiconductors, delivers slightly less power than solar.",
    "Child support: birth progress +50 % and +1 satisfaction per round.": "Child support: birth progress +50 % and +1 satisfaction per round.",
    "Children": "Children",
    "Children grow up after 3 rounds and then start families.": "Children grow up after 3 rounds and then start families.",
    "Choose a policy": "Choose a policy",
    "Choose a free tile and a known structure.": "Choose a free tile and a known structure.",
    "Choose a planet": "Choose a planet",
    "Choose a structure.": "Choose a structure.",
    "Choose a tile inside the grid.": "Choose a tile inside the grid.",
    "Chronicle": "Chronicle",
    "Cleans wastewater, returns water and lowers the infection risk.": "Cleans wastewater, returns water and lowers the infection risk.",
    "Clinic & Lab": "Clinic & Lab",
    "colonist": "colonist",
    "colonists": "colonists",
    "Colony": "Colony",
    "Colony management": "Colony management",
    "Colony map with 16 columns and 12 rows": "Colony map with 16 columns and 12 rows",
    "Colony name": "Colony name",
    "Colony simulation in your browser": "Colony simulation in your browser",
    "Connection": "Connection",
    "Continue": "Continue",
    "Cost: {cost} · {card}.": "Cost: {cost} · {card}.",
    "covered": "covered",
    "Crater": "Crater",
    "Craters are locked for all structures. Allowed here: {allowed}.": "Craters are locked for all structures. Allowed here: {allowed}.",
    "Craters are locked. Choose a tile of rock, gravel or sand.": "Craters are locked. Choose a tile of rock, gravel or sand.",
    "Delete": "Delete",
    "dense atmosphere": "dense atmosphere",
    "Dense atmosphere": "Dense atmosphere",
    "Deposits": "Deposits",
    "done": "done",
    "Done": "Done",
    "Drills water ice for the water plant.": "Drills water ice for the water plant.",
    "e.g. A. Vogel": "e.g. A. Vogel",
    "e.g. Nova Prime": "e.g. Nova Prime",
    "Endurance": "Endurance",
    "Energy": "Energy",
    "Energy is falling.": "Energy is falling.",
    "Energy shortage ahead": "Energy shortage ahead",
    "Exo-Manager – Colony Simulation & Base-Building Strategy in Your Browser": "Exo-Manager – Colony Simulation & Base-Building Strategy in Your Browser",
    "Exo-Manager – Colony Simulation in Your Browser": "Exo-Manager – Colony Simulation in Your Browser",
    "Exo-Manager, base building, colony simulation, browser game, strategy game, management game, free, no download": "Exo-Manager, base building, colony simulation, browser game, strategy game, management game, free, no download",
    "Expansion": "Expansion",
    "Extracts ore for the smelter.": "Extracts ore for the smelter.",
    "Family": "Family",
    "Gender Segregation": "Gender Segregation",
    "Separate living areas for men and women: birth progress falls by 50 % and satisfaction drops by 2 per round.": "Separate living areas for men and women: birth progress falls by 50 % and satisfaction drops by 2 per round.",
    "Field —": "Field —",
    "Field {coord} · {name}": "Field {coord} · {name}",
    "Field {coord} · {rest}": "Field {coord} · {rest}",
    "Field {coord} · Base camp": "Field {coord} · Base camp",
    "Fix shortages – without reliable supply the colony does not grow.": "Fix shortages – without reliable supply the colony does not grow.",
    "Policies tell the colony what matters most next.": "Policies tell the colony what matters most next.",
    "Politics": "Politics",
    "Politics: {name}.": "Politics: {name}.",
    "Follow the steps in the sidebar.": "Follow the steps in the sidebar.",
    "Food": "Food",
    "Food for adults and children. Needs water and energy.": "Food for adults and children. Needs water and energy.",
    "Food is falling!": "Food is falling!",
    "Food shortage – satisfaction is falling!": "Food shortage – satisfaction is falling!",
    "Forecast for round {round}": "Forecast for round {round}",
    "Forecast: oxygen falls to 0 next round. Build an oxygen habitat.": "Forecast: oxygen falls to 0 next round. Build an oxygen habitat.",
    "Forecast: power shortage. Check the power cables and build a solar array or a habitat.": "Forecast: power shortage. Check the power cables and build a solar array or a habitat.",
    "Found a colony on alien planets, build habitats and networks, and start the campaign or free play.": "Found a colony on alien planets, build habitats and networks, and start the campaign or free play.",
    "Found a new colony": "Found a new colony",
    "Free": "Free",
    "Free Play": "Free Play",
    "Free play · Sandbox": "Free play · Sandbox",
    "Free play is always available. Campaign missions unlock one after another. After every action the game saves automatically; use “Save” to add your own save slot.": "Free play is always available. Campaign missions unlock one after another. After every action the game saves automatically; use “Save” to add your own save slot.",
    "Free play started on {planet}.": "Free play started on {planet}.",
    "Free sandbox with no mission constraints. Build at your own pace; from 100 residents the goal counts as reached, but you can keep building.": "Free sandbox with no mission constraints. Build at your own pace; from 100 residents the goal counts as reached, but you can keep building.",
    "Game saved.": "Game saved.",
    "gap": "gap",
    "Goal {target} inhabitants": "Goal {target} inhabitants",
    "Goal reached": "Goal reached",
    "Goal reached – free play continues": "Goal reached – free play continues",
    "Goal: {target} inhabitants. Check the threat panel on the right first.": "Goal: {target} inhabitants. Check the threat panel on the right first.",
    "Gravel": "Gravel",
    "Greenhouse": "Greenhouse",
    "Growing the population needs health of at least 40.": "Growing the population needs health of at least 40.",
    "Growing the population needs satisfaction of at least 50.": "Growing the population needs satisfaction of at least 50.",
    "Guards and prevention: +2 health per round. Wild animal attacks are 2 levels weaker, infections need 1 medicine less (min. 1).": "Guards and prevention: +2 health per round. Wild animal attacks are 2 levels weaker, infections need 1 medicine less (min. 1).",
    "Habitat": "Habitat",
    "Health": "Health",
    "Health at 0 – 1 colonist died!": "Health at 0 – 1 colonist died!",
    "Health was at 0.": "Health was at 0.",
    "Hide steps": "Hide steps",
    "Housing": "Housing",
    "Housing is full – build a Habitat so newborns have room.": "Housing is full – build a Habitat so newborns have room.",
    "Housing is full ({total} / {capacity}). Build a habitat.": "Housing is full ({total} / {capacity}). Build a habitat.",
    "Housing, solar power and satisfaction. Children grow up here.": "Housing, solar power and satisfaction. Children grow up here.",
    "How do you want to play?": "How do you want to play?",
    "Ice": "Ice",
    "ice deposit": "ice deposit",
    "Ice Extractor": "Ice Extractor",
    "Industry": "Industry",
    "Infection · {chance}": "Infection · {chance}",
    "Infection contained!": "Infection contained!",
    "Infection out of control – 1 colonist died!": "Infection out of control – 1 colonist died!",
    "Infection out of control – {count} colonists died!": "Infection out of control – {count} colonists died!",
    "Inhabitants": "Inhabitants",
    "Key resources": "Key resources",
    "Landing": "Landing",
    "Language": "Language",
    "Language: {lang}.": "Language: {lang}.",
    "Level 2": "Level 2",
    "Level 3": "Level 3",
    "Locked – finish \"{name}\" first": "Locked – finish \"{name}\" first",
    "Look for a tile with the matching symbol on the map.": "Look for a tile with the matching symbol on the map.",
    "Manager {name}": "Manager {name}",
    "Manager name": "Manager name",
    "Map and hints": "Map and hints",
    "medicine": "medicine",
    "Medicine": "Medicine",
    "Medicine {have} < need {need} – {n} deaths threaten": "Medicine {have} < need {need} – {n} deaths threaten",
    "Medicine {have} ≥ need {need} – covered": "Medicine {have} ≥ need {need} – covered",
    "medicines": "medicines",
    "Metal": "Metal",
    "Mining and manufacturing run at full tilt: +25 % ore, silicon, ice, metal and semiconductors (rounded up).": "Mining and manufacturing run at full tilt: +25 % ore, silicon, ice, metal and semiconductors (rounded up).",
    "Missing: {parts}. Build production facilities or wait one round.": "Missing: {parts}. Build production facilities or wait one round.",
    "Mission \"{name}\" started.": "Mission \"{name}\" started.",
    "Mission {n}": "Mission {n}",
    "Mission {n} · {subtitle}": "Mission {n} · {subtitle}",
    "Mission complete": "Mission complete",
    "Mission complete – {count} residents!": "Mission complete – {count} residents!",
    "Mission failed": "Mission failed",
    "Missions": "Missions",
    "Mood & health": "Mood & health",
    "Needs {deposit}.": "Needs {deposit}.",
    "New arrivals can be born this round. Children grow up after 3 rounds.": "New arrivals can be born this round. Children grow up after 3 rounds.",
    "New arrivals need health of at least 40.": "New arrivals need health of at least 40.",
    "New arrivals need satisfaction of at least 50.": "New arrivals need satisfaction of at least 50.",
    "New arrivals start once basic supply is in place (connections, water, food, O₂, protection, clinic, wastewater plant).": "New arrivals start once basic supply is in place (connections, water, food, O₂, protection, clinic, wastewater plant).",
    "New mission unlocked: {name}.": "New mission unlocked: {name}.",
    "Next goal: {title}": "Next goal: {title}",
    "Next level": "Next level",
    "Next level: {name}": "Next level: {name}",
    "Next round": "Next round",
    "No advantages or disadvantages. The colony runs as normal.": "No advantages or disadvantages. The colony runs as normal.",
    "No atmosphere": "No atmosphere",
    "no atmosphere – no wind turbines": "no atmosphere – no wind turbines",
    "No bonuses": "No bonuses",
    "No connection needed": "No connection needed",
    "No connection needed.": "No connection needed.",
    "No manager": "No manager",
    "No round completed yet.": "No round completed yet.",
    "No saved games yet. Your progress is saved automatically when you start.": "No saved games yet. Your progress is saved automatically when you start.",
    "No upkeep": "No upkeep",
    "Not enough building material for {name}.": "Not enough building material for {name}.",
    "Not in craters or on sand. Right next to the base it is connected automatically.": "Not in craters or on sand. Right next to the base it is connected automatically.",
    "Ongoing: {upkeep}": "Ongoing: {upkeep}",
    "Only on {terrain}, not in a crater.": "Only on {terrain}, not in a crater.",
    "Only on rock. Each colonist breathes 1 O₂ per round. If the stock hits 0, a colonist dies.": "Only on rock. Each colonist breathes 1 O₂ per round. If the stock hits 0, a colonist dies.",
    "Ore": "Ore",
    "ore deposit": "ore deposit",
    "Ore Mine": "Ore Mine",
    "overflowing": "overflowing",
    "Oxygen": "Oxygen",
    "Oxygen at 0 – 1 colonist died!": "Oxygen at 0 – 1 colonist died!",
    "Oxygen Habitat": "Oxygen Habitat",
    "Oxygen is falling!": "Oxygen is falling!",
    "Oxygen was at 0.": "Oxygen was at 0.",
    "paused": "paused",
    "Pick a building and click an empty tile on the map.": "Pick a building and click an empty tile on the map.",
    "Pick a building below or change your policy.": "Pick a building below or change your policy.",
    "Pick a policy (e.g. Supply).": "Pick a policy (e.g. Supply).",
    "Play again": "Play again",
    "Please enter the colony name.": "Please enter the colony name.",
    "Please enter the manager name.": "Please enter the manager name.",
    "Population": "Population",
    "Power shortage – many facilities only run at half power!": "Power shortage – many facilities only run at half power!",
    "Produces medicine and raises health. Protects against infections.": "Produces medicine and raises health. Protects against infections.",
    "protected": "protected",
    "Protection": "Protection",
    "R{n}": "R{n}",
    "Raw materials": "Raw materials",
    "recent rounds": "recent rounds",
    "Reliable power with no running costs.": "Reliable power with no running costs.",
    "Rock": "Rock",
    "Round": "Round",
    "Round {round}": "Round {round}",
    "Round {round} · {mode} · Goal: {target} inhabitants": "Round {round} · {mode} · Goal: {target} inhabitants",
    "Round {round} was stable.": "Round {round} was stable.",
    "Rounds": "Rounds",
    "Safety": "Safety",
    "Safety Fence": "Safety Fence",
    "Sand": "Sand",
    "Sandbox": "Sandbox",
    "Sandbox without mission pressure. From {target} inhabitants the goal counts as reached – you can keep building afterwards.": "Sandbox without mission pressure. From {target} inhabitants the goal counts as reached – you can keep building afterwards.",
    "Satisfaction": "Satisfaction",
    "Save": "Save",
    "Save resumed: {colony}.": "Save resumed: {colony}.",
    "Save the current game": "Save the current game",
    "Saved games": "Saved games",
    "Saved: {when}": "Saved: {when}",
    "Saving failed.": "Saving failed.",
    "Sector 7G · Surface": "Sector 7G · Surface",
    "Selection cleared.": "Selection cleared.",
    "Semiconductor Plant": "Semiconductor Plant",
    "Semiconductors": "Semiconductors",
    "Show all steps": "Show all steps",
    "Silicon": "Silicon",
    "silicon deposit": "silicon deposit",
    "Silicon Quarry": "Silicon Quarry",
    "Smelter": "Smelter",
    "Solar Array": "Solar Array",
    "Splits rock and produces breathable oxygen.": "Splits rock and produces breathable oxygen.",
    "Start": "Start",
    "Start a new colony to keep building.": "Start a new colony to keep building.",
    "Start campaign": "Start campaign",
    "Start campaign · {name}": "Start campaign · {name}",
    "Start free play": "Start free play",
    "Start page": "Start page",
    "Step {n} / {total}": "Step {n} / {total}",
    "Stock": "Stock",
    "Stock {before} → {after} · Treatment plants handle {capacity} per round": "Stock {before} → {after} · Treatment plants handle {capacity} per round",
    "Stock {stock} · Need {need}": "Stock {stock} · Need {need}",
    "Structure": "Structure",
    "Supply": "Supply",
    "Supply capsule recovered!": "Supply capsule recovered!",
    "Surface map": "Surface map",
    "Target population": "Target population",
    "Target population reached after {rounds} rounds. {balance}.": "Target population reached after {rounds} rounds. {balance}.",
    "The base stands on this tile and every network starts here. Choose another tile.": "The base stands on this tile and every network starts here. Choose another tile.",
    "The campaign guides you through three missions, from landing to a thriving colony. Free play is always open – with no mission goal.": "The campaign guides you through three missions, from landing to a thriving colony. Free play is always open – with no mission goal.",
    "The colony is lost – nobody survived.": "The colony is lost – nobody survived.",
    "The colony is lost.": "The colony is lost.",
    "The colony keeps growing. Watch housing, raw materials and protection.": "The colony keeps growing. Watch housing, raw materials and protection.",
    "The colony stands on its own!": "The colony stands on its own!",
    "The landing site is occupied.": "The landing site is occupied.",
    "The mine needs an ore deposit (orange chunks). The smelter turns ore into metal.": "The mine needs an ore deposit (orange chunks). The smelter turns ore into metal.",
    "The mission has already ended.": "The mission has already ended.",
    "The oxygen ran out. Without Oxygen Habitats and enough energy, colonists die one after another.": "The oxygen ran out. Without Oxygen Habitats and enough energy, colonists die one after another.",
    "The quarry needs a silicon deposit (bright crystals). Semiconductors are used in many facilities.": "The quarry needs a silicon deposit (bright crystals). Semiconductors are used in many facilities.",
    "The supplies and health were used up.": "The supplies and health were used up.",
    "There is no {need} on this tile.": "There is no {need} on this tile.",
    "There is only {found} here.": "There is only {found} here.",
    "thin atmosphere": "thin atmosphere",
    "Thin atmosphere": "Thin atmosphere",
    "This mission is still locked. Finish \"{name}\" first.": "This mission is still locked. Finish \"{name}\" first.",
    "This planet has no atmosphere – wind turbines are locked.": "This planet has no atmosphere – wind turbines are locked.",
    "This planet has no atmosphere. ": "This planet has no atmosphere. ",
    "This save cannot be loaded.": "This save cannot be loaded.",
    "This structure cannot be built here.": "This structure cannot be built here.",
    "This tile is {terrain}. Allowed: {allowed}.": "This tile is {terrain}. Allowed: {allowed}.",
    "This tile is occupied.": "This tile is occupied.",
    "This tile is outside the map.": "This tile is outside the map.",
    "Threats": "Threats",
    "To start page": "To start page",
    "To the tutorial": "To the tutorial",
    "Tutorial": "Tutorial",
    "Tutorial completed": "Tutorial completed",
    "Tutorial mastered!": "Tutorial mastered!",
    "under control": "under control",
    "Unnamed colony": "Unnamed colony",
    "Wastewater": "Wastewater",
    "Wastewater · {chance} extra risk": "Wastewater · {chance} extra risk",
    "Wastewater Plant": "Wastewater Plant",
    "watch": "watch",
    "Water": "Water",
    "Water is falling!": "Water is falling!",
    "Water Plant": "Water Plant",
    "Water shortage – satisfaction is falling!": "Water shortage – satisfaction is falling!",
    "Welcome to the tutorial \"{name}\".": "Welcome to the tutorial \"{name}\".",
    "Where are you headed?": "Where are you headed?",
    "Who is reporting for duty?": "Who is reporting for duty?",
    "Wild animal attack repelled!": "Wild animal attack repelled!",
    "Wild animals · {chance}": "Wild animals · {chance}",
    "Wild animals attack – 1 colonist killed!": "Wild animals attack – 1 colonist killed!",
    "Wild animals attack – {count} colonists killed!": "Wild animals attack – {count} colonists killed!",
    "Wild animals or an infection overran the colony. Fences, clinics and wastewater plants keep the inhabitants alive.": "Wild animals or an infection overran the colony. Fences, clinics and wastewater plants keep the inhabitants alive.",
    "Wild animals overran the defenceless colony.": "Wild animals overran the defenceless colony.",
    "Wind Turbine": "Wind Turbine",
    "Wind turbines need an atmosphere.": "Wind turbines need an atmosphere.",
    "Yields silicon for the semiconductor plant.": "Yields silicon for the semiconductor plant.",
    "You reached the target population of {target} inhabitants after {rounds} rounds. The colony has grown and is protected.": "You reached the target population of {target} inhabitants after {rounds} rounds. The colony has grown and is protected.",
    "You reached the target population of {target} inhabitants in {rounds} rounds. Very efficient!": "You reached the target population of {target} inhabitants in {rounds} rounds. Very efficient!",
    "your policy": "your policy",
    "Your planet. Your colony. Your decisions. Build a colony on alien worlds – right in your browser, no download.": "Your planet. Your colony. Your decisions. Build a colony on alien worlds – right in your browser, no download.",
    "Welcome to Exo-Manager": "Welcome to Exo-Manager",
    "New player? Create an account. Already have a code? Sign in.": "New player? Create an account. Already have a code? Sign in.",
    "New player": "New player",
    "Returning player": "Returning player",
    "Username": "Username",
    "Code (password)": "Code (password)",
    "Create account": "Create account",
    "Sign in": "Sign in",
    "Log out": "Log out",
    "Signed in as {name}": "Signed in as {name}",
    "Choose a username. You will get a code that works as your password.": "Choose a username. You will get a code that works as your password.",
    "Your personal code": "Your personal code",
    "Copy": "Copy",
    "Copied!": "Copied!",
    "This code is your password. Write it down now – it is shown only once.": "This code is your password. Write it down now – it is shown only once.",
    "Code saved – continue": "Code saved – continue",
    "Please enter a username.": "Please enter a username.",
    "The username must be 3 to 20 characters long. Letters, digits, '.', '_' and '-' are allowed.": "The username must be 3 to 20 characters long. Letters, digits, '.', '_' and '-' are allowed.",
    "This username is already taken. Sign in with your code or choose another name.": "This username is already taken. Sign in with your code or choose another name.",
    "Unknown username. Check the name or create a new account.": "Unknown username. Check the name or create a new account.",
    "Wrong code. Check your code and try again.": "Wrong code. Check your code and try again.",
    "Your account could not be created. Browser storage is not available.": "Your account could not be created. Browser storage is not available.",
    "Multiplayer": "Multiplayer",
    "2–4 players on one planet": "2–4 players on one planet",
    "Land together on one planet. Every tile and every deposit can only be used by one player. Trade resources with the others, and have the largest colony after 12 rounds to win.": "Land together on one planet. Every tile and every deposit can only be used by one player. Trade resources with the others, and have the largest colony after 12 rounds to win.",
    "Multiplayer needs the game server. Start it with \"node server.js\" and open the game through the server address.": "Multiplayer needs the game server. Start it with \"node server.js\" and open the game through the server address.",
    "Create a new game": "Create a new game",
    "Planet": "Planet",
    "Players": "Players",
    "Create room": "Create room",
    "You get a room code. Share it with the other players.": "You get a room code. Share it with the other players.",
    "Join a game": "Join a game",
    "Room code": "Room code",
    "Join room": "Join room",
    "Player name": "Player name",
    "No account needed for multiplayer. Other players see this name.": "No account needed for multiplayer. Other players see this name.",
    "Please enter your player name.": "Please enter your player name.",
    "Leave game": "Leave game",
    "Trade": "Trade",
    "Give": "Give",
    "Want": "Want",
    "Offer": "Offer",
    "Deposit exhausted": "Deposit exhausted",
    "The deposit on this tile is used up. The mine no longer produces.": "The deposit on this tile is used up. The mine no longer produces.",
    "Another player has already built here.": "Another player has already built here.",
    "This tile is taken. Choose a free tile or trade with the other players.": "This tile is taken. Choose a free tile or trade with the other players.",
    "This room does not exist. Check the code.": "This room does not exist. Check the code.",
    "This room is full.": "This room is full.",
    "This game has already started.": "This game has already started.",
    "You are no longer part of this room.": "You are no longer part of this room.",
    "The game server cannot be reached.": "The game server cannot be reached.",
    "At least two players are needed.": "At least two players are needed.",
    "Only the host can start the game.": "Only the host can start the game.",
    "You do not have enough of the resource you want to give.": "You do not have enough of the resource you want to give.",
    "The other player no longer has enough to give. The offer was cancelled.": "The other player no longer has enough to give. The offer was cancelled.",
    "This offer is no longer open.": "This offer is no longer open.",
    "That is your own offer.": "That is your own offer.",
    "You already have five open offers.": "You already have five open offers.",
    "Enter an amount between 1 and 99.": "Enter an amount between 1 and 99.",
    "Choose two different resources.": "Choose two different resources.",
    "That did not work. Please try again.": "That did not work. Please try again.",
    "Enter the five-character room code.": "Enter the five-character room code.",
    "The round is done. Check your stock, trade, and get ready for the next round.": "The round is done. Check your stock, trade, and get ready for the next round.",
    "Multiplayer finished": "Multiplayer finished",
    "You win the colony race!": "You win the colony race!",
    "{name} wins the colony race.": "{name} wins the colony race.",
    "{rounds} rounds on {planet} are over. The largest colony wins.": "{rounds} rounds on {planet} are over. The largest colony wins.",
    "You": "You",
    "Out": "Out",
    "Left": "Left",
    "Ready": "Ready",
    "Host": "Host",
    "Start game": "Start game",
    "Waiting for the host to start the game…": "Waiting for the host to start the game…",
    "Leave room": "Leave room",
    "Your game is running in room": "Your game is running in room",
    "Rejoin": "Rejoin",
    "Round {round} of {total}": "Round {round} of {total}",
    "Multiplayer on {planet}: round {round} of {total}.": "Multiplayer on {planet}: round {round} of {total}.",
    "Other players: {names}. Build, trade and be ready when you are done.": "Other players: {names}. Build, trade and be ready when you are done.",
    "Round {round} of {total}.": "Round {round} of {total}.",
    "You are ready for the next round.": "You are ready for the next round.",
    "Waiting for: {names}.": "Waiting for: {names}.",
    "The round is being resolved.": "The round is being resolved.",
    "{n} inhabitants": "{n} inhabitants",
    "Ready for next round": "Ready for next round",
    "Waiting for the others…": "Waiting for the others…",
    "Game finished": "Game finished",
    "Colony race": "Colony race",
    "Be the largest colony after {total} rounds. Every tile and every deposit can only be used by one player.": "Be the largest colony after {total} rounds. Every tile and every deposit can only be used by one player.",
    "Multiplayer · Round {round} of {total}": "Multiplayer · Round {round} of {total}",
    "Multiplayer · {planet}": "Multiplayer · {planet}",
    "{planet} · {count} of {max} players": "{planet} · {count} of {max} players",
    "{rounds} rounds · the largest colony wins": "{rounds} rounds · the largest colony wins",
    "No offers yet. Make an offer to the other players.": "No offers yet. Make an offer to the other players.",
    "gives": "gives",
    "Cancel offer": "Cancel offer",
    "Accept": "Accept",
    "accepted by {name}": "accepted by {name}",
    "cancelled": "cancelled",
    "failed": "failed",
    "{from} gave {to} {giveAmount} {give} for {wantAmount} {want}.": "{from} gave {to} {giveAmount} {give} for {wantAmount} {want}.",
    "Deposit {kind} at {coord} is used up.": "Deposit {kind} at {coord} is used up.",
    "{name} lost the colony.": "{name} lost the colony.",
    "{name} left the game.": "{name} left the game.",
    "{name} joined the room.": "{name} joined the room.",
    "The game has ended. {name} wins.": "The game has ended. {name} wins.",
    "Field {coord} · occupied by another player": "Field {coord} · occupied by another player",
    "Pond": "Pond",
    "Deep Well Pump": "Deep Well Pump",
    "Pond Pump": "Pond Pump",
    "Get water for the colony.": "Get water for the colony.",
    "Temperate world with a thin oxygen atmosphere. The air is too thin for liquid water: ice lies on the ground, and an Ice Extractor and a Water Plant turn it into drinking water. Wind turbines run and animals live here, so a fence must surround the colony. Balanced deposits, 5–7 craters.": "Temperate world with a thin oxygen atmosphere. The air is too thin for liquid water: ice lies on the ground, and an Ice Extractor and a Water Plant turn it into drinking water. Wind turbines run and animals live here, so a fence must surround the colony. Balanced deposits, 5–7 craters.",
    "Airless world: wind turbines are locked, only solar arrays supply power. There is no liquid water: ice lies on the ground, and an Ice Extractor and a Water Plant turn it into drinking water. No animals live here, so no fence is needed. Lots of sand and rich silicon deposits (+4 silicon).": "Airless world: wind turbines are locked, only solar arrays supply power. There is no liquid water: ice lies on the ground, and an Ice Extractor and a Water Plant turn it into drinking water. No animals live here, so no fence is needed. Lots of sand and rich silicon deposits (+4 silicon).",
    "Water on this planet comes from deep wells. Build a Deep Well Pump.": "Water on this planet comes from deep wells. Build a Deep Well Pump.",
    "On this planet water comes from ponds. Build a Pond Pump on a pond tile.": "On this planet water comes from ponds. Build a Pond Pump on a pond tile.",
    "This planet has liquid water. Build a pump instead: Deep Well Pump or Pond Pump.": "This planet has liquid water. Build a pump instead: Deep Well Pump or Pond Pump.",
    "Look for the water buildings in the Industry category.": "Look for the water buildings in the Industry category.",
    "{name} cannot be built on this planet.": "{name} cannot be built on this planet.",
    "{name} cannot cross a pond.": "{name} cannot cross a pond.",
    "Route the connection around the pond over rock, gravel or sand.": "Route the connection around the pond over rock, gravel or sand.",
    "{name} cannot be built on a pond.": "{name} cannot be built on a pond.",
    "Only a Pond Pump can stand on a pond tile. Choose a tile of rock, gravel or sand.": "Only a Pond Pump can stand on a pond tile. Choose a tile of rock, gravel or sand.",
    "Only on a pond tile, not on land.": "Only on a pond tile, not on land.",
    "by Digiseb is open source software.": "by Digiseb is open source software.",
    "GPLv3 License": "GPLv3 License",
    "GitHub repository": "GitHub repository",
    "Skip to main content": "Skip to main content",
    "Map: use the arrow keys to move the cursor. Press Enter or Space to build or select a tile. Press M or use the Go to map button to return to the map.": "Map: use the arrow keys to move the cursor. Press Enter or Space to build or select a tile. Press M or use the Go to map button to return to the map.",
    "Amount": "Amount",
    "Open the game guide": "Open the game guide",
    "Guide": "Guide",
    "Game guide": "Game guide",
    "Loading guide…": "Loading guide…",
    "The guide could not be loaded. Open the online guide instead.": "The guide could not be loaded. Open the online guide instead.",
    "Open online guide": "Open online guide",
    "Land together on one planet. Every tile and every deposit can only be used by one player. Trade resources with the others, and have the largest colony after the last round to win.": "Land together on one planet. Every tile and every deposit can only be used by one player. Trade resources with the others, and have the largest colony after the last round to win.",
    "Game mode": "Game mode",
    "Fast": "Fast",
    "Standard": "Standard",
    "Hard": "Hard",
    "Fast: many starting resources, high consumption, short game with {rounds} rounds in multiplayer.": "Fast: many starting resources, high consumption, short game with {rounds} rounds in multiplayer.",
    "Standard: medium starting resources, lower consumption, {rounds} rounds in multiplayer.": "Standard: medium starting resources, lower consumption, {rounds} rounds in multiplayer.",
    "Hard: few starting resources, low consumption, long tough game with {rounds} rounds in multiplayer.": "Hard: few starting resources, low consumption, long tough game with {rounds} rounds in multiplayer.",
    "Campaign missions keep their fixed balance. The mode applies to free play and multiplayer.": "Campaign missions keep their fixed balance. The mode applies to free play and multiplayer.",
    "Copy session link": "Copy session link",
    "Session link copied.": "Session link copied.",
    "Session link": "Session link",
    "Surface": "Surface",
    "unsuitable": "unsuitable",
    "Canvas 2D is not supported.": "Canvas 2D is not supported.",
    "Rejoin with this link after a reload or in another tab.": "Rejoin with this link after a reload or in another tab.",
    "{mode} · {rounds} rounds · the largest colony wins": "{mode} · {rounds} rounds · the largest colony wins",
    "{mode} · Round {round} of {total}": "{mode} · Round {round} of {total}",
    "Mode: {mode}. Be the largest colony after {total} rounds. Every tile and every deposit can only be used by one player.": "Mode: {mode}. Be the largest colony after {total} rounds. Every tile and every deposit can only be used by one player.",
    "Mode: {mode}.": "Mode: {mode}.",
    "Turns ice, well water or pond water into drinking water. Up to 5 runs per round.": "Turns ice, well water or pond water into drinking water. Up to 5 runs per round.",
    "Pumps liquid water up from deep underground. A Water Plant turns it into drinking water.": "Pumps liquid water up from deep underground. A Water Plant turns it into drinking water.",
    "Draws liquid water from a pond. A Water Plant turns it into drinking water.": "Draws liquid water from a pond. A Water Plant turns it into drinking water.",
    "4 ore → 6 metal · up to 5 runs": "4 ore → 6 metal · up to 5 runs",
    "Melts ore into metal. Metal is needed for almost every building. Up to 5 runs per round.": "Melts ore into metal. Metal is needed for almost every building. Up to 5 runs per round.",
    "4 silicon → 1 semiconductor · up to 5 runs": "4 silicon → 1 semiconductor · up to 5 runs",
    "Makes semiconductors for power, water and medicine. Up to 5 runs per round.": "Makes semiconductors for power, water and medicine. Up to 5 runs per round.",
    "No water source or not enough ice: this building is not producing.": "No water source or not enough ice: this building is not producing.",
    "No free capacity in a Water Plant. Build a Water Plant.": "No free capacity in a Water Plant. Build a Water Plant.",
    "On planets with no or very thin air, build an Ice Extractor and a Water Plant. On other planets, build a Deep Well Pump or a Pond Pump on a pond tile, and a Water Plant. One Water Plant processes up to five sources. All must be connected to the base.": "On planets with no or very thin air, build an Ice Extractor and a Water Plant. On other planets, build a Deep Well Pump or a Pond Pump on a pond tile, and a Water Plant. One Water Plant processes up to five sources. All must be connected to the base.",
    "Green, Earth-like world with a breathable atmosphere and a mild climate. Water is liquid: ponds cover parts of the land. A Pond Pump draws water from a pond, and a Water Plant turns it into drinking water. Wind turbines run and animals live here, so a fence must surround the colony. Fewer craters (3–6) and slightly richer deposits.": "Green, Earth-like world with a breathable atmosphere and a mild climate. Water is liquid: ponds cover parts of the land. A Pond Pump draws water from a pond, and a Water Plant turns it into drinking water. Wind turbines run and animals live here, so a fence must surround the colony. Fewer craters (3–6) and slightly richer deposits.",
    "Volcanic world with a dense, oxygen-free atmosphere. The ground is dry: a Deep Well Pump brings liquid water up from deep underground, and a Water Plant turns it into drinking water. Wind turbines run, but there are no animals and no fence is needed. Many craters (8–10), but rich ore deposits (+4 ore).": "Volcanic world with a dense, oxygen-free atmosphere. The ground is dry: a Deep Well Pump brings liquid water up from deep underground, and a Water Plant turns it into drinking water. Wind turbines run, but there are no animals and no fence is needed. Many craters (8–10), but rich ore deposits (+4 ore).",
    "Forecast: drinking water shortage. Check the water pipes and build a water source with a water plant, or a wastewater plant.": "Forecast: drinking water shortage. Check the water pipes and build a water source with a water plant, or a wastewater plant.",
    "{balance}. Check the connections and build a water source with a water plant, or a wastewater plant.": "{balance}. Check the connections and build a water source with a water plant, or a wastewater plant.",
    "+8 ore per round": "+8 ore per round",
    "+10 housing · +15 energy · +2 satisfaction": "+10 housing · +15 energy · +2 satisfaction",
    "+40 O₂ per round": "+40 O₂ per round",
    "+40 food · +3 O₂": "+40 food · +3 O₂",
    "10 water + 6 energy": "10 water + 6 energy",
    "+25 energy per round": "+25 energy per round",
    "+20 energy per round": "+20 energy per round",
    "4 water + 4 energy": "4 water + 4 energy",
    "6 energy": "6 energy",
    "4 ore per run + 6 energy": "4 ore per run + 6 energy",
    "4 silicon per run + 6 energy": "4 silicon per run + 6 energy",
    "+20 water per run · up to 5 runs": "+20 water per run · up to 5 runs",
    "input per run + 6 energy": "input per run + 6 energy",
    "+20 water per round (through a Water Plant)": "+20 water per round (through a Water Plant)",
    "Cleans 120 wastewater → 80 water": "Cleans 120 wastewater → 80 water",
    "+4 ice per round": "+4 ice per round",
    "Reach 60 residents.": "Reach 60 residents.",
    "{balance}. A greenhouse supplies +40 food per round.": "{balance}. A greenhouse supplies +40 food per round.",
    "Forecast: food shortage. A greenhouse supplies +40 food per round.": "Forecast: food shortage. A greenhouse supplies +40 food per round.",
    "Occupancy": "Occupancy",
    "Hygiene": "Hygiene",
    "Overcrowded": "Overcrowded",
    "Optimal": "Optimal",
    "ok": "ok",
    "Housing · {percent} % occupied": "Housing · {percent} % occupied",
    "Overcrowded: {excess} people without housing – hygiene {hygiene} %, more infections and dissatisfaction.": "Overcrowded: {excess} people without housing – hygiene {hygiene} %, more infections and dissatisfaction.",
    "Optimal occupancy ({percent} %) – high satisfaction and good hygiene.": "Optimal occupancy ({percent} %) – high satisfaction and good hygiene.",
    "Occupancy {percent} % – below the optimal range (80–100 %).": "Occupancy {percent} % – below the optimal range (80–100 %).",
    "Overcrowded – build a Habitat so everyone has room.": "Overcrowded – build a Habitat so everyone has room.",
    "Overcrowded housing – satisfaction and hygiene are falling!": "Overcrowded housing – satisfaction and hygiene are falling!",
    "{excess} people have no proper housing. Build habitats: overcrowding causes dissatisfaction, illness and infections.": "{excess} people have no proper housing. Build habitats: overcrowding causes dissatisfaction, illness and infections.",
    "1 building has no workers!": "1 building has no workers!",
    "{count} buildings have no workers!": "{count} buildings have no workers!",
    "Not enough adults for all jobs. {names} are idle. Build habitats so more colonists move in.": "Not enough adults for all jobs. {names} are idle. Build habitats so more colonists move in.",
    "Understaffed": "Understaffed",
    "Not enough workers: this building is not producing.": "Not enough workers: this building is not producing.",
    "Recycling Station": "Recycling Station",
    "Recycles waste and recovers metal. Keeps hygiene high.": "Recycles waste and recovers metal. Keeps hygiene high.",
    "Cleans 60 waste → 2 metal": "Cleans 60 waste → 2 metal",
    "Waste": "Waste",
    "Understaffed – facilities run at {percent} % output!": "Understaffed – facilities run at {percent} % output!",
    "{adults} adults cover {jobs} jobs. Build habitats so more colonists move in.": "{adults} adults cover {jobs} jobs. Build habitats so more colonists move in.",
    "Understaffed: running at {percent} % output.": "Understaffed: running at {percent} % output.",
    "Too much waste – hygiene is suffering!": "Too much waste – hygiene is suffering!",
    "Waste stock {after} · Build a recycling station to keep the colony clean.": "Waste stock {after} · Build a recycling station to keep the colony clean.",
    "No waste to recycle.": "No waste to recycle.",
    "Build a Recycling Station.": "Build a Recycling Station.",
    "It recycles waste, recovers metal and keeps hygiene high. Needs energy and a connection.": "It recycles waste, recovers metal and keeps hygiene high. Needs energy and a connection.",
    "Waste · {after} stock": "Waste · {after} stock",
    "Too much waste lowers hygiene: −{penalty} % hygiene, higher infection risk.": "Too much waste lowers hygiene: −{penalty} % hygiene, higher infection risk.",
    "Waste is under control – hygiene is fine.": "Waste is under control – hygiene is fine.",
    "+{m} recycled": "+{m} recycled",
    "Welcome": "Welcome",
    "Choose your language": "Choose your language",
    "New single player": "New single player",
    "Continue single player": "Continue single player",
    "Multiplayer mode": "Multiplayer mode",
    "Sign in or create an account": "Sign in or create an account",
    "An account keeps your progress and saved games on this device.": "An account keeps your progress and saved games on this device.",
    "Back": "Back",
    "Go to map": "Go to map",
    "Focus the map with the cursor": "Focus the map with the cursor",
"Read the game guide": "Read the game guide",
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);

/* ---- js/lang/de.js ---- */
/*
 * Exo-Manager – Deutsch language pack
 * Keys are the English base texts from js/lang/en.js.
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 */
(function (root) {
  'use strict';
  const i18n = root.Exo && root.Exo.i18n;
  if (!i18n) return;
  i18n.add('de', {
    "Condition": "Zustand",
    "Ruined": "Ruine",
    "Repair for {cost}": "Reparieren für {cost}",
    "Repair ruin for {cost}": "Ruine reparieren für {cost}",
    "{name} repaired.": "{name} repariert.",
    "Condition is back at 100 %. Cost: {cost}.": "Zustand ist wieder bei 100 %. Kosten: {cost}.",
    "Not enough building material for the repair.": "Nicht genug Baumaterial für die Reparatur.",
    "Missing: {parts}.": "Fehlt: {parts}.",
    "Not enough metal for the repair.": "Nicht genug Metall für die Reparatur.",
    "Maintenance": "Wartung",
    "{n} · due this round": "{n} · diese Runde fällig",
    "{n} every 2 rounds": "{n} alle 2 Runden",
    "Broken – only a ruin is left. Repair the building to use it again.": "Defekt – nur noch eine Ruine. Repariere das Gebäude, um es wieder zu nutzen.",
    "Wearing out. Repair the building to restore it.": "Verschleißt. Repariere das Gebäude, um es wieder instand zu setzen.",
    "{count} building broke down into a ruin!": "{count} Gebäude ist zur Ruine zerfallen!",
    "{count} buildings broke down into ruins!": "{count} Gebäude sind zu Ruinen zerfallen!",
    "{count} building is wearing out!": "{count} Gebäude verschleißt!",
    "{count} buildings are wearing out!": "{count} Gebäude verschleißen!",
    "No metal for maintenance: {names}. Repair the ruins in their building panel and expand the metal supply.": "Kein Metall für die Wartung: {names}. Repariere die Ruinen in der jeweiligen Gebäudeinfo und baue die Metallversorgung aus.",
    "No metal for maintenance. Repair worn buildings in their building panel and expand the metal supply.": "Kein Metall für die Wartung. Repariere verschlissene Gebäude in der jeweiligen Gebäudeinfo und baue die Metallversorgung aus.",
    "{names}: no metal for maintenance – wearing out": "{names}: kein Metall für die Wartung – Verschleiß",
    "Earth-like": "Erdähnlich",
    "breathable atmosphere": "atembare Atmosphäre",
    "Four worlds with their own deposits": "Vier Welten mit eigenen Vorkommen",
    "A building already stands on this tile and passes the connection on. Choose a free tile.": "Auf diesem Feld steht bereits ein Gebäude und reicht den Anschluss weiter. Wähle ein freies Feld.",
    "{summary} Click a free tile (not the base, a crater or a building). A building can later be built on a connection tile. Cost: {cost}.": "{summary} Klicke auf ein freies Feld (nicht Basis, Krater oder Gebäude). Ein Gebäude kann später auf ein Anschlussfeld gebaut werden. Kosten: {cost}.",
    "Not enough water: this building is not producing.": "Nicht genug Wasser: Dieses Gebäude produziert nicht.",
    "Not enough ore: this building is not producing.": "Nicht genug Erz: Dieses Gebäude produziert nicht.",
    "Not enough silicon: this building is not producing.": "Nicht genug Silizium: Dieses Gebäude produziert nicht.",
    "{n} cleaned": "{n} gereinigt",
    "No wastewater to clean.": "Kein Abwasser zu reinigen.",
    "No animals": "Keine Tiere",
    "Food, water or energy shortages drove health to 0. Check that all buildings are connected to the base, extend the fence if needed, and expand the supply.": "Nahrungs-, Wasser- oder Energiemangel haben die Gesundheit auf 0 getrieben. Prüfe, ob alle Gebäude an die Basis angeschlossen sind, erweitere bei Bedarf den Zaun und baue die Versorgung aus.",
    "Exo-Manager: a free browser base-building strategy game. Found a colony on an alien planet, build habitats and connections, keep animals out with a fence, protect your settlers and start the campaign or free play.": "Exo-Manager: kostenlose Aufbaustrategie im Browser. Gründe eine Kolonie auf einem fremden Planeten, baue Wohnhabitate und Anschlüsse, halte Tiere mit einem Zaun fern, schütze deine Bewohner und starte die Kampagne oder das freie Spiel.",
    "Attack strength {strength}. Close the fence around the base and all buildings – or connect it to the edge of the field.": "Angriffsstärke {strength}. Schließe den Zaun um Basis und alle Gebäude – oder verbinde ihn mit dem Spielfeldrand.",
    "The fence around the colony held: attack strength {strength}.": "Der Zaun um die Kolonie hat gehalten: Angriffsstärke {strength}.",
    "A fence is already on this tile.": "Auf diesem Feld steht bereits ein Zaun.",
    "Each tile can hold only one fence.": "Jedes Feld kann nur einen Zaun tragen.",
    "{summary} Click an open tile or an existing building (not the base or a crater). Each fenced tile costs {cost}.": "{summary} Klicke auf ein freies Feld oder ein bestehendes Gebäude (nicht Basis oder Krater). Jedes Zaunfeld kostet {cost}.",
    "Fence tile placed.": "Zaunfeld gesetzt.",
    "The fence is closed around the colony. Wild animals cannot get in.": "Der Zaun ist um die Kolonie geschlossen. Wilde Tiere kommen nicht hinein.",
    "The fence is not closed yet. It must surround the base and all buildings – or connect to the edge of the field.": "Der Zaun ist noch nicht geschlossen. Er muss Basis und alle Gebäude umschließen – oder am Spielfeldrand abschließen.",
    "{name} built – the fence is not closed!": "{name} gebaut – der Zaun ist nicht geschlossen!",
    "Wild animals can get in. Extend the fence so it surrounds the base and all buildings, or connect it to the edge of the field.": "Wilde Tiere können eindringen. Erweitere den Zaun, sodass er Basis und alle Gebäude umschließt, oder verbinde ihn mit dem Spielfeldrand.",
    "No animals on this planet – no fence needed.": "Keine Tiere auf diesem Planeten – kein Zaun nötig.",
    "Fence closed around the colony – attack strength {strength} cannot get in.": "Zaun um die Kolonie geschlossen – Angriffsstärke {strength} kommt nicht hinein.",
    "Fence not closed – {n} deaths threaten (attack strength {strength}).": "Zaun nicht geschlossen – {n} Todesfälle drohen (Angriffsstärke {strength}).",
    "Encloses the colony · keeps animals out": "Umschließt die Kolonie · hält Tiere fern",
    "Fences join up with fence tiles and buildings next to them. A fence that ends at the edge of the field is closed there. A closed fence around the base and all buildings keeps wild animals out. Closed habitats need no fence around each building. On planets without animals no fence is needed.": "Zäune schließen sich an benachbarte Zaunfelder und Gebäude an. Ein Zaun, der am Spielfeldrand endet, ist dort geschlossen. Ein geschlossener Zaun um Basis und alle Gebäude hält wilde Tiere fern. Geschlossene Wohnhabitate brauchen keinen Zaun um jedes einzelne Gebäude. Auf Planeten ohne Tiere wird kein Zaun gebraucht.",
    "Wild animals attack the colony on planets with an oxygen atmosphere. Fences join up like connections and with buildings. A fence that ends at the edge of the field is closed there. A closed fence around the base and all buildings keeps the animals out.": "Wilde Tiere greifen die Kolonie auf Planeten mit Sauerstoff-Atmosphäre an. Zäune schließen sich wie Anschlüsse und mit Gebäuden zusammen. Ein Zaun, der am Spielfeldrand endet, ist dort geschlossen. Ein geschlossener Zaun um Basis und alle Gebäude hält die Tiere fern.",
    "Without a connection this building does not work.": "Ohne Anschluss arbeitet dieses Gebäude nicht.",
    "Power shortage: this building runs at reduced power.": "Energiemangel: Dieses Gebäude läuft mit halber Kraft.",
    "Base camp": "Basislager",
    "Workers": "Arbeiter",
    "Workforce: {n} adults in the colony": "Arbeitskräfte: {n} Erwachsene in der Kolonie",
    "Output per round": "Erzeugung pro Runde",
    "Running costs per round": "Verbrauch pro Runde",
    "Connections": "Anschlüsse",
    "Field {coord} · {terrain}": "Feld {coord} · {terrain}",
    "Building": "Gebäude",
    "Close": "Schließen",
    "Connected": "Angeschlossen",
    "Not connected": "Nicht angeschlossen",
    "Road": "Weg",
    "Power cable": "Stromkabel",
    "Water pipe": "Wasserrohr",
    "Without a connection they do not work: {names}{more}. Pick a connection tile in the Basics category and lay tiles from the base to the building. Buildings that stand directly next to each other are connected automatically.": "Ohne Anschluss arbeiten sie nicht: {names}{more}. Wähle ein Anschlussfeld in der Kategorie Basis und lege Felder von der Basis bis zum Gebäude. Gebäude, die direkt nebeneinander stehen, sind automatisch verbunden.",
    "{balance}. Check the connections and build a solar array, a wind turbine or a habitat.": "{balance}. Prüfe die Anschlüsse und baue eine Solaranlage, ein Windrad oder ein Wohnhabitat.",
    "A connection is already on this tile.": "Auf diesem Feld liegt bereits ein Anschluss.",
    "This tile is already connected. Choose a free tile.": "Dieses Feld ist schon angeschlossen. Wähle ein freies Feld.",
    "Needs a connection to the base. Directly next to the base or next to a connected building it needs no line.": "Braucht einen Anschluss an die Basis. Direkt neben der Basis oder neben einem angeschlossenen Gebäude braucht es keine Leitung.",
    "Connection tiles: {tiles} · supplied buildings: {served}. Buildings directly next to each other are connected automatically and pass the connection on.": "Anschlussfelder: {tiles} · versorgte Gebäude: {served}. Gebäude direkt nebeneinander sind automatisch verbunden und reichen den Anschluss weiter.",
    "Connect it with tiles from the base in the Basics category, or place it directly next to the base or a connected building.": "Lege Felder von der Basis bis zum Gebäude in der Kategorie Basis, oder stelle es direkt neben die Basis oder ein angeschlossenes Gebäude.",
    "Needs a connection": "Braucht Anschluss",
    "{n} without a connection": "{n} ohne Anschluss",
    "Buildings next to each other connect automatically": "Gebäude direkt nebeneinander sind automatisch verbunden",
    "Connect a building with one click.": "Verbinde ein Gebäude mit einem Klick.",
    "Connects buildings to the base · carries path, power and water": "Verbindet Gebäude mit der Basis · führt Weg, Strom und Wasser",
    "Connects a tile to the base. Each connection tile carries path, power cable and water pipe together. Buildings that stand directly next to each other are connected automatically and pass the connection on.": "Verbindet ein Feld mit der Basis. Jedes Anschlussfeld führt Weg, Stromkabel und Wasserrohr gemeinsam. Gebäude, die direkt nebeneinander stehen, sind automatisch verbunden und reichen den Anschluss weiter.",
    "Buildings directly next to the base or to another connected building need no line. For a gap, pick \"Connection\" in the \"Basics\" category and click a tile. Each connection tile carries path, power cable and water pipe together. Buildings directly next to each other share the connection.": "Gebäude direkt neben der Basis oder neben einem angeschlossenen Gebäude brauchen keine Leitung. Für eine Lücke wähle „Anschluss“ in der Kategorie „Basis“ und klicke auf ein Feld. Jedes Anschlussfeld führt Weg, Stromkabel und Wasserrohr gemeinsam. Gebäude direkt nebeneinander teilen sich den Anschluss.",
    "Only on gravel or sand. Food only grows with water, energy and a connection to the base.": "Nur auf Geröll oder Sand. Nahrung wächst nur mit Wasser, Energie und einem Anschluss an die Basis.",
    "The clinic produces medicine and improves health. It needs water and a connection to the base.": "Die Klinik erzeugt Medikamente und verbessert die Gesundheit. Sie braucht Wasser und einen Anschluss an die Basis.",
    "Only on rock. It cleans wastewater and returns water to the supply.": "Nur auf Gestein. Sie reinigt Abwasser und führt Wasser zurück in den Kreislauf.",
    "Small colony, clear tasks. Get to know terrain, deposits and connections. Buildings next to each other connect automatically.": "Kleine Kolonie, klare Aufgaben. Lerne Gelände, Vorkommen und Anschlüsse kennen. Gebäude direkt nebeneinander sind automatisch verbunden.",
    "The colony is growing. Watch the terrain, the deposits and the connections. Buildings next to each other are connected automatically.": "Die Kolonie wächst. Achte auf Gelände, Vorkommen und Anschlüsse. Gebäude direkt nebeneinander sind automatisch verbunden.",
    "Big colony, harsh conditions. Keep connections, protection and supplies intact.": "Große Kolonie, harte Bedingungen. Halte Anschlüsse, Schutz und Versorgung intakt.",
    "{count} building is not connected!": "{count} Gebäude ist nicht angeschlossen!",
    "{count} buildings are not connected!": "{count} Gebäude sind nicht angeschlossen!",
    "It will grow up after {rounds} rounds and then start a family.": "Es wird nach {rounds} Runden erwachsen und gründet dann eine Familie.",
    "They will grow up after {rounds} rounds and then start families.": "Sie werden nach {rounds} Runden erwachsen und gründen dann Familien.",
    "colonist": "Bewohner",
    "colonists": "Bewohner",
    "medicine": "Medikament",
    "medicines": "Medikamente",
    " Food is running short too.": " Auch Nahrung fehlt.",
    " from old stockpiles.": " aus alten Beständen.",
    " In addition, 1 death from lack of oxygen.": " Zusätzlich 1 Todesfall durch Sauerstoffmangel.",
    " Water is running short too.": " Auch Wasser fehlt.",
    ", +{count} medicine": ", +{count} Medikamente",
    "\"{colony}\" · {level} · Round {round}. You can find it on the start page under \"Saved games\".": "„{colony}“ · {level} · Runde {round}. Du findest ihn auf der Startseite unter „Gespeicherte Spiele“.",
    "{adults} adults · {children} children": "{adults} Erw. · {children} Kinder",
    "{balance} · Stock: {value} energy.": "{balance} · Vorrat: {value} Energie.",
    "{balance} · Stock: {value} food.": "{balance} · Vorrat: {value} Nahrung.",
    "{balance} · Stock: {value} O₂.": "{balance} · Vorrat: {value} O₂.",
    "{balance} · Stock: {value} water.": "{balance} · Vorrat: {value} Wasser.",
    "{balance}. Build an oxygen habitat.": "{balance}. Baue ein Sauerstoff-Habitat.",
    "{balance}. Secure food, water and medical care.": "{balance}. Sichere Nahrung, Wasser und medizinische Versorgung.",
    "{connection} · Ongoing: {upkeep}": "{connection} · Laufend: {upkeep}",
    "{count} {medicine} used. The colony stays healthy.": "{count} {medicine} eingesetzt. Die Kolonie bleibt gesund.",
    "{count} children born": "{count} Kinder geboren",
    "{count} children grown up": "{count} Kinder erwachsen",
    "{count} children have grown up!": "{count} Kinder sind erwachsen geworden!",
    "{count} children were born!": "{count} Kinder wurden geboren!",
    "{count} medicine was missing. A clinic produces medicine every round.": "Es fehlten {count} Medikamente. Eine Klinik stellt jede Runde Medikamente her.",
    "{detail} Next goal: {goal}": "{detail} Nächstes Ziel: {goal}",
    "{done} of {total} missions completed": "{done} von {total} Missionen abgeschlossen",
    "{level} · Round {round} · {planet}.": "{level} · Runde {round} · {planet}.",
    "{mode} · Goal {target}": "{mode} · Ziel {target}",
    "{n} more inhabitants": "noch {n} Bewohner",
    "{name} built – but oxygen is running out!": "{name} errichtet – aber der Sauerstoff geht zur Neige!",
    "{name} built – but there is not enough food!": "{name} errichtet – aber die Nahrung reicht nicht!",
    "{name} built – but there is not enough water!": "{name} errichtet – aber das Wasser reicht nicht!",
    "{name} built – not connected yet.": "{name} errichtet – noch nicht angeschlossen.",
    "{name} built – not enough power!": "{name} errichtet – die Energie reicht nicht!",
    "{name} built.": "{name} errichtet.",
    "{name} cannot be built here.": "{name} kann hier nicht gebaut werden.",
    "{name} cannot be built in a crater.": "{name} kann nicht in einem Krater gebaut werden.",
    "{name} cannot be placed in a crater.": "{name} kann nicht in einem Krater platziert werden.",
    "{name} laid.": "{name} verlegt.",
    "{name} needs {need}.": "{name} braucht {need}.",
    "{name} selected.": "{name} ausgewählt.",
    "{pop}/{target} inhabitants": "{pop}/{target} Bewohner",
    "{reason} Round {round}.": "{reason} Runde {round}.",
    "{summary} Running: {card} ({upkeep}).": "{summary} Laufend: {card} ({upkeep}).",
    "+{metal} metal, +{chips} semiconductors": "+{metal} Metall, +{chips} Halbleiter",
    "+{n} manufactured": "+{n} gefertigt",
    "+{n} smelted": "+{n} geschmolzen",
    "+2 medicine · +3 health": "+2 Medizin · +3 Gesundheit",
    "+2 food · +2 water · +1 O₂": "+2 Nahrung · +2 Wasser · +1 O₂",
    "+2 health · better protection": "+2 Gesundheit · besserer Schutz",
    "+25 % material yield": "+25 % Materialertrag",
    "+3 silicon per round": "+3 Silizium pro Runde",
    "+50 % births · +1 satisfaction": "+50 % Geburten · +1 Zufriedenheit",
    "−50 % births · −2 satisfaction": "−50 % Geburten · −2 Zufriedenheit",
    "1 child born": "1 Kind geboren",
    "1 child grown up": "1 Kind erwachsen",
    "1 O₂ + 1 water": "1 O₂ + 1 Wasser",
    "16 × 12 tiles · {atmosphere}": "16 × 12 Felder · {atmosphere}",
    "A building already stands on this tile. Choose a free tile.": "Auf diesem Feld steht bereits ein Gebäude. Wähle ein freies Feld.",
    "A child has grown up!": "Ein Kind ist erwachsen geworden!",
    "A child was born!": "Ein Kind wurde geboren!",
    "a deposit": "ein Vorkommen",
    "A new sky, an empty planet and you right in the middle. Found your colony, bring water, air and power to the people and watch a small landing craft turn into a home.": "Ein neuer Himmel, ein leerer Planet und du mittendrin. Gründe deine Kolonie, bringe Wasser, Luft und Strom zu den Menschen und sieh zu, wie aus einer kleinen Landefähre ein Zuhause wird.",
    "a silicon deposit": "ein Siliziumvorkommen",
    "Adults": "Erwachsene",
    "Adults can now start families of their own. {balance}.": "Erwachsene können jetzt selbst Familien gründen. {balance}.",
    "Again": "Nochmal",
    "All steps done – good luck growing!": "Alle Schritte erledigt – viel Erfolg beim Wachsen!",
    "All texts were switched immediately.": "Alle Texte wurden sofort umgestellt.",
    "an ice deposit": "ein Eisvorkommen",
    "An infection wiped out the colony.": "Eine Infektion hat die Kolonie ausgelöscht.",
    "an ore deposit": "ein Erzvorkommen",
    "Automatic": "Automatisch",
    "Back to the start page (the game is saved automatically)": "Zur Startseite (Spielstand wird automatisch gesichert)",
    "Balance per round": "Bilanz pro Runde",
    "Balance: O₂ {oxygen} · Food {food} · Water {water} · Energy {energy}": "Bilanz: O₂ {oxygen} · Nahrung {food} · Wasser {water} · Energie {energy}",
    "Balanced": "Ausgewogen",
    "BASE": "BASIS",
    "Basics": "Basis",
    "Better logistics: +2 food, +2 water and +1 O₂ per round.": "Bessere Logistik: +2 Nahrung, +2 Wasser und +1 O₂ pro Runde.",
    "Birth progress": "Geburtenfortschritt",
    "Birth progress: {percent} %.": "Geburtenfortschritt: {percent} %.",
    "Both supply energy. Wind turbines only run on planets with an atmosphere. Otherwise you need solar arrays.": "Beide liefern Energie. Windräder laufen nur auf Planeten mit Atmosphäre. Sonst brauchst du Solaranlagen.",
    "Breakout": "Aufbruch",
    "Browser storage is not available or the save is incomplete.": "Der Browser-Speicher ist nicht verfügbar oder der Spielstand ist unvollständig.",
    "Build": "Bauen",
    "Build a Clinic.": "Baue eine Klinik.",
    "Build a Greenhouse.": "Baue ein Gewächshaus.",
    "Build a Habitat.": "Baue ein Wohnhabitat.",
    "Build a Safety Fence.": "Baue einen Sicherheitszaun.",
    "Build a Silicon Quarry and a Semiconductor Plant.": "Baue einen Siliziumbruch und ein Halbleiterwerk.",
    "Build a Solar Array or a Wind Turbine.": "Baue eine Solaranlage oder ein Windrad.",
    "Build a Wastewater Plant.": "Baue eine Kläranlage.",
    "Build an Ore Mine and a Smelter.": "Baue eine Erzmine und eine Schmelze.",
    "Build an Oxygen Habitat.": "Baue ein Sauerstoff-Habitat.",
    "Build bar and round controls": "Bauleiste und Rundensteuerung",
    "Build more habitats and greenhouses. Children grow up after 3 rounds and then start families.": "Baue weitere Wohnhabitate und Gewächshäuser. Kinder werden nach 3 Runden erwachsen und gründen dann Familien.",
    "Build solar arrays for power instead.": "Baue stattdessen Solaranlagen für Strom.",
    "Building categories": "Baukategorien",
    "Building costs stock · Facilities need a connection": "Bauen kostet Vorräte · Anlagen brauchen Anschluss",
    "Buildings": "Bauwerke",
    "Campaign": "Kampagne",
    "Campaign with three missions or free play": "Kampagne mit drei Missionen oder freies Spiel",
    "Canvas could not be started.": "Canvas konnte nicht gestartet werden.",
    "Category \"{name}\" opened.": "Kategorie „{name}“ geöffnet.",
    "Cheap in semiconductors, delivers slightly less power than solar.": "Braucht wenig Halbleiter, liefert etwas weniger Strom als eine Solaranlage.",
    "Child support: birth progress +50 % and +1 satisfaction per round.": "Kinderförderung: Geburtenfortschritt +50 % und +1 Zufriedenheit pro Runde.",
    "Children": "Kinder",
    "Children grow up after 3 rounds and then start families.": "Kinder werden nach 3 Runden erwachsen und gründen dann Familien.",
    "Choose a policy": "Politik wählen",
    "Choose a free tile and a known structure.": "Wähle ein freies Feld und ein bekanntes Bauwerk.",
    "Choose a planet": "Planet wählen",
    "Choose a structure.": "Wähle ein Bauwerk aus.",
    "Choose a tile inside the grid.": "Wähle ein Feld innerhalb des Rasters.",
    "Chronicle": "Chronik",
    "Cleans wastewater, returns water and lowers the infection risk.": "Reinigt Abwasser, liefert Wasser zurück und senkt das Infektionsrisiko.",
    "Clinic & Lab": "Klinik & Labor",
    "Colony": "Kolonie",
    "Colony management": "Kolonieverwaltung",
    "Colony map with 16 columns and 12 rows": "Karte der Kolonie mit 16 Spalten und 12 Reihen",
    "Colony name": "Name der Kolonie",
    "Colony simulation in your browser": "Koloniesimulation im Browser",
    "Connection": "Anschluss",
    "Continue": "Fortsetzen",
    "Cost: {cost} · {card}.": "Kosten: {cost} · {card}.",
    "covered": "gedeckt",
    "Crater": "Krater",
    "Craters are locked for all structures. Allowed here: {allowed}.": "Krater sind für alle Bauwerke gesperrt. Erlaubt sind hier: {allowed}.",
    "Craters are locked. Choose a tile of rock, gravel or sand.": "Krater sind gesperrt. Wähle ein Feld aus Gestein, Geröll oder Sand.",
    "Delete": "Löschen",
    "dense atmosphere": "dichte Atmosphäre",
    "Dense atmosphere": "Dichte Atmosphäre",
    "Deposits": "Vorkommen",
    "done": "erledigt",
    "Done": "Erledigt",
    "Drills water ice for the water plant.": "Bohrt Wassereis für das Wasserwerk.",
    "e.g. A. Vogel": "z. B. A. Vogel",
    "e.g. Nova Prime": "z. B. Nova Prime",
    "Endurance": "Beständigkeit",
    "Energy": "Energie",
    "Energy is falling.": "Energie sinkt.",
    "Energy shortage ahead": "Energiemangel steht bevor",
    "Exo-Manager – Colony Simulation & Base-Building Strategy in Your Browser": "Exo-Manager – Koloniesimulation & Aufbaustrategie im Browser",
    "Exo-Manager – Colony Simulation in Your Browser": "Exo-Manager – Koloniesimulation im Browser",
    "Exo-Manager, base building, colony simulation, browser game, strategy game, management game, free, no download": "Exo-Manager, Aufbaustrategie, Koloniesimulation, Browserspiel, Strategiespiel, Managementspiel, kostenlos, ohne Download",
    "Expansion": "Ausbau",
    "Extracts ore for the smelter.": "Fördert Erz für die Schmelze.",
    "Family": "Familie",
    "Gender Segregation": "Geschlechtertrennung",
    "Separate living areas for men and women: birth progress falls by 50 % and satisfaction drops by 2 per round.": "Getrennte Wohnbereiche für Männer und Frauen: Der Geburtenfortschritt sinkt um 50 % und die Zufriedenheit sinkt um 2 pro Runde.",
    "Field —": "Feld —",
    "Field {coord} · {name}": "Feld {coord} · {name}",
    "Field {coord} · {rest}": "Feld {coord} · {rest}",
    "Field {coord} · Base camp": "Feld {coord} · Basislager",
    "Fix shortages – without reliable supply the colony does not grow.": "Behebe Mängel – ohne zuverlässige Versorgung wächst die Kolonie nicht.",
    "Policies tell the colony what matters most next.": "Mit Politik legst du fest, was für die Kolonie als Nächstes wichtig ist.",
    "Politics": "Politik",
    "Politics: {name}.": "Politik: {name}.",
    "Follow the steps in the sidebar.": "Folge den Schritten in der Seitenleiste.",
    "Food": "Nahrung",
    "Food for adults and children. Needs water and energy.": "Nahrung für Erwachsene und Kinder. Braucht Wasser und Energie.",
    "Food is falling!": "Nahrung sinkt!",
    "Food shortage – satisfaction is falling!": "Nahrungsmangel – die Zufriedenheit sinkt!",
    "Forecast for round {round}": "Prognose für Runde {round}",
    "Forecast: oxygen falls to 0 next round. Build an oxygen habitat.": "Prognose: Sauerstoff fällt nächste Runde auf 0. Baue ein Sauerstoff-Habitat.",
    "Forecast: power shortage. Check the power cables and build a solar array or a habitat.": "Prognose: Energiemangel. Prüfe die Stromkabel und baue eine Solaranlage oder ein Wohnhabitat.",
    "Found a colony on alien planets, build habitats and networks, and start the campaign or free play.": "Gründe eine Kolonie auf fremden Planeten, baue Wohnhabitate und Netze und starte die Kampagne oder das freie Spiel.",
    "Found a new colony": "Neue Kolonie gründen",
    "Free": "Kostenlos",
    "Free Play": "Freies Spiel",
    "Free play · Sandbox": "Freies Spiel · Sandkasten",
    "Free play is always available. Campaign missions unlock one after another. After every action the game saves automatically; use “Save” to add your own save slot.": "Freies Spiel ist immer verfügbar. Kampagnen werden nacheinander freigeschaltet. Nach jeder Aktion wird automatisch gespeichert; mit „Speichern“ legst du zusätzlich einen eigenen Spielstand an.",
    "Free play started on {planet}.": "Freies Spiel auf {planet} gestartet.",
    "Free sandbox with no mission constraints. Build at your own pace; from 100 residents the goal counts as reached, but you can keep building.": "Freier Sandkasten ohne Missionszwang. Baue in deinem Tempo; ab 100 Bewohnern gilt das Ziel als erreicht, du kannst aber weiterbauen.",
    "Game saved.": "Spielstand gespeichert.",
    "gap": "Lücke",
    "Goal {target} inhabitants": "Ziel {target} Bewohner",
    "Goal reached": "Ziel erreicht",
    "Goal reached – free play continues": "Ziel erreicht – freies Spiel läuft weiter",
    "Goal: {target} inhabitants. Check the threat panel on the right first.": "Ziel: {target} Bewohner. Prüfe zuerst die Gefahrenlage rechts.",
    "Gravel": "Geröll",
    "Greenhouse": "Gewächshaus",
    "Growing the population needs health of at least 40.": "Für Nachwuchs wird Gesundheit ab 40 gebraucht.",
    "Growing the population needs satisfaction of at least 50.": "Für Nachwuchs wird Zufriedenheit ab 50 gebraucht.",
    "Guards and prevention: +2 health per round. Wild animal attacks are 2 levels weaker, infections need 1 medicine less (min. 1).": "Wachposten und Vorsorge: +2 Gesundheit pro Runde. Wildtierangriffe sind 2 Stufen schwächer, Infektionen brauchen 1 Medikament weniger (mind. 1).",
    "Habitat": "Wohnhabitat",
    "Health": "Gesundheit",
    "Health at 0 – 1 colonist died!": "Gesundheit auf 0 – 1 Bewohner ist gestorben!",
    "Health was at 0.": "Die Gesundheit war auf 0.",
    "Hide steps": "Schritte ausblenden",
    "Housing": "Wohnraum",
    "Housing is full – build a Habitat so newborns have room.": "Wohnraum voll – baue ein Wohnhabitat, damit Nachwuchs Platz hat.",
    "Housing is full ({total} / {capacity}). Build a habitat.": "Wohnraum ist voll ({total} / {capacity}). Baue ein Wohnhabitat.",
    "Housing, solar power and satisfaction. Children grow up here.": "Wohnraum, Solarstrom und Zufriedenheit. Kinder werden hier groß.",
    "How do you want to play?": "Wie möchtest du spielen?",
    "Ice": "Eis",
    "ice deposit": "Eisvorkommen",
    "Ice Extractor": "Eisextraktor",
    "Industry": "Industrie",
    "Infection · {chance}": "Infektion · {chance}",
    "Infection contained!": "Infektion eingedämmt!",
    "Infection out of control – 1 colonist died!": "Infektion außer Kontrolle – 1 Bewohner gestorben!",
    "Infection out of control – {count} colonists died!": "Infektion außer Kontrolle – {count} Bewohner gestorben!",
    "Inhabitants": "Bewohner",
    "Key resources": "Wichtige Ressourcen",
    "Landing": "Landung",
    "Language": "Sprache",
    "Language: {lang}.": "Sprache: {lang}.",
    "Level 2": "Level 2",
    "Level 3": "Level 3",
    "Locked – finish \"{name}\" first": "Gesperrt – schließe zuerst „{name}“ ab",
    "Look for a tile with the matching symbol on the map.": "Suche ein Feld mit dem passenden Symbol auf der Karte.",
    "Manager {name}": "Manager {name}",
    "Manager name": "Name des Managers",
    "Map and hints": "Karte und Hinweise",
    "Medicine": "Medizin",
    "Medicine {have} < need {need} – {n} deaths threaten": "Medizin {have} < Bedarf {need} – {n} Todesfälle drohen",
    "Medicine {have} ≥ need {need} – covered": "Medizin {have} ≥ Bedarf {need} – gedeckt",
    "Metal": "Metall",
    "Mining and manufacturing run at full tilt: +25 % ore, silicon, ice, metal and semiconductors (rounded up).": "Bergbau und Fertigung laufen auf Hochtouren: +25 % Erz, Silizium, Eis, Metall und Halbleiter (aufgerundet).",
    "Missing: {parts}. Build production facilities or wait one round.": "Es fehlen: {parts}. Baue Produktionsanlagen oder warte eine Runde.",
    "Mission \"{name}\" started.": "Mission „{name}“ gestartet.",
    "Mission {n}": "Mission {n}",
    "Mission {n} · {subtitle}": "Mission {n} · {subtitle}",
    "Mission complete": "Mission erfüllt",
    "Mission complete – {count} residents!": "Mission erfüllt – {count} Bewohner!",
    "Mission failed": "Mission gescheitert",
    "Missions": "Missionen",
    "Mood & health": "Stimmung & Gesundheit",
    "Needs {deposit}.": "Braucht {deposit}.",
    "New arrivals can be born this round. Children grow up after 3 rounds.": "Nachwuchs kann in dieser Runde geboren werden. Kinder werden nach 3 Runden erwachsen.",
    "New arrivals need health of at least 40.": "Für Nachwuchs wird Gesundheit ab 40 gebraucht.",
    "New arrivals need satisfaction of at least 50.": "Für Nachwuchs wird Zufriedenheit ab 50 gebraucht.",
    "New arrivals start once basic supply is in place (connections, water, food, O₂, protection, clinic, wastewater plant).": "Nachwuchs startet, sobald die Grundversorgung steht (Anschluss, Wasser, Nahrung, O₂, Schutz, Klinik, Kläranlage).",
    "New mission unlocked: {name}.": "Neue Mission freigeschaltet: {name}.",
    "Next goal: {title}": "Nächstes Ziel: {title}",
    "Next level": "Nächste Mission",
    "Next level: {name}": "Nächste Mission: {name}",
    "Next round": "Nächste Runde",
    "No advantages or disadvantages. The colony runs as normal.": "Keine Vor- oder Nachteile. Die Kolonie arbeitet normal.",
    "No atmosphere": "Ohne Atmosphäre",
    "no atmosphere – no wind turbines": "ohne Atmosphäre – keine Windräder",
    "No bonuses": "Keine Boni",
    "No connection needed": "Kein Anschluss nötig",
    "No connection needed.": "Kein Anschluss nötig.",
    "No manager": "Ohne Manager",
    "No round completed yet.": "Noch keine Runde abgeschlossen.",
    "No saved games yet. Your progress is saved automatically when you start.": "Noch keine gespeicherten Spiele. Beim Start wird dein Fortschritt automatisch gesichert.",
    "No upkeep": "kein Verbrauch",
    "Not enough building material for {name}.": "Nicht genug Baumaterial für {name}.",
    "Not in craters or on sand. Right next to the base it is connected automatically.": "Nicht in Kratern oder auf Sand. Direkt neben der Basis ist es automatisch angeschlossen.",
    "Ongoing: {upkeep}": "Laufend: {upkeep}",
    "Only on {terrain}, not in a crater.": "Nur auf {terrain}, nicht im Krater.",
    "Only on rock. Each colonist breathes 1 O₂ per round. If the stock hits 0, a colonist dies.": "Nur auf Gestein. Jeder Bewohner atmet 1 O₂ pro Runde. Fällt der Vorrat auf 0, stirbt ein Bewohner.",
    "Ore": "Erz",
    "ore deposit": "Erzvorkommen",
    "Ore Mine": "Erzmine",
    "overflowing": "Überlauf",
    "Oxygen": "Sauerstoff",
    "Oxygen at 0 – 1 colonist died!": "Sauerstoff auf 0 – 1 Bewohner ist gestorben!",
    "Oxygen Habitat": "Sauerstoff-Habitat",
    "Oxygen is falling!": "Sauerstoff sinkt!",
    "Oxygen was at 0.": "Der Sauerstoff war auf 0.",
    "paused": "pausiert",
    "Pick a building and click an empty tile on the map.": "Wähle ein Bauwerk aus und klicke auf ein freies Feld der Karte.",
    "Pick a building below or change your policy.": "Wähle unten ein Bauwerk aus oder ändere deine Politik.",
    "Pick a policy (e.g. Supply).": "Wähle eine Politik (z. B. Versorgung).",
    "Play again": "Nochmal spielen",
    "Please enter the colony name.": "Bitte gib den Namen der Kolonie ein.",
    "Please enter the manager name.": "Bitte gib den Namen des Managers ein.",
    "Population": "Bevölkerung",
    "Power shortage – many facilities only run at half power!": "Energiemangel – viele Anlagen laufen nur mit halber Kraft!",
    "Produces medicine and raises health. Protects against infections.": "Stellt Medikamente her und hebt die Gesundheit. Schützt vor Infektionen.",
    "protected": "geschützt",
    "Protection": "Schutz",
    "R{n}": "R{n}",
    "Raw materials": "Rohstoffe",
    "recent rounds": "letzte Runden",
    "Reliable power with no running costs.": "Zuverlässiger Strom ohne laufende Kosten.",
    "Rock": "Gestein",
    "Round": "Runde",
    "Round {round}": "Runde {round}",
    "Round {round} · {mode} · Goal: {target} inhabitants": "Runde {round} · {mode} · Ziel: {target} Bewohner",
    "Round {round} was stable.": "Runde {round} verlief stabil.",
    "Rounds": "Runden",
    "Safety": "Sicherheit",
    "Safety Fence": "Sicherheitszaun",
    "Sand": "Sand",
    "Sandbox": "Sandkasten",
    "Sandbox without mission pressure. From {target} inhabitants the goal counts as reached – you can keep building afterwards.": "Sandkasten ohne Missionszwang. Ab {target} Bewohnern gilt das Ziel als erreicht – du kannst danach weiterbauen.",
    "Satisfaction": "Zufriedenheit",
    "Save": "Speichern",
    "Save resumed: {colony}.": "Spielstand fortgesetzt: {colony}.",
    "Save the current game": "Aktuellen Spielstand speichern",
    "Saved games": "Gespeicherte Spiele",
    "Saved: {when}": "Gespeichert: {when}",
    "Saving failed.": "Speichern fehlgeschlagen.",
    "Sector 7G · Surface": "Sektor 7G · Oberfläche",
    "Selection cleared.": "Auswahl aufgehoben.",
    "Semiconductor Plant": "Halbleiterwerk",
    "Semiconductors": "Halbleiter",
    "Show all steps": "Alle Schritte",
    "Silicon": "Silizium",
    "silicon deposit": "Siliziumvorkommen",
    "Silicon Quarry": "Siliziumbruch",
    "Smelter": "Schmelze",
    "Solar Array": "Solaranlage",
    "Splits rock and produces breathable oxygen.": "Spaltet Gestein und erzeugt atembaren Sauerstoff.",
    "Start": "Starten",
    "Start a new colony to keep building.": "Starte eine neue Kolonie, um weiterzubauen.",
    "Start campaign": "Kampagne starten",
    "Start campaign · {name}": "Kampagne starten · {name}",
    "Start free play": "Freies Spiel starten",
    "Start page": "Startseite",
    "Step {n} / {total}": "Schritt {n} / {total}",
    "Stock": "Vorrat",
    "Stock {before} → {after} · Treatment plants handle {capacity} per round": "Vorrat {before} → {after} · Kläranlagen schaffen {capacity} pro Runde",
    "Stock {stock} · Need {need}": "Vorrat {stock} · Bedarf {need}",
    "Structure": "Bauwerk",
    "Supply": "Versorgung",
    "Supply capsule recovered!": "Frachtkapsel geborgen!",
    "Surface map": "Oberflächenkarte",
    "Target population": "Zielbevölkerung",
    "Target population reached after {rounds} rounds. {balance}.": "Zielbevölkerung erreicht nach {rounds} Runden. {balance}.",
    "The base stands on this tile and every network starts here. Choose another tile.": "Auf diesem Feld steht die Basis und hier beginnen alle Netze. Wähle ein anderes Feld.",
    "The campaign guides you through three missions, from landing to a thriving colony. Free play is always open – with no mission goal.": "Die Kampagne führt dich in drei Missionen von der Landung bis zur blühenden Kolonie. Das freie Spiel ist immer offen – ohne Missionsziel.",
    "The colony is lost – nobody survived.": "Die Kolonie ist verloren – niemand hat überlebt.",
    "The colony is lost.": "Die Kolonie ist verloren.",
    "The colony keeps growing. Watch housing, raw materials and protection.": "Die Kolonie wächst weiter. Achte auf Wohnraum, Rohstoffe und Schutz.",
    "The colony stands on its own!": "Die Kolonie steht auf eigenen Beinen!",
    "The landing site is occupied.": "Der Landeplatz ist belegt.",
    "The mine needs an ore deposit (orange chunks). The smelter turns ore into metal.": "Die Erzmine braucht ein Erzvorkommen (orangefarbene Brocken). Die Schmelze macht daraus Metall.",
    "The mission has already ended.": "Die Mission ist bereits beendet.",
    "The oxygen ran out. Without Oxygen Habitats and enough energy, colonists die one after another.": "Der Sauerstoff ist ausgegangen. Ohne Sauerstoff-Habitate und genug Energie stirbt ein Bewohner nach dem anderen.",
    "The quarry needs a silicon deposit (bright crystals). Semiconductors are used in many facilities.": "Der Siliziumbruch braucht ein Siliziumvorkommen (helle Kristalle). Halbleiter stecken in vielen Anlagen.",
    "The supplies and health were used up.": "Die Vorräte und die Gesundheit waren aufgebraucht.",
    "There is no {need} on this tile.": "Hier fehlt {need}.",
    "There is only {found} here.": "Hier gibt es nur {found}.",
    "thin atmosphere": "dünne Atmosphäre",
    "Thin atmosphere": "Dünne Atmosphäre",
    "This mission is still locked. Finish \"{name}\" first.": "Diese Mission ist noch gesperrt. Schließe zuerst „{name}“ ab.",
    "This planet has no atmosphere – wind turbines are locked.": "Dieser Planet hat keine Atmosphäre – Windräder sind gesperrt.",
    "This planet has no atmosphere. ": "Dieser Planet hat keine Atmosphäre. ",
    "This save cannot be loaded.": "Dieser Spielstand kann nicht geladen werden.",
    "This structure cannot be built here.": "Dieses Bauwerk kann hier nicht gebaut werden.",
    "This tile is {terrain}. Allowed: {allowed}.": "Dieses Feld ist {terrain}. Erlaubt sind: {allowed}.",
    "This tile is occupied.": "Dieses Feld ist belegt.",
    "This tile is outside the map.": "Dieses Feld liegt außerhalb der Karte.",
    "Threats": "Gefahrenlage",
    "To start page": "Zur Startseite",
    "To the tutorial": "Zum Tutorial",
    "Tutorial": "Tutorial",
    "Tutorial completed": "Tutorial abgeschlossen",
    "Tutorial mastered!": "Tutorial geschafft!",
    "under control": "im Griff",
    "Unnamed colony": "Unbenannte Kolonie",
    "Wastewater": "Abwasser",
    "Wastewater · {chance} extra risk": "Abwasser · {chance} Zusatzrisiko",
    "Wastewater Plant": "Kläranlage",
    "watch": "beobachten",
    "Water": "Wasser",
    "Water is falling!": "Wasser sinkt!",
    "Water Plant": "Wasserwerk",
    "Water shortage – satisfaction is falling!": "Wassermangel – die Zufriedenheit sinkt!",
    "Welcome to the tutorial \"{name}\".": "Willkommen im Tutorial „{name}“.",
    "Where are you headed?": "Wohin verschlägt es dich?",
    "Who is reporting for duty?": "Wer meldet sich zum Dienst?",
    "Wild animal attack repelled!": "Wildtierangriff abgewehrt!",
    "Wild animals · {chance}": "Wildtiere · {chance}",
    "Wild animals attack – 1 colonist killed!": "Wildtiere greifen an – 1 Bewohner getötet!",
    "Wild animals attack – {count} colonists killed!": "Wildtiere greifen an – {count} Bewohner getötet!",
    "Wild animals or an infection overran the colony. Fences, clinics and wastewater plants keep the inhabitants alive.": "Wilde Tiere oder eine Infektion haben die Kolonie überrannt. Zäune, Kliniken und Kläranlagen halten die Bewohner am Leben.",
    "Wild animals overran the defenceless colony.": "Wilde Tiere haben die wehrlose Kolonie überrannt.",
    "Wind Turbine": "Windrad",
    "Wind turbines need an atmosphere.": "Windräder brauchen Atmosphäre.",
    "Yields silicon for the semiconductor plant.": "Gewinnt Silizium für das Halbleiterwerk.",
    "You reached the target population of {target} inhabitants after {rounds} rounds. The colony has grown and is protected.": "Du hast die Zielbevölkerung von {target} Bewohnern erreicht – nach {rounds} Runden. Die Kolonie ist gewachsen und geschützt.",
    "You reached the target population of {target} inhabitants in {rounds} rounds. Very efficient!": "Du hast die Zielbevölkerung von {target} Bewohnern in {rounds} Runden erreicht. Sehr effizient!",
    "your policy": "deine Politik",
    "Your planet. Your colony. Your decisions. Build a colony on alien worlds – right in your browser, no download.": "Dein Planet. Deine Kolonie. Deine Entscheidungen. Baue eine Kolonie auf fremden Welten auf – direkt im Browser, ohne Download.",
    "Welcome to Exo-Manager": "Willkommen bei Exo-Manager",
    "New player? Create an account. Already have a code? Sign in.": "Neuer Spieler? Leg ein Konto an. Schon einen Code? Melde dich an.",
    "New player": "Neuer Spieler",
    "Returning player": "Bestehender Spieler",
    "Username": "Benutzername",
    "Code (password)": "Code (Passwort)",
    "Create account": "Konto anlegen",
    "Sign in": "Anmelden",
    "Log out": "Abmelden",
    "Signed in as {name}": "Angemeldet als {name}",
    "Choose a username. You will get a code that works as your password.": "Wähle einen Benutzernamen. Du bekommst dann einen Code, der als Passwort gilt.",
    "Your personal code": "Dein persönlicher Code",
    "Copy": "Kopieren",
    "Copied!": "Kopiert!",
    "This code is your password. Write it down now – it is shown only once.": "Dieser Code ist dein Passwort. Schreib ihn jetzt auf – er wird nur einmal angezeigt.",
    "Code saved – continue": "Code notiert – weiter",
    "Please enter a username.": "Bitte gib einen Benutzernamen ein.",
    "The username must be 3 to 20 characters long. Letters, digits, '.', '_' and '-' are allowed.": "Der Benutzername muss 3 bis 20 Zeichen lang sein. Erlaubt sind Buchstaben, Ziffern, '.', '_' und '-'.",
    "This username is already taken. Sign in with your code or choose another name.": "Dieser Benutzername ist schon vergeben. Melde dich mit deinem Code an oder wähle einen anderen Namen.",
    "Unknown username. Check the name or create a new account.": "Benutzername unbekannt. Prüfe den Namen oder lege ein neues Konto an.",
    "Wrong code. Check your code and try again.": "Falscher Code. Prüfe deinen Code und versuche es noch einmal.",
    "Your account could not be created. Browser storage is not available.": "Dein Konto konnte nicht angelegt werden. Der Browser-Speicher ist nicht verfügbar.",
    "Multiplayer": "Multiplayer",
    "2–4 players on one planet": "2–4 Spieler auf einem Planeten",
    "Land together on one planet. Every tile and every deposit can only be used by one player. Trade resources with the others, and have the largest colony after 12 rounds to win.": "Landet gemeinsam auf einem Planeten. Jedes Feld und jedes Vorkommen gehört nur einem Spieler. Handelt mit den anderen und habt nach 12 Runden die größte Kolonie.",
    "Multiplayer needs the game server. Start it with \"node server.js\" and open the game through the server address.": "Multiplayer braucht den Spielserver. Starte ihn mit \"node server.js\" und öffne das Spiel über die Serveradresse.",
    "Create a new game": "Neues Spiel anlegen",
    "Planet": "Planet",
    "Players": "Spieler",
    "Create room": "Raum anlegen",
    "You get a room code. Share it with the other players.": "Du bekommst einen Raumcode. Teile ihn mit den anderen Spielern.",
    "Join a game": "Spiel beitreten",
    "Room code": "Raumcode",
    "Join room": "Raum beitreten",
    "Player name": "Spielername",
    "No account needed for multiplayer. Other players see this name.": "Für den Multiplayer brauchst du kein Konto. Andere Spieler sehen diesen Namen.",
    "Please enter your player name.": "Bitte gib deinen Spielernamen ein.",
    "Leave game": "Spiel verlassen",
    "Trade": "Handel",
    "Give": "Geben",
    "Want": "Wollen",
    "Offer": "Anbieten",
    "Deposit exhausted": "Vorkommen erschöpft",
    "The deposit on this tile is used up. The mine no longer produces.": "Das Vorkommen auf diesem Feld ist aufgebraucht. Die Mine fördert nichts mehr.",
    "Another player has already built here.": "Hier hat schon ein anderer Spieler gebaut.",
    "This tile is taken. Choose a free tile or trade with the other players.": "Dieses Feld ist belegt. Wähle ein freies Feld oder handle mit den anderen Spielern.",
    "This room does not exist. Check the code.": "Diesen Raum gibt es nicht. Prüfe den Code.",
    "This room is full.": "Dieser Raum ist voll.",
    "This game has already started.": "Dieses Spiel hat schon begonnen.",
    "You are no longer part of this room.": "Du bist nicht mehr in diesem Raum.",
    "The game server cannot be reached.": "Der Spielserver ist nicht erreichbar.",
    "At least two players are needed.": "Es werden mindestens zwei Spieler gebraucht.",
    "Only the host can start the game.": "Nur der Gastgeber kann das Spiel starten.",
    "You do not have enough of the resource you want to give.": "Du hast nicht genug von der Ressource, die du geben willst.",
    "The other player no longer has enough to give. The offer was cancelled.": "Der andere Spieler hat nicht mehr genug zum Geben. Das Angebot wurde zurückgezogen.",
    "This offer is no longer open.": "Dieses Angebot ist nicht mehr offen.",
    "That is your own offer.": "Das ist dein eigenes Angebot.",
    "You already have five open offers.": "Du hast schon fünf offene Angebote.",
    "Enter an amount between 1 and 99.": "Gib eine Menge zwischen 1 und 99 ein.",
    "Choose two different resources.": "Wähle zwei verschiedene Rohstoffe.",
    "That did not work. Please try again.": "Das hat nicht geklappt. Bitte versuche es noch einmal.",
    "Enter the five-character room code.": "Gib den fünfstelligen Raumcode ein.",
    "The round is done. Check your stock, trade, and get ready for the next round.": "Die Runde ist beendet. Prüfe deinen Vorrat, handle und mach dich für die nächste Runde bereit.",
    "Multiplayer finished": "Multiplayer beendet",
    "You win the colony race!": "Du gewinnst das Kolonie-Rennen!",
    "{name} wins the colony race.": "{name} gewinnt das Kolonie-Rennen.",
    "{rounds} rounds on {planet} are over. The largest colony wins.": "{rounds} Runden auf {planet} sind vorbei. Die größte Kolonie gewinnt.",
    "You": "Du",
    "Out": "Ausgeschieden",
    "Left": "Verlassen",
    "Ready": "Bereit",
    "Host": "Gastgeber",
    "Start game": "Spiel starten",
    "Waiting for the host to start the game…": "Warte darauf, dass der Gastgeber das Spiel startet…",
    "Leave room": "Raum verlassen",
    "Your game is running in room": "Dein Spiel läuft im Raum",
    "Rejoin": "Weiterspielen",
    "Round {round} of {total}": "Runde {round} von {total}",
    "Multiplayer on {planet}: round {round} of {total}.": "Multiplayer auf {planet}: Runde {round} von {total}.",
    "Other players: {names}. Build, trade and be ready when you are done.": "Mitspieler: {names}. Baue, handle und sei bereit, wenn du fertig bist.",
    "Round {round} of {total}.": "Runde {round} von {total}.",
    "You are ready for the next round.": "Du bist bereit für die nächste Runde.",
    "Waiting for: {names}.": "Warte auf: {names}.",
    "The round is being resolved.": "Die Runde wird abgerechnet.",
    "{n} inhabitants": "{n} Bewohner",
    "Ready for next round": "Bereit für die nächste Runde",
    "Waiting for the others…": "Warte auf die anderen…",
    "Game finished": "Spiel beendet",
    "Colony race": "Kolonie-Rennen",
    "Be the largest colony after {total} rounds. Every tile and every deposit can only be used by one player.": "Sei nach {total} Runden die größte Kolonie. Jedes Feld und jedes Vorkommen kann nur ein Spieler nutzen.",
    "Multiplayer · Round {round} of {total}": "Multiplayer · Runde {round} von {total}",
    "Multiplayer · {planet}": "Multiplayer · {planet}",
    "{planet} · {count} of {max} players": "{planet} · {count} von {max} Spielern",
    "{rounds} rounds · the largest colony wins": "{rounds} Runden · die größte Kolonie gewinnt",
    "No offers yet. Make an offer to the other players.": "Noch keine Angebote. Mach den anderen Spielern ein Angebot.",
    "gives": "gibt",
    "Cancel offer": "Angebot zurückziehen",
    "Accept": "Annehmen",
    "accepted by {name}": "angenommen von {name}",
    "cancelled": "zurückgezogen",
    "failed": "fehlgeschlagen",
    "{from} gave {to} {giveAmount} {give} for {wantAmount} {want}.": "{from} gab {to} {giveAmount} {give} für {wantAmount} {want}.",
    "Deposit {kind} at {coord} is used up.": "{kind} bei {coord} ist aufgebraucht.",
    "{name} lost the colony.": "{name} hat die Kolonie verloren.",
    "{name} left the game.": "{name} hat das Spiel verlassen.",
    "{name} joined the room.": "{name} ist dem Raum beigetreten.",
    "The game has ended. {name} wins.": "Das Spiel ist beendet. {name} gewinnt.",
    "Field {coord} · occupied by another player": "Feld {coord} · von einem anderen Spieler belegt",
    "Pond": "Teich",
    "Deep Well Pump": "Tiefbrunnenpumpe",
    "Pond Pump": "Teichpumpe",
    "Get water for the colony.": "Sorge für Wasser in der Kolonie.",
    "Temperate world with a thin oxygen atmosphere. The air is too thin for liquid water: ice lies on the ground, and an Ice Extractor and a Water Plant turn it into drinking water. Wind turbines run and animals live here, so a fence must surround the colony. Balanced deposits, 5–7 craters.": "Gemäßigte Welt mit dünner Sauerstoffatmosphäre. Die Luft ist zu dünn für flüssiges Wasser: Eis liegt auf dem Boden, und ein Eisextraktor und ein Wasserwerk machen daraus Trinkwasser. Windräder laufen und Tiere leben hier, deshalb muss ein Zaun die Kolonie umgeben. Ausgewogene Vorkommen, 5–7 Krater.",
    "Airless world: wind turbines are locked, only solar arrays supply power. There is no liquid water: ice lies on the ground, and an Ice Extractor and a Water Plant turn it into drinking water. No animals live here, so no fence is needed. Lots of sand and rich silicon deposits (+4 silicon).": "Luftlose Welt: Windräder sind gesperrt, nur Solaranlagen liefern Strom. Es gibt kein flüssiges Wasser: Eis liegt auf dem Boden, und ein Eisextraktor und ein Wasserwerk machen daraus Trinkwasser. Hier leben keine Tiere, ein Zaun ist also nicht nötig. Viel Sand und reiche Siliziumvorkommen (+4 Silizium).",
    "Water on this planet comes from deep wells. Build a Deep Well Pump.": "Wasser kommt auf diesem Planeten aus tiefen Brunnen. Baue eine Tiefbrunnenpumpe.",
    "On this planet water comes from ponds. Build a Pond Pump on a pond tile.": "Auf diesem Planeten kommt das Wasser aus Teichen. Baue eine Teichpumpe auf einem Teichfeld.",
    "This planet has liquid water. Build a pump instead: Deep Well Pump or Pond Pump.": "Auf diesem Planeten ist das Wasser flüssig. Baue stattdessen eine Pumpe: Tiefbrunnenpumpe oder Teichpumpe.",
    "Look for the water buildings in the Industry category.": "Die Gebäude für Wasser findest du in der Kategorie Industrie.",
    "{name} cannot be built on this planet.": "{name} kann auf diesem Planeten nicht gebaut werden.",
    "{name} cannot cross a pond.": "{name} kann keinen Teich überqueren.",
    "Route the connection around the pond over rock, gravel or sand.": "Lege den Anschluss um den Teich herum über Gestein, Geröll oder Sand.",
    "{name} cannot be built on a pond.": "{name} kann nicht auf einem Teich gebaut werden.",
    "Only a Pond Pump can stand on a pond tile. Choose a tile of rock, gravel or sand.": "Nur eine Teichpumpe darf auf einem Teichfeld stehen. Wähle ein Feld aus Gestein, Geröll oder Sand.",
    "Only on a pond tile, not on land.": "Nur auf einem Teichfeld, nicht auf dem Land.",
    "by Digiseb is open source software.": "von Digiseb ist Open-Source-Software.",
    "GPLv3 License": "GPLv3-Lizenz",
    "GitHub repository": "GitHub-Repository",
    "Skip to main content": "Zum Hauptinhalt springen",
    "Map: use the arrow keys to move the cursor. Press Enter or Space to build or select a tile. Press M or use the Go to map button to return to the map.": "Karte: Mit den Pfeiltasten bewegst du den Cursor. Mit Eingabe oder Leertaste baust du auf einem Feld oder wählst es aus. Mit M oder dem Knopf „Zur Karte“ kehrst du zur Karte zurück.",
    "Amount": "Menge",
    "Open the game guide": "Spielanleitung öffnen",
    "Guide": "Anleitung",
    "Game guide": "Spielanleitung",
    "Loading guide…": "Anleitung wird geladen…",
    "The guide could not be loaded. Open the online guide instead.": "Die Anleitung konnte nicht geladen werden. Öffne stattdessen die Online-Anleitung.",
    "Open online guide": "Online-Anleitung öffnen",
    "Land together on one planet. Every tile and every deposit can only be used by one player. Trade resources with the others, and have the largest colony after the last round to win.": "Landet gemeinsam auf einem Planeten. Jedes Feld und jedes Vorkommen kann nur ein Spieler nutzen. Handelt mit den anderen um Rohstoffe und habt nach der letzten Runde die größte Kolonie, um zu gewinnen.",
    "Game mode": "Spielmodus",
    "Fast": "Schnell",
    "Standard": "Standard",
    "Hard": "Schwer",
    "Fast: many starting resources, high consumption, short game with {rounds} rounds in multiplayer.": "Schnell: viele Startvorräte, hoher Verbrauch, kurzes Spiel mit {rounds} Runden im Multiplayer.",
    "Standard: medium starting resources, lower consumption, {rounds} rounds in multiplayer.": "Standard: mittlere Startvorräte, geringerer Verbrauch, {rounds} Runden im Multiplayer.",
    "Hard: few starting resources, low consumption, long tough game with {rounds} rounds in multiplayer.": "Schwer: wenige Startvorräte, geringer Verbrauch, langes, hartes Spiel mit {rounds} Runden im Multiplayer.",
    "Campaign missions keep their fixed balance. The mode applies to free play and multiplayer.": "Kampagnenmissionen behalten ihre feste Balance. Der Modus gilt für freies Spiel und Multiplayer.",
    "Copy session link": "Sitzungslink kopieren",
    "Session link copied.": "Sitzungslink kopiert.",
    "Session link": "Sitzungslink",
    "Surface": "Oberfläche",
    "unsuitable": "unpassend",
    "Canvas 2D is not supported.": "Canvas 2D wird nicht unterstützt.",
    "Rejoin with this link after a reload or in another tab.": "Mit diesem Link nach dem Neuladen oder in einem anderen Tab wieder beitreten.",
    "{mode} · {rounds} rounds · the largest colony wins": "{mode} · {rounds} Runden · die größte Kolonie gewinnt",
    "{mode} · Round {round} of {total}": "{mode} · Runde {round} von {total}",
    "Mode: {mode}. Be the largest colony after {total} rounds. Every tile and every deposit can only be used by one player.": "Modus: {mode}. Habt nach {total} Runden die größte Kolonie. Jedes Feld und jedes Vorkommen kann nur ein Spieler nutzen.",
    "Mode: {mode}.": "Modus: {mode}.",
    "Turns ice, well water or pond water into drinking water. Up to 5 runs per round.": "Macht aus Eis, Brunnenwasser oder Teichwasser Trinkwasser. Bis zu 5 Durchläufe pro Runde.",
    "Pumps liquid water up from deep underground. A Water Plant turns it into drinking water.": "Pumpt flüssiges Wasser aus der Tiefe nach oben. Ein Wasserwerk macht daraus Trinkwasser.",
    "Draws liquid water from a pond. A Water Plant turns it into drinking water.": "Fördert flüssiges Wasser aus einem Teich. Ein Wasserwerk macht daraus Trinkwasser.",
    "4 ore → 6 metal · up to 5 runs": "4 Erz → 6 Metall · bis zu 5 Durchläufe",
    "Melts ore into metal. Metal is needed for almost every building. Up to 5 runs per round.": "Schmilzt Erz zu Metall. Metall wird für fast jedes Gebäude gebraucht. Bis zu 5 Durchläufe pro Runde.",
    "4 silicon → 1 semiconductor · up to 5 runs": "4 Silizium → 1 Halbleiter · bis zu 5 Durchläufe",
    "Makes semiconductors for power, water and medicine. Up to 5 runs per round.": "Stellt Halbleiter für Strom, Wasser und Medizin her. Bis zu 5 Durchläufe pro Runde.",
    "No water source or not enough ice: this building is not producing.": "Keine Wasserquelle oder zu wenig Eis: Dieses Gebäude produziert nicht.",
    "No free capacity in a Water Plant. Build a Water Plant.": "Kein freier Platz in einem Wasserwerk. Baue ein Wasserwerk.",
    "On planets with no or very thin air, build an Ice Extractor and a Water Plant. On other planets, build a Deep Well Pump or a Pond Pump on a pond tile, and a Water Plant. One Water Plant processes up to five sources. All must be connected to the base.": "Auf Planeten ohne oder mit sehr dünner Luft baust du einen Eisextraktor und ein Wasserwerk. Auf anderen Planeten baust du eine Tiefbrunnenpumpe oder eine Teichpumpe auf einem Teichfeld und ein Wasserwerk. Ein Wasserwerk verarbeitet bis zu fünf Quellen. Alle müssen an die Basis angeschlossen sein.",
    "Green, Earth-like world with a breathable atmosphere and a mild climate. Water is liquid: ponds cover parts of the land. A Pond Pump draws water from a pond, and a Water Plant turns it into drinking water. Wind turbines run and animals live here, so a fence must surround the colony. Fewer craters (3–6) and slightly richer deposits.": "Grüne, erdähnliche Welt mit atembarer Atmosphäre und mildem Klima. Wasser ist flüssig: Teiche bedecken Teile des Landes. Eine Teichpumpe fördert Wasser aus einem Teich, und ein Wasserwerk macht daraus Trinkwasser. Windräder laufen und Tiere leben hier, deshalb muss ein Zaun die Kolonie umgeben. Weniger Krater (3–6) und etwas reichere Vorkommen.",
    "Volcanic world with a dense, oxygen-free atmosphere. The ground is dry: a Deep Well Pump brings liquid water up from deep underground, and a Water Plant turns it into drinking water. Wind turbines run, but there are no animals and no fence is needed. Many craters (8–10), but rich ore deposits (+4 ore).": "Vulkanwelt mit dichter, sauerstofffreier Atmosphäre. Der Boden ist trocken: Eine Tiefbrunnenpumpe holt flüssiges Wasser aus der Tiefe herauf, und ein Wasserwerk macht daraus Trinkwasser. Windräder laufen, aber es gibt keine Tiere und kein Zaun ist nötig. Viele Krater (8–10), aber reiche Erzvorkommen (+4 Erz).",
    "Forecast: drinking water shortage. Check the water pipes and build a water source with a water plant, or a wastewater plant.": "Prognose: Trinkwassermangel. Prüfe die Wasserrohre und baue eine Wasserquelle mit einem Wasserwerk oder eine Kläranlage.",
    "{balance}. Check the connections and build a water source with a water plant, or a wastewater plant.": "{balance}. Prüfe die Anschlüsse und baue eine Wasserquelle mit einem Wasserwerk oder eine Kläranlage.",
    "+8 ore per round": "+8 Erz pro Runde",
    "+10 housing · +15 energy · +2 satisfaction": "+10 Wohnraum · +15 Energie · +2 Zufriedenheit",
    "+40 O₂ per round": "+40 O₂ pro Runde",
    "+40 food · +3 O₂": "+40 Nahrung · +3 O₂",
    "10 water + 6 energy": "10 Wasser + 6 Energie",
    "+25 energy per round": "+25 Energie pro Runde",
    "+20 energy per round": "+20 Energie pro Runde",
    "4 water + 4 energy": "4 Wasser + 4 Energie",
    "6 energy": "6 Energie",
    "4 ore per run + 6 energy": "4 Erz pro Durchlauf + 6 Energie",
    "4 silicon per run + 6 energy": "4 Silizium pro Durchlauf + 6 Energie",
    "+20 water per run · up to 5 runs": "+20 Wasser pro Durchlauf · bis zu 5 Durchläufe",
    "input per run + 6 energy": "Rohstoff pro Durchlauf + 6 Energie",
    "+20 water per round (through a Water Plant)": "+20 Wasser pro Runde (über ein Wasserwerk)",
    "Cleans 120 wastewater → 80 water": "Reinigt 120 Abwasser → 80 Wasser",
    "+4 ice per round": "+4 Eis pro Runde",
    "Reach 60 residents.": "Erreiche 60 Bewohner.",
    "{balance}. A greenhouse supplies +40 food per round.": "{balance}. Ein Gewächshaus liefert +40 Nahrung pro Runde.",
    "Forecast: food shortage. A greenhouse supplies +40 food per round.": "Prognose: Nahrungsmangel. Ein Gewächshaus liefert +40 Nahrung pro Runde.",
    "Occupancy": "Belegung",
    "Hygiene": "Hygiene",
    "Overcrowded": "Überbelegt",
    "Optimal": "Optimal",
    "ok": "in Ordnung",
    "Housing · {percent} % occupied": "Wohnraum · {percent} % belegt",
    "Overcrowded: {excess} people without housing – hygiene {hygiene} %, more infections and dissatisfaction.": "Überbelegt: {excess} Menschen ohne Wohnraum – Hygiene {hygiene} %, mehr Infektionen und Unzufriedenheit.",
    "Optimal occupancy ({percent} %) – high satisfaction and good hygiene.": "Optimale Belegung ({percent} %) – hohe Zufriedenheit und gute Hygiene.",
    "Occupancy {percent} % – below the optimal range (80–100 %).": "Belegung {percent} % – unter dem optimalen Bereich (80–100 %).",
    "Overcrowded – build a Habitat so everyone has room.": "Überbelegt – baue ein Wohnhabitat, damit alle Platz haben.",
    "Overcrowded housing – satisfaction and hygiene are falling!": "Überbelegter Wohnraum – Zufriedenheit und Hygiene sinken!",
    "{excess} people have no proper housing. Build habitats: overcrowding causes dissatisfaction, illness and infections.": "{excess} Menschen haben keinen richtigen Wohnraum. Baue Wohnhabitate: Überbelegung führt zu Unzufriedenheit, Krankheiten und Infektionen.",
    "1 building has no workers!": "1 Gebäude hat keine Arbeitskräfte!",
    "{count} buildings have no workers!": "{count} Gebäude haben keine Arbeitskräfte!",
    "Not enough adults for all jobs. {names} are idle. Build habitats so more colonists move in.": "Nicht genug Erwachsene für alle Arbeiten. {names} stehen still. Baue Wohnhabitate, damit mehr Bewohner einziehen.",
    "Understaffed": "Unterbesetzt",
    "Not enough workers: this building is not producing.": "Nicht genug Arbeitskräfte: Dieses Gebäude produziert nicht.",
    "Recycling Station": "Recycling-Station",
    "Recycles waste and recovers metal. Keeps hygiene high.": "Verwertet Müll und gewinnt Metall zurück. Hält die Hygiene hoch.",
    "Cleans 60 waste → 2 metal": "Reinigt 60 Müll → 2 Metall",
    "Waste": "Müll",
    "Understaffed – facilities run at {percent} % output!": "Unterbesetzt – Anlagen arbeiten mit {percent} % Leistung!",
    "{adults} adults cover {jobs} jobs. Build habitats so more colonists move in.": "{adults} Erwachsene decken {jobs} Arbeitsplätze ab. Baue Wohnhabitate, damit mehr Bewohner einziehen.",
    "Understaffed: running at {percent} % output.": "Unterbesetzt: arbeitet mit {percent} % Leistung.",
    "Too much waste – hygiene is suffering!": "Zu viel Müll – die Hygiene leidet!",
    "Waste stock {after} · Build a recycling station to keep the colony clean.": "Müllvorrat {after} · Baue eine Recycling-Station, um die Kolonie sauber zu halten.",
    "No waste to recycle.": "Kein Müll zum Recyceln.",
    "Build a Recycling Station.": "Baue eine Recycling-Station.",
    "It recycles waste, recovers metal and keeps hygiene high. Needs energy and a connection.": "Sie verwertet Müll, gewinnt Metall zurück und hält die Hygiene hoch. Braucht Energie und Anschluss.",
    "Waste · {after} stock": "Müll · Vorrat {after}",
    "Too much waste lowers hygiene: −{penalty} % hygiene, higher infection risk.": "Zu viel Müll senkt die Hygiene: −{penalty} % Hygiene, höheres Infektionsrisiko.",
    "Waste is under control – hygiene is fine.": "Müll ist unter Kontrolle – die Hygiene stimmt.",
    "+{m} recycled": "+{m} recycelt",
    "Welcome": "Willkommen",
    "Choose your language": "Wähle deine Sprache",
    "New single player": "Neues Einzelspiel",
    "Continue single player": "Einzelspiel weiterspielen",
    "Multiplayer mode": "Multiplayer-Modus",
    "Sign in or create an account": "Anmelden oder Konto anlegen",
    "An account keeps your progress and saved games on this device.": "Ein Konto speichert deinen Fortschritt und deine Spielstände auf diesem Gerät.",
    "Back": "Zurück",
    "Go to map": "Zur Karte",
    "Focus the map with the cursor": "Die Karte mit dem Cursor fokussieren",
"Read the game guide": "Spielanleitung lesen",
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);

/* ---- js/lang/fr.js ---- */
/*
 * Exo-Manager – Pack de langue français
 * Keys are the English base texts from js/lang/en.js.
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 */
(function (root) {
  'use strict';
  const i18n = root.Exo && root.Exo.i18n;
  if (!i18n) return;
  i18n.add('fr', {
    "Condition": "État",
    "Ruined": "En ruine",
    "Repair for {cost}": "Réparer pour {cost}",
    "Repair ruin for {cost}": "Réparer la ruine pour {cost}",
    "{name} repaired.": "{name} réparé.",
    "Condition is back at 100 %. Cost: {cost}.": "État revenu à 100 %. Coût : {cost}.",
    "Not enough building material for the repair.": "Pas assez de matériaux pour la réparation.",
    "Missing: {parts}.": "Manque : {parts}.",
    "Not enough metal for the repair.": "Pas assez de métal pour la réparation.",
    "Maintenance": "Entretien",
    "{n} · due this round": "{n} · à payer ce tour",
    "{n} every 2 rounds": "{n} tous les 2 tours",
    "Broken – only a ruin is left. Repair the building to use it again.": "Détruit – il ne reste qu'une ruine. Répare le bâtiment pour l'utiliser à nouveau.",
    "Wearing out. Repair the building to restore it.": "S'use. Répare le bâtiment pour le remettre en état.",
    "{count} building broke down into a ruin!": "{count} bâtiment est tombé en ruine !",
    "{count} buildings broke down into ruins!": "{count} bâtiments sont tombés en ruine !",
    "{count} building is wearing out!": "{count} bâtiment s'use !",
    "{count} buildings are wearing out!": "{count} bâtiments s'usent !",
    "No metal for maintenance: {names}. Repair the ruins in their building panel and expand the metal supply.": "Pas de métal pour l'entretien : {names}. Répare les ruines dans leur fiche de bâtiment et développe la production de métal.",
    "No metal for maintenance. Repair worn buildings in their building panel and expand the metal supply.": "Pas de métal pour l'entretien. Répare les bâtiments usés dans leur fiche et développe la production de métal.",
    "{names}: no metal for maintenance – wearing out": "{names} : pas de métal pour l'entretien – usure",
    "Earth-like": "Semblable à la Terre",
    "breathable atmosphere": "atmosphère respirable",
    "Four worlds with their own deposits": "Quatre mondes avec leurs propres gisements",
    "A building already stands on this tile and passes the connection on. Choose a free tile.": "Un bâtiment se trouve déjà sur cette case et transmet le raccordement. Choisis une case libre.",
    "{summary} Click a free tile (not the base, a crater or a building). A building can later be built on a connection tile. Cost: {cost}.": "{summary} Clique sur une case libre (pas le camp de base, un cratère ni un bâtiment). Un bâtiment peut être construit plus tard sur une case de raccordement. Coût : {cost}.",
    "Not enough water: this building is not producing.": "Pas assez d'eau : ce bâtiment ne produit pas.",
    "Not enough ore: this building is not producing.": "Pas assez de minerai : ce bâtiment ne produit pas.",
    "Not enough silicon: this building is not producing.": "Pas assez de silicium : ce bâtiment ne produit pas.",
    "{n} cleaned": "{n} nettoyés",
    "No wastewater to clean.": "Aucune eau usée à nettoyer.",
    "No animals": "Aucun animal",
    "Food, water or energy shortages drove health to 0. Check that all buildings are connected to the base, extend the fence if needed, and expand the supply.": "Des pénuries de nourriture, d'eau ou d'énergie ont fait tomber la santé à 0. Vérifie que tous les bâtiments sont raccordés au camp de base, agrandis la clôture si besoin et développe l'approvisionnement.",
    "Exo-Manager: a free browser base-building strategy game. Found a colony on an alien planet, build habitats and connections, keep animals out with a fence, protect your settlers and start the campaign or free play.": "Exo-Manager : un jeu de stratégie et de construction gratuit dans le navigateur. Fonde une colonie sur une planète étrangère, construis des habitats et des raccordements, tiens les animaux à distance avec une clôture, protège tes habitants et lance la campagne ou le jeu libre.",
    "Attack strength {strength}. Close the fence around the base and all buildings – or connect it to the edge of the field.": "Force de l'attaque : {strength}. Ferme la clôture autour de la base et de tous les bâtiments – ou relie-la au bord du terrain.",
    "The fence around the colony held: attack strength {strength}.": "La clôture autour de la colonie a tenu : force d'attaque {strength}.",
    "A fence is already on this tile.": "Une clôture est déjà présente sur cette case.",
    "Each tile can hold only one fence.": "Chaque case ne peut porter qu'une seule clôture.",
    "{summary} Click an open tile or an existing building (not the base or a crater). Each fenced tile costs {cost}.": "{summary} Clique sur une case libre ou sur un bâtiment existant (pas la base ni un cratère). Chaque case de clôture coûte {cost}.",
    "Fence tile placed.": "Case de clôture posée.",
    "The fence is closed around the colony. Wild animals cannot get in.": "La clôture entoure la colonie. Les animaux sauvages ne peuvent pas entrer.",
    "The fence is not closed yet. It must surround the base and all buildings – or connect to the edge of the field.": "La clôture n'est pas encore fermée. Elle doit entourer la base et tous les bâtiments – ou rejoindre le bord du terrain.",
    "{name} built – the fence is not closed!": "{name} construit – la clôture n'est pas fermée !",
    "Wild animals can get in. Extend the fence so it surrounds the base and all buildings, or connect it to the edge of the field.": "Les animaux sauvages peuvent entrer. Agrandis la clôture pour qu'elle entoure la base et tous les bâtiments, ou relie-la au bord du terrain.",
    "No animals on this planet – no fence needed.": "Aucun animal sur cette planète – aucune clôture nécessaire.",
    "Fence closed around the colony – attack strength {strength} cannot get in.": "Clôture fermée autour de la colonie – la force d'attaque {strength} ne peut pas entrer.",
    "Fence not closed – {n} deaths threaten (attack strength {strength}).": "Clôture non fermée – {n} morts menacent (force d'attaque {strength}).",
    "Encloses the colony · keeps animals out": "Entoure la colonie · tient les animaux à distance",
    "Fences join up with fence tiles and buildings next to them. A fence that ends at the edge of the field is closed there. A closed fence around the base and all buildings keeps wild animals out. Closed habitats need no fence around each building. On planets without animals no fence is needed.": "Les clôtures se relient aux cases de clôture et aux bâtiments voisins. Une clôture qui s'arrête au bord du terrain y est fermée. Une clôture fermée autour de la base et de tous les bâtiments tient les animaux sauvages à distance. Les habitats fermés n'ont pas besoin d'une clôture autour de chaque bâtiment. Sur les planètes sans animaux, aucune clôture n'est nécessaire.",
    "Wild animals attack the colony on planets with an oxygen atmosphere. Fences join up like connections and with buildings. A fence that ends at the edge of the field is closed there. A closed fence around the base and all buildings keeps the animals out.": "Les animaux sauvages attaquent la colonie sur les planètes à atmosphère d'oxygène. Les clôtures se relient entre elles et aux bâtiments, comme les raccordements. Une clôture qui s'arrête au bord du terrain y est fermée. Une clôture fermée autour de la base et de tous les bâtiments tient les animaux à distance.",
    "Without a connection this building does not work.": "Sans raccordement, ce bâtiment ne fonctionne pas.",
    "Power shortage: this building runs at reduced power.": "Pénurie d'énergie : ce bâtiment fonctionne à puissance réduite.",
    "Base camp": "Camp de base",
    "Workers": "Travailleurs",
    "Workforce: {n} adults in the colony": "Main-d'œuvre : {n} adultes dans la colonie",
    "Output per round": "Production par tour",
    "Running costs per round": "Consommation par tour",
    "Connections": "Raccordements",
    "Field {coord} · {terrain}": "Case {coord} · {terrain}",
    "Building": "Bâtiment",
    "Close": "Fermer",
    "Connected": "Raccordé",
    "Not connected": "Non raccordé",
    "Road": "Chemin",
    "Power cable": "Câble électrique",
    "Water pipe": "Tuyau d'eau",
    "Without a connection they do not work: {names}{more}. Pick a connection tile in the Basics category and lay tiles from the base to the building. Buildings that stand directly next to each other are connected automatically.": "Sans raccordement, ils ne fonctionnent pas : {names}{more}. Choisis une case de raccordement dans la catégorie Base et pose des cases du camp de base jusqu’au bâtiment. Les bâtiments directement voisins sont reliés automatiquement.",
    "{balance}. Check the connections and build a solar array, a wind turbine or a habitat.": "{balance}. Vérifie les raccordements et construis un champ solaire, une éolienne ou un habitat.",
    "A connection is already on this tile.": "Un raccordement se trouve déjà sur cette case.",
    "This tile is already connected. Choose a free tile.": "Cette case est déjà raccordée. Choisis une case libre.",
    "Needs a connection to the base. Directly next to the base or next to a connected building it needs no line.": "Nécessite un raccordement au camp de base. Directement à côté du camp de base ou d’un bâtiment raccordé, aucune ligne n’est nécessaire.",
    "Connection tiles: {tiles} · supplied buildings: {served}. Buildings directly next to each other are connected automatically and pass the connection on.": "Cases de raccordement : {tiles} · bâtiments alimentés : {served}. Les bâtiments directement voisins sont reliés automatiquement et transmettent le raccordement.",
    "Connect it with tiles from the base in the Basics category, or place it directly next to the base or a connected building.": "Pose des cases du camp de base jusqu’au bâtiment dans la catégorie Base, ou place-le directement à côté du camp de base ou d’un bâtiment raccordé.",
    "Needs a connection": "Raccordement requis",
    "{n} without a connection": "{n} sans raccordement",
    "Buildings next to each other connect automatically": "Les bâtiments voisins sont reliés automatiquement",
    "Connect a building with one click.": "Relie un bâtiment en un clic.",
    "Connects buildings to the base · carries path, power and water": "Relie les bâtiments au camp de base · porte chemin, électricité et eau",
    "Connects a tile to the base. Each connection tile carries path, power cable and water pipe together. Buildings that stand directly next to each other are connected automatically and pass the connection on.": "Relie une case au camp de base. Chaque case de raccordement porte ensemble chemin, câble électrique et tuyau d’eau. Les bâtiments directement voisins sont reliés automatiquement et transmettent le raccordement.",
    "Buildings directly next to the base or to another connected building need no line. For a gap, pick \"Connection\" in the \"Basics\" category and click a tile. Each connection tile carries path, power cable and water pipe together. Buildings directly next to each other share the connection.": "Les bâtiments directement à côté du camp de base ou d’un autre bâtiment raccordé n’ont pas besoin de ligne. Pour combler un vide, choisis « Raccordement » dans la catégorie « Base » et clique sur une case. Chaque case de raccordement porte ensemble chemin, câble électrique et tuyau d’eau. Les bâtiments directement voisins partagent le raccordement.",
    "Only on gravel or sand. Food only grows with water, energy and a connection to the base.": "Uniquement sur gravier ou sable. La nourriture ne pousse qu’avec de l’eau, de l’énergie et un raccordement au camp de base.",
    "The clinic produces medicine and improves health. It needs water and a connection to the base.": "La clinique produit des médicaments et améliore la santé. Elle a besoin d’eau et d’un raccordement au camp de base.",
    "Only on rock. It cleans wastewater and returns water to the supply.": "Uniquement sur roche. Elle nettoie les eaux usées et renvoie l’eau dans le circuit.",
    "Small colony, clear tasks. Get to know terrain, deposits and connections. Buildings next to each other connect automatically.": "Petite colonie, tâches claires. Découvre le terrain, les gisements et les raccordements. Les bâtiments voisins sont reliés automatiquement.",
    "The colony is growing. Watch the terrain, the deposits and the connections. Buildings next to each other are connected automatically.": "La colonie grandit. Surveille le terrain, les gisements et les raccordements. Les bâtiments voisins sont reliés automatiquement.",
    "Big colony, harsh conditions. Keep connections, protection and supplies intact.": "Grande colonie, conditions rudes. Garde les raccordements, la protection et les réserves en bon état.",
    "{count} building is not connected!": "{count} bâtiment n’est pas raccordé !",
    "{count} buildings are not connected!": "{count} bâtiments ne sont pas raccordés !",
    "It will grow up after {rounds} rounds and then start a family.": "Il grandira après {rounds} tours, puis fondera une famille.",
    "They will grow up after {rounds} rounds and then start families.": "Ils grandiront après {rounds} tours, puis fonderont une famille.",
    "colonist": "habitant",
    "colonists": "habitants",
    "medicine": "médicament",
    "medicines": "médicaments",
    " Food is running short too.": " La nourriture commence aussi à manquer.",
    " from old stockpiles.": " provenant d'anciens stocks.",
    " In addition, 1 death from lack of oxygen.": " De plus, 1 mort par manque d'oxygène.",
    " Water is running short too.": " L'eau commence aussi à manquer.",
    ", +{count} medicine": ", +{count} médicaments",
    "\"{colony}\" · {level} · Round {round}. You can find it on the start page under \"Saved games\".": "« {colony} » · {level} · Tour {round}. Tu la retrouveras sur la page d'accueil sous « Parties sauvegardées ».",
    "{adults} adults · {children} children": "{adults} adultes · {children} enfants",
    "{balance} · Stock: {value} energy.": "{balance} · Stock : {value} énergie.",
    "{balance} · Stock: {value} food.": "{balance} · Stock : {value} nourriture.",
    "{balance} · Stock: {value} O₂.": "{balance} · Stock : {value} O₂.",
    "{balance} · Stock: {value} water.": "{balance} · Stock : {value} eau.",
    "{balance}. Build an oxygen habitat.": "{balance}. Construis un habitat à oxygène.",
    "{balance}. Secure food, water and medical care.": "{balance}. Assure la nourriture, l'eau et les soins médicaux.",
    "{connection} · Ongoing: {upkeep}": "{connection} · En cours : {upkeep}",
    "{count} {medicine} used. The colony stays healthy.": "{count} {medicine} utilisé(s). La colonie reste en bonne santé.",
    "{count} children born": "{count} enfants nés",
    "{count} children grown up": "{count} enfants devenus adultes",
    "{count} children have grown up!": "{count} enfants sont devenus adultes !",
    "{count} children were born!": "{count} enfants sont nés !",
    "{count} medicine was missing. A clinic produces medicine every round.": "Il manquait {count} médicament(s). Une clinique produit des médicaments à chaque tour.",
    "{detail} Next goal: {goal}": "{detail} Prochain objectif : {goal}",
    "{done} of {total} missions completed": "{done} missions terminées sur {total}",
    "{level} · Round {round} · {planet}.": "{level} · Tour {round} · {planet}.",
    "{mode} · Goal {target}": "{mode} · Objectif {target}",
    "{n} more inhabitants": "Encore {n} habitant(s)",
    "{name} built – but oxygen is running out!": "{name} est en place – mais l'oxygène s'épuise !",
    "{name} built – but there is not enough food!": "{name} est en place – mais la nourriture ne suffit pas !",
    "{name} built – but there is not enough water!": "{name} est en place – mais l'eau ne suffit pas !",
    "{name} built – not connected yet.": "{name} est en place – le raccordement manque encore.",
    "{name} built – not enough power!": "{name} est en place – l'énergie ne suffit pas !",
    "{name} built.": "{name} est en place.",
    "{name} cannot be built here.": "Impossible de construire {name} ici.",
    "{name} cannot be built in a crater.": "Impossible de construire {name} dans un cratère.",
    "{name} cannot be placed in a crater.": "Impossible de placer {name} dans un cratère.",
    "{name} laid.": "{name} posé.",
    "{name} needs {need}.": "{name} nécessite {need}.",
    "{name} selected.": "Sélection : {name}.",
    "{pop}/{target} inhabitants": "{pop}/{target} habitants",
    "{reason} Round {round}.": "{reason} Tour {round}.",
    "{summary} Running: {card} ({upkeep}).": "{summary} En cours : {card} ({upkeep}).",
    "+{metal} metal, +{chips} semiconductors": "+{metal} métal, +{chips} semi-conducteurs",
    "+{n} manufactured": "+{n} fabriqués",
    "+{n} smelted": "+{n} fondus",
    "+2 medicine · +3 health": "+2 médicaments · +3 santé",
    "+2 food · +2 water · +1 O₂": "+2 nourriture · +2 eau · +1 O₂",
    "+2 health · better protection": "+2 santé · meilleure protection",
    "+25 % material yield": "+25 % de rendement des matériaux",
    "+3 silicon per round": "+3 silicium par tour",
    "+50 % births · +1 satisfaction": "+50 % de naissances · +1 satisfaction",
    "−50 % births · −2 satisfaction": "−50 % de naissances · −2 satisfaction",
    "1 child born": "1 enfant né",
    "1 child grown up": "1 enfant devenu adulte",
    "1 O₂ + 1 water": "1 O₂ + 1 eau",
    "16 × 12 tiles · {atmosphere}": "16 × 12 cases · {atmosphere}",
    "A building already stands on this tile. Choose a free tile.": "Un bâtiment occupe déjà cette case. Choisis une case libre.",
    "A child has grown up!": "Un enfant est devenu adulte !",
    "A child was born!": "Un enfant est né !",
    "a deposit": "un gisement",
    "A new sky, an empty planet and you right in the middle. Found your colony, bring water, air and power to the people and watch a small landing craft turn into a home.": "Un nouveau ciel, une planète vide et toi au milieu. Fonde ta colonie, apporte l'eau, l'air et l'électricité aux habitants et regarde un petit module d'atterrissage devenir un foyer.",
    "a silicon deposit": "un gisement de silicium",
    "Adults": "Adultes",
    "Adults can now start families of their own. {balance}.": "Les adultes peuvent désormais fonder leur propre famille. {balance}.",
    "Again": "Rejouer",
    "All steps done – good luck growing!": "Toutes les étapes sont terminées – bonne croissance !",
    "All texts were switched immediately.": "Tous les textes ont été changés immédiatement.",
    "an ice deposit": "un gisement de glace",
    "An infection wiped out the colony.": "Une infection a anéanti la colonie.",
    "an ore deposit": "un gisement de minerai",
    "Automatic": "Automatique",
    "Back to the start page (the game is saved automatically)": "Retour à la page d'accueil (la partie est sauvegardée automatiquement)",
    "Balance per round": "Bilan par tour",
    "Balance: O₂ {oxygen} · Food {food} · Water {water} · Energy {energy}": "Bilan : O₂ {oxygen} · Nourriture {food} · Eau {water} · Énergie {energy}",
    "Balanced": "Équilibré",
    "BASE": "BASE",
    "Basics": "Base",
    "Better logistics: +2 food, +2 water and +1 O₂ per round.": "Meilleure logistique : +2 nourriture, +2 eau et +1 O₂ par tour.",
    "Birth progress": "Progression des naissances",
    "Birth progress: {percent} %.": "Progression des naissances : {percent} %.",
    "Both supply energy. Wind turbines only run on planets with an atmosphere. Otherwise you need solar arrays.": "Les deux fournissent de l'énergie. Les éoliennes ne fonctionnent que sur les planètes avec atmosphère. Sinon, il faut des champs solaires.",
    "Breakout": "Élan",
    "Browser storage is not available or the save is incomplete.": "Le stockage du navigateur n'est pas disponible ou la sauvegarde est incomplète.",
    "Build": "Construire",
    "Build a Clinic.": "Construis une clinique.",
    "Build a Greenhouse.": "Construis une serre.",
    "Build a Habitat.": "Construis un habitat.",
    "Build a Safety Fence.": "Construis une clôture de sécurité.",
    "Build a Silicon Quarry and a Semiconductor Plant.": "Construis une carrière de silicium et une usine de semi-conducteurs.",
    "Build a Solar Array or a Wind Turbine.": "Construis un champ solaire ou une éolienne.",
    "Build a Wastewater Plant.": "Construis une station d'épuration.",
    "Build an Ore Mine and a Smelter.": "Construis une mine de minerai et une fonderie.",
    "Build an Oxygen Habitat.": "Construis un habitat à oxygène.",
    "Build bar and round controls": "Barre de construction et commandes de tour",
    "Build more habitats and greenhouses. Children grow up after 3 rounds and then start families.": "Construis d'autres habitats et serres. Les enfants deviennent adultes après 3 tours et fondent alors une famille.",
    "Build solar arrays for power instead.": "Construis plutôt des champs solaires pour l'électricité.",
    "Building categories": "Catégories de bâtiments",
    "Building costs stock · Facilities need a connection": "Les bâtiments coûtent des ressources · Les installations ont besoin d'un raccordement",
    "Buildings": "Bâtiments",
    "Campaign": "Campagne",
    "Campaign with three missions or free play": "Campagne en trois missions ou jeu libre",
    "Canvas could not be started.": "Impossible de démarrer le canevas.",
    "Category \"{name}\" opened.": "Catégorie « {name} » ouverte.",
    "Cheap in semiconductors, delivers slightly less power than solar.": "Économe en semi-conducteurs, fournit un peu moins d'électricité que le solaire.",
    "Child support: birth progress +50 % and +1 satisfaction per round.": "Soutien aux enfants : progression des naissances +50 % et +1 satisfaction par tour.",
    "Children": "Enfants",
    "Children grow up after 3 rounds and then start families.": "Les enfants deviennent adultes après 3 tours et fondent alors une famille.",
    "Choose a policy": "Choisir une politique",
    "Choose a free tile and a known structure.": "Choisis une case libre et un bâtiment connu.",
    "Choose a planet": "Choisir une planète",
    "Choose a structure.": "Choisis un bâtiment.",
    "Choose a tile inside the grid.": "Choisis une case dans la grille.",
    "Chronicle": "Chronique",
    "Cleans wastewater, returns water and lowers the infection risk.": "Purifie les eaux usées, restitue de l'eau et réduit le risque d'infection.",
    "Clinic & Lab": "Clinique et laboratoire",
    "Colony": "Colonie",
    "Colony management": "Gestion de la colonie",
    "Colony map with 16 columns and 12 rows": "Carte de la colonie avec 16 colonnes et 12 lignes",
    "Colony name": "Nom de la colonie",
    "Colony simulation in your browser": "Simulation de colonie dans ton navigateur",
    "Connection": "Raccordement",
    "Continue": "Continuer",
    "Cost: {cost} · {card}.": "Coût : {cost} · {card}.",
    "covered": "couvert",
    "Crater": "Cratère",
    "Craters are locked for all structures. Allowed here: {allowed}.": "Les cratères sont bloqués pour tous les bâtiments. Autorisé ici : {allowed}.",
    "Craters are locked. Choose a tile of rock, gravel or sand.": "Les cratères sont bloqués. Choisis une case de roche, de gravier ou de sable.",
    "Delete": "Supprimer",
    "dense atmosphere": "atmosphère dense",
    "Dense atmosphere": "Atmosphère dense",
    "Deposits": "Gisements",
    "done": "terminé",
    "Done": "Terminé",
    "Drills water ice for the water plant.": "Extrait la glace pour l'usine de traitement de l'eau.",
    "e.g. A. Vogel": "par ex. A. Vogel",
    "e.g. Nova Prime": "par ex. Nova Prime",
    "Endurance": "Persévérance",
    "Energy": "Énergie",
    "Energy is falling.": "L'énergie diminue.",
    "Energy shortage ahead": "Pénurie d'énergie en vue",
    "Exo-Manager – Colony Simulation & Base-Building Strategy in Your Browser": "Exo-Manager – Simulation de colonie et stratégie de construction dans ton navigateur",
    "Exo-Manager – Colony Simulation in Your Browser": "Exo-Manager – Simulation de colonie dans ton navigateur",
    "Exo-Manager, base building, colony simulation, browser game, strategy game, management game, free, no download": "Exo-Manager, construction de base, simulation de colonie, jeu dans le navigateur, jeu de stratégie, jeu de gestion, gratuit, sans téléchargement",
    "Expansion": "Développement",
    "Extracts ore for the smelter.": "Extrait du minerai pour la fonderie.",
    "Family": "Famille",
    "Gender Segregation": "Séparation des sexes",
    "Separate living areas for men and women: birth progress falls by 50 % and satisfaction drops by 2 per round.": "Des espaces de vie séparés pour les hommes et les femmes : la progression des naissances baisse de 50 % et la satisfaction baisse de 2 par tour.",
    "Field —": "Case —",
    "Field {coord} · {name}": "Case {coord} · {name}",
    "Field {coord} · {rest}": "Case {coord} · {rest}",
    "Field {coord} · Base camp": "Case {coord} · Camp de base",
    "Fix shortages – without reliable supply the colony does not grow.": "Résous les pénuries – sans approvisionnement fiable, la colonie ne grandit pas.",
    "Policies tell the colony what matters most next.": "Les politiques indiquent à la colonie ce qui compte le plus maintenant.",
    "Politics": "Politique",
    "Politics: {name}.": "Politique : {name}.",
    "Follow the steps in the sidebar.": "Suis les étapes dans la barre latérale.",
    "Food": "Nourriture",
    "Food for adults and children. Needs water and energy.": "De la nourriture pour les adultes et les enfants. A besoin d'eau et d'énergie.",
    "Food is falling!": "La nourriture diminue !",
    "Food shortage – satisfaction is falling!": "Pénurie de nourriture – la satisfaction baisse !",
    "Forecast for round {round}": "Prévision pour le tour {round}",
    "Forecast: oxygen falls to 0 next round. Build an oxygen habitat.": "Prévision : l'oxygène tombe à 0 au prochain tour. Construis un habitat à oxygène.",
    "Forecast: power shortage. Check the power cables and build a solar array or a habitat.": "Prévision : pénurie d'énergie. Vérifie les câbles électriques et construis un champ solaire ou un habitat.",
    "Found a colony on alien planets, build habitats and networks, and start the campaign or free play.": "Fonde une colonie sur des planètes étrangères, construis des habitats et des réseaux, et lance la campagne ou le jeu libre.",
    "Found a new colony": "Fonder une nouvelle colonie",
    "Free": "Gratuit",
    "Free Play": "Jeu libre",
    "Free play · Sandbox": "Jeu libre · Bac à sable",
    "Free play is always available. Campaign missions unlock one after another. After every action the game saves automatically; use “Save” to add your own save slot.": "Le jeu libre est toujours disponible. Les missions de la campagne se débloquent l'une après l'autre. Après chaque action, la partie est sauvegardée automatiquement ; avec « Sauvegarder », tu ajoutes ta propre sauvegarde.",
    "Free play started on {planet}.": "Jeu libre lancé sur {planet}.",
    "Free sandbox with no mission constraints. Build at your own pace; from 100 residents the goal counts as reached, but you can keep building.": "Bac à sable libre, sans contrainte de mission. Construis à ton rythme ; à partir de 100 habitants, l'objectif est atteint, mais tu peux continuer à construire.",
    "Game saved.": "Partie sauvegardée.",
    "gap": "lacune",
    "Goal {target} inhabitants": "Objectif {target} habitants",
    "Goal reached": "Objectif atteint",
    "Goal reached – free play continues": "Objectif atteint – le jeu libre continue",
    "Goal: {target} inhabitants. Check the threat panel on the right first.": "Objectif : {target} habitants. Consulte d'abord le panneau des menaces à droite.",
    "Gravel": "Gravier",
    "Greenhouse": "Serre",
    "Growing the population needs health of at least 40.": "Pour que la population grandisse, il faut une santé d'au moins 40.",
    "Growing the population needs satisfaction of at least 50.": "Pour que la population grandisse, il faut une satisfaction d'au moins 50.",
    "Guards and prevention: +2 health per round. Wild animal attacks are 2 levels weaker, infections need 1 medicine less (min. 1).": "Gardes et prévention : +2 santé par tour. Les attaques d'animaux sauvages sont 2 niveaux plus faibles, les infections demandent 1 médicament de moins (min. 1).",
    "Habitat": "Habitat",
    "Health": "Santé",
    "Health at 0 – 1 colonist died!": "Santé à 0 – 1 habitant est mort !",
    "Health was at 0.": "La santé était à 0.",
    "Hide steps": "Masquer les étapes",
    "Housing": "Logement",
    "Housing is full – build a Habitat so newborns have room.": "Le logement est plein – construis un habitat pour que les nouveau-nés aient de la place.",
    "Housing is full ({total} / {capacity}). Build a habitat.": "Le logement est plein ({total} / {capacity}). Construis un habitat.",
    "Housing, solar power and satisfaction. Children grow up here.": "Logement, électricité solaire et satisfaction. Les enfants grandissent ici.",
    "How do you want to play?": "Comment veux-tu jouer ?",
    "Ice": "Glace",
    "ice deposit": "gisement de glace",
    "Ice Extractor": "Extracteur de glace",
    "Industry": "Industrie",
    "Infection · {chance}": "Infection · {chance}",
    "Infection contained!": "Infection contenue !",
    "Infection out of control – 1 colonist died!": "Infection hors de contrôle – 1 habitant est mort !",
    "Infection out of control – {count} colonists died!": "Infection hors de contrôle – {count} habitants sont morts !",
    "Inhabitants": "Habitants",
    "Key resources": "Ressources clés",
    "Landing": "Atterrissage",
    "Language": "Langue",
    "Language: {lang}.": "Langue : {lang}.",
    "Level 2": "Niveau 2",
    "Level 3": "Niveau 3",
    "Locked – finish \"{name}\" first": "Verrouillé – termine d'abord « {name} »",
    "Look for a tile with the matching symbol on the map.": "Cherche sur la carte une case avec le symbole correspondant.",
    "Manager {name}": "Manager {name}",
    "Manager name": "Nom du manager",
    "Map and hints": "Carte et conseils",
    "Medicine": "Médicaments",
    "Medicine {have} < need {need} – {n} deaths threaten": "Médicaments {have} < besoin {need} – {n} morts menacent",
    "Medicine {have} ≥ need {need} – covered": "Médicaments {have} ≥ besoin {need} – couvert",
    "Metal": "Métal",
    "Mining and manufacturing run at full tilt: +25 % ore, silicon, ice, metal and semiconductors (rounded up).": "L'extraction et la fabrication tournent à plein régime : +25 % de minerai, silicium, glace, métal et semi-conducteurs (arrondi au supérieur).",
    "Missing: {parts}. Build production facilities or wait one round.": "Il manque : {parts}. Construis des installations de production ou attends un tour.",
    "Mission \"{name}\" started.": "Mission « {name} » lancée.",
    "Mission {n}": "Mission {n}",
    "Mission {n} · {subtitle}": "Mission {n} · {subtitle}",
    "Mission complete": "Mission accomplie",
    "Mission complete – {count} residents!": "Mission accomplie – {count} habitants !",
    "Mission failed": "Mission échouée",
    "Missions": "Missions",
    "Mood & health": "Satisfaction et santé",
    "Needs {deposit}.": "Nécessite {deposit}.",
    "New arrivals can be born this round. Children grow up after 3 rounds.": "Des naissances sont possibles ce tour. Les enfants deviennent adultes après 3 tours.",
    "New arrivals need health of at least 40.": "Pour les naissances, il faut une santé d'au moins 40.",
    "New arrivals need satisfaction of at least 50.": "Pour les naissances, il faut une satisfaction d'au moins 50.",
    "New arrivals start once basic supply is in place (connections, water, food, O₂, protection, clinic, wastewater plant).": "Les naissances démarrent dès que l'approvisionnement de base est en place (raccordements, eau, nourriture, O₂, protection, clinique, station d'épuration).",
    "New mission unlocked: {name}.": "Nouvelle mission débloquée : {name}.",
    "Next goal: {title}": "Prochain objectif : {title}",
    "Next level": "Niveau suivant",
    "Next level: {name}": "Niveau suivant : {name}",
    "Next round": "Tour suivant",
    "No advantages or disadvantages. The colony runs as normal.": "Aucun avantage ni inconvénient. La colonie fonctionne normalement.",
    "No atmosphere": "Sans atmosphère",
    "no atmosphere – no wind turbines": "sans atmosphère – pas d'éoliennes",
    "No bonuses": "Aucun bonus",
    "No connection needed": "Aucun raccordement nécessaire",
    "No connection needed.": "Aucun raccordement nécessaire.",
    "No manager": "Sans manager",
    "No round completed yet.": "Aucun tour terminé pour l'instant.",
    "No saved games yet. Your progress is saved automatically when you start.": "Aucune partie sauvegardée. Ta progression est enregistrée automatiquement au démarrage.",
    "No upkeep": "Aucun entretien",
    "Not enough building material for {name}.": "Pas assez de matériaux de construction pour {name}.",
    "Not in craters or on sand. Right next to the base it is connected automatically.": "Pas dans un cratère ni sur le sable. Juste à côté de la base, il est raccordé automatiquement.",
    "Ongoing: {upkeep}": "En fonctionnement : {upkeep}",
    "Only on {terrain}, not in a crater.": "Uniquement sur {terrain}, pas dans un cratère.",
    "Only on rock. Each colonist breathes 1 O₂ per round. If the stock hits 0, a colonist dies.": "Uniquement sur roche. Chaque habitant respire 1 O₂ par tour. Si le stock tombe à 0, un habitant meurt.",
    "Ore": "Minerai",
    "ore deposit": "gisement de minerai",
    "Ore Mine": "Mine de minerai",
    "overflowing": "débordement",
    "Oxygen": "Oxygène",
    "Oxygen at 0 – 1 colonist died!": "Oxygène à 0 – 1 habitant est mort !",
    "Oxygen Habitat": "Habitat à oxygène",
    "Oxygen is falling!": "L'oxygène diminue !",
    "Oxygen was at 0.": "L'oxygène était à 0.",
    "paused": "en pause",
    "Pick a building and click an empty tile on the map.": "Choisis un bâtiment et clique sur une case libre de la carte.",
    "Pick a building below or change your policy.": "Choisis un bâtiment ci-dessous ou change ta politique.",
    "Pick a policy (e.g. Supply).": "Choisis une politique (par ex. Approvisionnement).",
    "Play again": "Rejouer",
    "Please enter the colony name.": "Saisis le nom de la colonie.",
    "Please enter the manager name.": "Saisis le nom du manager.",
    "Population": "Population",
    "Power shortage – many facilities only run at half power!": "Pénurie d'énergie – beaucoup d'installations ne tournent qu'à demi-puissance !",
    "Produces medicine and raises health. Protects against infections.": "Produit des médicaments et améliore la santé. Protège contre les infections.",
    "protected": "protégé",
    "Protection": "Protection",
    "R{n}": "T{n}",
    "Raw materials": "Matières premières",
    "recent rounds": "derniers tours",
    "Reliable power with no running costs.": "Une énergie fiable sans frais de fonctionnement.",
    "Rock": "Roche",
    "Round": "Tour",
    "Round {round}": "Tour {round}",
    "Round {round} · {mode} · Goal: {target} inhabitants": "Tour {round} · {mode} · Objectif : {target} habitants",
    "Round {round} was stable.": "Le tour {round} a été stable.",
    "Rounds": "Tours",
    "Safety": "Sécurité",
    "Safety Fence": "Clôture de sécurité",
    "Sand": "Sable",
    "Sandbox": "Bac à sable",
    "Sandbox without mission pressure. From {target} inhabitants the goal counts as reached – you can keep building afterwards.": "Bac à sable sans contrainte de mission. À partir de {target} habitants, l'objectif est considéré comme atteint – tu peux continuer à construire ensuite.",
    "Satisfaction": "Satisfaction",
    "Save": "Sauvegarder",
    "Save resumed: {colony}.": "Partie reprise : {colony}.",
    "Save the current game": "Sauvegarder la partie en cours",
    "Saved games": "Parties sauvegardées",
    "Saved: {when}": "Sauvegardé : {when}",
    "Saving failed.": "Échec de la sauvegarde.",
    "Sector 7G · Surface": "Secteur 7G · Surface",
    "Selection cleared.": "Sélection annulée.",
    "Semiconductor Plant": "Usine de semi-conducteurs",
    "Semiconductors": "Semi-conducteurs",
    "Show all steps": "Afficher toutes les étapes",
    "Silicon": "Silicium",
    "silicon deposit": "gisement de silicium",
    "Silicon Quarry": "Carrière de silicium",
    "Smelter": "Fonderie",
    "Solar Array": "Champ solaire",
    "Splits rock and produces breathable oxygen.": "Décompose la roche et produit de l'oxygène respirable.",
    "Start": "Commencer",
    "Start a new colony to keep building.": "Démarre une nouvelle colonie pour continuer à construire.",
    "Start campaign": "Lancer la campagne",
    "Start campaign · {name}": "Lancer la campagne · {name}",
    "Start free play": "Lancer le jeu libre",
    "Start page": "Accueil",
    "Step {n} / {total}": "Étape {n} / {total}",
    "Stock": "Stock",
    "Stock {before} → {after} · Treatment plants handle {capacity} per round": "Stock {before} → {after} · Les stations d'épuration traitent {capacity} par tour",
    "Stock {stock} · Need {need}": "Stock {stock} · Besoin {need}",
    "Structure": "Bâtiment",
    "Supply": "Approvisionnement",
    "Supply capsule recovered!": "Capsule de ravitaillement récupérée !",
    "Surface map": "Carte de surface",
    "Target population": "Population cible",
    "Target population reached after {rounds} rounds. {balance}.": "Population cible atteinte après {rounds} tours. {balance}.",
    "The base stands on this tile and every network starts here. Choose another tile.": "La base se trouve sur cette case et chaque réseau commence ici. Choisis une autre case.",
    "The campaign guides you through three missions, from landing to a thriving colony. Free play is always open – with no mission goal.": "La campagne te guide à travers trois missions, de l'atterrissage à une colonie florissante. Le jeu libre est toujours ouvert – sans objectif de mission.",
    "The colony is lost – nobody survived.": "La colonie est perdue – personne n'a survécu.",
    "The colony is lost.": "La colonie est perdue.",
    "The colony keeps growing. Watch housing, raw materials and protection.": "La colonie continue de grandir. Surveille le logement, les matières premières et la protection.",
    "The colony stands on its own!": "La colonie est autonome !",
    "The landing site is occupied.": "Le site d'atterrissage est occupé.",
    "The mine needs an ore deposit (orange chunks). The smelter turns ore into metal.": "La mine a besoin d'un gisement de minerai (morceaux orange). La fonderie transforme le minerai en métal.",
    "The mission has already ended.": "La mission est déjà terminée.",
    "The oxygen ran out. Without Oxygen Habitats and enough energy, colonists die one after another.": "L'oxygène s'est épuisé. Sans habitats à oxygène et assez d'énergie, les habitants meurent les uns après les autres.",
    "The quarry needs a silicon deposit (bright crystals). Semiconductors are used in many facilities.": "La carrière a besoin d'un gisement de silicium (cristaux clairs). Les semi-conducteurs servent dans de nombreuses installations.",
    "The supplies and health were used up.": "Les réserves et la santé étaient épuisées.",
    "There is no {need} on this tile.": "Il n'y a pas de {need} sur cette case.",
    "There is only {found} here.": "Il n'y a que {found} ici.",
    "thin atmosphere": "atmosphère fine",
    "Thin atmosphere": "Atmosphère fine",
    "This mission is still locked. Finish \"{name}\" first.": "Cette mission est encore verrouillée. Termine d'abord « {name} ».",
    "This planet has no atmosphere – wind turbines are locked.": "Cette planète n'a pas d'atmosphère – les éoliennes sont bloquées.",
    "This planet has no atmosphere. ": "Cette planète n'a pas d'atmosphère. ",
    "This save cannot be loaded.": "Cette sauvegarde ne peut pas être chargée.",
    "This structure cannot be built here.": "Ce bâtiment ne peut pas être construit ici.",
    "This tile is {terrain}. Allowed: {allowed}.": "Cette case est en {terrain}. Autorisé : {allowed}.",
    "This tile is occupied.": "Cette case est occupée.",
    "This tile is outside the map.": "Cette case est en dehors de la carte.",
    "Threats": "Menaces",
    "To start page": "Vers l'accueil",
    "To the tutorial": "Vers le tutoriel",
    "Tutorial": "Tutoriel",
    "Tutorial completed": "Tutoriel terminé",
    "Tutorial mastered!": "Tutoriel réussi !",
    "under control": "sous contrôle",
    "Unnamed colony": "Colonie sans nom",
    "Wastewater": "Eaux usées",
    "Wastewater · {chance} extra risk": "Eaux usées · {chance} de risque supplémentaire",
    "Wastewater Plant": "Station d'épuration",
    "watch": "à surveiller",
    "Water": "Eau",
    "Water is falling!": "L'eau diminue !",
    "Water Plant": "Usine de traitement de l'eau",
    "Water shortage – satisfaction is falling!": "Pénurie d'eau – la satisfaction baisse !",
    "Welcome to the tutorial \"{name}\".": "Bienvenue dans le tutoriel « {name} ».",
    "Where are you headed?": "Où mets-tu le cap ?",
    "Who is reporting for duty?": "Qui se présente au service ?",
    "Wild animal attack repelled!": "Attaque d'animaux sauvages repoussée !",
    "Wild animals · {chance}": "Animaux sauvages · {chance}",
    "Wild animals attack – 1 colonist killed!": "Les animaux sauvages attaquent – 1 habitant tué !",
    "Wild animals attack – {count} colonists killed!": "Les animaux sauvages attaquent – {count} habitants tués !",
    "Wild animals or an infection overran the colony. Fences, clinics and wastewater plants keep the inhabitants alive.": "Des animaux sauvages ou une infection ont submergé la colonie. Les clôtures, les cliniques et les stations d'épuration maintiennent les habitants en vie.",
    "Wild animals overran the defenceless colony.": "Les animaux sauvages ont submergé la colonie sans défense.",
    "Wind Turbine": "Éolienne",
    "Wind turbines need an atmosphere.": "Les éoliennes ont besoin d'une atmosphère.",
    "Yields silicon for the semiconductor plant.": "Produit du silicium pour l'usine de semi-conducteurs.",
    "You reached the target population of {target} inhabitants after {rounds} rounds. The colony has grown and is protected.": "Tu as atteint la population cible de {target} habitants après {rounds} tours. La colonie a grandi et elle est protégée.",
    "You reached the target population of {target} inhabitants in {rounds} rounds. Very efficient!": "Tu as atteint la population cible de {target} habitants en {rounds} tours. Très efficace !",
    "your policy": "ta politique",
    "Your planet. Your colony. Your decisions. Build a colony on alien worlds – right in your browser, no download.": "Ta planète. Ta colonie. Tes décisions. Bâtis une colonie sur des mondes extraterrestres – directement dans ton navigateur, sans téléchargement.",
    "Welcome to Exo-Manager": "Bienvenue dans Exo-Manager",
    "New player? Create an account. Already have a code? Sign in.": "Nouveau joueur ? Crée un compte. Tu as déjà un code ? Connecte-toi.",
    "New player": "Nouveau joueur",
    "Returning player": "Joueur existant",
    "Username": "Nom d'utilisateur",
    "Code (password)": "Code (mot de passe)",
    "Create account": "Créer un compte",
    "Sign in": "Se connecter",
    "Log out": "Se déconnecter",
    "Signed in as {name}": "Connecté en tant que {name}",
    "Choose a username. You will get a code that works as your password.": "Choisis un nom d'utilisateur. Tu recevras un code qui sert de mot de passe.",
    "Your personal code": "Ton code personnel",
    "Copy": "Copier",
    "Copied!": "Copié !",
    "This code is your password. Write it down now – it is shown only once.": "Ce code est ton mot de passe. Note-le maintenant – il n'est affiché qu'une seule fois.",
    "Code saved – continue": "Code noté – continuer",
    "Please enter a username.": "Saisis un nom d'utilisateur.",
    "The username must be 3 to 20 characters long. Letters, digits, '.', '_' and '-' are allowed.": "Le nom d'utilisateur doit contenir 3 à 20 caractères. Lettres, chiffres, '.', '_' et '-' sont autorisés.",
    "This username is already taken. Sign in with your code or choose another name.": "Ce nom d'utilisateur est déjà pris. Connecte-toi avec ton code ou choisis un autre nom.",
    "Unknown username. Check the name or create a new account.": "Nom d'utilisateur inconnu. Vérifie le nom ou crée un nouveau compte.",
    "Wrong code. Check your code and try again.": "Code incorrect. Vérifie ton code et réessaie.",
    "Your account could not be created. Browser storage is not available.": "Ton compte n'a pas pu être créé. Le stockage du navigateur n'est pas disponible.",
    "Multiplayer": "Multijoueur",
    "2–4 players on one planet": "2 à 4 joueurs sur une seule planète",
    "Land together on one planet. Every tile and every deposit can only be used by one player. Trade resources with the others, and have the largest colony after 12 rounds to win.": "Atterris ensemble sur une planète. Chaque case et chaque gisement ne peut servir qu'à un seul joueur. Fais du commerce avec les autres et aie la plus grande colonie après 12 tours.",
    "Multiplayer needs the game server. Start it with \"node server.js\" and open the game through the server address.": "Le multijoueur a besoin du serveur de jeu. Lance-le avec « node server.js » et ouvre le jeu via l'adresse du serveur.",
    "Create a new game": "Créer une partie",
    "Planet": "Planète",
    "Players": "Joueurs",
    "Create room": "Créer un salon",
    "You get a room code. Share it with the other players.": "Tu reçois un code de salon. Partage-le avec les autres joueurs.",
    "Join a game": "Rejoindre une partie",
    "Room code": "Code du salon",
    "Join room": "Rejoindre le salon",
    "Player name": "Nom de joueur",
    "No account needed for multiplayer. Other players see this name.": "Pas besoin de compte pour le multijoueur. Les autres joueurs voient ce nom.",
    "Please enter your player name.": "Entre ton nom de joueur.",
    "Leave game": "Quitter la partie",
    "Trade": "Commerce",
    "Give": "Donner",
    "Want": "Recevoir",
    "Offer": "Proposer",
    "Deposit exhausted": "Gisement épuisé",
    "The deposit on this tile is used up. The mine no longer produces.": "Le gisement de cette case est épuisé. La mine ne produit plus rien.",
    "Another player has already built here.": "Un autre joueur a déjà construit ici.",
    "This tile is taken. Choose a free tile or trade with the other players.": "Cette case est prise. Choisis une case libre ou fais du commerce avec les autres joueurs.",
    "This room does not exist. Check the code.": "Ce salon n'existe pas. Vérifie le code.",
    "This room is full.": "Ce salon est complet.",
    "This game has already started.": "Cette partie a déjà commencé.",
    "You are no longer part of this room.": "Tu ne fais plus partie de ce salon.",
    "The game server cannot be reached.": "Le serveur de jeu est injoignable.",
    "At least two players are needed.": "Il faut au moins deux joueurs.",
    "Only the host can start the game.": "Seul l'hôte peut lancer la partie.",
    "You do not have enough of the resource you want to give.": "Tu n'as pas assez de la ressource que tu veux donner.",
    "The other player no longer has enough to give. The offer was cancelled.": "L'autre joueur n'a plus assez à donner. L'offre a été annulée.",
    "This offer is no longer open.": "Cette offre n'est plus ouverte.",
    "That is your own offer.": "C'est ta propre offre.",
    "You already have five open offers.": "Tu as déjà cinq offres ouvertes.",
    "Enter an amount between 1 and 99.": "Saisis une quantité entre 1 et 99.",
    "Choose two different resources.": "Choisis deux ressources différentes.",
    "That did not work. Please try again.": "Ça n'a pas marché. Réessaie.",
    "Enter the five-character room code.": "Saisis le code du salon à cinq caractères.",
    "The round is done. Check your stock, trade, and get ready for the next round.": "Le tour est terminé. Vérifie ton stock, fais du commerce et prépare-toi pour le tour suivant.",
    "Multiplayer finished": "Multijoueur terminé",
    "You win the colony race!": "Tu gagnes la course des colonies !",
    "{name} wins the colony race.": "{name} gagne la course des colonies.",
    "{rounds} rounds on {planet} are over. The largest colony wins.": "{rounds} tours sur {planet} sont terminés. La plus grande colonie gagne.",
    "You": "Toi",
    "Out": "Éliminé",
    "Left": "Parti",
    "Ready": "Prêt",
    "Host": "Hôte",
    "Start game": "Lancer la partie",
    "Waiting for the host to start the game…": "En attente du lancement par l'hôte…",
    "Leave room": "Quitter le salon",
    "Your game is running in room": "Ta partie se déroule dans le salon",
    "Rejoin": "Reprendre",
    "Round {round} of {total}": "Tour {round} sur {total}",
    "Multiplayer on {planet}: round {round} of {total}.": "Multijoueur sur {planet} : tour {round} sur {total}.",
    "Other players: {names}. Build, trade and be ready when you are done.": "Autres joueurs : {names}. Construis, fais du commerce et sois prêt quand tu as fini.",
    "Round {round} of {total}.": "Tour {round} sur {total}.",
    "You are ready for the next round.": "Tu es prêt pour le tour suivant.",
    "Waiting for: {names}.": "En attente de : {names}.",
    "The round is being resolved.": "Le tour est en cours de résolution.",
    "{n} inhabitants": "{n} habitants",
    "Ready for next round": "Prêt pour le tour suivant",
    "Waiting for the others…": "En attente des autres…",
    "Game finished": "Partie terminée",
    "Colony race": "Course des colonies",
    "Be the largest colony after {total} rounds. Every tile and every deposit can only be used by one player.": "Sois la plus grande colonie après {total} tours. Chaque case et chaque gisement ne peut être utilisé que par un seul joueur.",
    "Multiplayer · Round {round} of {total}": "Multijoueur · Tour {round} sur {total}",
    "Multiplayer · {planet}": "Multijoueur · {planet}",
    "{planet} · {count} of {max} players": "{planet} · {count} joueurs sur {max}",
    "{rounds} rounds · the largest colony wins": "{rounds} tours · la plus grande colonie gagne",
    "No offers yet. Make an offer to the other players.": "Aucune offre pour l'instant. Fais une offre aux autres joueurs.",
    "gives": "donne",
    "Cancel offer": "Annuler l'offre",
    "Accept": "Accepter",
    "accepted by {name}": "accepté par {name}",
    "cancelled": "annulé",
    "failed": "échoué",
    "{from} gave {to} {giveAmount} {give} for {wantAmount} {want}.": "{from} a donné à {to} {giveAmount} {give} contre {wantAmount} {want}.",
    "Deposit {kind} at {coord} is used up.": "Le gisement {kind} en {coord} est épuisé.",
    "{name} lost the colony.": "{name} a perdu sa colonie.",
    "{name} left the game.": "{name} a quitté la partie.",
    "{name} joined the room.": "{name} a rejoint le salon.",
    "The game has ended. {name} wins.": "La partie est terminée. {name} gagne.",
    "Field {coord} · occupied by another player": "Case {coord} · occupée par un autre joueur",
    "Pond": "Étang",
    "Deep Well Pump": "Pompe à puits profond",
    "Pond Pump": "Pompe d'étang",
    "Get water for the colony.": "Fournis de l'eau à la colonie.",
    "Temperate world with a thin oxygen atmosphere. The air is too thin for liquid water: ice lies on the ground, and an Ice Extractor and a Water Plant turn it into drinking water. Wind turbines run and animals live here, so a fence must surround the colony. Balanced deposits, 5–7 craters.": "Monde tempéré avec une fine atmosphère d'oxygène. L'air est trop fin pour de l'eau liquide : de la glace recouvre le sol, et un extracteur de glace et une usine de traitement de l'eau en font de l'eau potable. Les éoliennes tournent et des animaux vivent ici, une clôture doit donc entourer la colonie. Gisements équilibrés, 5–7 cratères.",
    "Airless world: wind turbines are locked, only solar arrays supply power. There is no liquid water: ice lies on the ground, and an Ice Extractor and a Water Plant turn it into drinking water. No animals live here, so no fence is needed. Lots of sand and rich silicon deposits (+4 silicon).": "Monde sans air : les éoliennes sont bloquées, seuls les panneaux solaires fournissent de l'électricité. Il n'y a pas d'eau liquide : de la glace recouvre le sol, et un extracteur de glace et une usine de traitement de l'eau en font de l'eau potable. Aucun animal ne vit ici, aucune clôture n'est donc nécessaire. Beaucoup de sable et de riches gisements de silicium (+4 silicium).",
    "Water on this planet comes from deep wells. Build a Deep Well Pump.": "Sur cette planète, l'eau vient de puits profonds. Construis une pompe à puits profond.",
    "On this planet water comes from ponds. Build a Pond Pump on a pond tile.": "Sur cette planète, l'eau vient des étangs. Construis une pompe d'étang sur une case d'étang.",
    "This planet has liquid water. Build a pump instead: Deep Well Pump or Pond Pump.": "Sur cette planète, l'eau est liquide. Construis plutôt une pompe : pompe à puits profond ou pompe d'étang.",
    "Look for the water buildings in the Industry category.": "Les bâtiments d'eau se trouvent dans la catégorie Industrie.",
    "{name} cannot be built on this planet.": "{name} ne peut pas être construit sur cette planète.",
    "{name} cannot cross a pond.": "{name} ne peut pas traverser un étang.",
    "Route the connection around the pond over rock, gravel or sand.": "Fais passer le raccordement autour de l'étang, sur la roche, le gravier ou le sable.",
    "{name} cannot be built on a pond.": "{name} ne peut pas être construit sur un étang.",
    "Only a Pond Pump can stand on a pond tile. Choose a tile of rock, gravel or sand.": "Seule une pompe d'étang peut se placer sur une case d'étang. Choisis une case de roche, de gravier ou de sable.",
    "Only on a pond tile, not on land.": "Uniquement sur une case d'étang, pas sur la terre ferme.",
    "by Digiseb is open source software.": "par Digiseb est un logiciel libre.",
    "GPLv3 License": "Licence GPLv3",
    "GitHub repository": "Dépôt GitHub",
    "Skip to main content": "Aller au contenu principal",
    "Map: use the arrow keys to move the cursor. Press Enter or Space to build or select a tile. Press M or use the Go to map button to return to the map.": "Carte : déplace le curseur avec les flèches. Avec Entrée ou Espace, construis ou sélectionne la case. Avec M ou le bouton « Aller à la carte », reviens à la carte.",
    "Amount": "Quantité",
    "Open the game guide": "Ouvrir le guide du jeu",
    "Guide": "Guide",
    "Game guide": "Guide du jeu",
    "Loading guide…": "Chargement du guide…",
    "The guide could not be loaded. Open the online guide instead.": "Le guide n'a pas pu être chargé. Ouvre plutôt le guide en ligne.",
    "Open online guide": "Ouvrir le guide en ligne",
    "Land together on one planet. Every tile and every deposit can only be used by one player. Trade resources with the others, and have the largest colony after the last round to win.": "Atterris ensemble sur une planète. Chaque case et chaque gisement ne peut être utilisé que par un seul joueur. Échange des ressources avec les autres et aie la plus grande colonie après le dernier tour pour gagner.",
    "Game mode": "Mode de jeu",
    "Fast": "Rapide",
    "Standard": "Standard",
    "Hard": "Difficile",
    "Fast: many starting resources, high consumption, short game with {rounds} rounds in multiplayer.": "Rapide : beaucoup de ressources de départ, consommation élevée, partie courte avec {rounds} tours en multijoueur.",
    "Standard: medium starting resources, lower consumption, {rounds} rounds in multiplayer.": "Standard : ressources de départ moyennes, consommation réduite, {rounds} tours en multijoueur.",
    "Hard: few starting resources, low consumption, long tough game with {rounds} rounds in multiplayer.": "Difficile : peu de ressources de départ, consommation réduite, partie longue et exigeante avec {rounds} tours en multijoueur.",
    "Campaign missions keep their fixed balance. The mode applies to free play and multiplayer.": "Les missions de campagne gardent leur équilibre fixe. Le mode s'applique au jeu libre et au multijoueur.",
    "Copy session link": "Copier le lien de session",
    "Session link copied.": "Lien de session copié.",
    "Session link": "Lien de session",
    "Surface": "Surface",
    "unsuitable": "inadapté",
    "Canvas 2D is not supported.": "Canvas 2D n'est pas pris en charge.",
    "Rejoin with this link after a reload or in another tab.": "Rejoins la partie avec ce lien après un rechargement ou dans un autre onglet.",
    "{mode} · {rounds} rounds · the largest colony wins": "{mode} · {rounds} tours · la plus grande colonie gagne",
    "{mode} · Round {round} of {total}": "{mode} · Tour {round} sur {total}",
    "Mode: {mode}. Be the largest colony after {total} rounds. Every tile and every deposit can only be used by one player.": "Mode : {mode}. Aie la plus grande colonie après {total} tours. Chaque case et chaque gisement ne peut être utilisé que par un seul joueur.",
    "Mode: {mode}.": "Mode : {mode}.",
    "Turns ice, well water or pond water into drinking water. Up to 5 runs per round.": "Transforme la glace, l’eau de puits ou l’eau d’étang en eau potable. Jusqu’à 5 cycles par tour.",
    "Pumps liquid water up from deep underground. A Water Plant turns it into drinking water.": "Pompe l’eau liquide du sous-sol profond. Une usine de traitement de l'eau en fait de l’eau potable.",
    "Draws liquid water from a pond. A Water Plant turns it into drinking water.": "Puise l’eau liquide d’un étang. Une usine de traitement de l'eau en fait de l’eau potable.",
    "4 ore → 6 metal · up to 5 runs": "4 minerai → 6 métal · jusqu’à 5 cycles",
    "Melts ore into metal. Metal is needed for almost every building. Up to 5 runs per round.": "Fait fondre le minerai en métal. Le métal sert à presque tous les bâtiments. Jusqu’à 5 cycles par tour.",
    "4 silicon → 1 semiconductor · up to 5 runs": "4 silicium → 1 semi-conducteur · jusqu’à 5 cycles",
    "Makes semiconductors for power, water and medicine. Up to 5 runs per round.": "Produit des semi-conducteurs pour l’électricité, l’eau et les médicaments. Jusqu’à 5 cycles par tour.",
    "No water source or not enough ice: this building is not producing.": "Pas de source d’eau ou pas assez de glace : ce bâtiment ne produit pas.",
    "No free capacity in a Water Plant. Build a Water Plant.": "Pas de capacité libre dans une usine de traitement de l'eau. Construis une usine de traitement de l'eau.",
    "On planets with no or very thin air, build an Ice Extractor and a Water Plant. On other planets, build a Deep Well Pump or a Pond Pump on a pond tile, and a Water Plant. One Water Plant processes up to five sources. All must be connected to the base.": "Sur les planètes sans air ou avec un air très fin, construis un extracteur de glace et une usine de traitement de l'eau. Sur les autres planètes, construis une pompe à puits profond ou une pompe d’étang sur une case d’étang, et une usine de traitement de l'eau. Une usine de traitement de l'eau traite jusqu’à cinq sources. Tout doit être relié à la base.",
    "Green, Earth-like world with a breathable atmosphere and a mild climate. Water is liquid: ponds cover parts of the land. A Pond Pump draws water from a pond, and a Water Plant turns it into drinking water. Wind turbines run and animals live here, so a fence must surround the colony. Fewer craters (3–6) and slightly richer deposits.": "Monde vert et semblable à la Terre, avec une atmosphère respirable et un climat doux. L’eau est liquide : des étangs couvrent une partie du sol. Une pompe d’étang puise l’eau d’un étang, et une usine de traitement de l'eau en fait de l’eau potable. Les éoliennes tournent et des animaux vivent ici, une clôture doit donc entourer la colonie. Moins de cratères (3–6) et des gisements un peu plus riches.",
    "Volcanic world with a dense, oxygen-free atmosphere. The ground is dry: a Deep Well Pump brings liquid water up from deep underground, and a Water Plant turns it into drinking water. Wind turbines run, but there are no animals and no fence is needed. Many craters (8–10), but rich ore deposits (+4 ore).": "Monde volcanique avec une atmosphère dense sans oxygène. Le sol est sec : une pompe à puits profond fait remonter de l’eau liquide des profondeurs, et une usine de traitement de l'eau en fait de l’eau potable. Les éoliennes tournent, mais il n’y a pas d’animaux et aucune clôture n’est nécessaire. Beaucoup de cratères (8–10), mais de riches gisements de minerai (+4 minerai).",
    "Forecast: drinking water shortage. Check the water pipes and build a water source with a water plant, or a wastewater plant.": "Prévision : manque d’eau potable. Vérifie les conduites d’eau et construis une source d’eau avec une usine de traitement de l'eau, ou une station d’épuration.",
    "{balance}. Check the connections and build a water source with a water plant, or a wastewater plant.": "{balance}. Vérifie les raccordements et construis une source d’eau avec une usine de traitement de l'eau, ou une station d’épuration.",
    "+8 ore per round": "+8 minerai par tour",
    "+10 housing · +15 energy · +2 satisfaction": "+10 logements · +15 énergie · +2 satisfaction",
    "+40 O₂ per round": "+40 O₂ par tour",
    "+40 food · +3 O₂": "+40 nourriture · +3 O₂",
    "10 water + 6 energy": "10 eau + 6 énergie",
    "+25 energy per round": "+25 énergie par tour",
    "+20 energy per round": "+20 énergie par tour",
    "4 water + 4 energy": "4 eau + 4 énergie",
    "6 energy": "6 énergie",
    "4 ore per run + 6 energy": "4 minerai par cycle + 6 énergie",
    "4 silicon per run + 6 energy": "4 silicium par cycle + 6 énergie",
    "+20 water per run · up to 5 runs": "+20 eau par cycle · jusqu'à 5 cycles",
    "input per run + 6 energy": "ressource par cycle + 6 énergie",
    "+20 water per round (through a Water Plant)": "+20 eau par tour (via une usine de traitement de l'eau)",
    "Cleans 120 wastewater → 80 water": "Traite 120 d'eaux usées → 80 d'eau",
    "+4 ice per round": "+4 glace par tour",
    "Reach 60 residents.": "Atteins 60 habitants.",
    "{balance}. A greenhouse supplies +40 food per round.": "{balance}. Une serre fournit +40 nourriture par tour.",
    "Forecast: food shortage. A greenhouse supplies +40 food per round.": "Prévision : pénurie de nourriture. Une serre fournit +40 nourriture par tour.",
    "Occupancy": "Occupation",
    "Hygiene": "Hygiène",
    "Overcrowded": "Surpeuplé",
    "Optimal": "Optimal",
    "ok": "correct",
    "Housing · {percent} % occupied": "Logements · {percent} % occupés",
    "Overcrowded: {excess} people without housing – hygiene {hygiene} %, more infections and dissatisfaction.": "Surpeuplement : {excess} personnes sans logement – hygiène {hygiene} %, plus d'infections et de mécontentement.",
    "Optimal occupancy ({percent} %) – high satisfaction and good hygiene.": "Occupation optimale ({percent} %) – forte satisfaction et bonne hygiène.",
    "Occupancy {percent} % – below the optimal range (80–100 %).": "Occupation {percent} % – en dessous de la plage optimale (80–100 %).",
    "Overcrowded – build a Habitat so everyone has room.": "Surpeuplé – construis un habitat pour que chacun ait de la place.",
    "Overcrowded housing – satisfaction and hygiene are falling!": "Logements surpeuplés – la satisfaction et l'hygiène baissent !",
    "{excess} people have no proper housing. Build habitats: overcrowding causes dissatisfaction, illness and infections.": "{excess} personnes n'ont pas de vrai logement. Construis des habitats : le surpeuplement cause mécontentement, maladies et infections.",
    "1 building has no workers!": "1 bâtiment n'a pas de travailleurs !",
    "{count} buildings have no workers!": "{count} bâtiments n'ont pas de travailleurs !",
    "Not enough adults for all jobs. {names} are idle. Build habitats so more colonists move in.": "Pas assez d'adultes pour tous les emplois. {names} restent sans travail. Construis des habitats pour accueillir plus d'habitants.",
    "Understaffed": "Sous-effectif",
    "Not enough workers: this building is not producing.": "Pas assez de travailleurs : ce bâtiment ne produit pas.",
    "Recycling Station": "Station de recyclage",
    "Recycles waste and recovers metal. Keeps hygiene high.": "Recycle les déchets et récupère du métal. Maintient une bonne hygiène.",
    "Cleans 60 waste → 2 metal": "Traite 60 déchets → 2 métal",
    "Waste": "Déchets",
    "Understaffed – facilities run at {percent} % output!": "Sous-effectif – les installations tournent à {percent} % de leur rendement !",
    "{adults} adults cover {jobs} jobs. Build habitats so more colonists move in.": "Les {adults} adultes occupent {jobs} postes. Construis des habitats pour accueillir plus d'habitants.",
    "Understaffed: running at {percent} % output.": "Sous-effectif : tourne à {percent} % du rendement.",
    "Too much waste – hygiene is suffering!": "Trop de déchets – l'hygiène en souffre !",
    "Waste stock {after} · Build a recycling station to keep the colony clean.": "Stock de déchets {after} · Construis une station de recyclage pour garder la colonie propre.",
    "No waste to recycle.": "Aucun déchet à recycler.",
    "Build a Recycling Station.": "Construis une station de recyclage.",
    "It recycles waste, recovers metal and keeps hygiene high. Needs energy and a connection.": "Elle recycle les déchets, récupère du métal et maintient une bonne hygiène. A besoin d’énergie et d’un raccordement.",
    "Waste · {after} stock": "Déchets · stock {after}",
    "Too much waste lowers hygiene: −{penalty} % hygiene, higher infection risk.": "Trop de déchets fait baisser l'hygiène : −{penalty} % d'hygiène, risque d'infection plus élevé.",
    "Waste is under control – hygiene is fine.": "Les déchets sont maîtrisés – l’hygiène est bonne.",
    "+{m} recycled": "+{m} recyclé",
    "Welcome": "Bienvenue",
    "Choose your language": "Choisis ta langue",
    "New single player": "Nouvelle partie solo",
    "Continue single player": "Continuer une partie solo",
    "Multiplayer mode": "Mode multijoueur",
    "Sign in or create an account": "Se connecter ou créer un compte",
    "An account keeps your progress and saved games on this device.": "Un compte conserve ta progression et tes parties sauvegardées sur cet appareil.",
    "Back": "Retour",
    "Go to map": "Aller à la carte",
    "Focus the map with the cursor": "Donner le focus à la carte avec le curseur",
"Read the game guide": "Lire le guide du jeu",
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);

/* ---- js/lang/es.js ---- */
/*
 * Exo-Manager – Paquete de idioma español
 * Keys are the English base texts from js/lang/en.js.
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 */
(function (root) {
  'use strict';
  const i18n = root.Exo && root.Exo.i18n;
  if (!i18n) return;
  i18n.add('es', {
    "Condition": "Estado",
    "Ruined": "En ruinas",
    "Repair for {cost}": "Reparar por {cost}",
    "Repair ruin for {cost}": "Reparar ruina por {cost}",
    "{name} repaired.": "{name} reparado.",
    "Condition is back at 100 %. Cost: {cost}.": "Estado de nuevo al 100 %. Coste: {cost}.",
    "Not enough building material for the repair.": "No hay suficientes materiales para la reparación.",
    "Missing: {parts}.": "Falta: {parts}.",
    "Not enough metal for the repair.": "No hay suficiente metal para la reparación.",
    "Maintenance": "Mantenimiento",
    "{n} · due this round": "{n} · se paga esta ronda",
    "{n} every 2 rounds": "{n} cada 2 rondas",
    "Broken – only a ruin is left. Repair the building to use it again.": "Averiado – solo queda una ruina. Repara el edificio para volver a usarlo.",
    "Wearing out. Repair the building to restore it.": "Se está desgastando. Repara el edificio para restaurarlo.",
    "{count} building broke down into a ruin!": "¡{count} edificio se ha convertido en ruina!",
    "{count} buildings broke down into ruins!": "¡{count} edificios se han convertido en ruinas!",
    "{count} building is wearing out!": "¡{count} edificio se está desgastando!",
    "{count} buildings are wearing out!": "¡{count} edificios se están desgastando!",
    "No metal for maintenance: {names}. Repair the ruins in their building panel and expand the metal supply.": "No hay metal para el mantenimiento: {names}. Repara las ruinas en su ficha de edificio y amplía el suministro de metal.",
    "No metal for maintenance. Repair worn buildings in their building panel and expand the metal supply.": "No hay metal para el mantenimiento. Repara los edificios desgastados en su ficha y amplía el suministro de metal.",
    "{names}: no metal for maintenance – wearing out": "{names}: sin metal para el mantenimiento – se desgastan",
    "Earth-like": "Similar a la Tierra",
    "breathable atmosphere": "atmósfera respirable",
    "Four worlds with their own deposits": "Cuatro mundos con sus propios yacimientos",
    "A building already stands on this tile and passes the connection on. Choose a free tile.": "Ya hay un edificio en esta casilla y transmite la conexión. Elige una casilla libre.",
    "{summary} Click a free tile (not the base, a crater or a building). A building can later be built on a connection tile. Cost: {cost}.": "{summary} Haz clic en una casilla libre (ni el campamento base, ni un cráter ni un edificio). Un edificio puede construirse más tarde sobre una casilla de conexión. Coste: {cost}.",
    "Not enough water: this building is not producing.": "No hay suficiente agua: este edificio no produce.",
    "Not enough ore: this building is not producing.": "No hay suficiente mineral: este edificio no produce.",
    "Not enough silicon: this building is not producing.": "No hay suficiente silicio: este edificio no produce.",
    "{n} cleaned": "{n} limpiados",
    "No wastewater to clean.": "No hay aguas residuales que limpiar.",
    "No animals": "Sin animales",
    "Food, water or energy shortages drove health to 0. Check that all buildings are connected to the base, extend the fence if needed, and expand the supply.": "La falta de comida, agua o energía llevó la salud a 0. Comprueba que todos los edificios estén conectados al campamento base, amplía la valla si hace falta y refuerza el suministro.",
    "Exo-Manager: a free browser base-building strategy game. Found a colony on an alien planet, build habitats and connections, keep animals out with a fence, protect your settlers and start the campaign or free play.": "Exo-Manager: un juego gratuito de estrategia y construcción de bases en el navegador. Funda una colonia en un planeta alienígena, construye hábitats y conexiones, mantén a los animales fuera con una valla, protege a tus colonos y empieza la campaña o el juego libre.",
    "Attack strength {strength}. Close the fence around the base and all buildings – or connect it to the edge of the field.": "Fuerza del ataque: {strength}. Cierra la valla alrededor de la base y de todos los edificios, o conéctala al borde del campo.",
    "The fence around the colony held: attack strength {strength}.": "La valla alrededor de la colonia aguantó: fuerza de ataque {strength}.",
    "A fence is already on this tile.": "Ya hay una valla en esta casilla.",
    "Each tile can hold only one fence.": "Cada casilla solo puede llevar una valla.",
    "{summary} Click an open tile or an existing building (not the base or a crater). Each fenced tile costs {cost}.": "{summary} Haz clic en una casilla libre o en un edificio existente (ni la base ni un cráter). Cada casilla de valla cuesta {cost}.",
    "Fence tile placed.": "Casilla de valla colocada.",
    "The fence is closed around the colony. Wild animals cannot get in.": "La valla está cerrada alrededor de la colonia. Los animales salvajes no pueden entrar.",
    "The fence is not closed yet. It must surround the base and all buildings – or connect to the edge of the field.": "La valla aún no está cerrada. Debe rodear la base y todos los edificios, o llegar hasta el borde del campo.",
    "{name} built – the fence is not closed!": "¡{name} construido – la valla no está cerrada!",
    "Wild animals can get in. Extend the fence so it surrounds the base and all buildings, or connect it to the edge of the field.": "Los animales salvajes pueden entrar. Amplía la valla para que rodee la base y todos los edificios, o conéctala al borde del campo.",
    "No animals on this planet – no fence needed.": "No hay animales en este planeta – no hace falta valla.",
    "Fence closed around the colony – attack strength {strength} cannot get in.": "La valla cierra la colonia: la fuerza de ataque {strength} no puede entrar.",
    "Fence not closed – {n} deaths threaten (attack strength {strength}).": "La valla no está cerrada: amenazan {n} muertes (fuerza de ataque {strength}).",
    "Encloses the colony · keeps animals out": "Rodea la colonia · mantiene a los animales fuera",
    "Fences join up with fence tiles and buildings next to them. A fence that ends at the edge of the field is closed there. A closed fence around the base and all buildings keeps wild animals out. Closed habitats need no fence around each building. On planets without animals no fence is needed.": "Las vallas se unen a las casillas de valla y a los edificios vecinos. Una valla que termina en el borde del campo queda cerrada allí. Una valla cerrada alrededor de la base y de todos los edificios mantiene fuera a los animales salvajes. Los hábitats cerrados no necesitan valla alrededor de cada edificio. En planetas sin animales no hace falta valla.",
    "Wild animals attack the colony on planets with an oxygen atmosphere. Fences join up like connections and with buildings. A fence that ends at the edge of the field is closed there. A closed fence around the base and all buildings keeps the animals out.": "Los animales salvajes atacan la colonia en planetas con atmósfera de oxígeno. Las vallas se unen como las conexiones y a los edificios. Una valla que termina en el borde del campo queda cerrada allí. Una valla cerrada alrededor de la base y de todos los edificios mantiene fuera a los animales.",
    "Without a connection this building does not work.": "Sin conexión, este edificio no funciona.",
    "Power shortage: this building runs at reduced power.": "Escasez de energía: este edificio funciona a potencia reducida.",
    "Base camp": "Campamento base",
    "Workers": "Trabajadores",
    "Workforce: {n} adults in the colony": "Mano de obra: {n} adultos en la colonia",
    "Output per round": "Producción por ronda",
    "Running costs per round": "Consumo por ronda",
    "Connections": "Conexiones",
    "Field {coord} · {terrain}": "Casilla {coord} · {terrain}",
    "Building": "Edificio",
    "Close": "Cerrar",
    "Connected": "Conectado",
    "Not connected": "No conectado",
    "Road": "Camino",
    "Power cable": "Cable eléctrico",
    "Water pipe": "Tubería de agua",
    "Without a connection they do not work: {names}{more}. Pick a connection tile in the Basics category and lay tiles from the base to the building. Buildings that stand directly next to each other are connected automatically.": "Sin conexión no funcionan: {names}{more}. Elige una casilla de conexión en la categoría Básicos y coloca casillas desde el campamento base hasta el edificio. Los edificios que están directamente al lado se conectan automáticamente.",
    "{balance}. Check the connections and build a solar array, a wind turbine or a habitat.": "{balance}. Revisa las conexiones y construye un campo solar, un aerogenerador o un hábitat.",
    "A connection is already on this tile.": "Ya hay una conexión en esta casilla.",
    "This tile is already connected. Choose a free tile.": "Esta casilla ya está conectada. Elige una casilla libre.",
    "Needs a connection to the base. Directly next to the base or next to a connected building it needs no line.": "Necesita una conexión con el campamento base. Directamente junto al campamento base o junto a un edificio conectado no necesita línea.",
    "Connection tiles: {tiles} · supplied buildings: {served}. Buildings directly next to each other are connected automatically and pass the connection on.": "Casillas de conexión: {tiles} · edificios abastecidos: {served}. Los edificios directamente al lado se conectan automáticamente y transmiten la conexión.",
    "Connect it with tiles from the base in the Basics category, or place it directly next to the base or a connected building.": "Coloca casillas desde el campamento base hasta el edificio en la categoría Básicos, o colócalo directamente junto al campamento base o a un edificio conectado.",
    "Needs a connection": "Necesita conexión",
    "{n} without a connection": "{n} sin conexión",
    "Buildings next to each other connect automatically": "Los edificios contiguos se conectan automáticamente",
    "Connect a building with one click.": "Conecta un edificio con un clic.",
    "Connects buildings to the base · carries path, power and water": "Conecta edificios con el campamento base · lleva camino, electricidad y agua",
    "Connects a tile to the base. Each connection tile carries path, power cable and water pipe together. Buildings that stand directly next to each other are connected automatically and pass the connection on.": "Conecta una casilla con el campamento base. Cada casilla de conexión lleva camino, cable eléctrico y tubería de agua juntos. Los edificios que están directamente al lado se conectan automáticamente y transmiten la conexión.",
    "Buildings directly next to the base or to another connected building need no line. For a gap, pick \"Connection\" in the \"Basics\" category and click a tile. Each connection tile carries path, power cable and water pipe together. Buildings directly next to each other share the connection.": "Los edificios directamente junto al campamento base o junto a otro edificio conectado no necesitan línea. Para un hueco, elige «Conexión» en la categoría «Básicos» y haz clic en una casilla. Cada casilla de conexión lleva camino, cable eléctrico y tubería de agua juntos. Los edificios directamente al lado comparten la conexión.",
    "Only on gravel or sand. Food only grows with water, energy and a connection to the base.": "Solo en grava o arena. La comida solo crece con agua, energía y una conexión con el campamento base.",
    "The clinic produces medicine and improves health. It needs water and a connection to the base.": "La clínica produce medicamentos y mejora la salud. Necesita agua y una conexión con el campamento base.",
    "Only on rock. It cleans wastewater and returns water to the supply.": "Solo en roca. Limpia las aguas residuales y devuelve el agua al circuito.",
    "Small colony, clear tasks. Get to know terrain, deposits and connections. Buildings next to each other connect automatically.": "Colonia pequeña, tareas claras. Conoce el terreno, los depósitos y las conexiones. Los edificios contiguos se conectan automáticamente.",
    "The colony is growing. Watch the terrain, the deposits and the connections. Buildings next to each other are connected automatically.": "La colonia crece. Vigila el terreno, los depósitos y las conexiones. Los edificios contiguos se conectan automáticamente.",
    "Big colony, harsh conditions. Keep connections, protection and supplies intact.": "Colonia grande, condiciones duras. Mantén intactas las conexiones, la protección y el suministro.",
    "{count} building is not connected!": "¡{count} edificio no está conectado!",
    "{count} buildings are not connected!": "¡{count} edificios no están conectados!",
    "It will grow up after {rounds} rounds and then start a family.": "Crecerá después de {rounds} rondas y luego fundará una familia.",
    "They will grow up after {rounds} rounds and then start families.": "Crecerán después de {rounds} rondas y luego fundarán familias.",
    "colonist": "colono",
    "colonists": "colonos",
    "medicine": "medicamento",
    "medicines": "medicamentos",
    " Food is running short too.": " También falta comida.",
    " from old stockpiles.": " de antiguas reservas.",
    " In addition, 1 death from lack of oxygen.": " Además, 1 muerte por falta de oxígeno.",
    " Water is running short too.": " También falta agua.",
    ", +{count} medicine": ", +{count} de medicamentos",
    "\"{colony}\" · {level} · Round {round}. You can find it on the start page under \"Saved games\".": "«{colony}» · {level} · Ronda {round}. La encontrarás en la página de inicio en «Partidas guardadas».",
    "{adults} adults · {children} children": "{adults} adultos · {children} niños",
    "{balance} · Stock: {value} energy.": "{balance} · Reservas: {value} de energía.",
    "{balance} · Stock: {value} food.": "{balance} · Reservas: {value} de comida.",
    "{balance} · Stock: {value} O₂.": "{balance} · Reservas: {value} de O₂.",
    "{balance} · Stock: {value} water.": "{balance} · Reservas: {value} de agua.",
    "{balance}. Build an oxygen habitat.": "{balance}. Construye un hábitat de oxígeno.",
    "{balance}. Secure food, water and medical care.": "{balance}. Asegura comida, agua y atención médica.",
    "{connection} · Ongoing: {upkeep}": "{connection} · Consumo: {upkeep}",
    "{count} {medicine} used. The colony stays healthy.": "Se usaron {count} {medicine}. La colonia sigue sana.",
    "{count} children born": "{count} niños nacidos",
    "{count} children grown up": "{count} niños se hicieron adultos",
    "{count} children have grown up!": "¡{count} niños se han hecho adultos!",
    "{count} children were born!": "¡Han nacido {count} niños!",
    "{count} medicine was missing. A clinic produces medicine every round.": "Medicamentos que faltaron: {count}. Una clínica produce medicamentos cada ronda.",
    "{detail} Next goal: {goal}": "{detail} Próximo objetivo: {goal}",
    "{done} of {total} missions completed": "{done} de {total} misiones completadas",
    "{level} · Round {round} · {planet}.": "{level} · Ronda {round} · {planet}.",
    "{mode} · Goal {target}": "{mode} · Objetivo {target}",
    "{n} more inhabitants": "Faltan {n} habitantes",
    "{name} built – but oxygen is running out!": "¡{name} construido, pero se acaba el oxígeno!",
    "{name} built – but there is not enough food!": "¡{name} construido, pero no hay comida suficiente!",
    "{name} built – but there is not enough water!": "¡{name} construido, pero no hay agua suficiente!",
    "{name} built – not connected yet.": "{name} construido, aún sin conexión.",
    "{name} built – not enough power!": "¡{name} construido, pero no hay energía suficiente!",
    "{name} built.": "{name} construido.",
    "{name} cannot be built here.": "{name} no se puede construir aquí.",
    "{name} cannot be built in a crater.": "{name} no se puede construir en un cráter.",
    "{name} cannot be placed in a crater.": "{name} no se puede colocar en un cráter.",
    "{name} laid.": "{name} colocado.",
    "{name} needs {need}.": "{name} necesita {need}.",
    "{name} selected.": "{name} seleccionado.",
    "{pop}/{target} inhabitants": "{pop}/{target} habitantes",
    "{reason} Round {round}.": "{reason} Ronda {round}.",
    "{summary} Running: {card} ({upkeep}).": "{summary} En funcionamiento: {card} ({upkeep}).",
    "+{metal} metal, +{chips} semiconductors": "+{metal} de metal, +{chips} de semiconductores",
    "+{n} manufactured": "+{n} fabricados",
    "+{n} smelted": "+{n} fundidos",
    "+2 medicine · +3 health": "+2 medicamentos · +3 de salud",
    "+2 food · +2 water · +1 O₂": "+2 de comida · +2 de agua · +1 de O₂",
    "+2 health · better protection": "+2 de salud · mejor protección",
    "+25 % material yield": "+25 % de rendimiento de materiales",
    "+3 silicon per round": "+3 de silicio por ronda",
    "+50 % births · +1 satisfaction": "+50 % de natalidad · +1 de satisfacción",
    "−50 % births · −2 satisfaction": "−50 % de natalidad · −2 de satisfacción",
    "1 child born": "1 niño nacido",
    "1 child grown up": "1 niño se hizo adulto",
    "1 O₂ + 1 water": "1 O₂ + 1 de agua",
    "16 × 12 tiles · {atmosphere}": "16 × 12 casillas · {atmosphere}",
    "A building already stands on this tile. Choose a free tile.": "Ya hay un edificio en esta casilla. Elige una casilla libre.",
    "A child has grown up!": "¡Un niño se ha hecho adulto!",
    "A child was born!": "¡Ha nacido un niño!",
    "a deposit": "un yacimiento",
    "A new sky, an empty planet and you right in the middle. Found your colony, bring water, air and power to the people and watch a small landing craft turn into a home.": "Un cielo nuevo, un planeta vacío y tú en medio. Funda tu colonia, lleva agua, aire y energía a la gente y observa cómo una pequeña nave de aterrizaje se convierte en un hogar.",
    "a silicon deposit": "un yacimiento de silicio",
    "Adults": "Adultos",
    "Adults can now start families of their own. {balance}.": "Los adultos ya pueden formar sus propias familias. {balance}.",
    "Again": "Otra vez",
    "All steps done – good luck growing!": "¡Todos los pasos completados! Buena suerte haciendo crecer la colonia.",
    "All texts were switched immediately.": "Todos los textos se cambiaron al instante.",
    "an ice deposit": "un yacimiento de hielo",
    "An infection wiped out the colony.": "Una infección acabó con la colonia.",
    "an ore deposit": "un yacimiento de mineral",
    "Automatic": "Automática",
    "Back to the start page (the game is saved automatically)": "Volver a la página de inicio (la partida se guarda automáticamente)",
    "Balance per round": "Balance por ronda",
    "Balance: O₂ {oxygen} · Food {food} · Water {water} · Energy {energy}": "Balance: O₂ {oxygen} · Comida {food} · Agua {water} · Energía {energy}",
    "Balanced": "Equilibrado",
    "BASE": "BASE",
    "Basics": "Básicos",
    "Better logistics: +2 food, +2 water and +1 O₂ per round.": "Mejor logística: +2 de comida, +2 de agua y +1 de O₂ por ronda.",
    "Birth progress": "Progreso de natalidad",
    "Birth progress: {percent} %.": "Progreso de natalidad: {percent} %.",
    "Both supply energy. Wind turbines only run on planets with an atmosphere. Otherwise you need solar arrays.": "Ambos aportan energía. Los aerogeneradores solo funcionan en planetas con atmósfera. Si no, necesitas campos solares.",
    "Breakout": "Despegue",
    "Browser storage is not available or the save is incomplete.": "El almacenamiento del navegador no está disponible o la partida está incompleta.",
    "Build": "Construir",
    "Build a Clinic.": "Construye una clínica.",
    "Build a Greenhouse.": "Construye un invernadero.",
    "Build a Habitat.": "Construye un hábitat.",
    "Build a Safety Fence.": "Construye una valla de seguridad.",
    "Build a Silicon Quarry and a Semiconductor Plant.": "Construye una cantera de silicio y una fábrica de semiconductores.",
    "Build a Solar Array or a Wind Turbine.": "Construye un campo solar o un aerogenerador.",
    "Build a Wastewater Plant.": "Construye una planta de aguas residuales.",
    "Build an Ore Mine and a Smelter.": "Construye una mina de mineral y una fundición.",
    "Build an Oxygen Habitat.": "Construye un hábitat de oxígeno.",
    "Build bar and round controls": "Barra de construcción y control de rondas",
    "Build more habitats and greenhouses. Children grow up after 3 rounds and then start families.": "Construye más hábitats e invernaderos. Los niños se hacen adultos tras 3 rondas y luego forman familias.",
    "Build solar arrays for power instead.": "Construye campos solares para obtener energía.",
    "Building categories": "Categorías de construcción",
    "Building costs stock · Facilities need a connection": "Construir cuesta reservas · Las instalaciones necesitan conexión",
    "Buildings": "Edificios",
    "Campaign": "Campaña",
    "Campaign with three missions or free play": "Campaña de tres misiones o juego libre",
    "Canvas could not be started.": "No se pudo iniciar el lienzo.",
    "Category \"{name}\" opened.": "Categoría «{name}» abierta.",
    "Cheap in semiconductors, delivers slightly less power than solar.": "Barato en semiconductores; da algo menos de energía que un campo solar.",
    "Child support: birth progress +50 % and +1 satisfaction per round.": "Apoyo a la infancia: progreso de natalidad +50 % y +1 de satisfacción por ronda.",
    "Children": "Niños",
    "Children grow up after 3 rounds and then start families.": "Los niños se hacen adultos tras 3 rondas y luego forman familias.",
    "Choose a policy": "Elige una política",
    "Choose a free tile and a known structure.": "Elige una casilla libre y una estructura conocida.",
    "Choose a planet": "Elige un planeta",
    "Choose a structure.": "Elige una estructura.",
    "Choose a tile inside the grid.": "Elige una casilla dentro de la cuadrícula.",
    "Chronicle": "Crónica",
    "Cleans wastewater, returns water and lowers the infection risk.": "Limpia aguas residuales, devuelve agua y reduce el riesgo de infección.",
    "Clinic & Lab": "Clínica y laboratorio",
    "Colony": "Colonia",
    "Colony management": "Gestión de la colonia",
    "Colony map with 16 columns and 12 rows": "Mapa de la colonia con 16 columnas y 12 filas",
    "Colony name": "Nombre de la colonia",
    "Colony simulation in your browser": "Simulación de colonias en tu navegador",
    "Connection": "Conexión",
    "Continue": "Continuar",
    "Cost: {cost} · {card}.": "Coste: {cost} · {card}.",
    "covered": "cubierto",
    "Crater": "Cráter",
    "Craters are locked for all structures. Allowed here: {allowed}.": "Los cráteres están bloqueados para todas las estructuras. Permitido aquí: {allowed}.",
    "Craters are locked. Choose a tile of rock, gravel or sand.": "Los cráteres están bloqueados. Elige una casilla de roca, grava o arena.",
    "Delete": "Eliminar",
    "dense atmosphere": "atmósfera densa",
    "Dense atmosphere": "Atmósfera densa",
    "Deposits": "Yacimientos",
    "done": "completada",
    "Done": "Completada",
    "Drills water ice for the water plant.": "Extrae hielo para la planta de agua.",
    "e.g. A. Vogel": "p. ej., A. Vogel",
    "e.g. Nova Prime": "p. ej., Nova Prime",
    "Endurance": "Resistencia",
    "Energy": "Energía",
    "Energy is falling.": "La energía está bajando.",
    "Energy shortage ahead": "Se prevé escasez de energía",
    "Exo-Manager – Colony Simulation & Base-Building Strategy in Your Browser": "Exo-Manager – Simulación de colonias y estrategia de construcción en tu navegador",
    "Exo-Manager – Colony Simulation in Your Browser": "Exo-Manager – Simulación de colonias en tu navegador",
    "Exo-Manager, base building, colony simulation, browser game, strategy game, management game, free, no download": "Exo-Manager, construcción de bases, simulación de colonias, juego de navegador, juego de estrategia, juego de gestión, gratis, sin descarga",
    "Expansion": "Expansión",
    "Extracts ore for the smelter.": "Extrae mineral para la fundición.",
    "Family": "Familia",
    "Gender Segregation": "Separación de sexos",
    "Separate living areas for men and women: birth progress falls by 50 % and satisfaction drops by 2 per round.": "Zonas de vida separadas para hombres y mujeres: el progreso de natalidad baja un 50 % y la satisfacción baja 2 por ronda.",
    "Field —": "Casilla —",
    "Field {coord} · {name}": "Casilla {coord} · {name}",
    "Field {coord} · {rest}": "Casilla {coord} · {rest}",
    "Field {coord} · Base camp": "Casilla {coord} · Campamento base",
    "Fix shortages – without reliable supply the colony does not grow.": "Resuelve las carencias: sin un suministro fiable, la colonia no crece.",
    "Policies tell the colony what matters most next.": "Las políticas indican a la colonia qué es más importante ahora.",
    "Politics": "Política",
    "Politics: {name}.": "Política: {name}.",
    "Follow the steps in the sidebar.": "Sigue los pasos de la barra lateral.",
    "Food": "Comida",
    "Food for adults and children. Needs water and energy.": "Comida para adultos y niños. Necesita agua y energía.",
    "Food is falling!": "¡La comida está bajando!",
    "Food shortage – satisfaction is falling!": "¡Escasez de comida: baja la satisfacción!",
    "Forecast for round {round}": "Previsión para la ronda {round}",
    "Forecast: oxygen falls to 0 next round. Build an oxygen habitat.": "Previsión: el oxígeno bajará a 0 la próxima ronda. Construye un hábitat de oxígeno.",
    "Forecast: power shortage. Check the power cables and build a solar array or a habitat.": "Previsión: escasez de energía. Revisa los cables eléctricos y construye un campo solar o un hábitat.",
    "Found a colony on alien planets, build habitats and networks, and start the campaign or free play.": "Funda una colonia en planetas alienígenas, construye hábitats y redes, y empieza la campaña o el juego libre.",
    "Found a new colony": "Funda una nueva colonia",
    "Free": "Gratis",
    "Free Play": "Juego libre",
    "Free play · Sandbox": "Juego libre · Caja de arena",
    "Free play is always available. Campaign missions unlock one after another. After every action the game saves automatically; use “Save” to add your own save slot.": "El juego libre está siempre disponible. Las misiones de la campaña se desbloquean una tras otra. Después de cada acción la partida se guarda automáticamente; con «Guardar» añades tu propia ranura de guardado.",
    "Free play started on {planet}.": "Juego libre iniciado en {planet}.",
    "Free sandbox with no mission constraints. Build at your own pace; from 100 residents the goal counts as reached, but you can keep building.": "Caja de arena libre sin obligaciones de misión. Construye a tu ritmo; a partir de 100 habitantes el objetivo se considera cumplido, pero puedes seguir construyendo.",
    "Game saved.": "Partida guardada.",
    "gap": "carencia",
    "Goal {target} inhabitants": "Objetivo: {target} habitantes",
    "Goal reached": "Objetivo cumplido",
    "Goal reached – free play continues": "Objetivo cumplido: el juego libre continúa",
    "Goal: {target} inhabitants. Check the threat panel on the right first.": "Objetivo: {target} habitantes. Revisa primero el panel de amenazas a la derecha.",
    "Gravel": "Grava",
    "Greenhouse": "Invernadero",
    "Growing the population needs health of at least 40.": "Para que crezca la población hace falta una salud de al menos 40.",
    "Growing the population needs satisfaction of at least 50.": "Para que crezca la población hace falta una satisfacción de al menos 50.",
    "Guards and prevention: +2 health per round. Wild animal attacks are 2 levels weaker, infections need 1 medicine less (min. 1).": "Guardias y prevención: +2 de salud por ronda. Los ataques de animales salvajes son 2 niveles más débiles y las infecciones necesitan 1 medicamento menos (mín. 1).",
    "Habitat": "Hábitat",
    "Health": "Salud",
    "Health at 0 – 1 colonist died!": "¡Salud a 0: ha muerto 1 colono!",
    "Health was at 0.": "La salud estaba a 0.",
    "Hide steps": "Ocultar pasos",
    "Housing": "Vivienda",
    "Housing is full – build a Habitat so newborns have room.": "La vivienda está llena: construye un hábitat para que haya sitio para los recién nacidos.",
    "Housing is full ({total} / {capacity}). Build a habitat.": "La vivienda está llena ({total} / {capacity}). Construye un hábitat.",
    "Housing, solar power and satisfaction. Children grow up here.": "Vivienda, energía solar y satisfacción. Los niños crecen aquí.",
    "How do you want to play?": "¿Cómo quieres jugar?",
    "Ice": "Hielo",
    "ice deposit": "yacimiento de hielo",
    "Ice Extractor": "Extractor de hielo",
    "Industry": "Industria",
    "Infection · {chance}": "Infección · {chance}",
    "Infection contained!": "¡Infección contenida!",
    "Infection out of control – 1 colonist died!": "Infección fuera de control: ha muerto 1 habitante.",
    "Infection out of control – {count} colonists died!": "Infección fuera de control: {count} habitantes muertos.",
    "Inhabitants": "Habitantes",
    "Key resources": "Recursos clave",
    "Landing": "Aterrizaje",
    "Language": "Idioma",
    "Language: {lang}.": "Idioma: {lang}.",
    "Level 2": "Nivel 2",
    "Level 3": "Nivel 3",
    "Locked – finish \"{name}\" first": "Bloqueada: primero completa «{name}»",
    "Look for a tile with the matching symbol on the map.": "Busca una casilla con el símbolo correspondiente en el mapa.",
    "Manager {name}": "Gerente {name}",
    "Manager name": "Nombre del gerente",
    "Map and hints": "Mapa y avisos",
    "Medicine": "Medicamentos",
    "Medicine {have} < need {need} – {n} deaths threaten": "Medicamentos {have} < necesidad {need}: amenazan {n} muertes",
    "Medicine {have} ≥ need {need} – covered": "Medicamentos {have} ≥ necesidad {need}: cubierto",
    "Metal": "Metal",
    "Mining and manufacturing run at full tilt: +25 % ore, silicon, ice, metal and semiconductors (rounded up).": "La minería y la fabricación funcionan a pleno rendimiento: +25 % de mineral, silicio, hielo, metal y semiconductores (redondeado hacia arriba).",
    "Missing: {parts}. Build production facilities or wait one round.": "Falta: {parts}. Construye instalaciones de producción o espera una ronda.",
    "Mission \"{name}\" started.": "Misión «{name}» iniciada.",
    "Mission {n}": "Misión {n}",
    "Mission {n} · {subtitle}": "Misión {n} · {subtitle}",
    "Mission complete": "Misión completada",
    "Mission complete – {count} residents!": "¡Misión completada: {count} habitantes!",
    "Mission failed": "Misión fallida",
    "Missions": "Misiones",
    "Mood & health": "Ánimo y salud",
    "Needs {deposit}.": "Necesita {deposit}.",
    "New arrivals can be born this round. Children grow up after 3 rounds.": "En esta ronda pueden nacer nuevos habitantes. Los niños crecen al cabo de 3 rondas.",
    "New arrivals need health of at least 40.": "Para nuevos habitantes hace falta una salud de al menos 40.",
    "New arrivals need satisfaction of at least 50.": "Para nuevos habitantes hace falta una satisfacción de al menos 50.",
    "New arrivals start once basic supply is in place (connections, water, food, O₂, protection, clinic, wastewater plant).": "Los nuevos habitantes llegan cuando el suministro básico está listo (conexiones, agua, comida, O₂, protección, clínica, planta de aguas residuales).",
    "New mission unlocked: {name}.": "Nueva misión desbloqueada: {name}.",
    "Next goal: {title}": "Próximo objetivo: {title}",
    "Next level": "Siguiente nivel",
    "Next level: {name}": "Siguiente nivel: {name}",
    "Next round": "Siguiente ronda",
    "No advantages or disadvantages. The colony runs as normal.": "Sin ventajas ni desventajas. La colonia funciona con normalidad.",
    "No atmosphere": "Sin atmósfera",
    "no atmosphere – no wind turbines": "sin atmósfera – sin aerogeneradores",
    "No bonuses": "Sin bonificaciones",
    "No connection needed": "No necesita conexión",
    "No connection needed.": "No necesita conexión.",
    "No manager": "Sin gerente",
    "No round completed yet.": "Aún no se ha completado ninguna ronda.",
    "No saved games yet. Your progress is saved automatically when you start.": "Aún no hay partidas guardadas. Tu progreso se guarda automáticamente al empezar.",
    "No upkeep": "Sin consumo",
    "Not enough building material for {name}.": "No hay suficiente material de construcción para {name}.",
    "Not in craters or on sand. Right next to the base it is connected automatically.": "No en cráteres ni sobre arena. Justo al lado de la base queda conectado automáticamente.",
    "Ongoing: {upkeep}": "Consumo: {upkeep}",
    "Only on {terrain}, not in a crater.": "Solo sobre {terrain}, no en un cráter.",
    "Only on rock. Each colonist breathes 1 O₂ per round. If the stock hits 0, a colonist dies.": "Solo sobre roca. Cada colono respira 1 O₂ por ronda. Si las reservas llegan a 0, muere un colono.",
    "Ore": "Mineral",
    "ore deposit": "yacimiento de mineral",
    "Ore Mine": "Mina de mineral",
    "overflowing": "desbordada",
    "Oxygen": "Oxígeno",
    "Oxygen at 0 – 1 colonist died!": "¡Oxígeno a 0: ha muerto 1 colono!",
    "Oxygen Habitat": "Hábitat de oxígeno",
    "Oxygen is falling!": "¡El oxígeno está bajando!",
    "Oxygen was at 0.": "El oxígeno estaba a 0.",
    "paused": "en pausa",
    "Pick a building and click an empty tile on the map.": "Elige un edificio y haz clic en una casilla libre del mapa.",
    "Pick a building below or change your policy.": "Elige un edificio abajo o cambia tu política.",
    "Pick a policy (e.g. Supply).": "Elige una política (p. ej. Suministro).",
    "Play again": "Jugar de nuevo",
    "Please enter the colony name.": "Introduce el nombre de la colonia.",
    "Please enter the manager name.": "Introduce el nombre del gerente.",
    "Population": "Población",
    "Power shortage – many facilities only run at half power!": "¡Falta energía – muchas instalaciones solo funcionan a media potencia!",
    "Produces medicine and raises health. Protects against infections.": "Produce medicamentos y mejora la salud. Protege frente a infecciones.",
    "protected": "protegida",
    "Protection": "Protección",
    "R{n}": "R{n}",
    "Raw materials": "Materias primas",
    "recent rounds": "rondas recientes",
    "Reliable power with no running costs.": "Energía fiable sin costes de funcionamiento.",
    "Rock": "Roca",
    "Round": "Ronda",
    "Round {round}": "Ronda {round}",
    "Round {round} · {mode} · Goal: {target} inhabitants": "Ronda {round} · {mode} · Objetivo: {target} habitantes",
    "Round {round} was stable.": "La ronda {round} transcurrió estable.",
    "Rounds": "Rondas",
    "Safety": "Seguridad",
    "Safety Fence": "Valla de seguridad",
    "Sand": "Arena",
    "Sandbox": "Caja de arena",
    "Sandbox without mission pressure. From {target} inhabitants the goal counts as reached – you can keep building afterwards.": "Caja de arena sin presión de misión. A partir de {target} habitantes el objetivo se da por alcanzado – puedes seguir construyendo después.",
    "Satisfaction": "Satisfacción",
    "Save": "Guardar",
    "Save resumed: {colony}.": "Partida recuperada: {colony}.",
    "Save the current game": "Guardar la partida actual",
    "Saved games": "Partidas guardadas",
    "Saved: {when}": "Guardado: {when}",
    "Saving failed.": "No se pudo guardar.",
    "Sector 7G · Surface": "Sector 7G · Superficie",
    "Selection cleared.": "Selección cancelada.",
    "Semiconductor Plant": "Fábrica de semiconductores",
    "Semiconductors": "Semiconductores",
    "Show all steps": "Mostrar todos los pasos",
    "Silicon": "Silicio",
    "silicon deposit": "yacimiento de silicio",
    "Silicon Quarry": "Cantera de silicio",
    "Smelter": "Fundición",
    "Solar Array": "Campo solar",
    "Splits rock and produces breathable oxygen.": "Descompone la roca y produce oxígeno respirable.",
    "Start": "Empezar",
    "Start a new colony to keep building.": "Empieza una nueva colonia para seguir construyendo.",
    "Start campaign": "Iniciar campaña",
    "Start campaign · {name}": "Iniciar campaña · {name}",
    "Start free play": "Iniciar juego libre",
    "Start page": "Inicio",
    "Step {n} / {total}": "Paso {n} / {total}",
    "Stock": "Reservas",
    "Stock {before} → {after} · Treatment plants handle {capacity} per round": "Reservas {before} → {after} · Las plantas de aguas residuales tratan {capacity} por ronda",
    "Stock {stock} · Need {need}": "Reservas {stock} · Necesidad {need}",
    "Structure": "Estructura",
    "Supply": "Suministro",
    "Supply capsule recovered!": "¡Cápsula de suministros recuperada!",
    "Surface map": "Mapa de superficie",
    "Target population": "Población objetivo",
    "Target population reached after {rounds} rounds. {balance}.": "Población objetivo alcanzada tras {rounds} rondas. {balance}.",
    "The base stands on this tile and every network starts here. Choose another tile.": "La base está en esta casilla y todas las redes empiezan aquí. Elige otra casilla.",
    "The campaign guides you through three missions, from landing to a thriving colony. Free play is always open – with no mission goal.": "La campaña te guía por tres misiones, desde el aterrizaje hasta una colonia próspera. El juego libre siempre está disponible, sin objetivo de misión.",
    "The colony is lost – nobody survived.": "La colonia está perdida – nadie ha sobrevivido.",
    "The colony is lost.": "La colonia está perdida.",
    "The colony keeps growing. Watch housing, raw materials and protection.": "La colonia sigue creciendo. Vigila la vivienda, las materias primas y la protección.",
    "The colony stands on its own!": "¡La colonia se sostiene por sí sola!",
    "The landing site is occupied.": "El lugar de aterrizaje está ocupado.",
    "The mine needs an ore deposit (orange chunks). The smelter turns ore into metal.": "La mina necesita un yacimiento de mineral (trozos naranjas). La fundición convierte el mineral en metal.",
    "The mission has already ended.": "La misión ya ha terminado.",
    "The oxygen ran out. Without Oxygen Habitats and enough energy, colonists die one after another.": "El oxígeno se agotó. Sin hábitats de oxígeno y energía suficiente, los colonos mueren uno tras otro.",
    "The quarry needs a silicon deposit (bright crystals). Semiconductors are used in many facilities.": "La cantera necesita un yacimiento de silicio (cristales claros). Los semiconductores se usan en muchas instalaciones.",
    "The supplies and health were used up.": "Los suministros y la salud se agotaron.",
    "There is no {need} on this tile.": "En esta casilla no hay {need}.",
    "There is only {found} here.": "Aquí solo hay {found}.",
    "thin atmosphere": "atmósfera fina",
    "Thin atmosphere": "Atmósfera fina",
    "This mission is still locked. Finish \"{name}\" first.": "Esta misión aún está bloqueada. Termina primero «{name}».",
    "This planet has no atmosphere – wind turbines are locked.": "Este planeta no tiene atmósfera – los aerogeneradores están bloqueados.",
    "This planet has no atmosphere. ": "Este planeta no tiene atmósfera. ",
    "This save cannot be loaded.": "No se puede cargar esta partida.",
    "This structure cannot be built here.": "Esta estructura no se puede construir aquí.",
    "This tile is {terrain}. Allowed: {allowed}.": "Esta casilla es {terrain}. Permitido: {allowed}.",
    "This tile is occupied.": "Esta casilla está ocupada.",
    "This tile is outside the map.": "Esta casilla está fuera del mapa.",
    "Threats": "Amenazas",
    "To start page": "Al inicio",
    "To the tutorial": "Al tutorial",
    "Tutorial": "Tutorial",
    "Tutorial completed": "Tutorial completado",
    "Tutorial mastered!": "¡Tutorial superado!",
    "under control": "bajo control",
    "Unnamed colony": "Colonia sin nombre",
    "Wastewater": "Aguas residuales",
    "Wastewater · {chance} extra risk": "Aguas residuales · {chance} riesgo adicional",
    "Wastewater Plant": "Planta de aguas residuales",
    "watch": "vigilar",
    "Water": "Agua",
    "Water is falling!": "¡El agua está bajando!",
    "Water Plant": "Planta de agua",
    "Water shortage – satisfaction is falling!": "¡Escasez de agua: baja la satisfacción!",
    "Welcome to the tutorial \"{name}\".": "Te damos la bienvenida al tutorial «{name}».",
    "Where are you headed?": "¿A dónde te diriges?",
    "Who is reporting for duty?": "¿Quién se presenta al servicio?",
    "Wild animal attack repelled!": "¡Ataque de animales salvajes rechazado!",
    "Wild animals · {chance}": "Animales salvajes · {chance}",
    "Wild animals attack – 1 colonist killed!": "¡Ataque de animales salvajes: 1 habitante muerto!",
    "Wild animals attack – {count} colonists killed!": "¡Ataque de animales salvajes: {count} habitantes muertos!",
    "Wild animals or an infection overran the colony. Fences, clinics and wastewater plants keep the inhabitants alive.": "Animales salvajes o una infección arrasaron la colonia. Las vallas, las clínicas y las plantas de aguas residuales mantienen vivos a los habitantes.",
    "Wild animals overran the defenceless colony.": "Los animales salvajes arrasaron la colonia indefensa.",
    "Wind Turbine": "Aerogenerador",
    "Wind turbines need an atmosphere.": "Los aerogeneradores necesitan atmósfera.",
    "Yields silicon for the semiconductor plant.": "Produce silicio para la fábrica de semiconductores.",
    "You reached the target population of {target} inhabitants after {rounds} rounds. The colony has grown and is protected.": "Has alcanzado la población objetivo de {target} habitantes tras {rounds} rondas. La colonia ha crecido y está protegida.",
    "You reached the target population of {target} inhabitants in {rounds} rounds. Very efficient!": "Has alcanzado la población objetivo de {target} habitantes en {rounds} rondas. ¡Muy eficiente!",
    "your policy": "tu política",
    "Your planet. Your colony. Your decisions. Build a colony on alien worlds – right in your browser, no download.": "Tu planeta. Tu colonia. Tus decisiones. Construye una colonia en mundos alienígenas, directamente en tu navegador y sin descargas.",
    "Welcome to Exo-Manager": "Te damos la bienvenida a Exo-Manager",
    "New player? Create an account. Already have a code? Sign in.": "¿Jugador nuevo? Crea una cuenta. ¿Ya tienes un código? Inicia sesión.",
    "New player": "Jugador nuevo",
    "Returning player": "Jugador existente",
    "Username": "Nombre de usuario",
    "Code (password)": "Código (contraseña)",
    "Create account": "Crear cuenta",
    "Sign in": "Iniciar sesión",
    "Log out": "Cerrar sesión",
    "Signed in as {name}": "Sesión iniciada como {name}",
    "Choose a username. You will get a code that works as your password.": "Elige un nombre de usuario. Recibirás un código que sirve como contraseña.",
    "Your personal code": "Tu código personal",
    "Copy": "Copiar",
    "Copied!": "¡Copiado!",
    "This code is your password. Write it down now – it is shown only once.": "Este código es tu contraseña. Anótalo ahora: solo se muestra una vez.",
    "Code saved – continue": "Código anotado – continuar",
    "Please enter a username.": "Introduce un nombre de usuario.",
    "The username must be 3 to 20 characters long. Letters, digits, '.', '_' and '-' are allowed.": "El nombre de usuario debe tener de 3 a 20 caracteres. Se permiten letras, cifras, '.', '_' y '-'.",
    "This username is already taken. Sign in with your code or choose another name.": "Este nombre de usuario ya existe. Inicia sesión con tu código o elige otro nombre.",
    "Unknown username. Check the name or create a new account.": "Nombre de usuario desconocido. Revisa el nombre o crea una cuenta nueva.",
    "Wrong code. Check your code and try again.": "Código incorrecto. Revisa tu código e inténtalo de nuevo.",
    "Your account could not be created. Browser storage is not available.": "No se pudo crear tu cuenta. El almacenamiento del navegador no está disponible.",
    "Multiplayer": "Multijugador",
    "2–4 players on one planet": "2–4 jugadores en un planeta",
    "Land together on one planet. Every tile and every deposit can only be used by one player. Trade resources with the others, and have the largest colony after 12 rounds to win.": "Aterriza junto a los demás en un planeta. Cada casilla y cada yacimiento solo puede usarlo un jugador. Comercia con los demás y ten la colonia más grande al cabo de 12 rondas.",
    "Multiplayer needs the game server. Start it with \"node server.js\" and open the game through the server address.": "El multijugador necesita el servidor del juego. Inícialo con \"node server.js\" y abre el juego desde la dirección del servidor.",
    "Create a new game": "Crear una partida",
    "Planet": "Planeta",
    "Players": "Jugadores",
    "Create room": "Crear sala",
    "You get a room code. Share it with the other players.": "Recibes un código de sala. Compártelo con los demás jugadores.",
    "Join a game": "Unirse a una partida",
    "Room code": "Código de sala",
    "Join room": "Unirse a la sala",
    "Player name": "Nombre de jugador",
    "No account needed for multiplayer. Other players see this name.": "No necesitas cuenta para el multijugador. Los otros jugadores ven este nombre.",
    "Please enter your player name.": "Introduce tu nombre de jugador.",
    "Leave game": "Salir de la partida",
    "Trade": "Comercio",
    "Give": "Dar",
    "Want": "Recibir",
    "Offer": "Ofrecer",
    "Deposit exhausted": "Yacimiento agotado",
    "The deposit on this tile is used up. The mine no longer produces.": "El yacimiento de esta casilla está agotado. La mina ya no produce nada.",
    "Another player has already built here.": "Otro jugador ya ha construido aquí.",
    "This tile is taken. Choose a free tile or trade with the other players.": "Esta casilla está ocupada. Elige una casilla libre o comercia con los demás jugadores.",
    "This room does not exist. Check the code.": "Esta sala no existe. Revisa el código.",
    "This room is full.": "Esta sala está llena.",
    "This game has already started.": "Esta partida ya ha empezado.",
    "You are no longer part of this room.": "Ya no formas parte de esta sala.",
    "The game server cannot be reached.": "No se puede acceder al servidor del juego.",
    "At least two players are needed.": "Se necesitan al menos dos jugadores.",
    "Only the host can start the game.": "Solo el anfitrión puede iniciar la partida.",
    "You do not have enough of the resource you want to give.": "No tienes suficiente del recurso que quieres dar.",
    "The other player no longer has enough to give. The offer was cancelled.": "El otro jugador ya no tiene suficiente para dar. La oferta se ha cancelado.",
    "This offer is no longer open.": "Esta oferta ya no está abierta.",
    "That is your own offer.": "Esa es tu propia oferta.",
    "You already have five open offers.": "Ya tienes cinco ofertas abiertas.",
    "Enter an amount between 1 and 99.": "Introduce una cantidad entre 1 y 99.",
    "Choose two different resources.": "Elige dos recursos diferentes.",
    "That did not work. Please try again.": "No ha funcionado. Inténtalo de nuevo.",
    "Enter the five-character room code.": "Introduce el código de sala de cinco caracteres.",
    "The round is done. Check your stock, trade, and get ready for the next round.": "La ronda ha terminado. Revisa tus reservas, comercia y prepárate para la siguiente ronda.",
    "Multiplayer finished": "Multijugador terminado",
    "You win the colony race!": "¡Ganas la carrera de colonias!",
    "{name} wins the colony race.": "{name} gana la carrera de colonias.",
    "{rounds} rounds on {planet} are over. The largest colony wins.": "Han terminado {rounds} rondas en {planet}. Gana la colonia más grande.",
    "You": "Tú",
    "Out": "Eliminado",
    "Left": "Se fue",
    "Ready": "Listo",
    "Host": "Anfitrión",
    "Start game": "Iniciar partida",
    "Waiting for the host to start the game…": "Esperando a que el anfitrión inicie la partida…",
    "Leave room": "Salir de la sala",
    "Your game is running in room": "Tu partida está en curso en la sala",
    "Rejoin": "Volver a la partida",
    "Round {round} of {total}": "Ronda {round} de {total}",
    "Multiplayer on {planet}: round {round} of {total}.": "Multijugador en {planet}: ronda {round} de {total}.",
    "Other players: {names}. Build, trade and be ready when you are done.": "Otros jugadores: {names}. Construye, comercia y avisa cuando estés listo.",
    "Round {round} of {total}.": "Ronda {round} de {total}.",
    "You are ready for the next round.": "Estás listo para la siguiente ronda.",
    "Waiting for: {names}.": "Esperando a: {names}.",
    "The round is being resolved.": "La ronda se está resolviendo.",
    "{n} inhabitants": "{n} habitantes",
    "Ready for next round": "Listo para la siguiente ronda",
    "Waiting for the others…": "Esperando a los demás…",
    "Game finished": "Partida terminada",
    "Colony race": "Carrera de colonias",
    "Be the largest colony after {total} rounds. Every tile and every deposit can only be used by one player.": "Consigue la colonia más grande tras {total} rondas. Cada casilla y cada yacimiento solo puede usarlo un jugador.",
    "Multiplayer · Round {round} of {total}": "Multijugador · Ronda {round} de {total}",
    "Multiplayer · {planet}": "Multijugador · {planet}",
    "{planet} · {count} of {max} players": "{planet} · {count} de {max} jugadores",
    "{rounds} rounds · the largest colony wins": "{rounds} rondas · gana la colonia más grande",
    "No offers yet. Make an offer to the other players.": "Aún no hay ofertas. Haz una oferta a los demás jugadores.",
    "gives": "da",
    "Cancel offer": "Retirar oferta",
    "Accept": "Aceptar",
    "accepted by {name}": "aceptada por {name}",
    "cancelled": "retirada",
    "failed": "fallida",
    "{from} gave {to} {giveAmount} {give} for {wantAmount} {want}.": "{from} dio a {to} {giveAmount} {give} por {wantAmount} {want}.",
    "Deposit {kind} at {coord} is used up.": "El yacimiento {kind} en {coord} está agotado.",
    "{name} lost the colony.": "{name} ha perdido la colonia.",
    "{name} left the game.": "{name} ha salido de la partida.",
    "{name} joined the room.": "{name} se ha unido a la sala.",
    "The game has ended. {name} wins.": "La partida ha terminado. {name} gana.",
    "Field {coord} · occupied by another player": "Casilla {coord} · ocupada por otro jugador",
    "Pond": "Estanque",
    "Deep Well Pump": "Bomba de pozo profundo",
    "Pond Pump": "Bomba de estanque",
    "Get water for the colony.": "Consigue agua para la colonia.",
    "Temperate world with a thin oxygen atmosphere. The air is too thin for liquid water: ice lies on the ground, and an Ice Extractor and a Water Plant turn it into drinking water. Wind turbines run and animals live here, so a fence must surround the colony. Balanced deposits, 5–7 craters.": "Mundo templado con una atmósfera fina de oxígeno. El aire es demasiado fino para el agua líquida: hay hielo en el suelo, y un extractor de hielo y una planta de agua lo convierten en agua potable. Los aerogeneradores funcionan y aquí viven animales, así que una valla debe rodear la colonia. Yacimientos equilibrados, 5–7 cráteres.",
    "Airless world: wind turbines are locked, only solar arrays supply power. There is no liquid water: ice lies on the ground, and an Ice Extractor and a Water Plant turn it into drinking water. No animals live here, so no fence is needed. Lots of sand and rich silicon deposits (+4 silicon).": "Mundo sin aire: los aerogeneradores están bloqueados y solo los campos solares dan energía. No hay agua líquida: hay hielo en el suelo, y un extractor de hielo y una planta de agua lo convierten en agua potable. Aquí no viven animales, así que no hace falta valla. Mucha arena y ricos yacimientos de silicio (+4 silicio).",
    "Water on this planet comes from deep wells. Build a Deep Well Pump.": "En este planeta el agua viene de pozos profundos. Construye una bomba de pozo profundo.",
    "On this planet water comes from ponds. Build a Pond Pump on a pond tile.": "En este planeta el agua viene de estanques. Construye una bomba de estanque en una casilla de estanque.",
    "This planet has liquid water. Build a pump instead: Deep Well Pump or Pond Pump.": "En este planeta el agua es líquida. Construye mejor una bomba: bomba de pozo profundo o bomba de estanque.",
    "Look for the water buildings in the Industry category.": "Los edificios de agua están en la categoría Industria.",
    "{name} cannot be built on this planet.": "{name} no se puede construir en este planeta.",
    "{name} cannot cross a pond.": "{name} no puede cruzar un estanque.",
    "Route the connection around the pond over rock, gravel or sand.": "Lleva la conexión alrededor del estanque por roca, grava o arena.",
    "{name} cannot be built on a pond.": "{name} no se puede construir sobre un estanque.",
    "Only a Pond Pump can stand on a pond tile. Choose a tile of rock, gravel or sand.": "Solo una bomba de estanque puede estar en una casilla de estanque. Elige una casilla de roca, grava o arena.",
    "Only on a pond tile, not on land.": "Solo en una casilla de estanque, no en tierra firme.",
    "by Digiseb is open source software.": "de Digiseb es software libre.",
    "GPLv3 License": "Licencia GPLv3",
    "GitHub repository": "Repositorio de GitHub",
    "Skip to main content": "Ir al contenido principal",
    "Map: use the arrow keys to move the cursor. Press Enter or Space to build or select a tile. Press M or use the Go to map button to return to the map.": "Mapa: mueve el cursor con las flechas. Con Intro o Espacio construyes o seleccionas la casilla. Con M o el botón «Ir al mapa» vuelves al mapa.",
    "Amount": "Cantidad",
    "Open the game guide": "Abrir la guía del juego",
    "Guide": "Guía",
    "Game guide": "Guía del juego",
    "Loading guide…": "Cargando guía…",
    "The guide could not be loaded. Open the online guide instead.": "No se pudo cargar la guía. Abre mejor la guía en línea.",
    "Open online guide": "Abrir guía en línea",
    "Land together on one planet. Every tile and every deposit can only be used by one player. Trade resources with the others, and have the largest colony after the last round to win.": "Aterriza junto a los demás en un planeta. Cada casilla y cada yacimiento solo puede usarlo un jugador. Comercia recursos con los demás y ten la colonia más grande después de la última ronda para ganar.",
    "Game mode": "Modo de juego",
    "Fast": "Rápido",
    "Standard": "Estándar",
    "Hard": "Difícil",
    "Fast: many starting resources, high consumption, short game with {rounds} rounds in multiplayer.": "Rápido: muchos recursos iniciales, consumo alto, partida corta con {rounds} rondas en multijugador.",
    "Standard: medium starting resources, lower consumption, {rounds} rounds in multiplayer.": "Estándar: recursos iniciales medios, menor consumo, {rounds} rondas en multijugador.",
    "Hard: few starting resources, low consumption, long tough game with {rounds} rounds in multiplayer.": "Difícil: pocos recursos iniciales, consumo bajo, partida larga y dura con {rounds} rondas en multijugador.",
    "Campaign missions keep their fixed balance. The mode applies to free play and multiplayer.": "Las misiones de campaña mantienen su equilibrio fijo. El modo se aplica al juego libre y al multijugador.",
    "Copy session link": "Copiar enlace de sesión",
    "Session link copied.": "Enlace de sesión copiado.",
    "Session link": "Enlace de sesión",
    "Surface": "Superficie",
    "unsuitable": "no adecuado",
    "Canvas 2D is not supported.": "Canvas 2D no es compatible.",
    "Rejoin with this link after a reload or in another tab.": "Vuelve a unirte con este enlace tras recargar o en otra pestaña.",
    "{mode} · {rounds} rounds · the largest colony wins": "{mode} · {rounds} rondas · gana la colonia más grande",
    "{mode} · Round {round} of {total}": "{mode} · Ronda {round} de {total}",
    "Mode: {mode}. Be the largest colony after {total} rounds. Every tile and every deposit can only be used by one player.": "Modo: {mode}. Ten la colonia más grande después de {total} rondas. Cada casilla y cada yacimiento solo puede usarlo un jugador.",
    "Mode: {mode}.": "Modo: {mode}.",
    "Turns ice, well water or pond water into drinking water. Up to 5 runs per round.": "Convierte hielo, agua de pozo o agua de estanque en agua potable. Hasta 5 ciclos por ronda.",
    "Pumps liquid water up from deep underground. A Water Plant turns it into drinking water.": "Bombe agua líquida desde las profundidades. Una planta de agua la convierte en agua potable.",
    "Draws liquid water from a pond. A Water Plant turns it into drinking water.": "Extrae agua líquida de un estanque. Una planta de agua la convierte en agua potable.",
    "4 ore → 6 metal · up to 5 runs": "4 de mineral → 6 de metal · hasta 5 ciclos",
    "Melts ore into metal. Metal is needed for almost every building. Up to 5 runs per round.": "Funde mineral para obtener metal. El metal se necesita para casi todos los edificios. Hasta 5 ciclos por ronda.",
    "4 silicon → 1 semiconductor · up to 5 runs": "4 de silicio → 1 semiconductor · hasta 5 ciclos",
    "Makes semiconductors for power, water and medicine. Up to 5 runs per round.": "Fabrica semiconductores para energía, agua y medicamentos. Hasta 5 ciclos por ronda.",
    "No water source or not enough ice: this building is not producing.": "Sin fuente de agua o sin suficiente hielo: este edificio no produce.",
    "No free capacity in a Water Plant. Build a Water Plant.": "No hay capacidad libre en una planta de agua. Construye una planta de agua.",
    "On planets with no or very thin air, build an Ice Extractor and a Water Plant. On other planets, build a Deep Well Pump or a Pond Pump on a pond tile, and a Water Plant. One Water Plant processes up to five sources. All must be connected to the base.": "En planetas sin aire o con aire muy fino, construye un extractor de hielo y una planta de agua. En otros planetas, construye una bomba de pozo profundo o una bomba de estanque en una casilla de estanque, y una planta de agua. Una planta de agua procesa hasta cinco fuentes. Todo debe estar conectado a la base.",
    "Green, Earth-like world with a breathable atmosphere and a mild climate. Water is liquid: ponds cover parts of the land. A Pond Pump draws water from a pond, and a Water Plant turns it into drinking water. Wind turbines run and animals live here, so a fence must surround the colony. Fewer craters (3–6) and slightly richer deposits.": "Mundo verde y parecido a la Tierra, con atmósfera respirable y clima suave. El agua es líquida: unos estanques cubren parte del terreno. Una bomba de estanque extrae agua de un estanque, y una planta de agua la convierte en agua potable. Los aerogeneradores funcionan y aquí viven animales, así que una valla debe rodear la colonia. Menos cráteres (3–6) y yacimientos algo más ricos.",
    "Volcanic world with a dense, oxygen-free atmosphere. The ground is dry: a Deep Well Pump brings liquid water up from deep underground, and a Water Plant turns it into drinking water. Wind turbines run, but there are no animals and no fence is needed. Many craters (8–10), but rich ore deposits (+4 ore).": "Mundo volcánico con una atmósfera densa sin oxígeno. El suelo es seco: una bomba de pozo profundo saca agua líquida de las profundidades, y una planta de agua la convierte en agua potable. Los aerogeneradores funcionan, pero no hay animales y no hace falta valla. Muchos cráteres (8–10), pero ricos yacimientos de mineral (+4 mineral).",
    "Forecast: drinking water shortage. Check the water pipes and build a water source with a water plant, or a wastewater plant.": "Previsión: falta de agua potable. Revisa las tuberías de agua y construye una fuente de agua con una planta de agua, o una planta de aguas residuales.",
    "{balance}. Check the connections and build a water source with a water plant, or a wastewater plant.": "{balance}. Revisa las conexiones y construye una fuente de agua con una planta de agua, o una planta de aguas residuales.",
    "+8 ore per round": "+8 de mineral por ronda",
    "+10 housing · +15 energy · +2 satisfaction": "+10 de vivienda · +15 de energía · +2 de satisfacción",
    "+40 O₂ per round": "+40 O₂ por ronda",
    "+40 food · +3 O₂": "+40 de comida · +3 O₂",
    "10 water + 6 energy": "10 de agua + 6 de energía",
    "+25 energy per round": "+25 de energía por ronda",
    "+20 energy per round": "+20 de energía por ronda",
    "4 water + 4 energy": "4 de agua + 4 de energía",
    "6 energy": "6 de energía",
    "4 ore per run + 6 energy": "4 de mineral por ciclo + 6 de energía",
    "4 silicon per run + 6 energy": "4 de silicio por ciclo + 6 de energía",
    "+20 water per run · up to 5 runs": "+20 de agua por ciclo · hasta 5 ciclos",
    "input per run + 6 energy": "recurso por ciclo + 6 de energía",
    "+20 water per round (through a Water Plant)": "+20 de agua por ronda (a través de una planta de agua)",
    "Cleans 120 wastewater → 80 water": "Limpia 120 de aguas residuales → 80 de agua",
    "+4 ice per round": "+4 de hielo por ronda",
    "Reach 60 residents.": "Alcanza 60 habitantes.",
    "{balance}. A greenhouse supplies +40 food per round.": "{balance}. Un invernadero aporta +40 comida por ronda.",
    "Forecast: food shortage. A greenhouse supplies +40 food per round.": "Previsión: escasez de comida. Un invernadero aporta +40 comida por ronda.",
    "Occupancy": "Ocupación",
    "Hygiene": "Higiene",
    "Overcrowded": "Hacinado",
    "Optimal": "Óptimo",
    "ok": "correcto",
    "Housing · {percent} % occupied": "Vivienda · {percent} % ocupada",
    "Overcrowded: {excess} people without housing – hygiene {hygiene} %, more infections and dissatisfaction.": "Hacinamiento: {excess} personas sin vivienda – higiene {hygiene} %, más infecciones e insatisfacción.",
    "Optimal occupancy ({percent} %) – high satisfaction and good hygiene.": "Ocupación óptima ({percent} %) – alta satisfacción y buena higiene.",
    "Occupancy {percent} % – below the optimal range (80–100 %).": "Ocupación {percent} % – por debajo del rango óptimo (80–100 %).",
    "Overcrowded – build a Habitat so everyone has room.": "Hacinado – construye un hábitat para que todos tengan sitio.",
    "Overcrowded housing – satisfaction and hygiene are falling!": "Vivienda hacinada – ¡bajan la satisfacción y la higiene!",
    "{excess} people have no proper housing. Build habitats: overcrowding causes dissatisfaction, illness and infections.": "{excess} personas no tienen vivienda adecuada. Construye hábitats: el hacinamiento causa insatisfacción, enfermedades e infecciones.",
    "1 building has no workers!": "¡1 edificio no tiene trabajadores!",
    "{count} buildings have no workers!": "¡{count} edificios no tienen trabajadores!",
    "Not enough adults for all jobs. {names} are idle. Build habitats so more colonists move in.": "No hay adultos suficientes para todos los trabajos. {names} están parados. Construye hábitats para que lleguen más colonos.",
    "Understaffed": "Sin personal",
    "Not enough workers: this building is not producing.": "Faltan trabajadores: este edificio no produce.",
    "Recycling Station": "Estación de reciclaje",
    "Recycles waste and recovers metal. Keeps hygiene high.": "Recicla residuos y recupera metal. Mantiene alta la higiene.",
    "Cleans 60 waste → 2 metal": "Limpia 60 residuos → 2 de metal",
    "Waste": "Residuos",
    "Understaffed – facilities run at {percent} % output!": "¡Sin personal suficiente – las instalaciones rinden al {percent} %!",
    "{adults} adults cover {jobs} jobs. Build habitats so more colonists move in.": "{adults} adultos cubren {jobs} puestos de trabajo. Construye hábitats para que lleguen más colonos.",
    "Understaffed: running at {percent} % output.": "Sin personal suficiente: rinde al {percent} %.",
    "Too much waste – hygiene is suffering!": "¡Demasiados residuos – la higiene sufre!",
    "Waste stock {after} · Build a recycling station to keep the colony clean.": "Reservas de residuos {after} · Construye una estación de reciclaje para mantener limpia la colonia.",
    "No waste to recycle.": "No hay residuos que reciclar.",
    "Build a Recycling Station.": "Construye una estación de reciclaje.",
    "It recycles waste, recovers metal and keeps hygiene high. Needs energy and a connection.": "Recicla residuos, recupera metal y mantiene alta la higiene. Necesita energía y conexión.",
    "Waste · {after} stock": "Residuos · reservas {after}",
    "Too much waste lowers hygiene: −{penalty} % hygiene, higher infection risk.": "Demasiados residuos bajan la higiene: −{penalty} % de higiene, mayor riesgo de infección.",
    "Waste is under control – hygiene is fine.": "Los residuos están bajo control: la higiene es buena.",
    "+{m} recycled": "+{m} reciclado",
    "Welcome": "Bienvenido",
    "Choose your language": "Elige tu idioma",
    "New single player": "Nueva partida individual",
    "Continue single player": "Continuar partida individual",
    "Multiplayer mode": "Modo multijugador",
    "Sign in or create an account": "Inicia sesión o crea una cuenta",
    "An account keeps your progress and saved games on this device.": "Una cuenta guarda tu progreso y tus partidas guardadas en este dispositivo.",
    "Back": "Volver",
    "Go to map": "Ir al mapa",
    "Focus the map with the cursor": "Enfocar el mapa con el cursor",
"Read the game guide": "Leer la guía del juego",
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);

/* ---- js/logic.js ---- */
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

  const COLS = 16;
  const ROWS = 12;
  const BASE_TILE = Object.freeze({ x: 8, y: 6 });
  const BASE_CAPACITY = 50;
  const BASE_ENERGY = 20;
  // Spielmodi für freies Spiel und Multiplayer. Sie ändern Startvorräte, Verbrauch
  // und (im Multiplayer) die Rundenzahl. Die Kampagne behält ihre feste Balance.
  const GAME_MODES = Object.freeze({
    fast: Object.freeze({ id: 'fast', name: 'Fast', rounds: 8, startMult: 1.5, consumptionMult: 1.0 }),
    standard: Object.freeze({ id: 'standard', name: 'Standard', rounds: 16, startMult: 1, consumptionMult: 0.6 }),
    hard: Object.freeze({ id: 'hard', name: 'Hard', rounds: 24, startMult: 0.8, consumptionMult: 0.6 }),
  });
  const GAME_MODE_ORDER = Object.freeze(['fast', 'standard', 'hard']);
  // Startvorräte im freien Spiel und im Multiplayer (Basis für den Modus Standard).
  const SANDBOX_START = Object.freeze({ oxygen: 180, food: 260, water: 240, energy: 80, medicine: 4, ore: 2, silicon: 2, ice: 2, metal: 60, chips: 8, wastewater: 0 });
  function normalizeGameMode(id) {
    return Object.prototype.hasOwnProperty.call(GAME_MODES, id) ? id : 'standard';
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
    ore: 'Ore', silicon: 'Silicon', ice: 'Ice', metal: 'Metal', chips: 'Semiconductors', wastewater: 'Wastewater', waste: 'Waste',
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

  const FOCUS_ORDER = Object.freeze(['balanced', 'supply', 'industry', 'safety', 'family', 'separation']);
  const FOCUSES = Object.freeze({
    balanced: Object.freeze({ id: 'balanced', name: 'Balanced', short: 'No bonuses', description: 'No advantages or disadvantages. The colony runs as normal.' }),
    supply: Object.freeze({ id: 'supply', name: 'Supply', short: '+2 food · +2 water · +1 O₂', description: 'Better logistics: +2 food, +2 water and +1 O₂ per round.', supply: Object.freeze({ food: 2, water: 2, oxygen: 1 }) }),
    industry: Object.freeze({ id: 'industry', name: 'Expansion', short: '+25 % material yield', description: 'Mining and manufacturing run at full tilt: +25 % ore, silicon, ice, metal and semiconductors (rounded up).', industryMult: 1.25 }),
    safety: Object.freeze({ id: 'safety', name: 'Safety', short: '+2 health · better protection', description: 'Guards and prevention: +2 health per round. Wild animal attacks are 2 levels weaker, infections need 1 medicine less (min. 1).', healthBonus: 2, beastReduction: 2, medicineReduction: 1 }),
    family: Object.freeze({ id: 'family', name: 'Family', short: '+50 % births · +1 satisfaction', description: 'Child support: birth progress +50 % and +1 satisfaction per round.', birthMult: 1.5, satisfactionBonus: 1 }),
    separation: Object.freeze({ id: 'separation', name: 'Gender Segregation', short: '−50 % births · −2 satisfaction', description: 'Separate living areas for men and women: birth progress falls by 50 % and satisfaction drops by 2 per round.', birthMult: 0.5, satisfactionBonus: -2 }),
  });

  // Alle Werte gelten pro Runde. "powered" = normale Energieversorgung,
  // "unpowered" = Energiemangel (halbe Kraft).
  const BUILDINGS = Object.freeze({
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
  });

  const ORDER = Object.freeze(['home', 'oxygen', 'greenhouse', 'clinic', 'solar', 'wind', 'mine', 'siliconMine', 'iceDrill', 'smelter', 'fab', 'waterPlant', 'wellPump', 'pondPump', 'treatment', 'recycler']);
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
  });

  // ---------------------------------------------------------------------------
  // Tutorial und Level
  // ---------------------------------------------------------------------------

  const TUTORIAL_STEPS = Object.freeze([
    { id: 'home', title: 'Build a Habitat.', hint: 'Not in craters or on sand. Right next to the base it is connected automatically.' },
    { id: 'connect', title: 'Connect a building with one click.', hint: 'Buildings directly next to the base or to another connected building need no line. For a gap, pick "Connection" in the "Basics" category and click a tile. Each connection tile carries path, power cable and water pipe together. Buildings directly next to each other share the connection.' },
    { id: 'power', title: 'Build a Solar Array or a Wind Turbine.', hint: 'Both supply energy. Wind turbines only run on planets with an atmosphere. Otherwise you need solar arrays.' },
    { id: 'metal', title: 'Build an Ore Mine and a Smelter.', hint: 'The mine needs an ore deposit (orange chunks). The smelter turns ore into metal.' },
    { id: 'chips', title: 'Build a Silicon Quarry and a Semiconductor Plant.', hint: 'The quarry needs a silicon deposit (bright crystals). Semiconductors are used in many facilities.' },
    { id: 'water', title: 'Get water for the colony.', hint: 'On planets with no or very thin air, build an Ice Extractor and a Water Plant. On other planets, build a Deep Well Pump or a Pond Pump on a pond tile, and a Water Plant. One Water Plant processes up to five sources. All must be connected to the base.' },
    { id: 'food', title: 'Build a Greenhouse.', hint: 'Only on gravel or sand. Food only grows with water, energy and a connection to the base.' },
    { id: 'oxygen', title: 'Build an Oxygen Habitat.', hint: 'Only on rock. Each colonist breathes 1 O₂ per round. If the stock hits 0, a colonist dies.' },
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
      beastsChance: 0, infectionChance: 0, windfallChance: 0.08,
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
      beastsChance: 0.09, infectionChance: 0.07, windfallChance: 0.07,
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
      beastsChance: 0.11, infectionChance: 0.09, windfallChance: 0.06,
      scriptedEvents: Object.freeze({ 4: 'beasts', 9: 'infection', 13: 'beasts', 17: 'infection', 21: 'beasts', 25: 'infection', 29: 'beasts', 33: 'infection' }),
    }),
  ]);

  // Wählbare Planeten. Die Atmosphäre entscheidet, ob Windräder laufen.
  // water: woher das Wasser kommt – 'ice' (Eis, das geschmolzen wird), 'well'
  // (flüssiges Wasser tief im Boden) oder 'pond' (Teiche an der Oberfläche).
  // Kraterzahl und Vorkommen verändern die Geländeerzeugung.
  const PLANETS = Object.freeze([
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

  // Woher das Wasser auf einem Planeten kommt: 'ice', 'well' oder 'pond'.
  function planetWater(planet) {
    return (planet && planet.water) || 'ice';
  }

  // Freies Spiel: immer verfügbar, kein Tutorial, kein Ende am Ziel.
  const SANDBOX_LEVEL = Object.freeze({
    id: 'sandbox', index: 3, name: 'Free Play', subtitle: 'Sandbox', target: 100, tutorial: false, sandbox: true,
    intro: 'Free sandbox with no mission constraints. Build at your own pace; from 100 residents the goal counts as reached, but you can keep building.',
    startAdults: 50, startChildren: [], start: { oxygen: 320, food: 480, water: 450, energy: 150, medicine: 6, ore: 4, silicon: 4, ice: 4, metal: 260, chips: 45, wastewater: 0 }, satisfaction: 76, health: 86,
    beastsChance: 0.09, infectionChance: 0.07, windfallChance: 0.08,
    scriptedEvents: Object.freeze({}),
  });

  function getPlanet(planetId) {
    for (let i = 0; i < PLANETS.length; i += 1) if (PLANETS[i].id === planetId) return PLANETS[i];
    return PLANETS[0];
  }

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
    const forced = (level && level.startTerrain) || {};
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
    ((level && level.startBuildings) || []).forEach((b) => { startCoords[tileKey(b.x, b.y)] = true; });
    const depositTerrains = { ore: ['basalt', 'regolith'], silicon: ['sand', 'regolith'], ice: ['basalt', 'regolith'] };
    const targets = Object.assign({ ore: 12, silicon: 9, ice: 9 }, (planet && planet.deposits) || {});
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
      const sectors = [];
      for (let sy = 0; sy < 3; sy += 1) {
        for (let sx = 0; sx < 4; sx += 1) sectors.push({ sx: sx, sy: sy, r: hash2(sx * 5 + 1, sy * 7 + 3, depositSeed + salt + 311) });
      }
      const sectorCount = (sec) => {
        let n = 0;
        for (let y = sec.sy * 4; y < sec.sy * 4 + 4; y += 1) {
          for (let x = sec.sx * 4; x < sec.sx * 4 + 4; x += 1) {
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
          for (let y = sec.sy * 4; y < sec.sy * 4 + 4; y += 1) {
            for (let x = sec.sx * 4; x < sec.sx * 4 + 4; x += 1) {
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
      population: { adults: level.startAdults, children: level.startChildren.slice() },
      resources: Object.assign({ waste: 0 }, mode === 'sandbox' ? sandboxStart(gameMode) : level.start),
      satisfaction: level.satisfaction, health: level.health, birthProgress: 0,
      focus: 'balanced', tutorialStep: 0, log: [],
    };
    // Wasserquelle des Planeten: Auf flüssigen Planeten ersetzen Pumpen den Eis-Zweig
    // (Ice Extractor + Water Plant) aus den vorbereiteten Missionen.
    const waterSource = planetWater(planet);
    (level.startBuildings || []).forEach((b) => {
      if (b.type === 'fence') return;
      let type = b.type;
      if (type === 'iceDrill' && waterSource !== 'ice') type = waterSource === 'pond' ? 'pondPump' : 'wellPump';
      if (type === 'pondPump') {
        const t = state.terrain[b.y * COLS + b.x];
        if (t) { t.kind = 'pond'; t.deposit = null; }
      }
      state.buildings.push({ id: state.nextBuildingId, type: type, x: b.x, y: b.y, builtRound: 0, builtAt: 0, condition: 100, neglect: 0 });
      state.nextBuildingId += 1;
    });
    // Ohne Eis auf dem Planeten startet das Lager ohne Eisbestand.
    if (waterSource !== 'ice') state.resources.ice = 0;
    // Vorbereitete Missionen mit Zaun: Auf Planeten mit Tieren umgibt ein geschlossener
    // Zaun die Startgebäude. Ohne Tiere wird kein Zaun gebraucht.
    if (planet.animals !== false && (level.startBuildings || []).some((b) => b.type === 'fence')) buildStartFence(state);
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
    state.round = Math.floor(num(state.round, 1, 1e6, 1));
    state.roundsCompleted = Math.floor(num(state.roundsCompleted, 0, 1e6, Math.max(0, state.round - 1)));
    if (!Object.prototype.hasOwnProperty.call(FOCUSES, state.focus)) state.focus = 'balanced';
    state.satisfaction = num(state.satisfaction, 0, 100, 50);
    state.health = num(state.health, 0, 100, 50);
    if (state.resources && typeof state.resources === 'object') {
      Object.keys(RESOURCE_NAMES).forEach((key) => { state.resources[key] = num(state.resources[key], 0, 1e9, 0); });
    }
    if (state.population && typeof state.population === 'object') {
      state.population.adults = Math.floor(num(state.population.adults, 0, 1e6, 0));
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
    // Alte Spielstände: Geburtsfortschritt nie über 95 % ansparen.
    if (typeof state.birthProgress !== 'number' || !isFinite(state.birthProgress) || state.birthProgress < 0) state.birthProgress = 0;
    else state.birthProgress = Math.min(state.birthProgress, 0.95);
    // Alte Spielstände: Gebäude starten in gutem Zustand.
    if (Array.isArray(state.buildings)) {
      for (let i = 0; i < state.buildings.length; i += 1) {
        const b = state.buildings[i];
        if (b && typeof b.condition !== 'number') b.condition = 100;
        if (b && typeof b.neglect !== 'number') b.neglect = 0;
      }
    }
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
    const def = toolDef(type);
    Object.keys(def.cost).forEach((res) => { state.resources[res] -= def.cost[res]; });
    if (isNetTool(type)) {
      const tile = { x, y };
      if (type === 'fence') {
        if (!Array.isArray(state.networks.fence)) state.networks.fence = [];
        state.networks.fence.push(tile);
      } else {
        state.networks.link.push(tile);
      }
      syncTutorial(state);
      return { ok: true, network: true, kind: type, tile, added: [type] };
    }
    const building = { id: state.nextBuildingId, type, x, y, builtRound: state.round, builtAt: typeof now === 'number' ? now : 0, condition: 100, neglect: 0 };
    state.nextBuildingId += 1;
    state.buildings.push(building);
    syncTutorial(state);
    return { ok: true, building };
  }

  function setFocus(state, focusId) {
    if (state.phase !== 'playing' || typeof focusId !== 'string' || !Object.prototype.hasOwnProperty.call(FOCUSES, focusId)) return { ok: false, focus: state.focus };
    state.focus = focusId;
    syncTutorial(state);
    return { ok: true, focus: focusId };
  }

  // ---------------------------------------------------------------------------
  // Rundenströme
  // ---------------------------------------------------------------------------

  function industry(amount, focus) {
    if (amount <= 0) return 0;
    return focus.industryMult ? Math.ceil(amount * focus.industryMult) : amount;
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
    const consume = (base) => Math.max(0, Math.ceil(base * (modeDef ? modeDef.consumptionMult : 1) - 1e-9));

    // Nur angeschlossene Gebäude arbeiten. "on" zählt die betriebsbereiten Anlagen je Typ.
    const on = {};
    for (let i = 0; i < ORDER.length; i += 1) on[ORDER[i]] = 0;
    let energyGeneration = BASE_ENERGY;
    let energyDemand = 0;
    // Arbeitskräfte: Jede betriebsbereite Anlage braucht ihre Arbeiter. Reichen die
    // Erwachsenen nicht, bleiben die zuletzt gebauten Anlagen unbesetzt und stehen still.
    const work = { adults: pop.adults, jobs: 0, staffedJobs: 0, idleAdults: 0, efficiency: 1, productivity: 100, shortage: false };
    let energyHome = 0, energyVar = 0;
    for (let i = 0; i < state.buildings.length; i += 1) {
      const b = state.buildings[i];
      if (!status[b.id].operational) continue;
      const d = BUILDINGS[b.type];
      work.jobs += d.workers || 0;
      on[b.type] += 1;
      if (d.energyGen) { if (b.type === 'home') energyHome += d.energyGen; else energyVar += d.energyGen; }
      if (d.energyUse) energyDemand += d.energyUse;
    }
    // Arbeitskräfte verteilen sich auf alle Arbeitsplätze. Sind es weniger Erwachsene
    // als Arbeitsplätze, sinkt die Produktivität aller Anlagen anteilig.
    work.efficiency = work.jobs > 0 ? Math.min(1, pop.adults / work.jobs) : 1;
    work.productivity = Math.round(work.efficiency * 100);
    work.shortage = work.jobs > pop.adults;
    work.staffedJobs = Math.min(work.jobs, pop.adults);
    work.idleAdults = Math.max(0, pop.adults - work.jobs);
    const eff = work.efficiency;
    const scale = (value) => Math.floor(value * eff + 1e-9);
    // Windräder liefern nur auf Planeten mit Atmosphäre Strom.
    const windIdle = state.atmosphere === false ? on.wind : 0;
    if (windIdle > 0) energyVar -= windIdle * BUILDINGS.wind.energyGen;
    energyGeneration = BASE_ENERGY + energyHome + scale(energyVar);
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
    const recycledMetal = wasteTreated > 0 ? Math.floor(wasteTreated / rc.wastePerMetal[mode]) : 0;
    const wasteOver = Math.max(0, wasteAfter - WASTE_LIMIT);
    const wastePenalty = Math.min(40, Math.ceil(wasteOver / 10));

    // Rohstoffe fördern und verarbeiten (nur betriebsbereite Anlagen)
    const oreMined = industry(scale(on.mine * BUILDINGS.mine.ore[mode]), focus);
    const siliconMined = industry(scale(on.siliconMine * BUILDINGS.siliconMine.silicon[mode]), focus);
    const iceMined = industry(scale(on.iceDrill * BUILDINGS.iceDrill.ice[mode]), focus);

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
        const wear = Math.min(100, MAINTENANCE.baseWear * (1 + (b.neglect || 0)));
        maintenance.unpaid.push({ id: b.id, type: b.type, wear: wear, next: Math.max(0, conditionOf(b) - wear) });
        maintenance.unpaidIds.push(b.id);
      }
    }

    const fb = BUILDINGS.fab;
    const fabIn = fb.inputPer[mode], fabOut = fb.outputPer[mode];
    const fabRuns = Math.min(scale(on.fab * RUNS_PER_PROCESSOR), Math.floor((r.silicon + siliconMined) / fabIn));
    const siliconUsed = fabRuns * fabIn;
    const chipsProduced = industry(fabRuns * fabOut, focus);

    // Abwasser reinigen (nur der Bestand vom Rundenanfang)
    const tr = BUILDINGS.treatment;
    const treatCap = scale(on.treatment * tr.treat[mode]);
    const treated = Math.min(r.wastewater, treatCap);
    const recycleCap = scale(on.treatment * tr.recycle[mode]);
    const recycledWater = treated <= 0 ? 0 : (treated >= treatCap ? recycleCap : Math.min(recycleCap, Math.floor(treated * 0.6)));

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
    const waterProduction = waterFromIce + waterFromPumps + recycledWater + supplyBonus.water;
    let waterRemaining = r.water + waterProduction;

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

    const waterPeople = Math.min(waterRemaining, needPeopleServed); waterRemaining -= waterPeople;
    const waterHomes = Math.min(waterRemaining, needHomes); waterRemaining -= waterHomes;
    const fundedGH = Math.min(on.greenhouse, Math.floor(waterRemaining / ghWaterPer));
    const waterGH = fundedGH * ghWaterPer; waterRemaining -= waterGH;
    const fundedClinics = Math.min(on.clinic, Math.floor(waterRemaining / clinicWaterPer));
    const waterClinics = fundedClinics * clinicWaterPer; waterRemaining -= waterClinics;

    const waterUsed = waterPeople + waterHomes + waterGH + waterClinics;
    const waterAfter = waterRemaining;
    // Abwasser entsteht nur durch Menschen und Wohnungen. Gewächshäuser und
    // Kliniken nutzen Wasser, das nicht in die Kanalisation fließt.
    const wastewaterProduced = waterPeople + waterHomes;
    const wastewaterAfter = r.wastewater - treated + wastewaterProduced;

    const ghFood = scale(fundedGH * BUILDINGS.greenhouse.food[mode]);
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

    const medicineProduced = scale(fundedClinics * BUILDINGS.clinic.medicine);
    const healthFromClinics = scale(fundedClinics * BUILDINGS.clinic.healthBonus[mode]);
    const energyStockAfter = powerShortage ? 0 : r.energy + energyGeneration - energyDemand;
    const waterShortagePeople = waterPeople < needPeopleServed || cutOffHomes > 0;

    return {
      counts, operational: on, population: pop, focus, powerShortage, mode,
      network: {
        offlineCount: net.offlineCount, cutOffCount: cutOffHomes, disconnected: net.disconnected,
        connected: net.connected, status: status, tiles: state.networks.link.length,
      },
      energy: { generation: energyGeneration, demand: energyDemand, net: energyGeneration - energyDemand, stockBefore: r.energy, stockAfter: energyStockAfter, windIdle },
      oxygen: { production: oxygenProduction, consumption: oxygenConsumption, net: oxygenNet, raw: oxygenRaw, after: oxygenAfter, shortage: oxygenRaw <= 0 },
      food: { production: foodProduction, consumption: foodConsumption, net: foodNet, raw: foodRaw, after: foodAfter, shortage: foodRaw <= 0 },
      water: {
        fromIce: waterFromIce, fromPumps: waterFromPumps, recycled: recycledWater, supplyBonus: supplyBonus.water, production: waterProduction,
        available: r.water + waterProduction, used: waterUsed, totalNeed: needPeople + needHomes + needGH + needClinics,
        needPeople, needPeopleServed, after: waterAfter, net: waterAfter - r.water, shortagePeople: waterShortagePeople,
        greenhouseWaterMet: fundedGH === on.greenhouse, clinicsWaterMet: fundedClinics === on.clinic,
        peopleWater: waterPeople, run: waterPlantRuns, fundedGH, fundedClinics, cutOffHomes,
      },
      wastewater: { before: r.wastewater, produced: wastewaterProduced, capacity: treatCap, treated, recycled: recycledWater, after: wastewaterAfter, net: wastewaterAfter - r.wastewater },
      waste: { before: r.waste, produced: wasteProduced, capacity: wasteCap, treated: wasteTreated, after: wasteAfter, net: wasteAfter - r.waste, metal: recycledMetal, limit: WASTE_LIMIT, hygienePenalty: wastePenalty, over: wasteOver },
      hygiene: { total: hygiene, overcrowdPenalty: hygieneOvercrowd, wastePenalty, wasteOver },
      medicine: { produced: medicineProduced, clinics: fundedClinics },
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
    if (flow.housing.overcrowded) d -= Math.min(58, Math.ceil(flow.housing.overcrowdRatio * 200));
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
    if (flow.housing.overcrowded) d -= Math.min(25, 8 + Math.ceil(flow.housing.overcrowdRatio * 40));
    // Zu viel Müll belastet die Gesundheit zusätzlich.
    if (flow.waste && flow.waste.hygienePenalty > 0) d -= Math.min(4, Math.floor(flow.waste.hygienePenalty / 10));
    if (focus.healthBonus) d += focus.healthBonus;
    return clamp(d, -45, 45);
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
    const strength = Math.max(1, 4 + tier * 2 + Math.floor(popTotal / 8) + Math.floor(state.round / 6) - (safety ? focus.beastReduction : 0));
    const enclosed = Boolean(flow.fence && flow.fence.enclosed);
    const needed = Math.max(1, 1 + tier + Math.floor(popTotal / 25) - (safety ? focus.medicineReduction : 0));
    const available = state.resources.medicine + flow.medicine.produced;
    const beastsChance = (!animals || level.tutorial) ? 0 : clamp(level.beastsChance + Math.min(0.1, popTotal * 0.003), 0, 0.6);
    // Überbelegung bedeutet schlechte Hygiene und erhöht die Ansteckungsgefahr deutlich.
    const wasteHygieneRisk = Math.min(0.15, (flow.waste ? flow.waste.hygienePenalty : 0) * 0.004);
    const hygieneRisk = Math.min(0.35, flow.housing.overcrowdRatio * 0.7) + (flow.housing.overcrowded ? 0.05 : 0) + wasteHygieneRisk;
    const wasteRisk = Math.min(0.25, Math.max(0, flow.wastewater.after - WASTE_NOTICE) / 500);
    const infectionChance = level.tutorial ? 0 : clamp(level.infectionChance + wasteRisk + hygieneRisk + (flow.water.shortagePeople ? 0.1 : 0) + (flow.counts.clinic === 0 ? 0.02 : 0), 0, 0.8);
    return {
      scripted, nextBeastsRound: nextScriptedB, nextInfectionRound: nextScriptedI,
      beasts: { chance: scripted ? (scripted === 'beasts' && animals ? 1 : 0) : beastsChance, strength, enclosed, safe: !animals || enclosed, animals },
      infection: { chance: scripted ? (scripted === 'infection' ? 1 : 0) : infectionChance, needed, available, safe: available >= needed, hygieneRisk, hygiene: flow.housing.hygiene, wasteHygieneRisk },
      windfall: { chance: scripted ? 0 : level.windfallChance },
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
    const birthReady = !deathRisk && !flow.oxygen.shortage && !flow.food.shortage && !flow.water.shortagePeople && !flow.powerShortage && flow.network.cutOffCount === 0 && satisfactionAfter >= 50 && healthAfter >= 40 && !(getLevel(state).tutorial && state.tutorialStep < TUTORIAL_STEPS.length - 1);
    return Object.assign({}, flow, {
      satisfactionDelta, healthDelta, satisfactionAfter, healthAfter,
      events,
      birthReady,
      birthsPossible: birthReady && flow.housing.free > 0,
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

    // Arbeitswerte nach Produktion und Verbrauch
    let oxygen = flow.oxygen.after, food = flow.food.after, water = flow.water.after, energy = flow.energy.stockAfter;
    let medicine = before.medicine + flow.medicine.produced;
    let metal = Math.max(0, before.metal + flow.metal.produced + flow.metal.recycled - flow.maintenance.paidMetal);
    let chips = before.chips + flow.chips.produced;
    let satisfactionDelta = satisfactionDeltaFor(flow, focus);
    let healthDelta = healthDeltaFor(flow, focus);
    const pop = { adults: state.population.adults, children: state.population.children.slice() };

    // Ereignis würfeln
    let eventType = level.scriptedEvents[round] || null;
    if (eventType === 'beasts' && !animalsOn(state)) eventType = null;
    if (!eventType) {
      const roll = nextRandom(state);
      const p1 = info.beasts.chance, p2 = info.infection.chance, p3 = info.windfall.chance;
      if (roll < p1) eventType = 'beasts';
      else if (roll < p1 + p2) eventType = 'infection';
      else if (roll < p1 + p2 + p3) eventType = 'windfall';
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

    // Geburten
    const calm = totalDeaths === 0 && !flow.oxygen.shortage && !flow.food.shortage && !flow.water.shortagePeople && !flow.powerShortage && flow.network.cutOffCount === 0;
    const tutorialGate = level.tutorial && state.tutorialStep < TUTORIAL_STEPS.length - 1; // Zuzug erst, wenn die Grundversorgung steht
    const freeHousing = Math.max(0, flow.housing.servedCapacity - (pop.adults + pop.children.length));
    let births = 0;
    let birthProgress = state.birthProgress;
    if (calm && !tutorialGate && satisfaction >= 50 && health >= 40) {
      const satFactor = 0.7 + satisfaction / 200;
      const healthFactor = 0.6 + health / 200;
      let pool = birthProgress + pop.adults * BASE_BIRTH_RATE * (focus.birthMult || 1) * satFactor * healthFactor;
      births = Math.min(freeHousing, Math.floor(pool));
      pool -= births;
      for (let i = 0; i < births; i += 1) pop.children.push(CHILDHOOD_ROUNDS);
      // Ohne freien Wohnraum wird der Fortschritt bei 95 % gehalten. So staut sich
      // nichts an, das nach einem neuen Habitat auf einmal Geburten auslöst.
      birthProgress = freeHousing === 0 ? Math.min(pool, 0.95) : pool;
    } else if (freeHousing === 0) {
      birthProgress = Math.min(birthProgress, 0.95);
    }

    const popAfter = { adults: pop.adults, children: pop.children.length, total: pop.adults + pop.children.length };

    // Wartung anwenden: bezahlte Gebäude sind gepflegt, unbezahlte verschleißen.
    // Der Schaden wächst mit jeder verpassten Wartung, bis das Gebäude zur Ruine wird.
    const decayed = [], ruined = [];
    for (let i = 0; i < state.buildings.length; i += 1) {
      const b = state.buildings[i];
      b.condition = conditionOf(b);
      if (typeof b.neglect !== 'number') b.neglect = 0;
      const st = flow.network.status[b.id];
      if (!st || !st.operational || !maintenanceDue(state, b)) continue;
      if (flow.maintenance.unpaidIds.indexOf(b.id) === -1) { b.neglect = 0; continue; }
      const wear = Math.min(100, MAINTENANCE.baseWear * (1 + b.neglect));
      b.neglect += 1;
      b.condition = Math.max(0, b.condition - wear);
      decayed.push({ id: b.id, type: b.type });
      if (b.condition <= 0) ruined.push({ id: b.id, type: b.type });
    }

    // Zustand schreiben
    state.resources = {
      oxygen, food, water, energy, medicine,
      ore: flow.ore.after, silicon: flow.silicon.after, ice: flow.ice.after, metal, chips,
      wastewater: flow.wastewater.after, waste: flow.waste.after,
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
      event, births, matured, birthProgress,
      deaths: { total: totalDeaths, event: eventDeaths, oxygen: oxygenDeaths, health: healthDeaths },
      oxygenShortage: flow.oxygen.shortage, foodShortage: flow.food.shortage, waterShortage: flow.water.shortagePeople,
      powerShortage: flow.powerShortage, healthCollapse,
      satisfactionDelta, healthDelta, satisfactionBefore: satBefore, healthBefore,
      satisfactionAfter: satisfaction, healthAfter: health,
      capacity: flow.housing.servedCapacity, housing: flow.housing, focus: focus.id, phase: state.phase, levelTarget: level.target,
      work: flow.work, waste: flow.waste, hygiene: flow.hygiene,
      roundsCompleted: state.roundsCompleted,
      maintenance: { paidMetal: flow.maintenance.paidMetal, paid: flow.maintenance.paid, due: flow.maintenance.due, decayed: decayed, ruined: ruined },
    };

    if (state.phase === 'playing') state.round += 1;
    result.roundAfter = state.round;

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
    const mnt = result.maintenance || { decayed: [], ruined: [] };
    const maintenanceNames = (list) => {
      const names = [];
      list.forEach((d) => { const n = tr(BUILDINGS[d.type].name); if (names.indexOf(n) === -1) names.push(n); });
      return names.join(', ');
    };
    // Verschleiß ohne Ruine hängen wir an jede Rundenmeldung an, damit er nie untergeht.
    if (mnt.decayed.length > 0 && mnt.ruined.length === 0) extras.push(tr('{names}: no metal for maintenance – wearing out', { names: maintenanceNames(mnt.decayed) }));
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
    if (result.powerShortage) {
      return roundMessage('bad', 'Power shortage – many facilities only run at half power!', null, tr('{balance}. Check the connections and build a solar array, a wind turbine or a habitat.', { balance }) + extra);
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
    if (result.popAfter.total >= result.capacity) growthNote = tr('Housing is full ({total} / {capacity}). Build a habitat.', { total: result.popAfter.total, capacity: result.capacity });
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
    COLS, ROWS, BASE_TILE, BASE_CAPACITY, BASE_ENERGY, CHILDHOOD_ROUNDS, BASE_BIRTH_RATE, WASTE_NOTICE, WASTE_LIMIT, OPTIMAL_OCCUPANCY_MIN,
    GAME_MODES, GAME_MODE_ORDER, SANDBOX_START, normalizeGameMode, sandboxStart,
    RESOURCE_NAMES, TERRAIN_NAMES, DEPOSIT_NAMES, CATEGORIES, FOCUS_ORDER, FOCUSES, BUILDINGS, BUILDING_RULES, ORDER, UTILITIES, UTILITY_ORDER, FENCE, TOOL_ORDER, TUTORIAL_STEPS, LEVELS, PLANETS, SANDBOX_LEVEL,
    planetWater, toolAvailable, RUNS_PER_PROCESSOR,
    createGame, getLevel, getPlanet, levelIndexForId, getPopulation, countBuildings, inBounds, isForeignTile, tileAt, isBaseTile, buildingAt, coordLabel, terrainName,
    MAINTENANCE, conditionOf, isRuin, maintenanceDue, repairCostFor, repairBuilding,
    isUtility, isNetTool, toolDef, utilityAt, fenceAt, connectedSet, analyzeNetworks, analyzeFence, buildStartFence, autoConnect, ensureStartConnected, migrateState, tileKey, buildingInfo,
    tutorialStepDone, syncTutorial, tutorialInfo, missingCosts, canPlace, placeBuilding, setFocus,
    computeFlow, forecast, resolveRound, describeRound, describePlacementFailure, describeSelection, describePlacement,
    balanceText, signed, costText, generateTerrain,
  };
});

/* ---- js/render.js ---- */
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

  const W = 960;
  const H = 720;
  const CELL = 60;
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
    const accent = tool ? TOOL_COLORS[tool] : '#ffffff';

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

  function createRenderer(canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D is not supported.');

    let dpr = 1;
    let terrainLayer = null;
    let terrainDirty = true;

    function syncDpr() {
      // Auf großen Displays ist die Karte per CSS breiter als 960 px. Dann die Zeichenauflösung
      // mitwachsen lassen, damit die Karte auch im Vollbild scharf bleibt.
      const cssScale = canvas.clientWidth ? canvas.clientWidth / W : 1;
      const next = clamp(Math.max(window.devicePixelRatio || 1, cssScale), 1, 2.5);
      const targetW = Math.round(W * next);
      const targetH = Math.round(H * next);
      if (next !== dpr || canvas.width !== targetW || canvas.height !== targetH) {
        dpr = next;
        canvas.width = targetW;
        canvas.height = targetH;
        terrainDirty = true;
      }
    }

    function buildTerrainLayer(state) {
      const layer = document.createElement('canvas');
      layer.width = Math.round(W * dpr);
      layer.height = Math.round(H * dpr);
      const lctx = layer.getContext('2d');
      lctx.setTransform(dpr, 0, 0, dpr, 0, 0);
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

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, W, H);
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

      // Sanfte Dauer-Animation läuft nur ohne reduzierte Bewegung.
      const ambientOn = ambient && !reducedMotion;

      ctx.globalAlpha = 1;
      return { fast: animating, ambient: ambientOn };
    }

    function getTileAtPoint(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      const gx = ((clientX - rect.left) / rect.width) * W;
      const gy = ((clientY - rect.top) / rect.height) * H;
      const x = Math.floor(gx / CELL);
      const y = Math.floor(gy / CELL);
      if (x < 0 || y < 0 || x >= W / CELL || y >= H / CELL) return null;
      return { x, y };
    }

    syncDpr();

    return {
      render,
      invalidateTerrain,
      getTileAtPoint,
      width: W,
      height: H,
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

/* ---- js/input.js ---- */
/*
 * Exo-Manager – Eingabe
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 * Maus, Touch und Tastatur werden hier auf Callbacks abgebildet.
 * Die Spiellogik wird in main.js aufgerufen.
 */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else { root.Exo = root.Exo || {}; root.Exo.input = api; }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function bindInput(options) {
    const canvas = options.canvas;
    const cardsContainer = options.cardsContainer;
    const categoryContainer = options.categoryContainer;
    const hotkeys = options.hotkeys || {};
    const nextRoundKey = (options.nextRoundKey || '').toLowerCase();
    const mapFocusKey = (options.mapFocusKey || '').toLowerCase();
    let lastHover = null;
    let touchClearTimer = 0;
    let cursor = null; // Tastatur-Cursor auf der Karte: { x, y }
    let pointerFocus = false; // Mausklick auf die Karte soll keinen Tastatur-Cursor setzen.

    function interactive() { return Boolean(options.canInteract && options.canInteract()); }

    function updateHover(x, y) {
      const tile = options.toTile(x, y);
      if ((tile && lastHover && tile.x === lastHover.x && tile.y === lastHover.y) || (!tile && !lastHover)) return;
      lastHover = tile;
      options.onHoverChange(tile);
    }
    function clearHover() {
      if (lastHover === null) return;
      lastHover = null;
      options.onHoverChange(null);
    }
    function toggleTool(tool) {
      if (!interactive()) return;
      const current = options.getSelectedTool();
      options.onSelectTool(current === tool ? null : tool);
    }

    function onPointerMove(e) { if (e.pointerType !== 'touch') updateHover(e.clientX, e.clientY); }
    function clearTouchTimer() { if (touchClearTimer) { window.clearTimeout(touchClearTimer); touchClearTimer = 0; } }
    function onPointerDown(e) {
      if (e.button !== undefined && e.button !== 0) return;
      pointerFocus = true;
      window.setTimeout(function () { pointerFocus = false; }, 0);
      const tile = options.toTile(e.clientX, e.clientY);
      if (!tile) return;
      if (cursor) { cursor.x = tile.x; cursor.y = tile.y; }
      if (e.pointerType === 'touch') { clearTouchTimer(); lastHover = tile; options.onHoverChange(tile); }
      else updateHover(e.clientX, e.clientY);
      if (interactive()) options.onTileClick(tile);
      if (e.pointerType === 'touch') e.preventDefault();
    }
    // Touch-Hover erst nach dem Loslassen des Fingers löschen, nicht schon während des Haltens.
    function onPointerUp(e) {
      if (e.pointerType !== 'touch') return;
      clearTouchTimer();
      touchClearTimer = window.setTimeout(function () { touchClearTimer = 0; if (!cursor) clearHover(); }, 220);
    }
    function onPointerCancel(e) {
      if (e.pointerType === 'touch') clearTouchTimer();
      clearHover();
    }
    function onPointerLeave(e) {
      if (e.pointerType !== 'touch' && !cursor) clearHover();
    }

    // Tastaturbedienung der Karte: Pfeiltasten bewegen den Cursor, Eingabe/Leertaste wirkt auf das Feld.
    function mapSize() { return options.mapSize ? options.mapSize() : { cols: 16, rows: 12 }; }
    function ensureCursor() {
      if (cursor) return cursor;
      const size = mapSize();
      const start = options.getCursorStart ? options.getCursorStart() : null;
      cursor = start ? { x: start.x, y: start.y } : { x: Math.floor(size.cols / 2), y: Math.floor(size.rows / 2) };
      return cursor;
    }
    function setCursorTile(c) {
      if (!c) return;
      if (lastHover && lastHover.x === c.x && lastHover.y === c.y) return;
      lastHover = { x: c.x, y: c.y };
      options.onHoverChange(lastHover);
    }
    function onCanvasFocus() {
      if (!interactive()) return;
      // Cursor nur bei Tastatur, Screenreader oder „Zur Karte“ setzen, nicht bei einem Mausklick auf die Karte.
      if (pointerFocus) return;
      const size = mapSize();
      const c = ensureCursor();
      c.x = Math.max(0, Math.min(size.cols - 1, c.x));
      c.y = Math.max(0, Math.min(size.rows - 1, c.y));
      setCursorTile(c);
    }
    function onCanvasBlur() {
      if (!cursor) return;
      cursor = null;
      clearHover();
    }
    function onContextMenu(e) { e.preventDefault(); }

    function onCardsClick(e) {
      const btn = e.target.closest ? e.target.closest('[data-tool]') : null;
      if (!btn || !cardsContainer.contains(btn)) return;
      toggleTool(btn.getAttribute('data-tool'));
    }
    function onCategoryClick(e) {
      const btn = e.target.closest ? e.target.closest('[data-category]') : null;
      if (!btn || !categoryContainer.contains(btn)) return;
      if (options.onSelectCategory) options.onSelectCategory(btn.getAttribute('data-category'));
    }
    function onNextRoundClick() { if (interactive()) options.onNextRound(); }
    function onRestartClick() { if (options.onRestart) options.onRestart(); }
    function isTyping(target) {
      if (!target || !target.tagName) return false;
      const tag = target.tagName.toLowerCase();
      return tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable === true;
    }
    function onKeyDown(e) {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || isTyping(e.target)) return;
      if (e.repeat) return;
      if (e.key === 'Escape') { if (interactive()) options.onSelectTool(null); return; }
      if (e.target === canvas) {
        const size = mapSize();
        let dx = 0, dy = 0;
        if (e.key === 'ArrowLeft') dx = -1;
        else if (e.key === 'ArrowRight') dx = 1;
        else if (e.key === 'ArrowUp') dy = -1;
        else if (e.key === 'ArrowDown') dy = 1;
        if (dx || dy) {
          e.preventDefault();
          const c = ensureCursor();
          c.x = Math.max(0, Math.min(size.cols - 1, c.x + dx));
          c.y = Math.max(0, Math.min(size.rows - 1, c.y + dy));
          setCursorTile(c);
          return;
        }
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (interactive()) { const c = ensureCursor(); options.onTileClick({ x: c.x, y: c.y }); }
          return;
        }
      }
      if (Object.prototype.hasOwnProperty.call(hotkeys, e.key)) { if (interactive()) { e.preventDefault(); toggleTool(hotkeys[e.key]); } return; }
      if (nextRoundKey && e.key.toLowerCase() === nextRoundKey) { if (interactive()) { e.preventDefault(); options.onNextRound(); } return; }
      if (mapFocusKey && e.key.toLowerCase() === mapFocusKey) { if (interactive() && options.onFocusMap) { e.preventDefault(); options.onFocusMap(); } return; }
    }

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerCancel);
    canvas.addEventListener('focus', onCanvasFocus);
    canvas.addEventListener('blur', onCanvasBlur);
    canvas.addEventListener('contextmenu', onContextMenu);
    if (cardsContainer) cardsContainer.addEventListener('click', onCardsClick);
    if (categoryContainer) categoryContainer.addEventListener('click', onCategoryClick);
    const nextBtn = options.nextRoundButton;
    if (nextBtn) nextBtn.addEventListener('click', onNextRoundClick);
    const restartBtn = options.restartButton;
    if (restartBtn) restartBtn.addEventListener('click', onRestartClick);
    window.addEventListener('keydown', onKeyDown);

    return {
      clearHover,
      destroy: function () {
        canvas.removeEventListener('pointermove', onPointerMove);
        canvas.removeEventListener('pointerdown', onPointerDown);
        canvas.removeEventListener('pointerleave', onPointerLeave);
        canvas.removeEventListener('pointerup', onPointerUp);
        canvas.removeEventListener('pointercancel', onPointerCancel);
        canvas.removeEventListener('focus', onCanvasFocus);
        canvas.removeEventListener('blur', onCanvasBlur);
        canvas.removeEventListener('contextmenu', onContextMenu);
        clearTouchTimer();
        if (cardsContainer) cardsContainer.removeEventListener('click', onCardsClick);
        if (categoryContainer) categoryContainer.removeEventListener('click', onCategoryClick);
        if (nextBtn) nextBtn.removeEventListener('click', onNextRoundClick);
        if (restartBtn) restartBtn.removeEventListener('click', onRestartClick);
        window.removeEventListener('keydown', onKeyDown);
      },
    };
  }

  return { bindInput };
});

/* ---- js/profile.js ---- */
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

  const LANGUAGES = ['en', 'de', 'fr', 'es'];

  function cleanUsername(value) { return cleanText(value, 64); }
  function isValidUsername(name) {
    const clean = cleanUsername(name);
    return clean.length >= 3 && clean.length <= 20 && /^[A-Za-z0-9ÄÖÜäöüß._-]+$/.test(clean);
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
  function listUsers() {
    const users = readUsers().users;
    return Object.keys(users).map(function (key) {
      return { name: users[key].name, createdAt: users[key].createdAt || 0 };
    }).sort(function (a, b) { return a.name.localeCompare(b.name); });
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
    return { manager: '', colonyName: '', planetId: 'kepler', completed: {}, lang: '', gameMode: 'standard' };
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

  // Spielstände und Profil des angemeldeten Kontos löschen (das Konto selbst bleibt).
  function resetAll() {
    const key = getSessionKey();
    if (key) {
      removeKey(profileKey(key));
      removeKey(savesKey(key));
      removeKey(autoKey(key));
    } else {
      removeKey(KEY_PROFILE);
      removeKey(KEY_SAVES);
      removeKey(KEY_AUTO);
    }
  }

  return {
    KEY_USERS, KEY_SESSION, KEY_PROFILE, KEY_SAVES, KEY_AUTO,
    cleanText, cleanUsername, isValidUsername, currentUser, listUsers, normalizeCode, formatCode,
    createAccount, commitAccount, loginUser, logoutUser,
    defaultProfile, loadProfile, saveProfile,
    isLevelUnlocked, nextCampaignIndex, markLevelWon,
    isValidState, listSaves, saveGame, deleteSave, getAutosave, setAutosave, clearAutosave, listResumable, resetAll,
  };
});

/* ---- js/mp.js ---- */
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
      return request('/api/mp/rooms', { method: 'POST', body: { name: name, playerKey: playerKey(), planetId: planetId, maxPlayers: maxPlayers, gameMode: gameMode || 'standard' } });
    },
    joinRoom: function (code, name) {
      return request(roomPath(code, 'join'), { method: 'POST', body: { name: name, playerKey: playerKey() } });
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

/* ---- js/main.js ---- */
/*
 * Exo-Manager – Steuerung
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 * Verbindet Spiellogik, Zeichnen, Eingabe und Oberfläche.
 */
(function () {
  'use strict';

  const L = window.Exo.logic;
  const R = window.Exo.render;
  const I = window.Exo.input;
  const P = window.Exo.profile;
  const T = window.Exo.i18n;
  const MP = window.Exo.mp || {
    available: function () { return Promise.resolve(false); },
    getSession: function () { return null; }, setSession: function () {}, clearSession: function () {},
    subscribe: function () { return function () {}; },
  };
  const MP_TRADE_RESOURCES = ['ore', 'silicon', 'ice', 'metal', 'chips', 'food', 'water', 'oxygen', 'energy', 'medicine'];
  const APP_VERSION = '1.12.0';

  const $ = (id) => document.getElementById(id);
  function tr(text, params) { return T && typeof T.t === 'function' ? T.t(text, params) : String(text === undefined || text === null ? '' : text); }
  const ICONS = {
    home: 'b-home', oxygen: 'b-oxygen', greenhouse: 'b-greenhouse', clinic: 'b-clinic', solar: 'i-solar', wind: 'i-wind',
    mine: 'i-pick', siliconMine: 'i-silicon', iceDrill: 'i-drill', smelter: 'i-flame', fab: 'b-fab', waterPlant: 'i-water',
    wellPump: 'i-pipe', pondPump: 'i-water',
    treatment: 'b-treatment', recycler: 'i-recycle', fence: 'b-fence', link: 'i-cable',
  };
  const TONE_ICONS = { info: 'i-info', good: 'i-good', warn: 'i-warn', bad: 'i-bad' };
  const HOTKEY_LABELS = ['1', '2', '3', '4', '5', '6'];

  const el = {};
  let state = null;
  let renderer = null;
  let selectedTool = null;
  let activeCategory = 'basis';
  let hover = null;
  let hoverValid = false;
  let selectedBuildingId = null;
  let framePending = false;
  let prevRes = {};
  let tutorialOpen = false;
  let landing = null; // Startanimation: { start, x, y }
  let helperStep = ''; // merkt den letzten Tutorial-Schritt für die Sprechblasen-Animation
  let profile = P.loadProfile();
  let pendingAccount = null; // neues Konto, dessen Code gerade angezeigt wird
  let mapAnnouncerTimer = 0; // kurze Verzögerung, damit Screenreader die Kartenansage sicher lesen
  let startView = 'home'; // Startseite: 'home' | 'new' | 'saves' | 'mp' | 'auth'
  let authIntent = 'new'; // nach der Anmeldung: 'new' (neues Spiel) oder 'saves' (weiterspielen)
  let mp = null; // laufende Multiplayer-Sitzung: { code, token, view, inGame, ... }
  let mpServerOk = null; // null = noch unbekannt, true/false = Server erreichbar?
  const hotkeyMap = {};

  function escapeHtml(text) {
    return String(text === undefined || text === null ? '' : text).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function iconSvg(id) { return '<svg class="icon" viewBox="0 0 24 24"><use href="#' + id + '"/></svg>'; }
  function formatWhen(ts) {
    if (T && typeof T.formatWhen === 'function') return T.formatWhen(ts);
    const d = new Date(ts || Date.now());
    const p2 = function (n) { return (n < 10 ? '0' : '') + n; };
    return p2(d.getDate()) + '.' + p2(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes());
  }

  // ---------------------------------------------------------------------------
  // Zeichnen
  // ---------------------------------------------------------------------------

  // Langsame Dauer-Animationen (Windrad, Fensterlichter usw.) brauchen keine 60 fps.
  // Ein Timer zeichnet sie mehrmals pro Sekunde neu, statt jeden Frame voll zu rendern.
  const AMBIENT_FRAME_MS = 250;
  let ambientTimer = 0;
  function scheduleAmbient() {
    if (ambientTimer) return;
    ambientTimer = window.setTimeout(function () {
      ambientTimer = 0;
      scheduleDraw();
    }, AMBIENT_FRAME_MS);
  }

  function scheduleDraw() {
    if (framePending) return;
    framePending = true;
    requestAnimationFrame(function (now) {
      framePending = false;
      if (!renderer || !state) return;
      const sel = findSelectedBuilding();
      let selected = null;
      if (sel) {
        const status = L.analyzeNetworks(state).status[sel.id];
        const rule = L.BUILDING_RULES[sel.type];
        selected = { x: sel.x, y: sel.y, type: sel.type, connected: !rule.connect || Boolean(status && status.connected) };
      }
      const out = renderer.render(state, { hover: hover, selectedTool: selectedTool, hoverValid: hoverValid, now: now, selected: selected, landing: landing, world: mpActive() && state.mp ? state.mp.world : null });
      if (out && out.fast) scheduleDraw();
      else if (out && out.ambient) scheduleAmbient();
    });
  }

  function fitCanvas() {
    const shell = el.shell;
    const stage = el.stage;
    if (!shell || !stage) return;
    if (window.matchMedia('(max-width: 980px)').matches) {
      shell.style.width = '';
      shell.style.height = '';
      return;
    }
    const rect = stage.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const width = Math.max(260, Math.min(rect.width, rect.height * 4 / 3));
    shell.style.width = Math.floor(width) + 'px';
    shell.style.height = Math.floor(width * 3 / 4) + 'px';
  }

  function refreshHoverValid() {
    hoverValid = Boolean(selectedTool && hover && state && state.phase === 'playing' && L.canPlace(state, selectedTool, hover.x, hover.y).ok);
    if (el.canvas) {
      const overBuilding = hover && state && state.phase === 'playing' && !selectedTool && L.buildingAt(state, hover.x, hover.y);
      el.canvas.style.cursor = overBuilding ? 'pointer' : '';
    }
  }

  // ---------------------------------------------------------------------------
  // Gebäude-Auswahl und Gebäude-Info
  // ---------------------------------------------------------------------------

  function findSelectedBuilding() {
    if (!state || selectedBuildingId === null) return null;
    for (let i = 0; i < state.buildings.length; i += 1) {
      if (state.buildings[i].id === selectedBuildingId) return state.buildings[i];
    }
    return null;
  }

  function clearBuildingSelection() {
    if (selectedBuildingId === null) return false;
    selectedBuildingId = null;
    renderBuildingInfo();
    scheduleDraw();
    return true;
  }

  function renderBuildingInfo() {
    const card = el.buildingCard;
    if (!card) return;
    const b = findSelectedBuilding();
    const info = (state && b) ? L.buildingInfo(state, b.id) : null;
    if (!info) {
      card.hidden = true;
      if (el.buildingBody) el.buildingBody.innerHTML = '';
      return;
    }
    const def = L.BUILDINGS[info.type];
    function rowHtml(row, cls) {
      return '<div class="bld-row ' + cls + '"><span class="bld-row-l">' + iconSvg(row.icon) + escapeHtml(row.label) + '</span><b>' + escapeHtml(row.value) + '</b></div>';
    }
    let html = '<p class="bld-summary">' + escapeHtml(info.summary) + '</p>';
    html += '<span class="bld-status ' + info.statusTone + '">' + escapeHtml(info.statusText) + '</span>';
    if (info.notes.length) html += '<p class="bld-note">' + escapeHtml(info.notes.join(' ')) + '</p>';
    // Zustand und Reparatur
    const cond = info.condition;
    const condTone = cond >= 70 ? 'good' : cond >= 35 ? 'warn' : 'bad';
    html += '<div class="bld-cond' + (info.ruin ? ' is-ruin' : '') + '">' +
      '<div class="bld-cond-head"><span>' + escapeHtml(tr('Condition')) + '</span><b>' + cond + ' %</b></div>' +
      '<div class="bar bld-cond-bar"><span class="' + condTone + '" style="width:' + cond + '%"></span></div>';
    if (info.repairCost) {
      const repairCostStr = costString({ cost: info.repairCost });
      const canPay = (state.resources.metal || 0) >= info.repairCost.metal;
      html += '<button type="button" class="repair-btn' + (info.ruin ? ' is-ruin' : '') + '" id="repair-button"' + (canPay ? '' : ' disabled') + '>' +
        iconSvg('i-metal') + '<span>' + escapeHtml(tr(info.ruin ? 'Repair ruin for {cost}' : 'Repair for {cost}', { cost: repairCostStr })) + '</span></button>';
      if (!canPay) html += '<p class="bld-hint">' + escapeHtml(tr('Not enough metal for the repair.')) + '</p>';
    }
    html += '</div>';
    if (info.connectionRows.length) {
      html += '<div class="bld-conn">' + info.connectionRows.map(function (row) { return rowHtml(row, row.ok ? 'ok' : 'bad'); }).join('') + '</div>';
    }
    html += '<div class="bld-rows bld-workers">' + rowHtml({ icon: 'i-people', label: tr('Workers'), value: String(info.workers) }, '') + '</div>';
    html += '<p class="bld-hint">' + escapeHtml(tr('Workforce: {n} adults in the colony', { n: info.workforce })) + '</p>';
    html += '<h4 class="sub-title bld-sec">' + escapeHtml(tr('Output per round')) + '</h4>';
    html += '<div class="bld-rows">' + info.outputs.map(function (row) { return rowHtml(row, row.tone); }).join('') + '</div>';
    html += '<h4 class="sub-title bld-sec">' + escapeHtml(tr('Running costs per round')) + '</h4>';
    if (info.costs.length) {
      html += '<div class="bld-rows">' + info.costs.map(function (row) { return rowHtml(row, 'cost'); }).join('') + '</div>';
    } else {
      html += rowHtml({ icon: 'i-good', label: tr('No upkeep'), value: '±0' }, 'muted');
    }
    if (info.links.length) {
      html += '<h4 class="sub-title bld-sec">' + escapeHtml(tr('Connections')) + '</h4>';
      html += '<p class="bld-links">' + escapeHtml(info.links.join(' · ')) + '</p>';
    }
    if (el.buildingName) el.buildingName.textContent = info.name;
    if (el.buildingUse) el.buildingUse.setAttribute('href', '#' + (ICONS[info.icon] || 'b-home'));
    if (el.buildingSub) el.buildingSub.textContent = tr('Field {coord} · {terrain}', { coord: info.coord, terrain: info.terrain });
    if (el.buildingIco) el.buildingIco.style.color = def.accent;
    // Der Reparatur-Knopf behält den Tastaturfokus, auch wenn das Panel neu geschrieben wird.
    const hadRepairFocus = Boolean(el.buildingBody && document.activeElement && document.activeElement.id === 'repair-button');
    if (el.buildingBody) el.buildingBody.innerHTML = html;
    const repairBtn = $('repair-button');
    if (repairBtn) {
      repairBtn.addEventListener('click', handleRepairBuilding);
      if (hadRepairFocus) repairBtn.focus();
    }
    card.hidden = false;
  }

  function handleRepairBuilding() {
    if (!state || selectedBuildingId === null) return;
    const b = findSelectedBuilding();
    if (!b) return;
    if (mpActive()) {
      const id = selectedBuildingId;
      const cost = L.repairCostFor(b).metal;
      mpAct({ type: 'repair', id: id }).then(function (res) {
        if (!mp || !state) return;
        if (!res.ok) {
          if (res.error === 'cost') setHint('warn', tr('Not enough building material for the repair.'), '');
          return;
        }
        setHint('good', tr('{name} repaired.', { name: tr(L.BUILDINGS[b.type].name) }), tr('Condition is back at 100 %. Cost: {cost}.', { cost: cost + ' ' + tr('Metal') }));
        renderBuildingInfo();
        updateUI();
        scheduleDraw();
      });
      return;
    }
    const res = L.repairBuilding(state, selectedBuildingId);
    if (!res.ok) {
      if (res.reason === 'cost') setHint('warn', tr('Not enough building material for the repair.'), tr('Missing: {parts}.', { parts: res.missing.metal + ' ' + tr('Metal') }));
      return;
    }
    setHint('good', tr('{name} repaired.', { name: tr(L.BUILDINGS[b.type].name) }), tr('Condition is back at 100 %. Cost: {cost}.', { cost: res.cost.metal + ' ' + tr('Metal') }));
    renderBuildingInfo();
    if (typeof updateUI === 'function') updateUI();
    autoSave();
    scheduleDraw();
  }

  function handleSelectBuilding(tile) {
    if (!state || state.phase !== 'playing') return;
    const b = L.buildingAt(state, tile.x, tile.y);
    if (!b) {
      if (clearBuildingSelection()) setHint('info', tr('Selection cleared.'), tr('Pick a building below or change your policy.'));
      return;
    }
    selectedBuildingId = b.id;
    renderBuildingInfo();
    if (el.sidebar) el.sidebar.scrollTop = 0;
    scheduleDraw();
    const def = L.BUILDINGS[b.type];
    setHint('info', tr('{name} selected.', { name: tr(def.name) }), tr(def.summary));
  }

  // ---------------------------------------------------------------------------
  // Hinweiszeile
  // ---------------------------------------------------------------------------

  function setHint(tone, text, detail, flash) {
    tone = TONE_ICONS[tone] ? tone : 'info';
    el.hintBar.dataset.tone = tone;
    el.hintIcon.setAttribute('href', '#' + TONE_ICONS[tone]);
    el.hintText.textContent = text || '';
    el.hintDetail.textContent = detail || '';
    if (flash !== false) {
      el.hintBar.classList.remove('flash');
      void el.hintBar.offsetWidth;
      el.hintBar.classList.add('flash');
    }
  }

  // ---------------------------------------------------------------------------
  // Bauleiste und Kategorien
  // ---------------------------------------------------------------------------

  function costString(def) {
    return Object.keys(def.cost).map(function (res) { return def.cost[res] + ' ' + tr(L.RESOURCE_NAMES[res]); }).join(' · ');
  }

  function renderCategories() {
    el.catTabs.innerHTML = L.CATEGORIES.map(function (cat) {
      const active = cat.id === activeCategory;
      return '<button type="button" id="cat-tab-' + cat.id + '" class="cat-btn' + (active ? ' is-active' : '') + '" data-category="' + cat.id + '" role="tab" aria-selected="' + active + '" aria-controls="build-cards" tabindex="' + (active ? '0' : '-1') + '">' + escapeHtml(tr(cat.name)) + '</button>';
    }).join('');
    if (el.buildCards) el.buildCards.setAttribute('aria-labelledby', 'cat-tab-' + activeCategory);
  }

  function connectionLabel(id) {
    const rule = L.BUILDING_RULES[id];
    if (!rule) return tr('No connection needed');
    return rule.connect ? tr('Needs a connection') : tr('No connection needed');
  }

  function renderBuildCards() {
    // Pro Planet nur die passenden Wasser-Gebäude zeigen (Eis, Tiefbrunnen oder Teich).
    const tools = L.TOOL_ORDER.filter(function (id) {
      return L.toolDef(id).category === activeCategory && L.toolAvailable(state, id);
    });
    Object.keys(hotkeyMap).forEach(function (key) { delete hotkeyMap[key]; });
    tools.forEach(function (id, index) { if (HOTKEY_LABELS[index]) hotkeyMap[HOTKEY_LABELS[index]] = id; });

    el.buildCards.innerHTML = tools.map(function (id, index) {
      const def = L.toolDef(id);
      const locked = state && L.missingCosts(state, id);
      const selected = selectedTool === id;
      const hotkey = HOTKEY_LABELS[index] || '';
      const keep = L.isNetTool(id)
        ? tr('Ongoing: {upkeep}', { upkeep: tr(def.upkeep) })
        : tr('{connection} · Ongoing: {upkeep}', { connection: connectionLabel(id), upkeep: tr(def.upkeep) });
      return '<button type="button" class="build-card' + (selected ? ' is-selected' : '') + (locked ? ' is-locked' : '') + '" data-tool="' + id + '" style="--tone:' + def.accent + '" aria-pressed="' + selected + '" title="' + escapeHtml(tr(def.summary)) + '">' +
        '<span class="bc-ico"><svg class="icon" viewBox="0 0 24 24"><use href="#' + ICONS[def.icon] + '"/></svg></span>' +
        '<span class="bc-body">' +
          '<span class="bc-head"><span class="bc-name">' + escapeHtml(tr(def.name)) + '</span>' + (hotkey ? '<kbd>' + hotkey + '</kbd>' : '') + '</span>' +
          '<span class="bc-cost">' + escapeHtml(costString(def)) + '</span>' +
          '<span class="bc-effect">' + escapeHtml(tr(def.card)) + '</span>' +
          '<span class="bc-upkeep">' + escapeHtml(keep) + '</span>' +
        '</span>' +
      '</button>';
    }).join('');
  }

  function selectCategory(categoryId, fromUser) {
    if (!L.CATEGORIES.some(function (c) { return c.id === categoryId; })) return;
    activeCategory = categoryId;
    selectedTool = null;
    selectedBuildingId = null;
    renderBuildingInfo();
    refreshHoverValid();
    renderCategories();
    renderBuildCards();
    scheduleDraw();
    if (fromUser) {
      const tab = el.catTabs.querySelector('[data-category="' + categoryId + '"]');
      if (tab) tab.focus();
      const cat = L.CATEGORIES.find(function (c) { return c.id === categoryId; });
      setHint('info', tr('Category "{name}" opened.', { name: tr(cat.name) }), tr('Pick a building and click an empty tile on the map.'));
    }
  }

  function selectTool(tool) {
    if (!state || state.phase !== 'playing') return;
    if (!tool) {
      selectedTool = null;
      selectedBuildingId = null;
      renderBuildingInfo();
      refreshHoverValid();
      renderBuildCards();
      scheduleDraw();
      setHint('info', tr('Selection cleared.'), tr('Pick a building below or change your policy.'));
      return;
    }
    const missing = L.missingCosts(state, tool);
    if (missing) {
      selectedTool = null;
      refreshHoverValid();
      renderBuildCards();
      scheduleDraw();
      const hint = L.describePlacementFailure({ ok: false, reason: 'cost', missing: missing }, state, tool);
      setHint(hint.tone, hint.text, hint.detail);
      return;
    }
    selectedTool = tool;
    selectedBuildingId = null;
    renderBuildingInfo();
    refreshHoverValid();
    renderBuildCards();
    scheduleDraw();
    const hint = L.describeSelection(tool, state);
    setHint(hint.tone, hint.text, hint.detail);
  }

  // ---------------------------------------------------------------------------
  // Aktionen
  // ---------------------------------------------------------------------------

  function handlePlace(tile) {
    if (!state || state.phase !== 'playing') return;
    if (!selectedTool) {
      handleSelectBuilding(tile);
      return;
    }
    const type = selectedTool;
    const check = L.canPlace(state, type, tile.x, tile.y);
    if (!check.ok) {
      const hint = L.describePlacementFailure(check, state, type);
      setHint(hint.tone, hint.text, hint.detail);
      if (check.reason === 'cost') { selectedTool = null; renderBuildCards(); refreshHoverValid(); scheduleDraw(); }
      return;
    }
    if (mpActive()) {
      // Multiplayer: Der Server prüft und setzt den Bau. Danach gilt sein Zustand.
      mpAct({ type: 'place', tool: type, x: tile.x, y: tile.y }).then(function (res) {
        if (!mp || !state) return;
        if (!res.ok) {
          const fail = L.describePlacementFailure({ ok: false, reason: res.error || 'place' }, state, type);
          setHint(fail.tone, fail.text, fail.detail);
          return;
        }
        if (L.missingCosts(state, type)) { selectedTool = null; renderBuildCards(); }
        refreshHoverValid();
        const hint = L.describePlacement(type, state);
        setHint(hint.tone, hint.text, hint.detail);
        scheduleDraw();
      });
      return;
    }
    const result = L.placeBuilding(state, type, tile.x, tile.y, performance.now());
    if (!result.ok) return;
    if (L.missingCosts(state, type)) selectedTool = null;
    refreshHoverValid();
    renderBuildCards();
    updateUI();
    autoSave();
    const hint = L.describePlacement(type, state);
    setHint(hint.tone, hint.text, hint.detail);
    scheduleDraw();
  }

  function handleFocus(focusId) {
    if (!state || state.phase !== 'playing') return;
    if (mpActive()) {
      mpAct({ type: 'focus', focus: focusId }).then(function (res) {
        if (!mp || !state || !res.ok) return;
        const def = L.FOCUSES[focusId];
        setHint('info', tr('Politics: {name}.', { name: tr(def.name) }), tr(def.description));
        scheduleDraw();
      });
      return;
    }
    const result = L.setFocus(state, focusId);
    if (!result.ok) return;
    updateUI();
    const def = L.FOCUSES[focusId];
    const next = L.tutorialInfo(state);
    let detail = tr(def.description);
    if (next && next.active) detail += ' ' + tr('Next goal: {title}', { title: tr(next.active.title) });
    autoSave();
    setHint('info', tr('Politics: {name}.', { name: tr(def.name) }), detail);
    scheduleDraw();
  }

  function handleNextRound() {
    if (!state || state.phase !== 'playing') return;
    if (mpActive()) {
      selectedTool = null;
      hoverValid = false;
      refreshHoverValid();
      if (mp.view && mp.view.you && mp.view.you.ready) return;
      mpAct({ type: 'ready' }).then(function (res) {
        if (!mp || !mp.view) return;
        if (!res.ok) { setHint('warn', mpErrorText(res.error), ''); return; }
        const waiting = mp.view.players.filter(function (p) { return !p.isYou && p.active && !p.eliminated && !p.ready; }).map(function (p) { return p.name; });
        setHint('info', tr('You are ready for the next round.'), waiting.length ? tr('Waiting for: {names}.', { names: waiting.join(', ') }) : tr('The round is being resolved.'));
        scheduleDraw();
      });
      return;
    }
    selectedTool = null;
    hoverValid = false;
    const result = L.resolveRound(state);
    if (!result) return;
    if (state.phase === 'won' && state.mode !== 'sandbox') recordLevelWon();
    if (state.phase === 'playing') autoSave();
    else P.clearAutosave();
    renderBuildCards();
    updateUI();
    const msg = result.message;
    setHint(msg.tone, msg.text, msg.detail);
    if (state.phase !== 'playing') {
      showEndOverlay();
      hover = null;
    }
    refreshHoverValid();
    scheduleDraw();
  }

  function recordLevelWon() {
    const level = L.getLevel(state);
    const outcome = P.markLevelWon(profile, level.id);
    if (outcome.newlyCompleted) {
      profile = P.saveProfile(profile);
      state.unlockedLevelId = outcome.unlocked || null;
    }
  }

  // ---------------------------------------------------------------------------
  // Spielstart, Profil und Startseite
  // ---------------------------------------------------------------------------

  function syncLanguageSelects() {
    const lang = T && typeof T.getLanguage === 'function' ? T.getLanguage() : 'en';
    [el.langSelect, el.langSelectGame].forEach(function (select) {
      if (select && select.value !== lang) select.value = lang;
    });
    updateLangButtons();
  }

  function updateLangButtons() {
    if (!el.langButtons) return;
    const lang = T && typeof T.getLanguage === 'function' ? T.getLanguage() : 'en';
    Array.prototype.forEach.call(el.langButtons.querySelectorAll('[data-lang]'), function (btn) {
      const on = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-selected', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function focusStartPanel(panel) {
    if (!panel) return;
    const heading = panel.querySelector('h2');
    if (!heading) return;
    if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
    window.setTimeout(function () { if (!panel.hidden) heading.focus(); }, 0);
  }

  // Spielmodi: Auswahl, Beschriftung und Hinweistexte.
  const MODE_DESCRIPTIONS = {
    fast: 'Fast: many starting resources, high consumption, short game with {rounds} rounds in multiplayer.',
    standard: 'Standard: medium starting resources, lower consumption, {rounds} rounds in multiplayer.',
    hard: 'Hard: few starting resources, low consumption, long tough game with {rounds} rounds in multiplayer.',
  };
  function modeInfo(id) { return L.GAME_MODES[L.normalizeGameMode(id)]; }
  function modeLabel(id) { return tr(modeInfo(id).name); }
  function modeDescription(id) { const m = modeInfo(id); return tr(MODE_DESCRIPTIONS[m.id], { rounds: m.rounds }); }
  function fillModeSelect(select, value) {
    if (!select) return;
    select.innerHTML = L.GAME_MODE_ORDER.map(function (id) {
      return '<option value="' + id + '">' + escapeHtml(modeLabel(id)) + '</option>';
    }).join('');
    select.value = L.normalizeGameMode(value);
  }
  function updateModeNotes() {
    const startNote = $('start-mode-note');
    if (startNote && el.startMode) startNote.textContent = modeDescription(el.startMode.value);
    const mpNote = $('mp-mode-note');
    if (mpNote && el.mpMode) mpNote.textContent = modeDescription(el.mpMode.value);
  }
  function renderModeSelects() {
    const startVal = el.startMode ? el.startMode.value : (profile.gameMode || 'standard');
    const mpVal = el.mpMode ? el.mpMode.value : 'standard';
    fillModeSelect(el.startMode, startVal);
    fillModeSelect(el.mpMode, mpVal);
    updateModeNotes();
  }

  // ---------------------------------------------------------------------------
  // Spielanleitung im Overlay (Markdown aus docs/)
  // ---------------------------------------------------------------------------
  const GUIDE_FILES = {
    en: 'docs/SPIELANLEITUNG.en.md',
    de: 'docs/SPIELANLEITUNG.md',
    fr: 'docs/SPIELANLEITUNG.fr.md',
    es: 'docs/SPIELANLEITUNG.es.md',
  };
  const guideCache = {};
  let guideRequest = 0;
  let guideReturnFocus = null;

  function guideFile(lang) { return GUIDE_FILES[lang] || GUIDE_FILES.en; }
  function guideOnlineUrl(lang) {
    return 'https://github.com/Digiseb/Exo-Manager/blob/main/' + guideFile(lang);
  }
  function renderGuideInline(text) {
    const codes = [];
    let s = escapeHtml(String(text || ''));
    s = s.replace(/`([^`]+)`/g, function (all, code) { codes.push(code); return '\u0000' + (codes.length - 1) + '\u0000'; });
    s = s.replace(/&lt;(https?:\/\/[^\s&]+)&gt;/g, function (all, url) {
      return '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + url + '</a>';
    });
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (all, label, href) {
      let url = href;
      if (url.indexOf('../LICENSE') === 0) url = 'LICENSE';
      if (/^https?:\/\//i.test(url)) return '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + label + '</a>';
      if (url === 'LICENSE') return '<a href="LICENSE" target="_blank" rel="noopener">' + label + '</a>';
      return label;
    });
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\u0000(\d+)\u0000/g, function (all, index) { return '<code>' + codes[Number(index)] + '</code>'; });
    return s;
  }
  function renderGuideList(items) {
    const root = { indent: -1, children: [] };
    const stack = [root];
    items.forEach(function (item) {
      while (stack.length > 1 && item.indent <= stack[stack.length - 1].indent) stack.pop();
      const node = { indent: item.indent, ordered: item.ordered, text: item.text, children: [] };
      stack[stack.length - 1].children.push(node);
      stack.push(node);
    });
    function listHtml(nodes) {
      let html = '';
      let i = 0;
      while (i < nodes.length) {
        const ordered = nodes[i].ordered;
        let body = '';
        while (i < nodes.length && nodes[i].ordered === ordered) {
          const node = nodes[i];
          body += '<li>' + renderGuideInline(node.text) + (node.children.length ? listHtml(node.children) : '') + '</li>';
          i += 1;
        }
        html += ordered ? '<ol>' + body + '</ol>' : '<ul>' + body + '</ul>';
      }
      return html;
    }
    return listHtml(root.children);
  }
  function renderGuideMarkdown(md) {
    const lines = String(md || '').replace(/\r\n?/g, '\n').split('\n');
    const out = [];
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) { i += 1; continue; }
      // Sprachwechsel-Zeile der Anleitung und die große Überschrift nicht mit anzeigen.
      if (/SPIELANLEITUNG[^)]*\.md/.test(line)) { i += 1; continue; }
      const heading = /^(#{1,4})\s+(.*)$/.exec(line);
      if (heading) {
        const level = heading[1].length;
        if (level > 1) {
          const tag = 'h' + Math.min(4, level);
          out.push('<' + tag + '>' + renderGuideInline(heading[2]) + '</' + tag + '>');
        }
        i += 1;
        continue;
      }
      const image = /^!\[([^\]]*)\]\(([^)\s]+)\)$/.exec(line.trim());
      if (image) {
        const alt = image[1];
        const src = image[2].replace(/^(\.\.\/)+/, '').replace(/^\//, '');
        if (/^[A-Za-z0-9_./ -]+$/.test(src) && src.indexOf('..') === -1) {
          out.push('<figure class="guide-figure"><img src="' + escapeHtml(src) + '" alt="' + escapeHtml(alt) + '" loading="lazy" decoding="async">' + (alt ? '<figcaption>' + escapeHtml(alt) + '</figcaption>' : '') + '</figure>');
        }
        i += 1;
        continue;
      }
      if (/^```/.test(line)) {
        i += 1;
        const code = [];
        while (i < lines.length && !/^```/.test(lines[i])) { code.push(lines[i]); i += 1; }
        i += 1;
        out.push('<pre><code>' + escapeHtml(code.join('\n')) + '</code></pre>');
        continue;
      }
      if (/^\s*\|/.test(line) && i + 1 < lines.length && /^\s*\|[\s:|-]+\|?\s*$/.test(lines[i + 1])) {
        const rows = [];
        while (i < lines.length && /^\s*\|/.test(lines[i])) { rows.push(lines[i]); i += 1; }
        const cells = function (row) {
          return row.trim().replace(/^\||\|$/g, '').split('|').map(function (c) { return c.trim(); });
        };
        const head = cells(rows[0]);
        let table = '<div class="guide-table-wrap"><table><thead><tr>' + head.map(function (c) { return '<th>' + renderGuideInline(c) + '</th>'; }).join('') + '</tr></thead><tbody>';
        rows.slice(2).forEach(function (row) {
          table += '<tr>' + cells(row).map(function (c) { return '<td>' + renderGuideInline(c) + '</td>'; }).join('') + '</tr>';
        });
        out.push(table + '</tbody></table></div>');
        continue;
      }
      if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
        const items = [];
        while (i < lines.length) {
          const item = /^(\s*)([-*]|\d+\.)\s+(.*)$/.exec(lines[i]);
          if (!item) {
            if (lines[i].trim() && items.length && !/^(#{1,4}\s|```|\s*\|)/.test(lines[i]) && !/SPIELANLEITUNG[^)]*\.md/.test(lines[i])) {
              items[items.length - 1].text += ' ' + lines[i].trim();
              i += 1;
              continue;
            }
            break;
          }
          items.push({ indent: item[1].replace(/\t/g, '  ').length, ordered: /\d+\./.test(item[2]), text: item[3] });
          i += 1;
        }
        out.push(renderGuideList(items));
        continue;
      }
      const para = [line.trim()];
      i += 1;
      while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|```|\s*\|)/.test(lines[i]) && !/^\s*([-*]|\d+\.)\s+/.test(lines[i]) && !/SPIELANLEITUNG[^)]*\.md/.test(lines[i])) {
        para.push(lines[i].trim());
        i += 1;
      }
      out.push('<p>' + renderGuideInline(para.join(' ')) + '</p>');
    }
    return out.join('');
  }
  function renderGuide(force) {
    if (!el.guideBody) return;
    const lang = T.getLanguage();
    if (!force && guideCache[lang]) {
      el.guideBody.innerHTML = guideCache[lang];
      el.guideBody.scrollTop = 0;
      return;
    }
    const request = ++guideRequest;
    el.guideBody.innerHTML = '<p>' + escapeHtml(tr('Loading guide…')) + '</p>';
    fetch(guideFile(lang) + '?v=' + encodeURIComponent(APP_VERSION)).then(function (res) {
      if (!res.ok) throw new Error('http ' + res.status);
      return res.text();
    }).then(function (text) {
      if (!text || text.indexOf('SPIELANLEITUNG') === -1) throw new Error('bad guide');
      const html = renderGuideMarkdown(text);
      guideCache[lang] = html;
      if (request !== guideRequest || !el.guideOverlay || el.guideOverlay.hidden) return;
      el.guideBody.innerHTML = html;
      el.guideBody.scrollTop = 0;
    }).catch(function () {
      if (request !== guideRequest || !el.guideOverlay || el.guideOverlay.hidden) return;
      el.guideBody.innerHTML = '<p>' + escapeHtml(tr('The guide could not be loaded. Open the online guide instead.')) + '</p><p><a href="' + guideOnlineUrl(lang) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(tr('Open online guide')) + '</a></p>';
    });
  }
  function openGuide() {
    if (!el.guideOverlay) return;
    guideReturnFocus = document.activeElement;
    el.guideOverlay.hidden = false;
    renderGuide(false);
    window.setTimeout(function () { if (el.guideClose) el.guideClose.focus(); }, 30);
  }
  function closeGuide() {
    if (!el.guideOverlay || el.guideOverlay.hidden) return;
    el.guideOverlay.hidden = true;
    guideRequest += 1;
    if (guideReturnFocus && typeof guideReturnFocus.focus === 'function') guideReturnFocus.focus();
    guideReturnFocus = null;
  }

  // Sprache wechseln: alle festen Texte und die laufende Oberfläche sofort neu beschriften.
  function changeLanguage(id) {
    const lang = T.setLanguage(id);
    profile.lang = lang;
    profile = P.saveProfile(profile);
    T.apply(document);
    // Sichtbare Fehlermeldungen in der alten Sprache ausblenden; sie werden bei der nächsten Aktion neu gesetzt.
    ['mp-error', 'trade-error', 'start-error', 'auth-error'].forEach(function (id) {
      const box = $(id);
      if (box && !box.hidden) { box.hidden = true; box.textContent = ''; }
    });
    syncLanguageSelects();
    renderFocusButtons();
    if (el.startScreen && !el.startScreen.hidden) {
      renderStart();
    } else if (state) {
      updateBrand();
      renderCategories();
      renderBuildCards();
      updateUI();
      if (el.overlay && !el.overlay.hidden) showEndOverlay();
      if (el.guideOverlay && !el.guideOverlay.hidden) renderGuide(true);
      if (mp && mp.view) renderMpTrades();
      if (renderer) renderer.invalidateTerrain();
      scheduleDraw();
      setHint('info', tr('Language: {lang}.', { lang: T.langLabel(lang) }), tr('All texts were switched immediately.'));
    } else {
      updateBrand();
    }
    return lang;
  }

  function renderFocusButtons() {
    if (!el.focusGrid) return;
    el.focusGrid.innerHTML = L.FOCUS_ORDER.map(function (id) {
      return '<button type="button" class="focus-btn" data-focus="' + id + '" aria-pressed="false" title="' + escapeHtml(tr(L.FOCUSES[id].description)) + '">' + escapeHtml(tr(L.FOCUSES[id].name)) + '</button>';
    }).join('');
  }

  function updateBrand() {
    if (!state) { syncLanguageSelects(); return; }
    const planet = L.getPlanet(state.planetId);
    const parts = [];
    if (state.colonyName) parts.push(state.colonyName);
    if (state.manager) parts.push(tr('Manager {name}', { name: state.manager }));
    parts.push(planet.name);
    $('brand-sub').textContent = parts.join(' · ');
    document.title = (state.colonyName ? state.colonyName + ' · ' : '') + 'Exo-Manager';
    syncLanguageSelects();
  }

  function autoSave() {
    // Im Multiplayer speichert der Server; auf der Startseite erscheint das Spiel nicht als Einzelspieler-Stand.
    if (mp && mp.inGame) return;
    if (state && state.phase === 'playing') P.setAutosave(state);
  }

  function beginGame(nextState) {
    if (nextState && typeof L.migrateState === 'function') L.migrateState(nextState);
    state = nextState;
    selectedTool = null;
    selectedBuildingId = null;
    hover = null;
    hoverValid = false;
    activeCategory = 'basis';
    tutorialOpen = false;
    landing = null;
    helperStep = '';
    prevRes = {};
    el.overlay.hidden = true;
    if (el.guideOverlay) el.guideOverlay.hidden = true;
    renderBuildingInfo();
    if (renderer) renderer.invalidateTerrain();
    el.tutorialList.hidden = true;
    el.tutorialToggle.setAttribute('aria-expanded', 'false');
    el.tutorialToggle.textContent = tr('Show all steps');
    hideStart();
    renderCategories();
    renderBuildCards();
    updateBrand();
    updateUI();
    fitCanvas();
    const level = L.getLevel(state);
    const planet = L.getPlanet(state.planetId);
    $('board-sub').textContent = tr('16 × 12 tiles · {atmosphere}', { atmosphere: tr(state.atmosphereText || planet.atmosphereText) });
    if (level.tutorial) {
      const info = L.tutorialInfo(state);
      setHint('info', tr('Welcome to the tutorial "{name}".', { name: tr(level.name) }), info.active ? tr(info.active.title) + ' ' + tr(info.active.hint) : tr('Follow the steps in the sidebar.'));
    } else if (state.mode === 'sandbox') {
      setHint('info', tr('Free play started on {planet}.', { planet: planet.name }), tr('Sandbox without mission pressure. From {target} inhabitants the goal counts as reached – you can keep building afterwards.', { target: level.target }));
    } else {
      setHint('info', tr('Mission "{name}" started.', { name: tr(level.name) }), tr(level.intro) + ' ' + tr('Goal: {target} inhabitants. Check the threat panel on the right first.', { target: level.target }));
    }
    autoSave();
    scheduleDraw();
  }

  // Startanimation: Landekapsel auf der Basis (nur bei neuen Spielen, nicht beim Laden).
  function startLandingAnimation() {
    if (!state) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    landing = { start: (typeof performance !== 'undefined' ? performance.now() : Date.now()), x: state.base.x, y: state.base.y };
    scheduleDraw();
  }

  function startCampaignLevel(levelIndex, seed, planetId) {
    const idx = Math.max(0, Math.min(L.LEVELS.length - 1, Number(levelIndex) || 0));
    if (!P.isLevelUnlocked(profile, idx)) {
      if (el.startScreen && !el.startScreen.hidden) showStartError(tr('This mission is still locked. Finish "{name}" first.', { name: tr(L.LEVELS[idx - 1].name) }));
      return;
    }
    beginGame(L.createGame(idx, seed, {
      planetId: planetId || (state && state.planetId) || profile.planetId,
      mode: 'campaign', manager: profile.manager, colonyName: profile.colonyName,
    }));
    startLandingAnimation();
  }

  function startSandboxGame(planetId, gameMode) {
    const chosen = L.normalizeGameMode(gameMode || (el.startMode && el.startMode.value) || profile.gameMode);
    profile.gameMode = chosen;
    profile = P.saveProfile(profile);
    beginGame(L.createGame(0, undefined, {
      planetId: planetId || profile.planetId,
      mode: 'sandbox', gameMode: chosen, manager: profile.manager, colonyName: profile.colonyName,
    }));
    const def = modeInfo(chosen);
    setHint('info', tr('Free play started on {planet}.', { planet: L.getPlanet(profile.planetId).name }), tr('Mode: {mode}.', { mode: tr(def.name) }) + ' ' + modeDescription(chosen));
    startLandingAnimation();
  }

  // Kompatibilität zur Debug-Schnittstelle: startet eine Kampagnen-Mission.
  function startLevel(levelIndex, seed) { startCampaignLevel(levelIndex, seed); }

  function restartCurrent() {
    if (!state) return;
    if (state.mode === 'sandbox') startSandboxGame(state.planetId, state.gameMode);
    else startCampaignLevel(state.levelIndex, undefined, state.planetId);
  }

  function handleSave() {
    if (!state || state.phase !== 'playing') return;
    const rec = P.saveGame(state);
    if (rec) {
      setHint('good', tr('Game saved.'), tr('"{colony}" · {level} · Round {round}. You can find it on the start page under "Saved games".', { colony: rec.colonyName || tr('Unnamed colony'), level: tr(rec.levelName), round: rec.round }));
    } else {
      setHint('bad', tr('Saving failed.'), tr('Browser storage is not available or the save is incomplete.'));
    }
  }

  function showStartError(text, focusEl) {
    el.startError.textContent = text;
    el.startError.hidden = false;
    if (focusEl && typeof focusEl.focus === 'function') focusEl.focus();
  }
  function hideStartError() {
    el.startError.hidden = true;
    el.startError.textContent = '';
  }
  function showAuthError(text, focusEl) {
    el.authError.textContent = text;
    el.authError.hidden = false;
    if (focusEl && typeof focusEl.focus === 'function') focusEl.focus();
  }
  function hideAuthError() {
    el.authError.hidden = true;
    el.authError.textContent = '';
  }

  function renderPlanets() {
    el.planetCards.innerHTML = L.PLANETS.map(function (planet) {
      const selected = planet.id === profile.planetId;
      return '<button type="button" class="planet-card' + (selected ? ' is-selected' : '') + '" data-planet="' + planet.id + '" role="radio" aria-checked="' + selected + '" tabindex="' + (selected ? '0' : '-1') + '" style="--planet:' + planet.color + '">' +
        '<span class="planet-visual" aria-hidden="true"><span class="planet-orb"></span></span>' +
        '<span class="planet-info">' +
          '<span class="planet-name">' + escapeHtml(planet.name) + '</span>' +
          '<span class="planet-tag">' + escapeHtml(tr(planet.tag)) + '</span>' +
          '<span class="planet-desc">' + escapeHtml(tr(planet.description)) + '</span>' +
        '</span>' +
      '</button>';
    }).join('');
  }

  function renderCampaignList() {
    const doneCount = L.LEVELS.filter(function (level) { return profile.completed[level.id]; }).length;
    el.campaignProgress.textContent = tr('{done} of {total} missions completed', { done: doneCount, total: L.LEVELS.length });
    const nextIdx = P.nextCampaignIndex(profile);
    el.startCampaignBtn.textContent = tr('Start campaign · {name}', { name: tr(L.LEVELS[nextIdx].name) });
    el.startSandboxBtn.textContent = tr('Free play · Sandbox');
    el.campaignList.innerHTML = L.LEVELS.map(function (level, index) {
      const unlocked = P.isLevelUnlocked(profile, index);
      const done = Boolean(profile.completed[level.id]);
      const cls = 'campaign-row' + (done ? ' is-done' : unlocked ? ' is-open' : ' is-locked');
      let action;
      if (!unlocked) {
        action = '<span class="campaign-lock">' + iconSvg('i-shield') + escapeHtml(tr('Locked – finish "{name}" first', { name: tr(L.LEVELS[index - 1].name) })) + '</span>';
      } else if (done) {
        action = '<span class="campaign-done">' + iconSvg('i-good') + escapeHtml(tr('Done')) + '</span><button class="campaign-btn" type="button" data-campaign="' + index + '">' + escapeHtml(tr('Again')) + '</button>';
      } else {
        action = '<button class="campaign-btn" type="button" data-campaign="' + index + '">' + escapeHtml(tr('Start')) + '</button>';
      }
      return '<div class="' + cls + '">' +
        '<span class="campaign-num">' + (done ? '✓' : String(index + 1)) + '</span>' +
        '<span class="campaign-info"><b>' + escapeHtml(tr(level.name)) + '</b><small>' + escapeHtml(tr(level.subtitle)) + ' · ' + escapeHtml(tr('Goal {target} inhabitants', { target: level.target })) + '</small></span>' +
        action + '</div>';
    }).join('');
  }

  function renderResumeList() {
    const items = P.listResumable();
    el.saveCount.textContent = items.length ? '(' + items.length + ')' : '';
    if (!items.length) {
      el.resumeList.innerHTML = '<p class="resume-empty">' + escapeHtml(tr('No saved games yet. Your progress is saved automatically when you start.')) + '</p>';
      return;
    }
    el.resumeList.innerHTML = items.map(function (rec) {
      const planet = L.getPlanet(rec.planetId);
      const lvlName = rec.mode === 'sandbox' ? L.SANDBOX_LEVEL.name : (L.LEVELS[rec.levelIndex] ? L.LEVELS[rec.levelIndex].name : rec.levelName);
      const colony = rec.colonyName || tr('Unnamed colony');
      const manager = rec.manager || tr('No manager');
      return '<div class="resume-item' + (rec.isAuto ? ' is-auto' : '') + '">' +
        '<div class="resume-top"><span class="resume-name">' + escapeHtml(colony) + '</span>' + (rec.isAuto ? '<span class="resume-badge">' + escapeHtml(tr('Automatic')) + '</span>' : '') + '</div>' +
        '<div class="resume-meta">' + escapeHtml(manager) + ' · ' + escapeHtml(planet.name) + ' · <b>' + escapeHtml(tr(lvlName)) + '</b> · ' + escapeHtml(tr('Round {round}', { round: rec.round })) + ' · ' + escapeHtml(tr('{pop}/{target} inhabitants', { pop: rec.population, target: rec.target })) + '<br>' + escapeHtml(tr('Saved: {when}', { when: formatWhen(rec.savedAt) })) + '</div>' +
        '<div class="resume-actions"><button class="btn btn-primary" type="button" data-resume="' + rec.id + '">' + escapeHtml(tr('Continue')) + '</button><button class="btn btn-ghost" type="button" data-delete="' + rec.id + '">' + escapeHtml(tr('Delete')) + '</button></div>' +
      '</div>';
    }).join('');
  }

  // ---------------------------------------------------------------------------
  // Multiplayer: Raum, Lobby, Spielstand vom Server, Handel
  // ---------------------------------------------------------------------------

  function mpActive() {
    return Boolean(mp && mp.inGame && mp.view && (mp.view.room.status === 'playing' || mp.view.room.status === 'ended'));
  }

  function mpErrorText(error) {
    const map = {
      name: 'Please enter your player name.',
      noroom: 'This room does not exist. Check the code.',
      full: 'This room is full.',
      started: 'This game has already started.',
      token: 'You are no longer part of this room.',
      network: 'The game server cannot be reached.',
      players: 'At least two players are needed.',
      host: 'Only the host can start the game.',
      tradeStock: 'You do not have enough of the resource you want to give.',
      tradeStockFrom: 'The other player no longer has enough to give. The offer was cancelled.',
      tradeGone: 'This offer is no longer open.',
      tradeOwn: 'That is your own offer.',
      tradeMany: 'You already have five open offers.',
      tradeAmount: 'Enter an amount between 1 and 99.',
      tradeRes: 'Choose two different resources.',
      foreign: 'Another player has already built here.',
    };
    return tr(map[error] || 'That did not work. Please try again.');
  }

  function setMpError(id, text, focusEl) {
    const box = $(id);
    if (!box) return;
    if (!text) { box.hidden = true; box.textContent = ''; return; }
    box.textContent = text;
    box.hidden = false;
    if (focusEl && typeof focusEl.focus === 'function') focusEl.focus();
  }

  function mpExtractView(res) {
    if (!res || typeof res !== 'object') return null;
    if (res.view && res.view.room) return res.view;
    if (res.room) return res;
    return null;
  }

  // Abstände für den Spielstand-Abgleich: Steht die Live-Verbindung, liefert
  // sie Änderungen sofort; dann genügt eine seltene Sicherheitsabfrage.
  // Ohne Live-Verbindung wird häufiger gefragt. Im Hintergrund wird pausiert.
  const MP_POLL_LIVE_MS = 30000;
  const MP_POLL_DOWN_MS = 4000;

  function mpVisible() {
    if (!mp || document.hidden) return false;
    if (mp.inGame) return Boolean(el.app && !el.app.hidden);
    return Boolean(el.startScreen && !el.startScreen.hidden && startView === 'mp');
  }

  function mpDetachStream() {
    if (!mp) return;
    if (mp.stopStream) { try { mp.stopStream(); } catch (error) { /* egal */ } mp.stopStream = null; }
    if (mp.timer) { window.clearTimeout(mp.timer); mp.timer = null; }
  }

  function mpScheduleSync() {
    if (!mp) return;
    if (mp.timer) { window.clearTimeout(mp.timer); mp.timer = null; }
    if (!mpVisible()) return;
    const delay = mp.live ? MP_POLL_LIVE_MS : MP_POLL_DOWN_MS;
    mp.timer = window.setTimeout(function () {
      if (!mp) return;
      mp.timer = null;
      if (!mpVisible()) return;
      mpSyncNow();
    }, delay);
  }

  function mpStartSync() {
    if (!mp) return;
    if (!mpVisible()) { mpDetachStream(); mp.live = false; return; }
    if (!mp.stopStream) {
      mp.stopStream = MP.subscribe(mp.code, mp.token, function () { mpSyncNow(); }, function (state) {
        if (!mp) return;
        const wasLive = mp.live;
        mp.live = state === 'live';
        mpScheduleSync();
        if (mp.live && !wasLive && Date.now() - mp.lastSyncAt > 1500) mpSyncNow();
      });
    }
    mpScheduleSync();
  }

  function mpKickSync() {
    if (!mp) return;
    if (!mpVisible()) { mpDetachStream(); mp.live = false; return; }
    if (!mp.stopStream) mpStartSync();
    else mpScheduleSync();
  }

  function mpAfterSync(session) {
    if (mp !== session) return;
    if (session.pendingSync) { session.pendingSync = false; mpSyncNow(); return; }
    mpScheduleSync();
  }

  function mpSyncNow() {
    if (!mp) return;
    if (!mpVisible()) { mpScheduleSync(); return; }
    if (mp.pollBusy) { mp.pendingSync = true; return; }
    mp.pollBusy = true;
    mp.pendingSync = false;
    const session = mp;
    MP.sync(session.code, session.token).then(function (res) {
      session.pollBusy = false;
      if (mp !== session) return;
      session.lastSyncAt = Date.now();
      if (!res.ok) {
        if (res.error === 'noroom' || res.error === 'token') { mpSessionLost(res.error); return; }
        mpAfterSync(session);
        return;
      }
      mpHandleView(res);
      mpAfterSync(session);
    }, function () { session.pollBusy = false; mpAfterSync(session); });
  }

  function mpNewSession(code, token, view) {
    if (mp) mpDetachStream();
    mp = { code: code, token: token, view: null, inGame: false, terrainSig: '', pollBusy: false, pendingSync: false, lastSyncAt: 0, live: false, stopStream: null, timer: null, rankingShown: false, lastRound: 0 };
    MP.setSession(code, token);
    mpStartSync();
    if (view) mpHandleView(view);
  }

  function mpCloseSession() {
    if (!mp) return;
    mpDetachStream();
    mp = null;
    MP.clearSession();
  }

  function mpSessionLost(error) {
    if (!mp) return;
    const wasInGame = mp.inGame;
    mpDetachStream();
    mp = null;
    MP.clearSession();
    startView = wasInGame ? 'home' : 'mp';
    if (wasInGame) {
      state = null;
      el.app.hidden = true;
      el.overlay.hidden = true;
      el.startScreen.hidden = false;
      profile = P.loadProfile();
    }
    renderStart();
    if (error === 'noroom' || error === 'token') setMpError('mp-error', mpErrorText(error));
  }

  let mpResumeTimer = 0;
  let mpResumeAttempt = 0;

  function mpResumeRetry() {
    if (mpResumeTimer) { window.clearTimeout(mpResumeTimer); mpResumeTimer = 0; }
    const delay = Math.min(30000, 2500 * Math.pow(2, Math.min(mpResumeAttempt, 4)));
    mpResumeAttempt += 1;
    mpResumeTimer = window.setTimeout(function () {
      mpResumeTimer = 0;
      if (document.hidden) return;
      mpResumeSession();
    }, delay);
  }

  function mpResumeSession() {
    const session = MP.getSession();
    if (!session || mp) return;
    MP.sync(session.code, session.token).then(function (res) {
      if (mp) return;
      if (!res.ok) {
        if (res.error === 'noroom' || res.error === 'token') {
          mpResumeAttempt = 0;
          MP.clearSession();
          startView = 'mp';
          renderStart();
          setMpError('mp-error', mpErrorText(res.error));
          return;
        }
        // Netzwerkfehler: Sitzung behalten und mit wachsendem Abstand erneut versuchen.
        mpResumeRetry();
        return;
      }
      mpResumeAttempt = 0;
      mpNewSession(session.code, session.token, res);
    }, function () { mpResumeRetry(); });
  }

  function mpCopyLink(btn) {
    if (!mp) return;
    const link = MP.sessionLink(mp.code, mp.token);
    let done = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(link).then(function () {}, function () {});
        done = true;
      }
    } catch (error) { done = false; }
    if (!done) {
      try {
        const ta = document.createElement('textarea');
        ta.value = link;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        done = Boolean(document.execCommand && document.execCommand('copy'));
        document.body.removeChild(ta);
      } catch (error) { done = false; }
    }
    if (mpActive()) {
      setHint(done ? 'good' : 'info', tr(done ? 'Session link copied.' : 'Session link'), tr('Rejoin with this link after a reload or in another tab.'));
    }
    if (btn) {
      const old = tr('Copy session link');
      btn.textContent = tr(done ? 'Session link copied.' : 'Copy session link');
      window.setTimeout(function () { btn.textContent = old; }, 1800);
    }
    if (!done) {
      try { window.prompt(tr('Copy session link'), link); } catch (error) { /* egal */ }
    }
  }

  function mpAct(action) {
    if (!mp) return Promise.resolve({ ok: false, error: 'token' });
    const session = mp;
    return MP.act(session.code, session.token, action).then(function (res) {
      if (mp !== session) return res;
      if (!res.ok && (res.error === 'noroom' || res.error === 'token')) { mpSessionLost(res.error); return res; }
      const view = mpExtractView(res);
      if (view) mpHandleView(view);
      return res;
    }, function () { return { ok: false, error: 'network' }; });
  }

  function mpNewsText(view) {
    const events = (view.events || []).slice(-3).reverse();
    const parts = [];
    events.forEach(function (ev) {
      if (ev.type === 'trade') parts.push(tr('{from} gave {to} {giveAmount} {give} for {wantAmount} {want}.', { from: ev.from, to: ev.to, give: tr(L.RESOURCE_NAMES[ev.give] || ev.give), giveAmount: ev.giveAmount, want: tr(L.RESOURCE_NAMES[ev.want] || ev.want), wantAmount: ev.wantAmount }));
      else if (ev.type === 'deposit') parts.push(tr('Deposit {kind} at {coord} is used up.', { kind: tr(L.DEPOSIT_NAMES[ev.kind] || ev.kind), coord: L.coordLabel(ev.x, ev.y) }));
      else if (ev.type === 'eliminated') parts.push(tr('{name} lost the colony.', { name: ev.name }));
      else if (ev.type === 'left') parts.push(tr('{name} left the game.', { name: ev.name }));
      else if (ev.type === 'join') parts.push(tr('{name} joined the room.', { name: ev.name }));
      else if (ev.type === 'ended' && ev.winner) parts.push(tr('The game has ended. {name} wins.', { name: ev.winner }));
    });
    return parts.slice(0, 3).map(function (line) { return '<span>' + escapeHtml(line) + '</span>'; }).join('<br>');
  }

  function resourceOptions(current) {
    return MP_TRADE_RESOURCES.map(function (res) {
      return '<option value="' + res + '"' + (res === current ? ' selected' : '') + '>' + escapeHtml(tr(L.RESOURCE_NAMES[res] || res)) + '</option>';
    }).join('');
  }

  function renderMpTrades() {
    const listEl = $('trade-list');
    if (!listEl || !mp || !mp.view) return;
    const view = mp.view;
    const youId = view.you.id;
    const trades = view.trades || [];
    const open = trades.filter(function (t) { return t.status === 'open'; });
    const done = trades.filter(function (t) { return t.status !== 'open'; }).slice(-3).reverse();
    $('trade-note').textContent = open.length ? '(' + open.length + ')' : '';
    let html = '';
    if (!open.length && !done.length) html = '<p class="trade-empty">' + escapeHtml(tr('No offers yet. Make an offer to the other players.')) + '</p>';
    open.forEach(function (t) {
      const own = t.from === youId;
      const line = '<b>' + escapeHtml(t.fromName) + '</b> ' + escapeHtml(tr('gives')) + ' <b>' + t.giveAmount + ' ' + escapeHtml(tr(L.RESOURCE_NAMES[t.give] || t.give)) + '</b> → <b>' + t.wantAmount + ' ' + escapeHtml(tr(L.RESOURCE_NAMES[t.want] || t.want)) + '</b>';
      const action = own
        ? '<button class="mini-btn" type="button" data-trade-cancel="' + escapeHtml(t.id) + '">' + escapeHtml(tr('Cancel offer')) + '</button>'
        : '<button class="mini-btn" type="button" data-trade-accept="' + escapeHtml(t.id) + '">' + escapeHtml(tr('Accept')) + '</button>';
      html += '<div class="trade-item"><span class="trade-text">' + line + '</span><span class="trade-actions">' + action + '</span></div>';
    });
    done.forEach(function (t) {
      const statusText = t.status === 'accepted' ? tr('accepted by {name}', { name: t.toName || '—' }) : t.status === 'cancelled' ? tr('cancelled') : tr('failed');
      html += '<div class="trade-item is-done"><span class="trade-text"><b>' + escapeHtml(t.fromName) + '</b>: ' + t.giveAmount + ' ' + escapeHtml(tr(L.RESOURCE_NAMES[t.give] || t.give)) + ' → ' + t.wantAmount + ' ' + escapeHtml(tr(L.RESOURCE_NAMES[t.want] || t.want)) + ' · ' + escapeHtml(statusText) + '</span></div>';
    });
    listEl.innerHTML = html;
    // Auswahllisten bei jedem Aufbau neu beschriften (Sprachwechsel), Auswahl bleibt erhalten.
    const giveSel = $('trade-give'), wantSel = $('trade-want');
    if (giveSel && wantSel) {
      const giveVal = giveSel.value || 'ore';
      const wantVal = wantSel.value || 'metal';
      giveSel.innerHTML = resourceOptions(giveVal);
      wantSel.innerHTML = resourceOptions(wantVal);
    }
  }

  function updateMpChrome() {
    const on = mpActive();
    const gameCard = $('mp-game-card');
    const tradeCard = $('trade-card');
    const saveBtn = $('save-game');
    if (gameCard) gameCard.hidden = !on;
    if (tradeCard) tradeCard.hidden = !on;
    if (saveBtn) saveBtn.hidden = on;
    const nextBtn = $('next-round');
    if (!nextBtn) return;
    const lbl = nextBtn.querySelector('.next-label');
    if (!on) {
      nextBtn.disabled = false;
      if (lbl) lbl.textContent = tr('Next round');
      return;
    }
    const view = mp.view;
    const room = view.room;
    const you = view.you;
    $('mp-round-note').textContent = tr('Round {round} of {total}', { round: room.round, total: room.roundsTotal });
    const playersEl = $('mp-players');
    if (playersEl) {
      playersEl.innerHTML = view.players.filter(function (p) { return p.active || p.isYou; }).map(function (p) {
        const tags = [];
        if (p.isYou) tags.push(tr('You'));
        if (p.eliminated) tags.push(tr('Out'));
        else if (!p.active) tags.push(tr('Left'));
        else if (p.ready) tags.push(tr('Ready'));
        const sub = (tags.length ? tags.join(' · ') + ' · ' : '') + tr('{n} inhabitants', { n: p.population });
        return '<div class="mp-player' + (p.isYou ? ' is-you' : '') + (p.ready && !p.eliminated ? ' is-ready' : '') + '">' +
          '<span class="mp-dot" style="background:' + escapeHtml(p.color) + '"></span>' +
          '<span class="mp-player-name">' + escapeHtml(p.name) + '<span class="mp-player-sub">' + escapeHtml(sub) + '</span></span>' +
          '<span class="mp-player-pop">' + escapeHtml(String(p.population)) + '</span>' +
        '</div>';
      }).join('');
    }
    const newsEl = $('mp-news');
    if (newsEl) {
      const news = mpNewsText(view);
      newsEl.hidden = !news;
      newsEl.innerHTML = news;
    }
    const ready = Boolean(you.ready);
    nextBtn.disabled = ready || room.status !== 'playing' || !you.active || you.eliminated;
    if (lbl) lbl.textContent = room.status === 'ended' ? tr('Game finished') : ready ? tr('Waiting for the others…') : tr('Ready for next round');
    renderMpTrades();
    // Missionskarte zeigt im Multiplayer das gemeinsame Ziel.
    $('mission-eyebrow').textContent = tr('Multiplayer · Round {round} of {total}', { round: room.round, total: room.roundsTotal });
    $('mission-name').textContent = tr('Colony race');
    $('mission-intro').textContent = tr('Mode: {mode}. Be the largest colony after {total} rounds. Every tile and every deposit can only be used by one player.', { mode: modeLabel(room.gameMode), total: room.roundsTotal });
    el.levelTabs.innerHTML = '<span class="level-tab is-active"><b>∞</b><span>' + escapeHtml(tr('Multiplayer · {planet}', { planet: room.planetName })) + '</span></span>';
  }

  function enterMpGame(view) {
    mp.inGame = true;
    mp.rankingShown = false;
    mp.lastRound = view.room.round;
    state = view.state;
    beginGame(view.state);
    const others = view.players.filter(function (p) { return !p.isYou && p.active; }).map(function (p) { return p.name; });
    setHint('info', tr('Multiplayer on {planet}: round {round} of {total}.', { planet: view.room.planetName, round: view.room.round, total: view.room.roundsTotal }), others.length ? tr('Other players: {names}. Build, trade and be ready when you are done.', { names: others.join(', ') }) : '');
    if (view.room.status === 'ended') showMpRanking();
    mpKickSync();
  }

  function applyMpState(view) {
    state = view.state;
    if (selectedBuildingId !== null && !findSelectedBuilding()) { selectedBuildingId = null; renderBuildingInfo(); }
    refreshHoverValid();
    renderBuildCards();
    updateUI();
    scheduleDraw();
    if (view.room.status === 'ended') showMpRanking();
  }

  function mpHandleView(view) {
    if (!mp || !view || !view.room) return;
    mp.view = view;
    const status = view.room.status;
    if (view.state) {
      const sig = view.state.terrain.map(function (t) { return t.deposit ? t.deposit.charAt(0) : '-'; }).join('');
      if (mp.terrainSig && mp.terrainSig !== sig && renderer) renderer.invalidateTerrain();
      mp.terrainSig = sig;
    }
    const startVisible = el.startScreen && !el.startScreen.hidden;
    if (status === 'lobby') {
      mp.inGame = false;
      if (startVisible) { startView = 'mp'; renderStart(); }
      return;
    }
    if (!view.state) return;
    if (startVisible) {
      // Auf der Startseite: Multiplayer-Spiel betreten (nur wenn nicht schon drin).
      if (!mp.inGame) enterMpGame(view);
      else renderStart();
      return;
    }
    if (!mp.inGame) { enterMpGame(view); return; }
    if (status === 'playing' && mp.lastRound && view.room.round > mp.lastRound) {
      setHint('info', tr('Round {round} of {total}.', { round: view.room.round, total: view.room.roundsTotal }), tr('The round is done. Check your stock, trade, and get ready for the next round.'));
    }
    if (status === 'playing') mp.lastRound = view.room.round;
    applyMpState(view);
  }

  function showMpRanking() {
    const view = mp && mp.view;
    if (!view || !view.ranking || mp.rankingShown) return;
    mp.rankingShown = true;
    const you = view.you;
    const winner = view.ranking[0];
    const won = Boolean(winner && winner.playerId === you.id);
    el.dialog.classList.toggle('is-won', won);
    el.dialog.classList.toggle('is-lost', !won);
    $('end-badge').textContent = tr('Multiplayer finished');
    $('end-title').textContent = won ? tr('You win the colony race!') : (winner ? tr('{name} wins the colony race.', { name: winner.name }) : tr('Multiplayer finished'));
    $('end-text').textContent = tr('{rounds} rounds on {planet} are over. The largest colony wins.', { rounds: view.room.roundsTotal, planet: view.room.planetName });
    const unlockEl = $('end-unlock');
    if (unlockEl) { unlockEl.textContent = ''; unlockEl.hidden = true; }
    el.endStats.classList.add('is-ranking');
    el.endStats.innerHTML = view.ranking.map(function (r, i) {
      return '<div><span class="mp-rank-pos">' + (i + 1) + '</span><span class="mp-dot" style="background:' + escapeHtml(r.color) + '"></span>' +
        '<span>' + escapeHtml(r.name) + (r.playerId === you.id ? ' (' + escapeHtml(tr('You')) + ')' : '') + (r.eliminated ? ' · ' + escapeHtml(tr('Out')) : '') + '</span>' +
        '<b>' + r.population + ' ' + escapeHtml(tr('Inhabitants')) + '</b></div>';
    }).join('');
    $('next-level').hidden = true;
    $('restart-button').hidden = true;
    $('tutorial-button').hidden = true;
    el.overlay.hidden = false;
  }

  function mpPlayerName() {
    const user = P.currentUser();
    if (user) return user;
    return P.cleanText(el.mpName ? el.mpName.value : '', 20);
  }

  function renderMpStart() {
    const panel = el.mpPanel;
    if (!panel) return;
    // Multiplayer geht auch ohne Konto: Dann wird nur ein Spielername abgefragt.
    const user = P.currentUser();
    const view = mp && mp.view ? mp.view : null;
    const status = view ? view.room.status : '';
    const nameField = $('mp-name-field');
    if (nameField) nameField.hidden = Boolean(user);
    if (mpServerOk === null) {
      MP.available().then(function (ok) { mpServerOk = ok; renderMpStart(); }, function () { mpServerOk = false; renderMpStart(); });
    }
    const offline = $('mp-offline');
    if (offline) offline.hidden = mpServerOk !== false;
    $('mp-home').hidden = status === 'lobby' || status === 'playing';
    $('mp-lobby').hidden = status !== 'lobby';
    $('mp-running').hidden = status !== 'playing';
    const back = panel.querySelector('[data-start-back]');
    if (back) back.hidden = status === 'lobby' || status === 'playing';
    if (status === 'lobby') renderMpLobby();
    else if (status === 'playing') renderMpRunning();
  }

  function renderMpLobby() {
    const box = $('mp-lobby');
    if (!box || !mp || !mp.view) return;
    const view = mp.view, room = view.room;
    const members = view.players.filter(function (p) { return p.active; });
    const list = members.map(function (p) {
      return '<li><span class="mp-dot" style="background:' + escapeHtml(p.color) + '"></span><span>' + escapeHtml(p.name) + '</span>' +
        (p.isYou ? '<span class="mp-tag">' + escapeHtml(tr('You')) + '</span>' : '') +
        (p.isHost ? '<span class="mp-tag is-host">' + escapeHtml(tr('Host')) + '</span>' : '') + '</li>';
    }).join('');
    const canStart = members.length >= 2;
    let actions = '';
    if (view.you.isHost) {
      actions = '<button class="btn btn-primary" type="button" data-mp-start' + (canStart ? '' : ' disabled') + '>' + escapeHtml(tr('Start game')) + '</button>' +
        (canStart ? '' : '<span class="mp-lobby-wait">' + escapeHtml(tr('At least two players are needed.')) + '</span>');
    } else {
      actions = '<span class="mp-lobby-wait">' + escapeHtml(tr('Waiting for the host to start the game…')) + '</span>';
    }
    box.innerHTML =
      '<div class="mp-lobby-head"><div><span class="eyebrow">' + escapeHtml(tr('Room code')) + '</span><div class="mp-code-big">' + escapeHtml(room.code) + '</div></div>' +
      '<div class="mp-lobby-meta">' + escapeHtml(tr('{planet} · {count} of {max} players', { planet: room.planetName, count: members.length, max: room.maxPlayers })) + '<br>' + escapeHtml(tr('{mode} · {rounds} rounds · the largest colony wins', { mode: modeLabel(room.gameMode), rounds: room.roundsTotal })) + '</div></div>' +
      '<ul class="mp-lobby-list">' + list + '</ul>' +
      '<div class="mp-lobby-actions">' + actions + '<button class="btn btn-ghost" type="button" data-mp-copy-link>' + escapeHtml(tr('Copy session link')) + '</button>' + '<button class="btn btn-ghost" type="button" data-mp-leave>' + escapeHtml(tr('Leave room')) + '</button></div>';
  }

  function renderMpRunning() {
    const box = $('mp-running');
    if (!box || !mp || !mp.view) return;
    const room = mp.view.room;
    box.innerHTML = '<span class="mp-running-text">' + escapeHtml(tr('Your game is running in room')) + ' <b>' + escapeHtml(room.code) + '</b> · ' + escapeHtml(tr('{mode} · Round {round} of {total}', { mode: modeLabel(room.gameMode), round: room.round, total: room.roundsTotal })) + '</span>' +
      '<button class="btn btn-primary" type="button" data-mp-rejoin>' + escapeHtml(tr('Rejoin')) + '</button>' +
      '<button class="btn btn-ghost" type="button" data-mp-copy-link>' + escapeHtml(tr('Copy session link')) + '</button>' +
      '<button class="btn btn-ghost" type="button" data-mp-leave>' + escapeHtml(tr('Leave game')) + '</button>';
  }

  function mpCreateRoom() {
    setMpError('mp-error', '');
    const name = mpPlayerName();
    if (!name) { setMpError('mp-error', mpErrorText('name'), el.mpName); return; }
    const planetId = el.mpPlanet.value;
    const maxPlayers = Number(el.mpMax.value) || 4;
    const gameMode = L.normalizeGameMode(el.mpMode ? el.mpMode.value : 'standard');
    MP.createRoom(name, planetId, maxPlayers, gameMode).then(function (res) {
      if (!res.ok) { setMpError('mp-error', mpErrorText(res.error)); return; }
      mpNewSession(res.code, res.token, res.view);
      startView = 'mp';
      renderStart();
      mpSyncNow();
    }, function () { setMpError('mp-error', mpErrorText('network')); });
  }

  function mpJoinRoom() {
    setMpError('mp-error', '');
    const code = String(el.mpCode.value || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
    if (code.length !== 5) { setMpError('mp-error', tr('Enter the five-character room code.'), el.mpCode); return; }
    const name = mpPlayerName();
    if (!name) { setMpError('mp-error', mpErrorText('name'), el.mpName); return; }
    MP.joinRoom(code, name).then(function (res) {
      if (!res.ok) { setMpError('mp-error', mpErrorText(res.error), el.mpCode); return; }
      el.mpCode.value = '';
      mpNewSession(res.code, res.token, res.view);
      startView = 'mp';
      renderStart();
      mpSyncNow();
    }, function () { setMpError('mp-error', mpErrorText('network')); });
  }

  function mpStartGame() {
    if (!mp) return;
    setMpError('mp-error', '');
    MP.start(mp.code, mp.token).then(function (res) {
      if (!res.ok) { setMpError('mp-error', mpErrorText(res.error)); return; }
      const view = mpExtractView(res);
      if (view) mpHandleView(view);
      mpSyncNow();
    }, function () { setMpError('mp-error', mpErrorText('network')); });
  }

  function mpLeaveRoom() {
    if (!mp) return;
    const session = mp;
    const wasInGame = session.inGame;
    MP.leave(session.code, session.token).then(function () {}, function () {});
    mpDetachStream();
    mp = null;
    MP.clearSession();
    setMpError('mp-error', '');
    if (wasInGame) {
      state = null;
      selectedTool = null;
      selectedBuildingId = null;
      el.overlay.hidden = true;
      el.app.hidden = true;
      el.startScreen.hidden = false;
      profile = P.loadProfile();
      startView = 'home';
    } else {
      startView = 'mp';
    }
    renderStart();
  }

  function mpRejoin() {
    if (!mp) return;
    if (!mp.view || !mp.view.state) { mpSyncNow(); return; }
    el.overlay.hidden = true;
    enterMpGame(mp.view);
    mpSyncNow();
  }

  function tradeOffer() {
    if (!mp) return;
    setMpError('trade-error', '');
    const give = $('trade-give').value, want = $('trade-want').value;
    const ga = Math.floor(Number($('trade-give-amt').value));
    const wa = Math.floor(Number($('trade-want-amt').value));
    if (give === want) { setMpError('trade-error', mpErrorText('tradeRes')); return; }
    if (!(ga >= 1 && ga <= 99) || !(wa >= 1 && wa <= 99)) { setMpError('trade-error', mpErrorText('tradeAmount')); return; }
    mpAct({ type: 'tradeOffer', give: give, giveAmount: ga, want: want, wantAmount: wa }).then(function (res) {
      if (!mp) return;
      if (!res.ok) setMpError('trade-error', mpErrorText(res.error));
    });
  }

  function tradeRespond(type, id) {
    setMpError('trade-error', '');
    mpAct({ type: type, tradeId: id }).then(function (res) {
      if (!mp) return;
      if (!res.ok) setMpError('trade-error', mpErrorText(res.error));
    });
  }

  // Anmeldung: erscheint nur, wenn ein Einzelspiel gestartet oder fortgesetzt werden soll.
  function renderAuth() {
    const user = P.currentUser();
    el.userChip.hidden = !user;
    if (!user) {
      if (pendingAccount) {
        el.authForms.hidden = true;
        el.authReveal.hidden = false;
        el.authCodeValue.textContent = pendingAccount.code;
        el.authRevealName.textContent = pendingAccount.name;
      } else {
        el.authForms.hidden = false;
        el.authReveal.hidden = true;
      }
      return;
    }
    el.userChipName.textContent = tr('Signed in as {name}', { name: user });
  }

  function renderStart() {
    syncLanguageSelects();
    renderModeSelects();
    hideStartError();
    hideAuthError();
    const user = P.currentUser();
    const mpStatus = mp && mp.view ? mp.view.room.status : '';
    if (mpStatus === 'lobby' || mpStatus === 'playing') startView = 'mp';
    if (!user && (startView === 'new' || startView === 'saves')) startView = 'auth';
    el.startHome.hidden = startView !== 'home';
    el.authPanel.hidden = startView !== 'auth';
    el.startNew.hidden = !(user && startView === 'new');
    el.startSaves.hidden = !(user && startView === 'saves');
    el.mpPanel.hidden = startView !== 'mp';
    el.startFoot.hidden = startView === 'home' || startView === 'mp';
    renderAuth();
    renderMpStart();
    if (user && startView === 'new') {
      el.startManager.value = profile.manager;
      el.startColony.value = profile.colonyName;
      renderPlanets();
      renderCampaignList();
    }
    if (user && startView === 'saves') renderResumeList();
    mpKickSync();
  }

  function openStartView(view, panel) {
    hideStartError();
    hideAuthError();
    if ((view === 'new' || view === 'saves') && !P.currentUser()) {
      authIntent = view;
      startView = 'auth';
      renderStart();
      focusStartPanel(el.authPanel);
      return;
    }
    startView = view;
    renderStart();
    focusStartPanel(panel);
  }

  function backToStartHome() {
    pendingAccount = null;
    authIntent = 'new';
    startView = 'home';
    renderStart();
    focusStartPanel(el.startHome);
  }

  function finishLogin(name) {
    profile = P.loadProfile();
    if (!profile.manager) profile.manager = name || P.currentUser();
    profile.lang = T.getLanguage();
    profile = P.saveProfile(profile);
    el.authName.value = '';
    el.authCode.value = '';
    el.authNewName.value = '';
    pendingAccount = null;
    hideAuthError();
    startView = authIntent === 'saves' ? 'saves' : 'new';
    authIntent = 'new';
    renderStart();
    focusStartPanel(startView === 'saves' ? el.startSaves : el.startNew);
  }

  async function handleCreateAccount() {
    hideAuthError();
    const created = await P.createAccount(el.authNewName.value);
    if (!created.ok) {
      if (created.error === 'exists') showAuthError(tr('This username is already taken. Sign in with your code or choose another name.'), el.authNewName);
      else showAuthError(tr("The username must be 3 to 20 characters long. Letters, digits, '.', '_' and '-' are allowed."), el.authNewName);
      return;
    }
    pendingAccount = created;
    el.authForms.hidden = true;
    el.authReveal.hidden = false;
    el.authCodeValue.textContent = created.code;
    el.authRevealName.textContent = created.name;
    el.authCopy.textContent = tr('Copy');
    window.scrollTo(0, 0);
  }

  function handleConfirmAccount() {
    if (!pendingAccount) return;
    const name = pendingAccount.name;
    if (!P.commitAccount(pendingAccount)) {
      showAuthError(tr('Your account could not be created. Browser storage is not available.'));
      return;
    }
    pendingAccount = null;
    finishLogin(name);
    window.scrollTo(0, 0);
  }

  async function handleLogin() {
    hideAuthError();
    const name = el.authName.value;
    if (!P.cleanUsername(name)) { showAuthError(tr('Please enter a username.'), el.authName); return; }
    const res = await P.loginUser(name, el.authCode.value);
    if (!res.ok) {
      if (res.error === 'unknown') showAuthError(tr('Unknown username. Check the name or create a new account.'), el.authName);
      else if (res.error === 'invalid') showAuthError(tr('Please enter a username.'), el.authName);
      else showAuthError(tr('Wrong code. Check your code and try again.'), el.authCode);
      return;
    }
    finishLogin(res.name);
    window.scrollTo(0, 0);
  }

  function handleCopyCode() {
    if (!pendingAccount) return;
    const code = pendingAccount.code;
    let done = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(function () {}, function () {});
        done = true;
      }
    } catch (error) { done = false; }
    // Auswahl markieren; im Notfall kopiert der Browser die Auswahl selbst.
    try {
      const range = document.createRange();
      range.selectNodeContents(el.authCodeValue);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      if (!done && document.execCommand) done = document.execCommand('copy');
    } catch (error) { done = false; }
    el.authCopy.textContent = tr(done ? 'Copied!' : 'Copy');
    if (done) window.setTimeout(function () { el.authCopy.textContent = tr('Copy'); }, 1800);
  }

  function handleLogout() {
    if (state && state.phase === 'playing') autoSave();
    P.logoutUser();
    state = null;
    pendingAccount = null;
    profile = P.loadProfile();
    el.authName.value = '';
    el.authCode.value = '';
    el.authNewName.value = '';
    authIntent = 'new';
    startView = 'home';
    hideAuthError();
    renderStart();
    window.scrollTo(0, 0);
  }

  function hideStart() {
    el.startScreen.hidden = true;
    el.app.hidden = false;
  }

  function showStart() {
    if (state && state.phase === 'playing') autoSave();
    if (renderer && el.startScreen.hidden) renderer.invalidateTerrain();
    el.overlay.hidden = true;
    el.app.hidden = true;
    el.startScreen.hidden = false;
    // Ein beendetes Multiplayer-Spiel wird beim Verlassen abgeschlossen.
    if (mp && mp.view && mp.view.room.status === 'ended') mpCloseSession();
    profile = P.loadProfile();
    pendingAccount = null;
    authIntent = 'new';
    startView = 'home';
    renderStart();
    window.scrollTo(0, 0);
  }

  function readIdentity() {
    const manager = P.cleanText(el.startManager.value, 32);
    const colonyName = P.cleanText(el.startColony.value, 36);
    if (!manager) { showStartError(tr('Please enter the manager name.'), el.startManager); return null; }
    if (!colonyName) { showStartError(tr('Please enter the colony name.'), el.startColony); return null; }
    hideStartError();
    profile.manager = manager;
    profile.colonyName = colonyName;
    profile = P.saveProfile(profile);
    return { manager: manager, colonyName: colonyName, planetId: profile.planetId };
  }

  function startCampaignFromStart(index) {
    const idx = typeof index === 'number' ? index : P.nextCampaignIndex(profile);
    if (!P.isLevelUnlocked(profile, idx)) {
      showStartError(tr('This mission is still locked. Finish "{name}" first.', { name: tr(L.LEVELS[idx - 1].name) }));
      renderCampaignList();
      return;
    }
    if (!readIdentity()) return;
    startCampaignLevel(idx, undefined, profile.planetId);
  }

  function startSandboxFromStart() {
    if (!readIdentity()) return;
    if (el.startMode) {
      profile.gameMode = L.normalizeGameMode(el.startMode.value);
      profile = P.saveProfile(profile);
    }
    startSandboxGame(profile.planetId, profile.gameMode);
  }

  function resumeFromStart(id) {
    let rec = null;
    if (id === 'auto') rec = P.getAutosave();
    else rec = P.listSaves().filter(function (r) { return r.id === id; })[0] || null;
    if (!rec || !P.isValidState(rec.state)) {
      showStartError(tr('This save cannot be loaded.'));
      renderResumeList();
      return;
    }
    hideStartError();
    beginGame(rec.state);
    const level = L.getLevel(state);
    autoSave();
    setHint('good', tr('Save resumed: {colony}.', { colony: state.colonyName || tr('Unnamed colony') }), tr('{level} · Round {round} · {planet}.', { level: tr(level.name), round: state.round, planet: L.getPlanet(state.planetId).name }));
    scheduleDraw();
  }

  function deleteFromStart(id) {
    if (id === 'auto') P.clearAutosave();
    else P.deleteSave(id);
    renderResumeList();
  }

  function levelTabHtml() {
    const level = L.getLevel(state);
    const sandbox = state.mode === 'sandbox';
    const done = !sandbox && Boolean(profile.completed[level.id]);
    const label = sandbox ? tr('Free play · Sandbox') : tr(level.name) + (done ? ' · ' + tr('done') : '');
    return '<span class="level-tab is-active' + (done ? ' is-done' : '') + '">' +
      '<b>' + (sandbox ? '∞' : String(level.index + 1)) + '</b><span>' + escapeHtml(label) + '</span></span>';
  }

  // ---------------------------------------------------------------------------
  // Oberfläche aktualisieren
  // ---------------------------------------------------------------------------

  function signed(n) { return L.signed(n); }

  function flashChip(id) {
    const chip = $(id);
    if (!chip) return;
    chip.classList.remove('flash');
    void chip.offsetWidth;
    chip.classList.add('flash');
    window.setTimeout(function () { chip.classList.remove('flash'); }, 650);
  }

  function setBar(id, pct, low) {
    const bar = $(id);
    if (!bar) return;
    const value = Math.max(0, Math.min(100, pct));
    bar.style.width = value + '%';
    bar.classList.toggle('low', Boolean(low));
    const track = bar.parentElement;
    if (track && track.getAttribute('role') === 'progressbar') track.setAttribute('aria-valuenow', String(Math.round(value)));
  }

  function updateUI() {
    if (!state) return;
    const f = L.forecast(state);
    const level = L.getLevel(state);
    const pop = L.getPopulation(state);
    const r = state.resources;
    const counts = f.counts;
    const ev = f.events;

    // Kopfleiste: Primärressourcen
    function setRes(key, chipId, valId, subId, value, subText, subClass, chipClass) {
      $(valId).textContent = value;
      const subEl = $(subId);
      subEl.textContent = subText;
      subEl.className = 'res-sub' + (subClass ? ' ' + subClass : '');
      const chip = $(chipId);
      chip.classList.toggle('is-danger', chipClass === 'danger');
      chip.classList.toggle('is-warn', chipClass === 'warn');
      chip.classList.toggle('is-good', chipClass === 'good');
    }
    // In den Kennzahlen reicht die vorzeichenbehaftete Zahl (z. B. „+2“, „−4“).
    const perRound = function (n) { return signed(n); };
    setRes('oxygen', 'chip-oxygen', 'res-oxygen', 'sub-oxygen', r.oxygen, perRound(f.oxygen.net), f.oxygen.net < 0 ? 'neg' : f.oxygen.net > 0 ? 'pos' : '', f.oxygen.shortage ? 'danger' : f.oxygen.net < 0 ? 'warn' : '');
    setRes('food', 'chip-food', 'res-food', 'sub-food', r.food, perRound(f.food.net), f.food.net < 0 ? 'neg' : f.food.net > 0 ? 'pos' : '', f.food.shortage ? 'danger' : f.food.net < 0 ? 'warn' : '');
    setRes('water', 'chip-water', 'res-water', 'sub-water', r.water, perRound(f.water.net), f.water.net < 0 ? 'neg' : f.water.net > 0 ? 'pos' : '', f.water.shortagePeople ? 'danger' : f.water.net < 0 ? 'warn' : '');
    setRes('energy', 'chip-energy', 'res-energy', 'sub-energy', r.energy, perRound(f.energy.net), f.energy.net < 0 ? 'neg' : 'pos', f.powerShortage ? 'danger' : f.energy.net < 0 ? 'warn' : '');
    setRes('population', 'chip-population', 'res-population', 'sub-population', pop.total, tr('{adults} adults · {children} children', { adults: pop.adults, children: pop.children }), '', pop.total >= level.target ? 'good' : '');
    setRes('round', 'chip-round', 'res-round', 'sub-round', state.round, tr('{mode} · Goal {target}', { mode: state.mode === 'sandbox' ? tr('Sandbox') : tr('Mission {n}', { n: level.index + 1 }), target: level.target }), '', '');

    // Lager (inklusive Medikamente)
    ['ore', 'silicon', 'ice', 'metal', 'chips', 'medicine', 'wastewater', 'waste'].forEach(function (key) {
      $( 'stock-' + key).textContent = r[key];
    });
    const medChip = $('stock-chip-medicine');
    if (medChip) medChip.classList.toggle('is-warn', !ev.infection.safe && ev.infection.chance >= 0.2);
    const wasteChip = $('stock-chip-wastewater');
    wasteChip.classList.toggle('is-danger', r.wastewater > L.WASTE_NOTICE * 1.5);
    wasteChip.classList.toggle('tone-warn', r.wastewater > L.WASTE_NOTICE && r.wastewater <= L.WASTE_NOTICE * 1.5);
    const garbageChip = $('stock-chip-waste');
    if (garbageChip) {
      garbageChip.classList.toggle('is-danger', r.waste > L.WASTE_LIMIT * 2);
      garbageChip.classList.toggle('tone-warn', r.waste > L.WASTE_LIMIT && r.waste <= L.WASTE_LIMIT * 2);
    }

    // Ressourcen-Flash nach Änderungen
    ['oxygen', 'food', 'water', 'energy'].forEach(function (key) {
      if (prevRes[key] !== undefined && prevRes[key] !== r[key]) flashChip('chip-' + key);
      prevRes[key] = r[key];
    });
    if (prevRes.medicine !== undefined && prevRes.medicine !== r.medicine) flashChip('stock-chip-medicine');
    prevRes.medicine = r.medicine;

    // Mission
    el.levelTabs.innerHTML = levelTabHtml();
    $('mission-eyebrow').textContent = state.mode === 'sandbox' ? tr('Free play · Sandbox') : tr('Mission {n} · {subtitle}', { n: level.index + 1, subtitle: tr(level.subtitle) });
    $('mission-name').textContent = tr(level.name);
    $('mission-intro').textContent = tr(level.intro);
    const planetNow = L.getPlanet(state.planetId);
    $('board-sub').textContent = tr('16 × 12 tiles · {atmosphere}', { atmosphere: tr(state.atmosphereText || planetNow.atmosphereText) });
    $('goal-current').textContent = pop.total;
    $('goal-target').textContent = level.target;
    const goalPct = Math.min(100, pop.total / level.target * 100);
    setBar('goal-fill', goalPct, false);
    const remaining = level.target - pop.total;
    $('goal-remain').textContent = pop.total >= level.target
      ? (level.sandbox ? tr('Goal reached – free play continues') : tr('Goal reached'))
      : tr('{n} more inhabitants', { n: remaining });

    const tut = L.tutorialInfo(state);
    el.tutorialBox.hidden = !tut;
    if (tut) {
      const active = tut.active;
      $('tutorial-count').textContent = tut.complete ? tr('Tutorial completed') : tr('Step {n} / {total}', { n: tut.done + 1, total: tut.total });
      $('tutorial-title').textContent = active ? tr(active.title) : tr('All steps done – good luck growing!');
      $('tutorial-hint').textContent = active ? tr(active.hint) : tr('The colony keeps growing. Watch housing, raw materials and protection.');
      // Helfer: Laptop hüpft und die Sprechblase ploppt auf, wenn ein neuer Schritt beginnt.
      const stepKey = tut.complete ? 'done' : String(tut.done) + '|' + (active ? active.id : '');
      if (stepKey !== helperStep) {
        helperStep = stepKey;
        const bubble = $('helper-bubble');
        const laptop = $('helper-laptop');
        if (bubble && laptop) {
          bubble.classList.remove('is-pop');
          laptop.classList.remove('is-pop');
          void bubble.offsetWidth;
          bubble.classList.add('is-pop');
          laptop.classList.add('is-pop');
        }
      }
      el.tutorialList.innerHTML = tut.steps.map(function (s, i) {
        return '<li class="' + (s.done ? 'is-done' : s.active ? 'is-active' : '') + '"><span class="t-ico">' + (s.done ? '✓' : (i + 1)) + '</span><span>' + escapeHtml(tr(s.title)) + '</span></li>';
      }).join('');
      el.tutorialList.hidden = !tutorialOpen;
      el.tutorialToggle.hidden = false;
      el.tutorialToggle.textContent = tutorialOpen ? tr('Hide steps') : tr('Show all steps');
    }

    // Kolonie-Status
    $('val-satisfaction').textContent = state.satisfaction;
    $('val-health').textContent = state.health;
    const dSat = $('delta-satisfaction');
    dSat.textContent = signed(f.satisfactionDelta);
    dSat.className = f.satisfactionDelta > 0 ? 'pos' : f.satisfactionDelta < 0 ? 'neg' : 'zero';
    const dHealth = $('delta-health');
    dHealth.textContent = signed(f.healthDelta);
    dHealth.className = f.healthDelta > 0 ? 'pos' : f.healthDelta < 0 ? 'neg' : 'zero';
    setBar('fill-satisfaction', state.satisfaction, state.satisfaction < 35);
    setBar('fill-health', state.health, state.health < 40);
    $('val-housing').textContent = pop.total + ' / ' + f.housing.servedCapacity;
    const occPct = Math.round(f.housing.occupancy * 100);
    const occEl = $('val-occupancy');
    occEl.textContent = occPct + ' %';
    occEl.className = f.housing.overcrowded ? 'neg' : (f.housing.optimal ? 'pos' : 'warn');
    const hygEl = $('val-hygiene');
    hygEl.textContent = f.housing.hygiene + ' %';
    hygEl.className = f.housing.hygiene < 60 ? 'neg' : (f.housing.hygiene < 100 ? 'warn' : 'pos');
    const workEl = $('val-workers');
    workEl.textContent = f.work.staffedJobs + ' / ' + f.work.jobs;
    workEl.className = f.work.shortage ? 'neg' : 'pos';
    $('val-adults').textContent = pop.adults;
    $('val-children').textContent = pop.children;

    const birthPct = Math.min(99, Math.floor(state.birthProgress * 100));
    let birthNote = '';
    let waiting = false;
    let birthLabel = tr('Birth progress');
    if (f.housing.overcrowded) {
      waiting = true;
      birthNote = tr('Overcrowded – build a Habitat so everyone has room.');
    } else if (f.housing.free <= 0) {
      waiting = true;
      birthNote = tr('Housing is full – build a Habitat so newborns have room.');
    } else if (tut && tut.done < tut.total - 1) {
      waiting = true;
      birthNote = tr('New arrivals start once basic supply is in place (connections, water, food, O₂, protection, clinic, wastewater plant).');
    } else if (f.birthReady) {
      birthNote = f.birthsPossible ? tr('New arrivals can be born this round. Children grow up after 3 rounds.') : tr('Children grow up after 3 rounds and then start families.');
    } else {
      waiting = true;
      if (f.satisfactionAfter < 50) birthNote = tr('New arrivals need satisfaction of at least 50.');
      else if (f.healthAfter < 40) birthNote = tr('New arrivals need health of at least 40.');
      else birthNote = tr('Fix shortages – without reliable supply the colony does not grow.');
    }
    $('birth-label').textContent = birthLabel;
    $('birth-pct').textContent = waiting && !f.birthReady ? tr('paused') : birthPct + ' %';
    setBar('fill-birth', f.birthReady ? state.birthProgress * 100 : 0, false);
    const birthBox = $('birth-box');
    birthBox.classList.toggle('is-waiting', waiting);
    $('birth-note').textContent = birthNote;

    // Schwerpunkte
    Array.prototype.forEach.call(el.focusGrid.querySelectorAll('.focus-btn'), function (btn) {
      const active = btn.getAttribute('data-focus') === state.focus;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active);
    });
    $('focus-desc').textContent = tr(L.FOCUSES[state.focus].description);

    // Bilanz
    const rows = [];
    function flowRow(icon, label, detail, net, netClass, detailBad) {
      return '<div class="flow-row"><span class="flow-label"><svg class="icon" viewBox="0 0 24 24"><use href="#' + icon + '"/></svg>' + escapeHtml(label) + '</span>' +
        '<span class="flow-detail' + (detailBad ? ' bad' : '') + '">' + escapeHtml(detail) + '</span>' +
        '<span class="flow-net ' + (netClass || '') + '">' + escapeHtml(net) + '</span></div>';
    }
    function netClass(n) { return n > 0 ? 'pos' : n < 0 ? 'neg' : ''; }
    if (f.network.offlineCount > 0) {
      rows.push('<div class="flow-row flow-row-alert"><span class="flow-label"><svg class="icon" viewBox="0 0 24 24"><use href="#i-cable"/></svg>' + escapeHtml(tr('Connection')) + '</span>' +
        '<span class="flow-detail bad">' + escapeHtml(tr('{n} without a connection', { n: f.network.offlineCount })) + '</span><span class="flow-net neg">−</span></div>');
    }
    rows.push(flowRow('i-oxygen', 'O₂', '+' + f.oxygen.production + ' / −' + f.oxygen.consumption, signed(f.oxygen.net), netClass(f.oxygen.net), f.oxygen.shortage));
    rows.push(flowRow('i-food', tr('Food'), '+' + f.food.production + ' / −' + f.food.consumption, signed(f.food.net), netClass(f.food.net), f.food.shortage));
    rows.push(flowRow('i-water', tr('Water'), '+' + f.water.production + ' / −' + f.water.used, signed(f.water.net), netClass(f.water.net), f.water.shortagePeople));
    rows.push(flowRow('i-energy', tr('Energy'), '+' + f.energy.generation + ' / −' + f.energy.demand, signed(f.energy.net), f.powerShortage ? 'neg' : netClass(f.energy.net), f.powerShortage));
    rows.push(flowRow('i-med', tr('Medicine'), tr('Stock {stock} · Need {need}', { stock: r.medicine, need: ev.infection.needed }), '+' + f.medicine.produced, f.medicine.produced > 0 ? 'pos' : '', !ev.infection.safe && ev.infection.chance >= 0.2));

    const matRows = [];
    if (f.ore.mined > 0 || f.ore.used > 0 || r.ore > 0) matRows.push(flowRow('i-ore', tr('Ore'), '+' + f.ore.mined + ' / −' + f.ore.used, signed(f.ore.net), netClass(f.ore.net), false));
    if (f.silicon.mined > 0 || f.silicon.used > 0 || r.silicon > 0) matRows.push(flowRow('i-silicon', tr('Silicon'), '+' + f.silicon.mined + ' / −' + f.silicon.used, signed(f.silicon.net), netClass(f.silicon.net), false));
    if (f.ice.mined > 0 || f.ice.used > 0 || r.ice > 0) matRows.push(flowRow('i-ice', tr('Ice'), '+' + f.ice.mined + ' / −' + f.ice.used, signed(f.ice.net), netClass(f.ice.net), false));
    if (f.metal.produced > 0 || (f.metal.recycled || 0) > 0 || r.metal > 0) matRows.push(flowRow('i-metal', tr('Metal'), tr('+{n} smelted', { n: f.metal.produced }) + ((f.metal.recycled || 0) > 0 ? ' · ' + tr('+{m} recycled', { m: f.metal.recycled }) : ''), '+' + (f.metal.produced + (f.metal.recycled || 0)), 'pos', false));
    if (f.chips.produced > 0 || r.chips > 0) matRows.push(flowRow('i-chips', tr('Semiconductors'), tr('+{n} manufactured', { n: f.chips.produced }), '+' + f.chips.produced, 'pos', false));
    if (f.wastewater.produced > 0 || f.wastewater.treated > 0 || r.wastewater > 0) {
      const wClass = f.wastewater.after > L.WASTE_NOTICE * 1.5 ? 'neg' : f.wastewater.after > L.WASTE_NOTICE ? 'warn' : '';
      matRows.push(flowRow('i-wastewater', tr('Wastewater'), '+' + f.wastewater.produced + ' / −' + f.wastewater.treated, signed(f.wastewater.net), wClass, f.wastewater.after > L.WASTE_NOTICE));
    }
    if (f.waste.produced > 0 || f.waste.treated > 0 || r.waste > 0) {
      const gClass = f.waste.after > L.WASTE_LIMIT * 2 ? 'neg' : f.waste.after > L.WASTE_LIMIT ? 'warn' : '';
      matRows.push(flowRow('i-recycle', tr('Waste'), '+' + f.waste.produced + ' / −' + f.waste.treated, signed(f.waste.net), gClass, f.waste.after > L.WASTE_LIMIT));
    }
    if (matRows.length) rows.push('<div class="flow-sep"></div>' + matRows.join(''));
    el.flowList.innerHTML = rows.join('');
    $('flow-note').textContent = f.powerShortage ? tr('Energy shortage ahead') : tr('Forecast for round {round}', { round: state.round });

    // Gefahrenlage
    function pct(p) { return Math.round(Math.max(0, Math.min(1, p)) * 100) + ' %'; }
    const threats = [];
    const b = ev.beasts;
    const bDanger = b.animals && (b.chance >= 0.35 || (ev.scripted === 'beasts') || (!b.safe && b.chance >= 0.15));
    let bLabel;
    if (!b.animals) bLabel = tr('No animals on this planet – no fence needed.');
    else if (b.safe) bLabel = tr('Fence closed around the colony – attack strength {strength} cannot get in.', { strength: b.strength });
    else bLabel = tr('Fence not closed – {n} deaths threaten (attack strength {strength}).', { n: Math.max(1, Math.floor(b.strength / 3)), strength: b.strength });
    threats.push('<div class="threat-row ' + (b.safe ? (bDanger ? 'warn' : 'safe') : (bDanger ? 'danger' : 'warn')) + '">' +
      '<span class="threat-ico"><svg class="icon" viewBox="0 0 24 24"><use href="#i-beast"/></svg></span>' +
      '<span class="threat-main"><b>' + escapeHtml(b.animals ? tr('Wild animals · {chance}', { chance: pct(b.chance) }) : tr('No animals')) + '</b><small>' + escapeHtml(bLabel) + '</small></span>' +
      '<span class="threat-pill">' + escapeHtml(b.safe ? tr('protected') : tr('gap')) + '</span></div>');
    const inf = ev.infection;
    const iDanger = inf.chance >= 0.35 || ev.scripted === 'infection' || (!inf.safe && inf.chance >= 0.2);
    const iLabel = inf.safe
      ? tr('Medicine {have} ≥ need {need} – covered', { have: inf.available, need: inf.needed })
      : tr('Medicine {have} < need {need} – {n} deaths threaten', { have: inf.available, need: inf.needed, n: inf.needed - inf.available });
    threats.push('<div class="threat-row ' + (inf.safe ? (iDanger ? 'warn' : 'safe') : (iDanger ? 'danger' : 'warn')) + '">' +
      '<span class="threat-ico"><svg class="icon" viewBox="0 0 24 24"><use href="#i-virus"/></svg></span>' +
      '<span class="threat-main"><b>' + escapeHtml(tr('Infection · {chance}', { chance: pct(inf.chance) })) + '</b><small>' + escapeHtml(iLabel) + '</small></span>' +
      '<span class="threat-pill">' + escapeHtml(inf.safe ? tr('covered') : tr('gap')) + '</span></div>');
    const w = f.wastewater;
    const wLevel = w.after > L.WASTE_NOTICE * 1.5 ? 'danger' : w.after > L.WASTE_NOTICE ? 'warn' : 'safe';
    const wLabel = tr('Stock {before} → {after} · Treatment plants handle {capacity} per round', { before: r.wastewater, after: w.after, capacity: w.capacity });
    threats.push('<div class="threat-row ' + wLevel + '">' +
      '<span class="threat-ico"><svg class="icon" viewBox="0 0 24 24"><use href="#i-recycle"/></svg></span>' +
      '<span class="threat-main"><b>' + escapeHtml(tr('Wastewater · {chance} extra risk', { chance: pct(ev.wasteRisk || 0) })) + '</b><small>' + escapeHtml(wLabel) + '</small></span>' +
      '<span class="threat-pill">' + escapeHtml(wLevel === 'danger' ? tr('overflowing') : wLevel === 'warn' ? tr('watch') : tr('under control')) + '</span></div>');
    const g = f.waste;
    const gLevel = g.after > L.WASTE_LIMIT * 2 ? 'danger' : g.hygienePenalty > 0 ? 'warn' : 'safe';
    const gLabel = g.hygienePenalty > 0
      ? tr('Too much waste lowers hygiene: −{penalty} % hygiene, higher infection risk.', { penalty: g.hygienePenalty })
      : tr('Waste is under control – hygiene is fine.');
    threats.push('<div class="threat-row ' + gLevel + '">' +
      '<span class="threat-ico"><svg class="icon" viewBox="0 0 24 24"><use href="#i-recycle"/></svg></span>' +
      '<span class="threat-main"><b>' + escapeHtml(tr('Waste · {after} stock', { after: g.after })) + '</b><small>' + escapeHtml(gLabel) + '</small></span>' +
      '<span class="threat-pill">' + escapeHtml(gLevel === 'danger' ? tr('overflowing') : gLevel === 'warn' ? tr('watch') : tr('under control')) + '</span></div>');
    const oc = f.housing;
    const ocTone = oc.overcrowded ? 'danger' : (oc.optimal ? 'safe' : 'warn');
    const ocPill = oc.overcrowded ? tr('Overcrowded') : (oc.optimal ? tr('Optimal') : tr('ok'));
    const ocLabel = oc.overcrowded
      ? tr('Overcrowded: {excess} people without housing – hygiene {hygiene} %, more infections and dissatisfaction.', { excess: oc.excess, hygiene: oc.hygiene })
      : oc.optimal
        ? tr('Optimal occupancy ({percent} %) – high satisfaction and good hygiene.', { percent: occPct })
        : tr('Occupancy {percent} % – below the optimal range (80–100 %).', { percent: occPct });
    threats.push('<div class="threat-row ' + ocTone + '">' +
      '<span class="threat-ico"><svg class="icon" viewBox="0 0 24 24"><use href="#i-home"/></svg></span>' +
      '<span class="threat-main"><b>' + escapeHtml(tr('Housing · {percent} % occupied', { percent: occPct })) + '</b><small>' + escapeHtml(ocLabel) + '</small></span>' +
      '<span class="threat-pill">' + escapeHtml(ocPill) + '</span></div>');
    el.threatList.innerHTML = threats.join('');

    // Chronik
    if (!state.log.length) {
      el.logList.innerHTML = '<li class="log-empty">' + escapeHtml(tr('No round completed yet.')) + '</li>';
    } else {
      el.logList.innerHTML = state.log.slice().reverse().slice(0, 4).map(function (entry) {
        return '<li data-tone="' + entry.tone + '"><span class="log-dot"></span><span class="log-round">' + escapeHtml(tr('R{n}', { n: entry.round })) + '</span><span>' + escapeHtml(entry.key ? tr(entry.key, entry.params || {}) : entry.text) + '</span></li>';
      }).join('');
    }

    // Runden-Unterzeile
    $('round-sub').textContent = tr('Round {round} · {mode} · Goal: {target} inhabitants', { round: state.round, mode: state.mode === 'sandbox' ? tr('Sandbox') : tr('Mission {n}', { n: level.index + 1 }), target: level.target });
    if (mp && mp.inGame) updateMpChrome();
    renderBuildingInfo();
    updateReadout();
  }

  // Screenreader-Ansage: Der sichtbare Feldtext bleibt stumm. Eine eigene Live-Region liest ihn nur,
  // während die Karte den Fokus hat. Kurze Pausen verhindern, dass schnelle Pfeiltasten alles vorlesen.
  function announceMap(text, force) {
    if (!el.mapAnnouncer || !state) return;
    if (document.activeElement !== el.canvas) return;
    if (!force && el.mapAnnouncer.textContent === text) return;
    window.clearTimeout(mapAnnouncerTimer);
    el.mapAnnouncer.textContent = '';
    mapAnnouncerTimer = window.setTimeout(function () {
      if (document.activeElement === el.canvas && state) el.mapAnnouncer.textContent = text;
    }, 60);
  }

  function setReadout(text) {
    if (el.readout) el.readout.textContent = text;
    if (document.activeElement === el.canvas) announceMap(text, false);
  }

  function focusMap() {
    if (!state || state.phase !== 'playing' || !el.canvas || !el.startScreen.hidden) return;
    if (el.guideOverlay && !el.guideOverlay.hidden) return;
    const alreadyFocused = document.activeElement === el.canvas;
    if (el.canvas.focus) el.canvas.focus({ preventScroll: false });
    if (el.canvas.scrollIntoView) el.canvas.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    if (alreadyFocused && el.readout) announceMap(el.readout.textContent, true);
  }

  function updateReadout() {
    if (!el.readout) return;
    if (!hover || !state) { setReadout(tr('Field —')); return; }
    const coord = L.coordLabel(hover.x, hover.y);
    if (L.isBaseTile(state, hover.x, hover.y)) { setReadout(tr('Field {coord} · Base camp', { coord: coord })); return; }
    if (L.isForeignTile(state, hover.x, hover.y)) { setReadout(tr('Field {coord} · occupied by another player', { coord: coord })); return; }
    const b = L.buildingAt(state, hover.x, hover.y);
    if (b) { setReadout(tr('Field {coord} · {name}', { coord: coord, name: tr(L.BUILDINGS[b.type].name) })); return; }
    const tile = L.tileAt(state, hover.x, hover.y);
    const netsHere = [];
    if (L.utilityAt(state, hover.x, hover.y)) netsHere.push(tr(L.UTILITIES.link.name));
    if (L.fenceAt(state, hover.x, hover.y)) netsHere.push(tr(L.FENCE.name));
    let text = tr('Field {coord} · {rest}', { coord: coord, rest: (netsHere.length ? netsHere.join(' + ') + ' · ' : '') + tr(L.terrainName(tile ? tile.kind : 'regolith')) });
    if (tile && tile.deposit) text += ' · ' + tr(L.DEPOSIT_NAMES[tile.deposit]);
    setReadout(text);
  }

  // ---------------------------------------------------------------------------
  // Ende-Dialog
  // ---------------------------------------------------------------------------

  function showEndOverlay() {
    const level = L.getLevel(state);
    const pop = L.getPopulation(state);
    const won = state.phase === 'won';
    const counts = L.countBuildings(state);
    el.dialog.classList.toggle('is-won', won);
    el.dialog.classList.toggle('is-lost', !won);
    el.endStats.classList.remove('is-ranking');
    $('restart-button').hidden = false;
    $('end-badge').textContent = won ? tr('Mission complete') : tr('Mission failed');
    $('end-title').textContent = won ? (level.tutorial ? tr('Tutorial mastered!') : tr('The colony stands on its own!')) : tr('The colony is lost.');
    let text;
    if (won) {
      text = state.roundsCompleted <= 12
        ? tr('You reached the target population of {target} inhabitants in {rounds} rounds. Very efficient!', { target: level.target, rounds: state.roundsCompleted })
        : tr('You reached the target population of {target} inhabitants after {rounds} rounds. The colony has grown and is protected.', { target: level.target, rounds: state.roundsCompleted });
    } else {
      const reasons = {
        oxygen: tr('The oxygen ran out. Without Oxygen Habitats and enough energy, colonists die one after another.'),
        event: tr('Wild animals or an infection overran the colony. Fences, clinics and wastewater plants keep the inhabitants alive.'),
        health: tr('Food, water or energy shortages drove health to 0. Check that all buildings are connected to the base, extend the fence if needed, and expand the supply.'),
      };
      text = state.lossReason === 'oxygen' ? reasons.oxygen : state.lossReason === 'event' ? reasons.event : reasons.health;
    }
    $('end-text').textContent = text;

    const stats = [
      [tr('Rounds'), state.roundsCompleted],
      [tr('Inhabitants'), pop.total],
      [tr('Adults'), pop.adults],
      [tr('Children'), pop.children],
      [tr('Buildings'), counts.total],
      [tr('Health'), state.health + ' / 100'],
    ];
    el.endStats.innerHTML = stats.map(function (s) { return '<div><span>' + escapeHtml(s[0]) + '</span><b>' + escapeHtml(s[1]) + '</b></div>'; }).join('');

    const nextBtn = $('next-level');
    const sandbox = state.mode === 'sandbox';
    const hasNext = !sandbox && level.index < L.LEVELS.length - 1 && P.isLevelUnlocked(profile, level.index + 1);
    nextBtn.hidden = !(won && hasNext);
    nextBtn.textContent = hasNext ? tr('Next level: {name}', { name: tr(L.LEVELS[level.index + 1].name) }) : tr('Next level');
    const tutBtn = $('tutorial-button');
    tutBtn.hidden = sandbox || level.index === 0;
    const unlockNote = (won && state.unlockedLevelId) ? tr('New mission unlocked: {name}.', { name: tr(L.LEVELS[L.levelIndexForId(state.unlockedLevelId)].name) }) : '';
    const unlockEl = $('end-unlock');
    if (unlockEl) { unlockEl.textContent = unlockNote; unlockEl.hidden = !unlockNote; }
    el.overlay.hidden = false;
    window.setTimeout(function () {
      const target = (won && hasNext) ? nextBtn : $('restart-button');
      if (target) target.focus();
    }, 60);
  }

  // ---------------------------------------------------------------------------
  // Initialisierung
  // ---------------------------------------------------------------------------

  function init() {
    [
      'hint-bar', 'hint-icon', 'hint-text', 'hint-detail', 'level-tabs', 'tutorial-box', 'tutorial-count', 'tutorial-title', 'tutorial-hint', 'tutorial-list', 'tutorial-toggle',
      'val-satisfaction', 'val-health', 'delta-satisfaction', 'delta-health', 'fill-satisfaction', 'fill-health', 'val-housing', 'val-occupancy', 'val-hygiene', 'val-adults', 'val-children', 'val-workers', 'birth-box', 'birth-label', 'birth-pct', 'fill-birth', 'birth-note',
      'focus-grid', 'focus-desc', 'flow-list', 'flow-note', 'threat-list', 'log-list', 'category-tabs', 'build-cards', 'next-round', 'round-sub', 'end-overlay', 'end-badge', 'end-title', 'end-text', 'end-stats', 'next-level', 'restart-button', 'tutorial-button',
      'goal-fill', 'goal-current', 'goal-target', 'goal-remain', 'mission-eyebrow', 'mission-name', 'mission-intro', 'fill-birth', 'res-round', 'sub-round', 'tile-readout', 'board-stage', 'map', 'canvas-shell',
      'building-card', 'building-name', 'building-sub', 'building-body', 'building-close', 'building-ico', 'building-use', 'sidebar',
    ].forEach(function (id) { el[id] = $(id); });
    el.buildingCard = $('building-card');
    el.buildingName = $('building-name');
    el.buildingSub = $('building-sub');
    el.buildingBody = $('building-body');
    el.buildingIco = $('building-ico');
    el.buildingUse = $('building-use');
    el.shell = $('canvas-shell');
    el.stage = $('board-stage');
    el.canvas = $('map');
    el.readout = $('tile-readout');
    el.mapAnnouncer = $('map-announcer');
    el.overlay = $('end-overlay');
    el.dialog = el.overlay.querySelector('.end-dialog');
    el.openGuide = $('open-guide');
    el.guideOverlay = $('guide-overlay');
    el.guideDialog = el.guideOverlay ? el.guideOverlay.querySelector('.guide-dialog') : null;
    el.guideBody = $('guide-body');
    el.guideClose = $('guide-close');
    el.hintBar = $('hint-bar');
    el.hintIcon = $('hint-icon');
    el.hintText = $('hint-text');
    el.hintDetail = $('hint-detail');
    el.levelTabs = $('level-tabs');
    el.tutorialBox = $('tutorial-box');
    el.tutorialList = $('tutorial-list');
    el.tutorialToggle = $('tutorial-toggle');
    el.focusGrid = $('focus-grid');
    el.flowList = $('flow-list');
    el.threatList = $('threat-list');
    el.logList = $('log-list');
    el.catTabs = $('category-tabs');
    el.buildCards = $('build-cards');
    el.endStats = $('end-stats');
    el.shell = $('canvas-shell');
    el.stage = $('board-stage');
    el.canvas = $('map');

    // Startseite
    el.app = $('app');
    el.skipLink = $('skip-link');
    el.startWrap = $('start-main');
    el.workspace = $('main-content');
    el.startScreen = $('start-screen');
    el.startHome = $('start-home');
    el.startNew = $('start-new-panel');
    el.startSaves = $('start-saves-panel');
    el.langButtons = $('lang-buttons');
    el.startFoot = $('start-foot');
    el.startManager = $('start-manager');
    el.startColony = $('start-colony');
    el.planetCards = $('planet-cards');
    el.campaignList = $('campaign-list');
    el.resumeList = $('resume-list');
    el.startError = $('start-error');
    el.startCampaignBtn = $('start-campaign');
    el.startSandboxBtn = $('start-sandbox');
    el.campaignProgress = $('campaign-progress');
    el.saveCount = $('save-count');
    el.langSelect = $('lang-select');
    el.langSelectGame = $('lang-select-game');
    // Anmeldung
    el.authPanel = $('auth-panel');
    el.authForms = $('auth-forms');
    el.authReveal = $('auth-reveal');
    el.authNewName = $('auth-new-name');
    el.authName = $('auth-name');
    el.authCode = $('auth-code');
    el.authCreate = $('auth-create');
    el.authLogin = $('auth-login');
    el.authError = $('auth-error');
    el.authCodeValue = $('auth-code-value');
    el.authRevealName = $('auth-reveal-name');
    el.authCopy = $('auth-copy');
    el.authContinue = $('auth-continue');
    el.userChip = $('user-chip');
    el.userChipName = $('user-chip-name');
    el.logoutBtn = $('logout-button');
    // Multiplayer
    el.mpPanel = $('mp-panel');
    el.mpHome = $('mp-home');
    el.mpLobby = $('mp-lobby');
    el.mpRunning = $('mp-running');
    el.mpPlanet = $('mp-planet');
    el.mpMax = $('mp-max');
    el.mpCode = $('mp-code');
    el.mpName = $('mp-name');
    el.mpPlanet.innerHTML = L.PLANETS.map(function (p) { return '<option value="' + p.id + '">' + escapeHtml(p.name) + '</option>'; }).join('');
    el.mpPlanet.value = profile.planetId || 'kepler';
    el.startMode = $('start-mode');
    el.mpMode = $('mp-mode');
    if (el.startMode) el.startMode.addEventListener('change', function () {
      profile.gameMode = L.normalizeGameMode(el.startMode.value);
      profile = P.saveProfile(profile);
      updateModeNotes();
    });
    if (el.mpMode) el.mpMode.addEventListener('change', updateModeNotes);

    // Anmeldung: neues Konto anlegen, Code bestätigen, anmelden, abmelden
    el.authCreate.addEventListener('click', handleCreateAccount);
    el.authLogin.addEventListener('click', handleLogin);
    el.authContinue.addEventListener('click', handleConfirmAccount);
    el.authCopy.addEventListener('click', handleCopyCode);
    el.logoutBtn.addEventListener('click', handleLogout);
    el.authNewName.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); handleCreateAccount(); }
    });
    el.authNewName.addEventListener('input', hideAuthError);
    [el.authName, el.authCode].forEach(function (input) {
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); handleLogin(); }
      });
      input.addEventListener('input', hideAuthError);
    });

    // Sprachauswahl (Startseite und Kopfleiste)
    [el.langSelect, el.langSelectGame].forEach(function (select) {
      if (!select) return;
      select.innerHTML = T.LANGS.map(function (lang) {
        return '<option value="' + lang.id + '">' + escapeHtml(lang.label) + '</option>';
      }).join('');
      select.addEventListener('change', function () { changeLanguage(select.value); });
    });
    if (el.langButtons) {
      el.langButtons.addEventListener('click', function (e) {
        const btn = e.target.closest ? e.target.closest('[data-lang]') : null;
        if (btn) changeLanguage(btn.getAttribute('data-lang'));
      });
    }
    if ($('home-new')) $('home-new').addEventListener('click', function () { openStartView('new', el.startNew); });
    if ($('home-continue')) $('home-continue').addEventListener('click', function () { openStartView('saves', el.startSaves); });
    if ($('home-mp')) $('home-mp').addEventListener('click', function () { openStartView('mp', el.mpPanel); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-start-back]'), function (btn) {
      btn.addEventListener('click', backToStartHome);
    });

    // Barrierefreiheit: Sprung zum Hauptinhalt, Tastatur für Planetwahl und Kategorien.
    if (el.skipLink) {
      el.skipLink.addEventListener('click', function (e) {
        const target = el.startScreen && !el.startScreen.hidden ? el.startWrap : el.workspace;
        if (!target) return;
        e.preventDefault();
        target.focus();
        if (target.scrollIntoView) target.scrollIntoView({ block: 'start' });
      });
    }
    if (el.planetCards) {
      el.planetCards.addEventListener('keydown', function (e) {
        const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
        if (keys.indexOf(e.key) === -1) return;
        const ids = L.PLANETS.map(function (p) { return p.id; });
        let idx = ids.indexOf(profile.planetId);
        if (idx < 0) idx = 0;
        if (e.key === 'Home') idx = 0;
        else if (e.key === 'End') idx = ids.length - 1;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') idx = (idx - 1 + ids.length) % ids.length;
        else idx = (idx + 1) % ids.length;
        e.preventDefault();
        profile.planetId = ids[idx];
        hideStartError();
        renderPlanets();
        const next = el.planetCards.querySelector('[data-planet="' + ids[idx] + '"]');
        if (next) next.focus();
      });
    }
    if (el.catTabs) {
      el.catTabs.addEventListener('keydown', function (e) {
        const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
        if (keys.indexOf(e.key) === -1) return;
        const ids = L.CATEGORIES.map(function (c) { return c.id; });
        let idx = ids.indexOf(activeCategory);
        if (idx < 0) idx = 0;
        if (e.key === 'Home') idx = 0;
        else if (e.key === 'End') idx = ids.length - 1;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') idx = (idx - 1 + ids.length) % ids.length;
        else idx = (idx + 1) % ids.length;
        e.preventDefault();
        selectCategory(ids[idx], true);
        const next = el.catTabs.querySelector('[data-category="' + ids[idx] + '"]');
        if (next) next.focus();
      });
    }
    if ($('to-map')) $('to-map').addEventListener('click', focusMap);
    if (el.canvas && el.readout) {
      el.canvas.addEventListener('focus', function () {
        // Erste Kachel nach dem Fokus sicher ansagen, auch wenn der Cursor schon auf ihr stand.
        window.clearTimeout(mapAnnouncerTimer);
        if (el.mapAnnouncer) el.mapAnnouncer.textContent = '';
        mapAnnouncerTimer = window.setTimeout(function () {
          if (document.activeElement === el.canvas && state && el.readout && el.mapAnnouncer && !el.mapAnnouncer.textContent) {
            el.mapAnnouncer.textContent = el.readout.textContent;
          }
        }, 180);
      });
      el.canvas.addEventListener('blur', function () {
        window.clearTimeout(mapAnnouncerTimer);
        if (el.mapAnnouncer) el.mapAnnouncer.textContent = '';
      });
    }

    el.planetCards.addEventListener('click', function (e) {
      const card = e.target.closest ? e.target.closest('[data-planet]') : null;
      if (!card) return;
      profile.planetId = card.getAttribute('data-planet');
      hideStartError();
      renderPlanets();
      const next = el.planetCards.querySelector('[data-planet="' + profile.planetId + '"]');
      if (next) next.focus();
    });
    el.campaignList.addEventListener('click', function (e) {
      const btn = e.target.closest ? e.target.closest('[data-campaign]') : null;
      if (!btn) return;
      startCampaignFromStart(Number(btn.getAttribute('data-campaign')));
    });
    el.startCampaignBtn.addEventListener('click', function () { startCampaignFromStart(); });
    el.startSandboxBtn.addEventListener('click', function () { startSandboxFromStart(); });
    el.resumeList.addEventListener('click', function (e) {
      const resumeBtn = e.target.closest ? e.target.closest('[data-resume]') : null;
      if (resumeBtn) { resumeFromStart(resumeBtn.getAttribute('data-resume')); return; }
      const deleteBtn = e.target.closest ? e.target.closest('[data-delete]') : null;
      if (deleteBtn) deleteFromStart(deleteBtn.getAttribute('data-delete'));
    });
    [el.startManager, el.startColony].forEach(function (input) {
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); startCampaignFromStart(); }
      });
      input.addEventListener('input', hideStartError);
    });

    // Multiplayer: Raum anlegen/beitreten, Lobby, Handel
    $('mp-create').addEventListener('click', mpCreateRoom);
    $('mp-join').addEventListener('click', mpJoinRoom);
    el.mpCode.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); mpJoinRoom(); } });
    el.mpCode.addEventListener('input', function () { setMpError('mp-error', ''); });
    if (el.mpName) el.mpName.addEventListener('input', function () { setMpError('mp-error', ''); });
    el.mpLobby.addEventListener('click', function (e) {
      const startBtn = e.target.closest ? e.target.closest('[data-mp-start]') : null;
      if (startBtn) { mpStartGame(); return; }
      const copyBtn = e.target.closest ? e.target.closest('[data-mp-copy-link]') : null;
      if (copyBtn) { mpCopyLink(copyBtn); return; }
      const leaveBtn = e.target.closest ? e.target.closest('[data-mp-leave]') : null;
      if (leaveBtn) mpLeaveRoom();
    });
    el.mpRunning.addEventListener('click', function (e) {
      const rejoinBtn = e.target.closest ? e.target.closest('[data-mp-rejoin]') : null;
      if (rejoinBtn) { mpRejoin(); return; }
      const copyBtn = e.target.closest ? e.target.closest('[data-mp-copy-link]') : null;
      if (copyBtn) { mpCopyLink(copyBtn); return; }
      const leaveBtn = e.target.closest ? e.target.closest('[data-mp-leave]') : null;
      if (leaveBtn) mpLeaveRoom();
    });
    if ($('mp-copy-link')) $('mp-copy-link').addEventListener('click', function () { mpCopyLink($('mp-copy-link')); });
    $('trade-list').addEventListener('click', function (e) {
      const acceptBtn = e.target.closest ? e.target.closest('[data-trade-accept]') : null;
      if (acceptBtn) { tradeRespond('tradeAccept', acceptBtn.getAttribute('data-trade-accept')); return; }
      const cancelBtn = e.target.closest ? e.target.closest('[data-trade-cancel]') : null;
      if (cancelBtn) tradeRespond('tradeCancel', cancelBtn.getAttribute('data-trade-cancel'));
    });
    $('trade-offer').addEventListener('click', tradeOffer);
    $('mp-leave').addEventListener('click', mpLeaveRoom);

    // Kopfleiste: Speichern und zurück zur Startseite
    $('save-game').addEventListener('click', handleSave);
    $('to-start').addEventListener('click', showStart);
    $('to-start-end').addEventListener('click', showStart);

    // Schwerpunkt-Buttons
    renderFocusButtons();
    el.focusGrid.addEventListener('click', function (e) {
      const btn = e.target.closest ? e.target.closest('[data-focus]') : null;
      if (btn) handleFocus(btn.getAttribute('data-focus'));
    });

    // Gebäude-Info schließen
    if (el.buildingCard) {
      el.buildingCard.addEventListener('click', function (e) {
        const btn = e.target.closest ? e.target.closest('#building-close') : null;
        if (btn) {
          selectedBuildingId = null;
          renderBuildingInfo();
          scheduleDraw();
        }
      });
    }

    // Tutorial-Liste aufklappen
    el.tutorialToggle.addEventListener('click', function () {
      tutorialOpen = !tutorialOpen;
      el.tutorialList.hidden = !tutorialOpen;
      el.tutorialToggle.setAttribute('aria-expanded', String(tutorialOpen));
      el.tutorialToggle.textContent = tutorialOpen ? tr('Hide steps') : tr('Show all steps');
    });

    // Ende-Dialog: Der Tastaturfokus bleibt im Dialog (Tab und Umschalt+Tab kreisen).
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab' || !el.overlay || el.overlay.hidden || !el.dialog) return;
      const items = Array.prototype.slice.call(el.dialog.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(function (n) {
        return !n.hidden && !n.disabled && n.offsetParent !== null;
      });
      if (!items.length) { e.preventDefault(); return; }
      const first = items[0], last = items[items.length - 1];
      const inside = el.dialog.contains(document.activeElement);
      if (e.shiftKey) {
        if (!inside || document.activeElement === first) { e.preventDefault(); last.focus(); }
      } else if (!inside || document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    });

    // Spielanleitung: Knopf im Header öffnet das Overlay, Esc oder Klick daneben schließt es.
    if (el.openGuide) el.openGuide.addEventListener('click', openGuide);
    const homeGuide = $('home-guide');
    if (homeGuide) homeGuide.addEventListener('click', openGuide);
    if (el.guideClose) el.guideClose.addEventListener('click', closeGuide);
    if (el.guideOverlay) {
      el.guideOverlay.addEventListener('click', function (e) { if (e.target === el.guideOverlay) closeGuide(); });
    }
    document.addEventListener('keydown', function (e) {
      if (!el.guideOverlay || el.guideOverlay.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); closeGuide(); return; }
      if (e.key !== 'Tab' || !el.guideDialog) return;
      const items = Array.prototype.slice.call(el.guideDialog.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])')).filter(function (n) {
        return !n.hidden && !n.disabled && n.offsetParent !== null;
      });
      if (!items.length) { e.preventDefault(); return; }
      const first = items[0], last = items[items.length - 1];
      const inside = el.guideDialog.contains(document.activeElement);
      if (e.shiftKey) {
        if (!inside || document.activeElement === first) { e.preventDefault(); last.focus(); }
      } else if (!inside || document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    });

    $('restart-button').addEventListener('click', restartCurrent);
    $('next-level').addEventListener('click', function () {
      if (!state) return;
      startCampaignLevel(Math.min(L.LEVELS.length - 1, state.levelIndex + 1), undefined, state.planetId);
    });
    $('tutorial-button').addEventListener('click', function () { startCampaignLevel(0, undefined, state ? state.planetId : undefined); });

    // Renderer
    try {
      renderer = R.createRenderer(el.canvas);
    } catch (error) {
      setHint('bad', tr('Canvas could not be started.'), tr(String(error && error.message ? error.message : error)));
      return;
    }

    // Eingabe
    I.bindInput({
      canvas: el.canvas,
      cardsContainer: el.buildCards,
      categoryContainer: el.catTabs,
      nextRoundButton: $('next-round'),
      restartButton: $('restart-button'),
      hotkeys: hotkeyMap,
      nextRoundKey: 'n',
      canInteract: function () { return Boolean(state && state.phase === 'playing' && el.startScreen && el.startScreen.hidden && (!el.guideOverlay || el.guideOverlay.hidden)); },
      getSelectedTool: function () { return selectedTool; },
      mapSize: function () { return { cols: L.COLS, rows: L.ROWS }; },
      getCursorStart: function () { return state ? { x: state.base.x, y: state.base.y } : null; },
      toTile: function (clientX, clientY) { return renderer.getTileAtPoint(clientX, clientY); },
      onSelectTool: selectTool,
      onSelectCategory: function (cat) { selectCategory(cat, true); },
      onHoverChange: function (tile) {
        hover = (state && state.phase === 'playing') ? tile : null;
        refreshHoverValid();
        updateReadout();
        scheduleDraw();
      },
      onTileClick: handlePlace,
      onNextRound: handleNextRound,
      onRestart: restartCurrent,
      mapFocusKey: 'm',
      onFocusMap: focusMap,
    });

    window.addEventListener('resize', function () { fitCanvas(); scheduleDraw(); });
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(function () { fitCanvas(); scheduleDraw(); });
      ro.observe(el.stage);
    }

    // Debug-/Test-Schnittstelle für die Konsole
    window.Exo.app = {
      getState: function () { return state; },
      getForecast: function () { return L.forecast(state); },
      getSelectedTool: function () { return selectedTool; },
      getSelectedBuilding: function () { const b = findSelectedBuilding(); return b ? b.id : null; },
      selectBuilding: function (id) { selectedBuildingId = (id === undefined ? null : id); renderBuildingInfo(); scheduleDraw(); },
      getBuildingInfo: function (id) { return L.buildingInfo(state, id === undefined ? selectedBuildingId : id); },
      startLevel: startLevel,
      selectCategory: selectCategory,
      selectTool: selectTool,
      place: handlePlace,
      setFocus: handleFocus,
      nextRound: handleNextRound,
      startSandbox: function (planetId, gameMode) { startSandboxGame(planetId, gameMode); },
      resume: resumeFromStart,
      showStart: showStart,
      getProfile: function () { return profile; },
      getUser: function () { return P.currentUser(); },
      logout: handleLogout,
      getLanguage: function () { return T.getLanguage(); },
      setLanguage: changeLanguage,
      save: handleSave,
      mp: {
        state: function () {
          if (!mp || !mp.view) return null;
          return { code: mp.code, inGame: mp.inGame, room: mp.view.room, you: mp.view.you, players: mp.view.players, trades: mp.view.trades, ranking: mp.view.ranking, events: mp.view.events };
        },
        createRoom: mpCreateRoom,
        joinRoom: mpJoinRoom,
        start: mpStartGame,
        leave: mpLeaveRoom,
        rejoin: mpRejoin,
        act: function (action) { return mpAct(action); },
        tradeOffer: tradeOffer,
        tradeRespond: tradeRespond,
        sessionLink: function () { return mp ? MP.sessionLink(mp.code, mp.token) : null; },
        copyLink: function () { mpCopyLink($('mp-copy-link')); return mp ? MP.sessionLink(mp.code, mp.token) : null; },
      },
    };

    // Sprache aus Profil, Speicher oder Browser übernehmen und feste Texte übersetzen.
    const initialLang = T.normalizeLanguage(profile.lang || T.detectLanguage());
    T.setLanguage(initialLang);
    if (profile.lang !== initialLang) {
      profile.lang = initialLang;
      profile = P.saveProfile(profile);
    }
    T.apply(document);
    const appVersionEl = $('app-version');
    if (appVersionEl) appVersionEl.textContent = APP_VERSION;

    // Sitzungslink (#mp=CODE:TOKEN) übernehmen, bevor die Startseite aufgebaut wird.
    MP.captureSessionLink();

    // startLevel(0) wird nicht mehr automatisch aufgerufen: zuerst die Startseite zeigen.
    updateBrand();
    showStart();
    // Laufende Multiplayer-Sitzung (z. B. nach Neuladen) wieder aufnehmen.
    mpResumeSession();
    // Im Hintergrund keine Abfragen; beim Zurückkehren sofort abgleichen.
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        if (mp) { mpDetachStream(); mp.live = false; }
        return;
      }
      if (mp) mpStartSync();
      else mpResumeSession();
    });
    fitCanvas();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
