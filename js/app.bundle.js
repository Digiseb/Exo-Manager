/* Exo-Manager 1.30.0 | GPL-3.0-only | Copyright (C) 2026 Digiseb | erzeugt von scripts/build.js */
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
Object.freeze({ id: 'tr', label: 'Türkçe' }),
Object.freeze({ id: 'ar', label: 'العربية', rtl: true }),
Object.freeze({ id: 'ru', label: 'Русский' }),
Object.freeze({ id: 'zh', label: '中文' }),
Object.freeze({ id: 'ja', label: '日本語' }),
Object.freeze({ id: 'eo', label: 'Esperanto' }),
Object.freeze({ id: 'tlh', label: 'Klingon' }),
Object.freeze({ id: 'it', label: 'Italiano' }),
Object.freeze({ id: 'uk', label: 'Українська' }),
Object.freeze({ id: 'el', label: 'Ελληνικά' }),
Object.freeze({ id: 'la', label: 'Latina' }),
Object.freeze({ id: 'sw', label: 'Kiswahili' }),
Object.freeze({ id: 'hi', label: 'हिन्दी' }),
Object.freeze({ id: 'ha', label: 'Hausa' }),
Object.freeze({ id: 'am', label: 'አማርኛ' }),
Object.freeze({ id: 'pt', label: 'Português' }),
Object.freeze({ id: 'tpi', label: 'Tok Pisin' }),
Object.freeze({ id: 'fj', label: 'Vosa Vakaviti' }),
Object.freeze({ id: 'sm', label: 'Gagana Samoa' }),
Object.freeze({ id: 'mi', label: 'Te Reo Māori' }),
Object.freeze({ id: 'id', label: 'Bahasa Indonesia' }),
Object.freeze({ id: 'bn', label: 'বাংলা' }),
Object.freeze({ id: 'he', label: 'עברית', rtl: true }),
Object.freeze({ id: 'sv', label: 'Svenska' }),
Object.freeze({ id: 'fi', label: 'Suomi' }),
Object.freeze({ id: 'pl', label: 'Polski' }),
Object.freeze({ id: 'da', label: 'Dansk' }),
Object.freeze({ id: 'nl', label: 'Nederlands' }),
Object.freeze({ id: 'et', label: 'Eesti' }),
Object.freeze({ id: 'lv', label: 'Latviešu' }),
Object.freeze({ id: 'lt', label: 'Lietuvių' }),
Object.freeze({ id: 'mt', label: 'Malti' }),
Object.freeze({ id: 'sk', label: 'Slovenčina' }),
Object.freeze({ id: 'sl', label: 'Slovenščina' }),
Object.freeze({ id: 'cs', label: 'Čeština' }),
Object.freeze({ id: 'hu', label: 'Magyar' }),
Object.freeze({ id: 'bg', label: 'Български' }),
Object.freeze({ id: 'ga', label: 'Gaeilge' }),
Object.freeze({ id: 'ro', label: 'Română' }),
Object.freeze({ id: 'hr', label: 'Hrvatski' }),
]);
const STORAGE_KEY = 'exo.lang.v1';
const packs = { en: {}, de: {}, fr: {}, es: {}, tr: {}, ar: {}, ru: {}, zh: {}, ja: {}, eo: {}, tlh: {}, it: {}, uk: {}, el: {}, la: {}, sw: {}, hi: {}, ha: {}, am: {}, pt: {}, tpi: {}, fj: {}, sm: {}, mi: {}, id: {}, bn: {}, he: {}, sv: {}, fi: {}, pl: {}, da: {}, nl: {}, et: {}, lv: {}, lt: {}, mt: {}, sk: {}, sl: {}, cs: {}, hu: {}, bg: {}, ga: {}, ro: {}, hr: {} };
const loaded = {};
const pending = {};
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
} catch (error) {   }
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
function isPluralEntry(value) {
return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}
function add(lang, pack) {
const id = normalizeLanguage(lang);
if (!packs[id]) packs[id] = {};
if (pack && typeof pack === 'object') {
Object.keys(pack).forEach(function (key) {
const value = pack[key];
if (typeof value === 'string') packs[id][key] = value;
else if (isPluralEntry(value)) {
const forms = {};
Object.keys(value).forEach(function (cat) {
if (typeof value[cat] === 'string') forms[cat] = value[cat];
});
if (Object.keys(forms).length) packs[id][key] = forms;
}
});
loaded[id] = true;
}
return id;
}
function isLoaded(lang) {
const id = normalizeLanguage(lang);
return Boolean(loaded[id]);
}
function load(lang, version) {
const id = normalizeLanguage(lang);
if (loaded[id]) return Promise.resolve(true);
if (pending[id]) return pending[id];
const doc = root && root.document;
if (!doc || typeof Promise === 'undefined') return Promise.resolve(false);
pending[id] = new Promise(function (resolve) {
const script = doc.createElement('script');
script.src = 'js/lang/' + id + '.js' + (version ? '?v=' + encodeURIComponent(version) : '');
script.async = true;
script.onload = function () {
delete pending[id];
resolve(Boolean(loaded[id]));
};
script.onerror = function () {
delete pending[id];
resolve(false);
};
(doc.head || doc.documentElement).appendChild(script);
});
return pending[id];
}
function loadOrFallback(lang, version) {
const id = normalizeLanguage(lang);
return load(id, version).then(function (ok) {
if (ok) return id;
if (id === 'en') return 'en';
return load('en', version).then(function () { return 'en'; }, function () { return 'en'; });
});
}
function getLanguage() { return current; }
function isRtl(lang) {
const id = normalizeLanguage(lang === undefined ? current : lang);
for (let i = 0; i < LANGS.length; i += 1) if (LANGS[i].id === id && LANGS[i].rtl) return true;
return false;
}
function setLanguage(lang) {
const next = normalizeLanguage(lang);
current = next;
try {
const store = root && root.localStorage;
if (store) store.setItem(STORAGE_KEY, next);
} catch (error) {   }
for (let i = 0; i < listeners.length; i += 1) {
try { listeners[i](next); } catch (error) {   }
}
return next;
}
function interpolate(text, params) {
return String(text).replace(/\{(\w+)\}/g, function (match, name) {
const value = params[name];
return value === undefined || value === null ? match : String(value);
});
}
const COUNT_PARAMS = ['count', 'n', 'excess', 'rounds', 'target', 'adults', 'children', 'total', 'tiles', 'served', 'jobs', 'max', 'have', 'need'];
const pluralCache = {};
function pickCount(params) {
if (!params || typeof params !== 'object') return undefined;
for (let i = 0; i < COUNT_PARAMS.length; i += 1) {
const value = params[COUNT_PARAMS[i]];
if (typeof value === 'number' && isFinite(value)) return value;
}
return undefined;
}
function pluralCategory(lang, count) {
const id = normalizeLanguage(lang);
const locale = id === 'tlh' ? 'en-GB' : id;
try {
if (typeof Intl !== 'undefined' && Intl.PluralRules) {
if (!pluralCache[locale]) pluralCache[locale] = new Intl.PluralRules(locale);
return pluralCache[locale].select(Number(count));
}
} catch (error) {   }
return Number(count) === 1 ? 'one' : 'other';
}
function selectPlural(entry, lang, count) {
if (count === undefined || count === null || !isFinite(Number(count))) {
if (typeof entry.other === 'string') return entry.other;
if (typeof entry.many === 'string') return entry.many;
return '';
}
const category = pluralCategory(lang, count);
if (typeof entry[category] === 'string') return entry[category];
if (typeof entry.other === 'string') return entry.other;
if (typeof entry.many === 'string') return entry.many;
const keys = Object.keys(entry);
return typeof entry[keys[0]] === 'string' ? entry[keys[0]] : '';
}
function t(text, params, count) {
if (text === undefined || text === null) return '';
const key = String(text);
let out = key;
const pack = packs[current];
if (pack && Object.prototype.hasOwnProperty.call(pack, key)) {
const entry = pack[key];
if (isPluralEntry(entry)) {
let n = count;
if (n === undefined || n === null) n = pickCount(params);
const form = selectPlural(entry, current, n);
if (form) out = form;
} else if (current !== 'en' && typeof entry === 'string') {
out = entry;
}
}
return params ? interpolate(out, params) : out;
}
function has(text) {
const key = String(text);
if (current === 'en') return true;
const pack = packs[current];
return Boolean(pack && Object.prototype.hasOwnProperty.call(pack, key));
}
function apply(rootEl) {
const doc = rootEl || (typeof document !== 'undefined' ? document : null);
if (!doc || !doc.querySelectorAll) return;
if (doc.documentElement) {
doc.documentElement.lang = current;
doc.documentElement.dir = isRtl(current) ? 'rtl' : 'ltr';
}
const list = function (selector) { return Array.prototype.slice.call(doc.querySelectorAll(selector)); };
list('[data-i18n]').forEach(function (node) { node.textContent = t(node.getAttribute('data-i18n')); });
[['data-i18n-placeholder', 'placeholder'], ['data-i18n-title', 'title'], ['data-i18n-aria-label', 'aria-label'], ['data-i18n-content', 'content']].forEach(function (pair) {
list('[' + pair[0] + ']').forEach(function (node) { node.setAttribute(pair[1], t(node.getAttribute(pair[0]))); });
});
}
function formatWhen(ts) {
const date = new Date(ts || Date.now());
try {
return new Intl.DateTimeFormat((current === 'en' || current === 'tlh') ? 'en-GB' : current, {
day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit',
}).format(date);
} catch (error) {
return date.toLocaleString();
}
}
function onChange(fn) { if (typeof fn === 'function') listeners.push(fn); }
return {
LANGS, STORAGE_KEY, add, isLoaded, load, loadOrFallback, getLanguage, setLanguage, normalizeLanguage, detectLanguage, langLabel, isRtl,
t, has, apply, formatWhen, onChange, pluralCategory,
};
});
(function (root) {
'use strict';
root.Exo = root.Exo || {};
root.Exo.modData = [{"name":"example-buildings.json","text":"{\n  \"id\": \"example-buildings\",\n  \"name\": \"Example building values\",\n  \"version\": 1,\n  \"description\": \"Changes values of existing buildings. Copy this file to change your own values.\",\n  \"buildings\": [\n    {\n      \"id\": \"solar\",\n      \"energyGen\": 30,\n      \"card\": \"+30 energy per round\",\n      \"summary\": \"A modded solar array: reliable power with more output.\"\n    },\n    {\n      \"id\": \"clinic\",\n      \"cost\": { \"metal\": 7, \"chips\": 2 }\n    },\n    {\n      \"id\": \"recycler\",\n      \"wasteTreat\": { \"powered\": 80, \"unpowered\": 40 }\n    }\n  ]\n}\n"},{"name":"example-events.json","text":"{\n  \"id\": \"example-events\",\n  \"name\": \"Example event card\",\n  \"version\": 1,\n  \"description\": \"Adds one event card for single-player rounds. Copy this file to make your own card.\",\n  \"events\": [\n    {\n      \"id\": \"supply-run\",\n      \"title\": \"Supply run\",\n      \"text\": \"A small supply shuttle from a neighbouring outpost lands near the colony. The crew offers spare metal for a hot meal.\",\n      \"choices\": [\n        {\n          \"label\": \"Swap 8 food for 10 metal\",\n          \"result\": \"The shuttle crew leaves well fed and the warehouse gets fresh metal.\",\n          \"effects\": { \"food\": -8, \"metal\": 10 }\n        },\n        {\n          \"label\": \"Share the meal for free\",\n          \"result\": \"The crew is grateful. The colony feels good about the visit.\",\n          \"effects\": { \"food\": -4, \"satisfaction\": 3 }\n        }\n      ]\n    }\n  ]\n}\n"},{"name":"example-planet.json","text":"{\n  \"id\": \"example-planet\",\n  \"name\": \"Example planet\",\n  \"version\": 1,\n  \"description\": \"Adds one playable planet. Copy this file to make your own planet.\",\n  \"planets\": [\n    {\n      \"id\": \"ember\",\n      \"name\": \"Ember-2\",\n      \"tag\": \"Mod planet\",\n      \"description\": \"A warm volcanic world from a mod. It has a thin atmosphere without oxygen, deep groundwater and rich ore. No animals live here, so no fence is needed.\",\n      \"atmosphere\": true,\n      \"oxygen\": false,\n      \"animals\": false,\n      \"water\": \"well\",\n      \"color\": \"#ff7a59\",\n      \"craterBase\": 6,\n      \"deposits\": { \"ore\": 14, \"silicon\": 10 }\n    }\n  ]\n}\n"}];
})(typeof globalThis !== 'undefined' ? globalThis : this);
(function (root, factory) {
'use strict';
const api = factory(root);
if (typeof module === 'object' && module.exports) module.exports = api;
else { root.Exo = root.Exo || {}; root.Exo.logic = api; }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
'use strict';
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
const COLS = 22;
const ROWS = 18;
const MAP_OFFSET = Object.freeze({ x: Math.floor((COLS - 16) / 2), y: Math.floor((ROWS - 12) / 2) });
const BASE_TILE = Object.freeze({ x: 8 + MAP_OFFSET.x, y: 6 + MAP_OFFSET.y });
const BASE_CAPACITY = 50;
const BASE_ENERGY = 20;
const GAME_MODES = Object.freeze({
fast: Object.freeze({ id: 'fast', name: 'Fast', rounds: 8, startMult: 1.5, consumptionMult: 1.0 }),
standard: Object.freeze({ id: 'standard', name: 'Standard', rounds: 16, startMult: 1, consumptionMult: 0.6 }),
hard: Object.freeze({ id: 'hard', name: 'Hard', rounds: 24, startMult: 0.8, consumptionMult: 0.6 }),
endless: Object.freeze({ id: 'endless', name: 'Endless', rounds: 0, startMult: 1, consumptionMult: 0.6, endless: true }),
});
const GAME_MODE_ORDER = Object.freeze(['fast', 'standard', 'hard', 'endless']);
const ENDLESS = Object.freeze({ stageRounds: 8, maxStage: 11, chanceStep: 0.12, consumeStep: 0.06, extraDeathStep: 2, maxExtraDeaths: 3 });
const SANDBOX_START = Object.freeze({ oxygen: 180, food: 260, water: 240, energy: 80, medicine: 4, ore: 2, silicon: 2, ice: 2, metal: 60, chips: 8, wastewater: 0 });
function normalizeGameMode(id) {
return Object.prototype.hasOwnProperty.call(GAME_MODES, id) ? id : 'standard';
}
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
const ADULT_LIFESPAN = 30;
const PANDEMIC_ROUNDS = 4;
const INCIDENT_ORDER = Object.freeze(['accident', 'murder', 'game', 'explosion', 'leak', 'comet', 'quake']);
const FORTUNE_ORDER = Object.freeze(['freighter', 'harvest', 'meteor', 'wedding', 'festival', 'medics']);
const COMET_DUST_ROUNDS = 3;
const WASTE_NOTICE = 80;
const WASTE_LIMIT = 100;
const OPTIMAL_OCCUPANCY_MIN = 0.8;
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
let BUILDINGS = BASE_BUILDINGS;
const ORDER = Object.freeze(['home', 'oxygen', 'greenhouse', 'clinic', 'solar', 'wind', 'mine', 'siliconMine', 'iceDrill', 'smelter', 'fab', 'lab', 'waterPlant', 'wellPump', 'pondPump', 'treatment', 'recycler']);
const RUNS_PER_PROCESSOR = 5;
const UTILITIES = Object.freeze({
link: Object.freeze({ id: 'link', category: 'basis', name: 'Connection', cost: Object.freeze({ metal: 2 }), icon: 'link', accent: '#e8d8b0', card: 'Connects buildings to the base · carries path, power and water', upkeep: 'No upkeep', summary: 'Connects a tile to the base. Each connection tile carries path, power cable and water pipe together. Buildings that stand directly next to each other are connected automatically and pass the connection on.' }),
});
const UTILITY_ORDER = Object.freeze(['link']);
const FENCE = Object.freeze({
id: 'fence', category: 'schutz', name: 'Safety Fence', cost: Object.freeze({ metal: 4 }), icon: 'fence', accent: '#ffb454',
card: 'Encloses the colony · keeps animals out', upkeep: 'No upkeep',
summary: 'Fences join up with fence tiles and buildings next to them. A fence that ends at the edge of the field is closed there. A closed fence around the base and all buildings keeps wild animals out. Closed habitats need no fence around each building. On planets without animals no fence is needed.',
});
const TOOL_ORDER = Object.freeze(ORDER.concat(UTILITY_ORDER, ['fence']));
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
function planetWater(planet) {
return (planet && planet.water) || 'ice';
}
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
if (!modPlainText(data.name, 'mod: name', 1, 80, errors)) {   }
if (modHas(data, 'version')) {
if (modNumber(data.version, 'mod: version', 1, 999, true, errors) === null) {   }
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
if (spec.deposit && (spec.deposit !== 'ice' || planetWater(planet) === 'ice')) tile.deposit = spec.deposit;
if (spec.kind) tile.variant = hash2(x + 3, y + 5, (seed ^ 0x7777) >>> 0);
});
const forcedBase = forced;
const startCoords = {};
((level && level.startBuildings) || []).forEach((b) => { startCoords[tileKey(b.x + MAP_OFFSET.x, b.y + MAP_OFFSET.y)] = true; });
const depositTerrains = { ore: ['basalt', 'regolith'], silicon: ['sand', 'regolith'], ice: ['basalt', 'regolith'] };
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
cands.sort((a, b) => (b.fits - a.fits) || (b.score - a.score) || (a.r - b.r));
for (let ci = 0; ci < cands.length; ci += 1) {
if (placeAt(cands[ci].x, cands[ci].y, cands[ci].fits === 0)) { placed = true; break; }
}
}
if (!placed) break;
}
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
if (waterSource !== 'ice') state.resources.ice = 0;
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
if (isRuin(state.buildings[i])) continue;
const t = state.buildings[i].type;
if (Object.prototype.hasOwnProperty.call(counts, t)) counts[t] += 1;
counts.total += 1;
}
return counts;
}
function inBounds(x, y) { return Number.isInteger(x) && Number.isInteger(y) && x >= 0 && x < COLS && y >= 0 && y < ROWS; }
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
function animalsOn(state) { return Boolean(state && state.animals !== false && state.oxygen !== false); }
function conditionOf(b) { return b && typeof b.condition === 'number' ? b.condition : 100; }
function isRuin(b) { return conditionOf(b) <= 0; }
function maintenanceDue(state, b) { return ((state.round + b.id) % MAINTENANCE.interval) === 0; }
function repairCostFor(b) {
const missing = 100 - conditionOf(b);
if (missing <= 0) return null;
return { metal: Math.max(1, Math.ceil(missing / 20)) };
}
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
function isUtility(type) { return Object.prototype.hasOwnProperty.call(UTILITIES, type); }
function isNetTool(type) { return isUtility(type) || type === 'fence'; }
function toolDef(type) {
if (typeof type !== 'string') return null;
if (Object.prototype.hasOwnProperty.call(BUILDINGS, type)) return BUILDINGS[type];
if (Object.prototype.hasOwnProperty.call(UTILITIES, type)) return UTILITIES[type];
return type === 'fence' ? FENCE : null;
}
function toolAvailable(state, type) {
const source = planetWater(getPlanet(state && state.planetId));
if (type === 'iceDrill') return source === 'ice';
if (type === 'wellPump') return source === 'well';
if (type === 'pondPump') return source === 'pond';
return true;
}
function earnedSet(state) {
const earned = new Set();
if (state && Array.isArray(state.built)) state.built.forEach((t) => { if (typeof t === 'string' && toolDef(t)) earned.add(t); });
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
const tile = tileAt(state, b.x, b.y);
const exhausted = Boolean(rule.deposit && (!tile || tile.deposit !== rule.deposit));
status[b.id] = { connected: ok, operational: ok && !isRuin(b) && !exhausted, ruin: isRuin(b), exhausted: exhausted };
if (!ok) { offlineCount += 1; disconnected.push({ id: b.id, type: b.type, x: b.x, y: b.y }); }
if (b.type === 'home' && !ok) cutOffCount += 1;
}
return { connected, status, disconnected, offlineCount, cutOffCount };
}
function analyzeFence(state) {
const list = (state.networks && state.networks.fence) || [];
const walls = new Set();
for (let i = 0; i < list.length; i += 1) walls.add(tileKey(list[i].x, list[i].y));
for (let i = 0; i < state.buildings.length; i += 1) walls.add(tileKey(state.buildings[i].x, state.buildings[i].y));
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
const corners = [[0, 0], [COLS - 1, 0], [0, ROWS - 1], [COLS - 1, ROWS - 1]];
let cornersInBase = 0;
for (let i = 0; i < corners.length; i += 1) {
if (comp.get(tileKey(corners[i][0], corners[i][1])) === baseComp) cornersInBase += 1;
}
const enclosed = list.length > 0 && outside === 0 && baseComp !== undefined && cornersInBase < 4 && compCount > 1;
const inside = (x, y) => comp.get(tileKey(x, y)) === baseComp || (reach.has(tileKey(x, y)) && Boolean(buildingAt(state, x, y)));
return { tiles: list.length, enclosed: enclosed, outside: outside, inside: inside, walls: walls, reach: reach };
}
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
const num = (v, lo, hi, fallback) => (typeof v === 'number' && isFinite(v) ? clamp(v, lo, hi) : fallback);
if (state.mode === 'sandbox') state.gameMode = normalizeGameMode(state.gameMode);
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
if (typeof state.birthProgress !== 'number' || !isFinite(state.birthProgress) || state.birthProgress < 0) state.birthProgress = 0;
else state.birthProgress = Math.min(state.birthProgress, 0.999);
if (!state.pandemic || typeof state.pandemic !== 'object' || typeof state.pandemic.roundsLeft !== 'number' || !isFinite(state.pandemic.roundsLeft) || state.pandemic.roundsLeft <= 0) {
state.pandemic = null;
} else {
state.pandemic.roundsLeft = Math.min(PANDEMIC_ROUNDS, Math.ceil(state.pandemic.roundsLeft));
}
if (!state.dust || typeof state.dust !== 'object' || typeof state.dust.roundsLeft !== 'number' || !isFinite(state.dust.roundsLeft) || state.dust.roundsLeft <= 0) {
state.dust = null;
} else {
state.dust.roundsLeft = Math.min(COMET_DUST_ROUNDS, Math.ceil(state.dust.roundsLeft));
}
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
if (!Array.isArray(state.built)) state.built = [];
if (Array.isArray(state.buildings)) {
state.buildings.forEach((b) => { if (b && toolDef(b.type) && state.built.indexOf(b.type) === -1) state.built.push(b.type); });
}
if (state.networks && Array.isArray(state.networks.fence) && state.networks.fence.length && state.built.indexOf('fence') === -1) state.built.push('fence');
if (state.cols !== COLS || state.rows !== ROWS) migrateMapSize(state);
return state;
}
function ensureStartConnected(state) {
for (let attempt = 0; attempt < 16; attempt += 1) {
autoConnect(state, true);
const net = analyzeNetworks(state);
if (net.offlineCount === 0) break;
const target = net.disconnected[0];
let goal = null, bestPrev = null, allowedDeposits = false;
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
function canPlace(state, type, x, y) {
if (state.phase !== 'playing') return { ok: false, reason: 'phase' };
const isNet = isNetTool(type);
const def = toolDef(type);
if (!def) return { ok: false, reason: 'unknown' };
if (toolLocked(state, type)) return { ok: false, reason: 'locked', requires: missingRequirement(state, type) };
if (!inBounds(x, y)) return { ok: false, reason: 'bounds' };
if (isBaseTile(state, x, y)) return { ok: false, reason: 'base' };
if (isForeignTile(state, x, y)) return { ok: false, reason: 'foreign' };
if (buildingAt(state, x, y) && type !== 'fence') return { ok: false, reason: 'occupied' };
if (fenceAt(state, x, y) && type === 'fence') return { ok: false, reason: 'fenceTaken' };
if (type === 'link' && utilityAt(state, x, y)) return { ok: false, reason: 'utility' };
const tile = tileAt(state, x, y);
if (isNet) {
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
function upgradeEffects(state) {
return {
solar: hasUpgrade(state, 'solar1'), grid: hasUpgrade(state, 'grid'),
vaccine: hasUpgrade(state, 'vaccine'), clinic: hasUpgrade(state, 'clinicNet'),
drills: hasUpgrade(state, 'drills'), greenhouse: hasUpgrade(state, 'ghTech'),
insulation: hasUpgrade(state, 'insulation'), robots: hasUpgrade(state, 'robots'),
};
}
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
const modeDef = state.mode === 'sandbox' ? GAME_MODES[normalizeGameMode(state.gameMode)] : null;
const endless = endlessInfo(state);
const up = upgradeEffects(state);
const consume = (base) => Math.max(0, Math.ceil(base * (modeDef ? modeDef.consumptionMult : 1) * (endless ? endless.consumeMult : 1) * (up.insulation ? 0.8 : 1) - 1e-9));
const on = {};
for (let i = 0; i < ORDER.length; i += 1) on[ORDER[i]] = 0;
let energyGeneration = BASE_ENERGY;
let energyDemand = 0;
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
const scaleStaff = (value) => Math.floor(value * staffEff + 1e-9);
const windIdle = state.atmosphere === false ? on.wind : 0;
if (windIdle > 0) energyVar -= windGenSum;
const dustActive = Boolean(state.dust && state.dust.roundsLeft > 0);
const solarIdle = dustActive ? on.solar : 0;
if (solarIdle > 0) energyVar -= solarGenSum;
energyGeneration = BASE_ENERGY + Math.floor(energyHome) + scaleStaff(energyVar);
const powerShortage = r.energy + energyGeneration < energyDemand;
const mode = powerShortage ? 'unpowered' : 'powered';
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
const drillMult = up.drills ? 1.25 : 1;
const oreMined = industry(scale(on.mine * BUILDINGS.mine.ore[mode]), focus, drillMult);
const siliconMined = industry(scale(on.siliconMine * BUILDINGS.siliconMine.silicon[mode]), focus, drillMult);
const iceMined = industry(scale(on.iceDrill * BUILDINGS.iceDrill.ice[mode]), focus, drillMult);
const sm = BUILDINGS.smelter;
const smIn = sm.inputPer[mode], smOut = sm.outputPer[mode];
const smelterRuns = Math.min(scale(on.smelter * RUNS_PER_PROCESSOR), Math.floor((r.ore + oreMined) / smIn));
const oreUsed = smelterRuns * smIn;
const metalProduced = industry(smelterRuns * smOut, focus);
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
const tr = BUILDINGS.treatment;
const treatCap = scale(on.treatment * tr.treat[mode]);
const recycleCap = scale(on.treatment * tr.recycle[mode]);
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
const capacity = BASE_CAPACITY + counts.home * BUILDINGS.home.housing;
const servedCapacity = BASE_CAPACITY + on.home * BUILDINGS.home.housing;
const cutOffHomes = net.cutOffCount;
const servedPeople = Math.min(pop.total, servedCapacity);
const connectedShare = pop.total > 0 ? servedPeople / pop.total : 1;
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
const wastewaterProduced = waterPeople + waterHomes;
const wastewaterAfter = r.wastewater + wastewaterProduced - treated;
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
if (flow.housing.optimal && calm && !flow.housing.overcrowded) d += 8;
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
if (flow.housing.overcrowded) d -= Math.min(25, 2 + Math.ceil(flow.housing.overcrowdRatio * 50));
if (flow.waste && flow.waste.hygienePenalty > 0) d -= Math.min(4, Math.floor(flow.waste.hygienePenalty / 10));
if (focus.healthBonus) d += focus.healthBonus;
return clamp(d, -45, 45);
}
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
const tier = level.sandbox ? 0 : level.index;
const end = endlessInfo(state);
const danger = end ? end.chanceMult : 1;
const up = upgradeEffects(state);
const strength = Math.max(1, 4 + tier * 2 + Math.floor(popTotal / 8) + Math.floor(state.round / 6) + (end ? end.stage - 1 : 0) - (safety ? focus.beastReduction : 0));
const enclosed = Boolean(flow.fence && flow.fence.enclosed);
const needed = Math.max(1, 1 + tier + Math.floor(popTotal / 25) - (safety ? focus.medicineReduction : 0));
const available = state.resources.medicine + flow.medicine.produced;
const beastsChance = (!animals || level.tutorial) ? 0 : clamp((level.beastsChance + Math.min(0.1, popTotal * 0.003)) * danger, 0, 0.6);
const wasteHygieneRisk = Math.min(0.15, (flow.waste ? flow.waste.hygienePenalty : 0) * 0.004);
const hygieneRisk = Math.min(0.35, flow.housing.overcrowdRatio * 0.7) + (flow.housing.overcrowded ? 0.05 : 0) + wasteHygieneRisk;
const wasteRisk = Math.min(0.25, Math.max(0, flow.wastewater.after - WASTE_NOTICE) / 500);
const infectionChance = level.tutorial ? 0 : clamp(level.infectionChance * danger + wasteRisk + hygieneRisk + (flow.water.shortagePeople ? 0.1 : 0) + (flow.counts.clinic === 0 ? 0.02 : 0), 0, 0.8);
const incidentChance = level.tutorial ? 0 : clamp(((level.incidentChance || 0) + Math.min(0.05, popTotal * 0.001)) * danger, 0, 0.45) * (safety ? 0.6 : 1);
const pandemicActive = Boolean(state.pandemic && state.pandemic.roundsLeft > 0);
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
const deathRisk = Boolean((events.beasts.chance > 0 && !events.beasts.safe) || (events.infection.chance > 0 && !events.infection.safe));
const pandemicActive = Boolean(state.pandemic && state.pandemic.roundsLeft > 0);
const birthReady = !pandemicActive && !deathRisk && !flow.oxygen.shortage && !flow.food.shortage && !flow.water.shortagePeople && !flow.powerShortage && flow.network.cutOffCount === 0 && satisfactionAfter >= 50 && healthAfter >= 40 && !(getLevel(state).tutorial && state.tutorialStep < TUTORIAL_STEPS.length - 1);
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
let oxygen = flow.oxygen.after, food = flow.food.after, water = flow.water.after, energy = flow.energy.stockAfter;
let medicine = before.medicine + flow.medicine.produced;
let metal = Math.max(0, before.metal + flow.metal.produced + flow.metal.recycled - flow.maintenance.paidMetal);
let chips = before.chips + flow.chips.produced;
let research = (before.research || 0) + flow.research.produced;
const breakthroughs = 0;
let satisfactionDelta = satisfactionDeltaFor(flow, focus);
let healthDelta = healthDeltaFor(flow, focus);
let bonusBirths = 0;
const pop = { adults: state.population.adults, children: state.population.children.slice(), adultAges: adultAgesOf(state.population) };
const dustWasActive = Boolean(state.dust && state.dust.roundsLeft > 0);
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
state.dust = { roundsLeft: COMET_DUST_ROUNDS };
satisfactionDelta -= 6; healthDelta -= 3;
event = { type: 'incident', kind: 'comet', outcome: 'impact', title: 'Comet impact', deaths: 0, roundsLeft: COMET_DUST_ROUNDS };
} else if (pick === 'quake') {
const damaged = [];
for (let i = 0; i < state.buildings.length; i += 1) {
const b = state.buildings[i];
if (!b || isRuin(b)) continue;
if (nextRandom(state) >= 0.55) continue;
const dmg = 40 + Math.floor(nextRandom(state) * 55);
b.condition = Math.max(0, conditionOf(b) - dmg);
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
let oxygenDeaths = 0, healthDeaths = 0;
if (flow.oxygen.shortage) oxygenDeaths = killFromPop(pop, 1);
const satisfaction = clamp(state.satisfaction + satisfactionDelta, 0, 100);
const health = clamp(state.health + healthDelta, 0, 100);
const healthCollapse = health <= 0;
if (healthCollapse) healthDeaths = killFromPop(pop, 1);
const totalDeaths = eventDeaths + oxygenDeaths + healthDeaths;
let matured = 0;
const nextChildren = [];
for (let i = 0; i < pop.children.length; i += 1) {
if (pop.children[i] <= 1) matured += 1;
else nextChildren.push(pop.children[i] - 1);
}
pop.children = nextChildren;
pop.adults += matured;
for (let i = 0; i < matured; i += 1) pop.adultAges.push(0);
let oldAgeDeaths = 0;
const agedAdults = [];
for (let i = 0; i < pop.adultAges.length; i += 1) {
const age = pop.adultAges[i] + 1;
if (age >= ADULT_LIFESPAN) oldAgeDeaths += 1;
else agedAdults.push(age);
}
pop.adultAges = agedAdults;
pop.adults = Math.max(0, pop.adults - oldAgeDeaths);
const calm = totalDeaths === 0 && !state.pandemic && !flow.oxygen.shortage && !flow.food.shortage && !flow.water.shortagePeople && !flow.powerShortage && flow.network.cutOffCount === 0;
const tutorialGate = level.tutorial && state.tutorialStep < TUTORIAL_STEPS.length - 1;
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
const decayed = [], ruined = [];
for (let i = 0; i < state.buildings.length; i += 1) {
const b = state.buildings[i];
b.condition = conditionOf(b);
if (typeof b.neglect !== 'number') b.neglect = 0;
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
if (dustWasActive && state.dust) {
state.dust.roundsLeft -= 1;
if (state.dust.roundsLeft <= 0) state.dust = null;
}
const dustCleared = dustWasActive && !state.dust;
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
let rank = 0;
for (let i = 0; i < state.buildings.length; i += 1) {
const other = state.buildings[i];
if (other.id === b.id) break;
if (other.type === b.type && f.network.status[other.id] && f.network.status[other.id].operational) rank += 1;
}
const calm = running && !f.oxygen.shortage && !f.food.shortage && !f.water.shortagePeople && !f.powerShortage;
const notes = [];
if (st.operational && !staffed) notes.push(tr('Understaffed: running at {percent} % output.', { percent: f.work.productivity }));
let waterOk = true;
function addOut(icon, label, active, text) {
if (!running) { outputs.push({ icon: icon, label: tr(label), value: '—', tone: 'muted' }); return; }
outputs.push({ icon: icon, label: tr(label), value: active ? text : '±0', tone: active ? 'ok' : 'muted' });
}
function addCost(icon, label, n) {
costs.push({ icon: icon, label: tr(label), value: n > 0 ? '−' + n : '±0', tone: 'cost' });
}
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
const runs = Math.max(0, Math.min(RUNS_PER_PROCESSOR, f.raw.waterPlantRuns - rank * RUNS_PER_PROCESSOR));
const g = runs * n;
addOut('i-water', 'Water', runs > 0 && g > 0, '+' + g);
if (running && runs <= 0) notes.push(tr('No water source or not enough ice: this building is not producing.'));
}
if (def.feeds === 'water') {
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
if (def.energyUse) addCost('i-energy', 'Energy', def.energyUse);
if (def.waterUse) addCost('i-water', 'Water', waterOk ? modeValue(def.waterUse, mode) : 0);
if (def.oxygenUse) addCost('i-oxygen', 'Oxygen', def.oxygenUse);
if (def.input && def.inputPer) {
const icePlanet = planetWater(getPlanet(state.planetId)) === 'ice';
if (!(def.id === 'waterPlant' && !icePlanet)) {
let runs = 1;
if (def.output === 'metal') runs = Math.max(0, Math.min(RUNS_PER_PROCESSOR, f.raw.smelterRuns - rank * RUNS_PER_PROCESSOR));
else if (def.output === 'chips') runs = Math.max(0, Math.min(RUNS_PER_PROCESSOR, f.raw.fabRuns - rank * RUNS_PER_PROCESSOR));
else if (def.id === 'waterPlant') runs = Math.max(0, Math.min(RUNS_PER_PROCESSOR, f.raw.waterPlantRuns - rank * RUNS_PER_PROCESSOR));
addCost(INPUT_ICONS[def.input] || 'i-ore', RESOURCE_NAMES[def.input], runs * modeValue(def.inputPer, mode));
}
}
const dueNow = maintenanceDue(state, b);
const maintMetal = MAINTENANCE.cost.metal;
if (!ruin) {
costs.push({
icon: 'i-metal', label: tr('Maintenance'),
value: dueNow ? tr('{n} · due this round', { n: '−' + maintMetal }) : tr('{n} every 2 rounds', { n: '−' + maintMetal }),
tone: 'cost',
});
}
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
const VIEW_W = 960;
const VIEW_H = 720;
const MAP_COLS = 22;
const MAP_ROWS = 18;
const CELL = 60;
const W = MAP_COLS * CELL;
const H = MAP_ROWS * CELL;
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
const AMBIENT_TYPES = ['wind', 'home', 'mine', 'siliconMine', 'iceDrill', 'wellPump', 'pondPump'];
function prefersReducedMotion() {
return Boolean(typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}
function windowLight(now, seed, offset, period) {
const t = (now / 1000 + ((seed || 0) * 1.7) + offset) / period;
const wave = 0.5 + 0.5 * Math.sin(t * TAU);
if (wave <= 0.3) return 0;
if (wave >= 0.62) return 1;
const u = (wave - 0.3) / 0.32;
return u * u * (3 - 2 * u);
}
function glowPulse(now, seed, period, width) {
const t = (((now / 1000 + ((seed || 0) * 1.37)) % period) + period) % period;
const start = period - width;
if (t < start) return 0;
return Math.sin(((t - start) / width) * Math.PI);
}
function mixColor(a, b, t) {
return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * t) + ', ' + Math.round(a[1] + (b[1] - a[1]) * t) + ', ' + Math.round(a[2] + (b[2] - a[2]) * t) + ')';
}
const PALETTE = {
basalt: { top: [61, 69, 89], bottom: [36, 42, 57], light: [128, 140, 165], dark: [16, 20, 31] },
regolith: { top: [107, 92, 89], bottom: [69, 61, 65], light: [164, 142, 130], dark: [39, 34, 40] },
sand: { top: [164, 114, 84], bottom: [108, 74, 59], light: [214, 162, 122], dark: [72, 48, 42] },
crater: { top: [92, 98, 114], bottom: [58, 64, 80], light: [158, 162, 176], dark: [26, 30, 44] },
};
const GREEN_PALETTE = {
basalt: { top: [62, 84, 70], bottom: [36, 54, 46], light: [132, 166, 132], dark: [16, 28, 24] },
regolith: { top: [88, 126, 66], bottom: [52, 82, 46], light: [158, 194, 112], dark: [28, 48, 30] },
sand: { top: [170, 150, 96], bottom: [112, 96, 62], light: [220, 204, 140], dark: [74, 62, 42] },
crater: { top: [86, 96, 86], bottom: [52, 62, 56], light: [154, 168, 152], dark: [22, 30, 28] },
};
const VOLCANO_PALETTE = {
basalt: { top: [64, 50, 56], bottom: [34, 26, 32], light: [134, 104, 104], dark: [16, 10, 14] },
regolith: { top: [98, 70, 66], bottom: [58, 42, 44], light: [158, 118, 104], dark: [34, 22, 26] },
sand: { top: [148, 92, 70], bottom: [92, 58, 50], light: [208, 142, 106], dark: [60, 34, 32] },
crater: { top: [86, 66, 70], bottom: [48, 38, 44], light: [148, 124, 124], dark: [22, 16, 22] },
};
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
ctx.fillStyle = 'rgba(0, 0, 0, 0.24)';
ctx.beginPath();
ctx.ellipse(cx + 2.5, cy + 3.5, rx + 4, ry + 4, 0, 0, TAU);
ctx.fill();
const rim = ctx.createLinearGradient(cx - rx, cy - ry, cx + rx, cy + ry);
rim.addColorStop(0, 'rgba(214, 217, 227, 0.62)');
rim.addColorStop(0.42, 'rgba(136, 142, 158, 0.4)');
rim.addColorStop(1, 'rgba(22, 27, 41, 0.66)');
ctx.fillStyle = rim;
ctx.beginPath();
ctx.ellipse(cx, cy, rx + 2.6, ry + 2.6, 0, 0, TAU);
ctx.fill();
const bowl = ctx.createRadialGradient(cx + rx * 0.24, cy + ry * 0.3, rx * 0.08, cx, cy, rx);
bowl.addColorStop(0, '#1b2131');
bowl.addColorStop(0.55, '#3d4558');
bowl.addColorStop(1, '#7b8192');
ctx.fillStyle = bowl;
ctx.beginPath();
ctx.ellipse(cx, cy, rx * 0.85, ry * 0.85, 0, 0, TAU);
ctx.fill();
ctx.strokeStyle = 'rgba(6, 10, 18, 0.46)';
ctx.lineWidth = 2;
ctx.beginPath();
ctx.ellipse(cx, cy, rx * 0.8, ry * 0.8, 0, Math.PI * 0.92, Math.PI * 1.72);
ctx.stroke();
ctx.strokeStyle = 'rgba(232, 234, 242, 0.34)';
ctx.lineWidth = 1.4;
ctx.beginPath();
ctx.ellipse(cx, cy, rx + 1.8, ry + 1.8, 0, -0.12, Math.PI * 0.58);
ctx.stroke();
if (rng() < 0.65) {
ctx.fillStyle = 'rgba(136, 142, 156, 0.48)';
ctx.beginPath();
ctx.ellipse(cx - rx * 0.05, cy - ry * 0.04, rx * 0.12, ry * 0.1, 0, 0, TAU);
ctx.fill();
}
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
ctx.strokeStyle = 'rgba(60, 110, 70, 0.75)';
ctx.lineWidth = 1.4;
const rx = px + (rng() < 0.5 ? 7 : CELL - 8);
ctx.beginPath();
ctx.moveTo(rx, py + CELL - 6); ctx.lineTo(rx - 2, py + CELL - 17);
ctx.moveTo(rx + 3, py + CELL - 6); ctx.lineTo(rx + 4, py + CELL - 15);
ctx.stroke();
} else if (tile.kind === 'sand') {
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
ctx.fillStyle = 'rgba(255, 255, 255, 0.022)';
ctx.fillRect(px, py, CELL, 1);
ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
ctx.fillRect(px, py + CELL - 1, CELL, 1);
}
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
function shadow(ctx, cx, cy, rx, ry, alpha) {
ctx.fillStyle = 'rgba(0, 0, 0, ' + (alpha === undefined ? 0.36 : alpha) + ')';
ctx.beginPath();
ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU);
ctx.fill();
}
function drawHome(ctx, cx, cy, anim) {
const th = activeTheme || THEMES.kepler;
shadow(ctx, cx, cy + 21, 26, 7, 0.4);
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
ctx.strokeStyle = 'rgba(180, 196, 218, 0.65)';
ctx.lineWidth = 1.4;
ctx.beginPath();
ctx.moveTo(side < 0 ? x + 13 : x, y + 7);
ctx.lineTo(side < 0 ? cx - 14 : cx + 14, y + 7);
ctx.stroke();
}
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
ctx.strokeStyle = 'rgba(255, 244, 220, 0.5)';
ctx.lineWidth = 1.2;
ctx.beginPath();
ctx.moveTo(cx - 12, cy + 2);
ctx.bezierCurveTo(cx - 12, cy - 11, cx - 6, cy - 16, cx - 1, cy - 17);
ctx.stroke();
ctx.restore();
ctx.strokeStyle = 'rgba(30, 22, 16, 0.7)';
ctx.lineWidth = 1.2;
ctx.beginPath();
ctx.moveTo(cx - 16, cy + 17);
ctx.lineTo(cx - 16, cy + 3);
ctx.bezierCurveTo(cx - 16, cy - 13, cx - 8, cy - 20, cx, cy - 20);
ctx.bezierCurveTo(cx + 8, cy - 20, cx + 16, cy - 13, cx + 16, cy + 3);
ctx.lineTo(cx + 16, cy + 17);
ctx.stroke();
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
ctx.fillStyle = '#1c2a3d';
rr(ctx, cx - 5, cy + 10, 10, 8, 3.5);
ctx.fill();
ctx.fillStyle = 'rgba(255, 196, 104, 0.9)';
rr(ctx, cx - 1.2, cy + 11.5, 2.4, 6, 1.2);
ctx.fill();
ctx.fillStyle = th.rim;
rr(ctx, cx - 19, cy + 15.5, 38, 5.5, 2.7);
ctx.fill();
ctx.fillStyle = hexToRgba(th.accent, 0.28);
rr(ctx, cx - 17, cy + 16, 34, 1.4, 0.7);
ctx.fill();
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
ctx.strokeStyle = '#7fdff7';
ctx.lineWidth = 2.2;
ctx.lineCap = 'round';
ctx.beginPath();
ctx.moveTo(cx + 11, cy - 9);
ctx.quadraticCurveTo(cx + 22, cy - 9, cx + 22, cy - 17);
ctx.stroke();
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
ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
rr(ctx, cx - 11.5, cy - 13, 4.5, 13, 2.2);
ctx.fill();
ctx.fillStyle = 'rgba(6, 28, 43, 0.32)';
rr(ctx, cx - 14.5, cy + 7, 29, 4, 1.5);
ctx.fill();
ctx.save();
ctx.font = '800 13px ' + FONT;
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.fillStyle = 'rgba(4, 26, 40, 0.5)';
ctx.fillText('O₂', cx + 0.8, cy - 1.6);
ctx.fillStyle = '#f4fdff';
ctx.fillText('O₂', cx, cy - 2.4);
ctx.restore();
ctx.fillStyle = '#8cb3c6';
rr(ctx, cx - 4, cy - 22.5, 8, 6.5, 2);
ctx.fill();
ctx.fillStyle = '#d5eef8';
rr(ctx, cx - 6, cy - 24.5, 12, 3.2, 1.6);
ctx.fill();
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
ctx.fillStyle = 'rgba(150, 240, 205, 0.16)';
ctx.beginPath();
ctx.moveTo(cx - 20, cy + 8);
ctx.lineTo(cx - 7, cy - 16);
ctx.lineTo(cx + 1, cy - 16);
ctx.lineTo(cx - 12, cy + 8);
ctx.closePath();
ctx.fill();
ctx.restore();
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
ctx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
ctx.lineWidth = 1.8;
ctx.lineCap = 'round';
ctx.beginPath();
ctx.moveTo(cx - 13, cy - 6);
ctx.lineTo(cx - 8, cy - 12.5);
ctx.stroke();
ctx.fillStyle = '#1b2b25';
rr(ctx, cx - 23, cy + 8.5, 46, 10, 3);
ctx.fill();
ctx.fillStyle = 'rgba(150, 215, 170, 0.35)';
rr(ctx, cx - 21, cy + 9.5, 42, 1.5, 0.7);
ctx.fill();
ctx.fillStyle = '#d8efe1';
rr(ctx, cx - 4.5, cy - 25, 9, 4.2, 2);
ctx.fill();
ctx.save();
ctx.shadowColor = '#8de28d';
ctx.shadowBlur = 6;
ctx.fillStyle = '#9ff0a2';
ctx.beginPath();
ctx.arc(cx - 18, cy + 13.5, 1.5, 0, TAU);
ctx.fill();
ctx.restore();
}
const ROCKET_REST_Y = -9;
function drawPad(ctx, cx, cy) {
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
ctx.save();
ctx.translate(cx, cy + ROCKET_REST_Y);
drawRocket(ctx);
ctx.restore();
ctx.save();
ctx.shadowColor = th.glow;
ctx.shadowBlur = 6 + pulse * 6;
ctx.fillStyle = hexToRgba(th.glow, 0.7 + pulse * 0.3);
ctx.beginPath();
ctx.arc(cx, cy + ROCKET_REST_Y - 37.5, 2.2, 0, TAU);
ctx.fill();
ctx.restore();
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
ctx.fillStyle = '#0f1420';
rr(ctx, cx - 10, cy - 1, 20, 18, 7); ctx.fill();
ctx.strokeStyle = '#c99256'; ctx.lineWidth = 3; ctx.lineCap = 'round';
ctx.beginPath(); ctx.moveTo(cx - 12, cy + 16); ctx.lineTo(cx - 12, cy - 1); ctx.lineTo(cx - 6, cy - 7); ctx.moveTo(cx + 12, cy + 16); ctx.lineTo(cx + 12, cy - 1); ctx.lineTo(cx + 6, cy - 7); ctx.stroke();
ctx.fillStyle = 'rgba(255, 190, 100, 0.85)';
ctx.beginPath(); ctx.arc(cx, cy + 7, 2.2, 0, TAU); ctx.fill();
const ores = [[-20, cy + 12, 2.8], [-17, cy + 7, 1.8], [20, cy + 12, 2.4], [17, cy + 15, 1.6]];
ctx.fillStyle = '#f2b56b';
for (let i = 0; i < ores.length; i += 1) { ctx.beginPath(); ctx.arc(ores[i][0], ores[i][1], ores[i][2], 0, TAU); ctx.fill(); }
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
function crystal(x, y, s, col) {
ctx.save(); ctx.translate(x, y); ctx.fillStyle = col; ctx.strokeStyle = 'rgba(235, 245, 255, 0.8)'; ctx.lineWidth = 0.9;
ctx.beginPath(); ctx.moveTo(0, -s * 1.7); ctx.lineTo(s, -s * 0.2); ctx.lineTo(s * 0.55, s); ctx.lineTo(-s * 0.55, s); ctx.lineTo(-s, -s * 0.2); ctx.closePath(); ctx.fill(); ctx.stroke();
ctx.fillStyle = 'rgba(255, 255, 255, 0.35)'; ctx.beginPath(); ctx.moveTo(0, -s * 1.7); ctx.lineTo(s * 0.25, -s * 0.1); ctx.lineTo(0, s * 0.6); ctx.lineTo(-s * 0.3, -s * 0.1); ctx.closePath(); ctx.fill();
ctx.restore();
}
crystal(cx + 9, cy - 16, 5, '#c8d8ff'); crystal(cx + 17, cy - 10, 3.8, '#9fb5ff'); crystal(cx - 4, cy - 15, 4.2, '#e0ecff'); crystal(cx - 16, cy - 3, 3.6, '#b8c9f5');
ctx.fillStyle = 'rgba(100, 230, 255, 0.9)'; ctx.beginPath(); ctx.arc(cx + 19, cy + 9, 1.8, 0, TAU); ctx.fill();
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
ctx.strokeStyle = '#dfeaf5'; ctx.lineWidth = 2; ctx.lineCap = 'round';
ctx.beginPath(); ctx.moveTo(cx - 13, cy + 16); ctx.lineTo(cx, cy - 21); ctx.lineTo(cx + 13, cy + 16); ctx.stroke();
ctx.strokeStyle = 'rgba(190, 225, 250, 0.75)'; ctx.lineWidth = 1.3;
ctx.beginPath(); ctx.moveTo(cx - 8, cy + 3); ctx.lineTo(cx + 8, cy + 3); ctx.moveTo(cx - 4, cy - 7); ctx.lineTo(cx + 4, cy - 7); ctx.moveTo(cx - 11, cy + 9); ctx.lineTo(cx + 11, cy - 3); ctx.moveTo(cx + 11, cy + 9); ctx.lineTo(cx - 11, cy - 3); ctx.stroke();
ctx.strokeStyle = '#63c7ff'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(cx, cy - 21); ctx.lineTo(cx, cy + 9); ctx.stroke();
ctx.fillStyle = '#bfefff'; ctx.beginPath(); ctx.moveTo(cx - 4, cy + 8); ctx.lineTo(cx + 4, cy + 8); ctx.lineTo(cx, cy + 18); ctx.closePath(); ctx.fill();
ctx.fillStyle = '#4e7fa0'; rr(ctx, cx - 18, cy + 14, 36, 6, 3); ctx.fill();
ctx.fillStyle = 'rgba(178, 236, 255, 0.9)'; rr(ctx, cx - 25, cy + 6, 9, 9, 2); ctx.fill(); rr(ctx, cx + 16, cy + 7, 9, 8, 2); ctx.fill(); rr(ctx, cx - 22, cy + 12, 12, 6, 2); ctx.fill();
ctx.fillStyle = 'rgba(255, 255, 255, 0.65)'; rr(ctx, cx - 23, cy + 7, 5, 2, 1); ctx.fill(); rr(ctx, cx + 18, cy + 8, 5, 2, 1); ctx.fill();
ctx.save(); ctx.shadowColor = '#7fe0ff'; ctx.shadowBlur = 6; ctx.fillStyle = '#aeeeff'; ctx.beginPath(); ctx.arc(cx, cy - 21, 2, 0, TAU); ctx.fill(); ctx.restore();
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
ctx.fillStyle = '#4b4f5e'; rr(ctx, cx - 12, cy - 23, 9, 20, 2); ctx.fill();
ctx.fillStyle = '#767d90'; rr(ctx, cx - 13.5, cy - 24, 12, 3.5, 1.5); ctx.fill();
const g = ctx.createLinearGradient(cx - 18, cy - 4, cx + 18, cy + 18);
g.addColorStop(0, '#8a5a4b'); g.addColorStop(1, '#3a2b31');
ctx.fillStyle = g; rr(ctx, cx - 18, cy - 5, 36, 22, 5); ctx.fill();
ctx.strokeStyle = 'rgba(24, 16, 20, 0.7)'; ctx.lineWidth = 1.2; rr(ctx, cx - 18, cy - 5, 36, 22, 5); ctx.stroke();
ctx.strokeStyle = 'rgba(255, 190, 140, 0.2)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx - 17, cy + 3); ctx.lineTo(cx + 17, cy + 3); ctx.moveTo(cx - 17, cy + 9); ctx.lineTo(cx + 17, cy + 9); ctx.stroke();
ctx.save(); ctx.shadowColor = '#ff8a3d'; ctx.shadowBlur = 12;
const fg = ctx.createLinearGradient(cx - 8, cy + 3, cx + 8, cy + 12); fg.addColorStop(0, '#ffe17a'); fg.addColorStop(1, '#ff6b2c');
ctx.fillStyle = fg; rr(ctx, cx - 8, cy + 4, 16, 9, 3.5); ctx.fill(); ctx.restore();
ctx.fillStyle = 'rgba(40, 18, 10, 0.55)'; rr(ctx, cx - 8, cy + 4, 16, 2.2, 1.1); ctx.fill();
ctx.fillStyle = 'rgba(255, 190, 110, 0.85)'; ctx.beginPath(); ctx.arc(cx - 7.5, cy - 27, 1.7, 0, TAU); ctx.fill();
ctx.fillStyle = 'rgba(190, 196, 210, 0.35)'; ctx.beginPath(); ctx.arc(cx - 9, cy - 31, 3, 0, TAU); ctx.arc(cx - 2, cy - 34, 4, 0, TAU); ctx.fill();
ctx.fillStyle = '#f2b56b'; rr(ctx, cx + 8, cy + 12, 12, 5, 1.5); ctx.fill(); ctx.fillStyle = '#ffd694'; rr(ctx, cx + 9, cy + 12, 8, 1.5, 0.7); ctx.fill();
}
function drawFab(ctx, cx, cy) {
shadow(ctx, cx, cy + 21, 26, 6, 0.38);
const g = ctx.createLinearGradient(cx - 22, cy - 8, cx + 22, cy + 18);
g.addColorStop(0, '#d7d5f5'); g.addColorStop(1, '#5b5f8a');
ctx.fillStyle = g; rr(ctx, cx - 22, cy - 8, 44, 26, 6); ctx.fill();
ctx.strokeStyle = 'rgba(28, 30, 58, 0.65)'; ctx.lineWidth = 1.2; rr(ctx, cx - 22, cy - 8, 44, 26, 6); ctx.stroke();
ctx.fillStyle = '#4a4e74'; rr(ctx, cx - 16, cy - 15, 14, 8, 2.5); ctx.fill();
ctx.fillStyle = '#9fa6d9'; rr(ctx, cx - 13, cy - 13, 8, 1.8, 0.9); ctx.fill();
ctx.fillStyle = '#c7b8ff'; ctx.beginPath(); ctx.arc(cx + 12, cy - 11, 3, 0, TAU); ctx.fill();
ctx.save();
ctx.shadowColor = '#a688ff'; ctx.shadowBlur = 9;
const wg = ctx.createRadialGradient(cx - 8, cy + 4, 1, cx - 6, cy + 8, 10); wg.addColorStop(0, '#f0e9ff'); wg.addColorStop(0.45, '#9a7cf0'); wg.addColorStop(1, '#3b2f7a');
ctx.fillStyle = wg; ctx.beginPath(); ctx.arc(cx - 6, cy + 7, 9, 0, TAU); ctx.fill(); ctx.restore();
ctx.strokeStyle = 'rgba(240, 236, 255, 0.7)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(cx - 6, cy + 7, 5.6, 0, TAU); ctx.moveTo(cx - 15, cy + 7); ctx.lineTo(cx + 3, cy + 7); ctx.moveTo(cx - 6, cy - 2); ctx.lineTo(cx - 6, cy + 16); ctx.stroke();
ctx.strokeStyle = '#8de28d'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
ctx.beginPath(); ctx.moveTo(cx + 7, cy + 5); ctx.lineTo(cx + 11, cy + 5); ctx.lineTo(cx + 14, cy + 2); ctx.lineTo(cx + 18, cy + 2); ctx.moveTo(cx + 7, cy + 11); ctx.lineTo(cx + 12, cy + 11); ctx.lineTo(cx + 15, cy + 14); ctx.lineTo(cx + 18, cy + 14); ctx.stroke();
ctx.fillStyle = '#b9ffcb'; ctx.beginPath(); ctx.arc(cx + 18, cy + 2, 1.6, 0, TAU); ctx.arc(cx + 18, cy + 14, 1.6, 0, TAU); ctx.fill();
}
function drawWaterPlant(ctx, cx, cy) {
shadow(ctx, cx, cy + 21, 26, 6, 0.4);
ctx.fillStyle = '#1c3447'; rr(ctx, cx - 24, cy + 13, 48, 8, 3); ctx.fill();
ctx.strokeStyle = '#6fb9e8'; ctx.lineWidth = 3; ctx.lineCap = 'round';
ctx.beginPath(); ctx.moveTo(cx - 15, cy + 2); ctx.lineTo(cx - 24, cy + 2); ctx.lineTo(cx - 24, cy - 8); ctx.stroke();
const g = ctx.createLinearGradient(cx - 15, cy - 17, cx + 15, cy + 15);
g.addColorStop(0, '#c3edff'); g.addColorStop(0.4, '#57aee0'); g.addColorStop(1, '#1c4a70');
ctx.fillStyle = g; rr(ctx, cx - 15, cy - 16, 30, 31, 10); ctx.fill();
ctx.strokeStyle = 'rgba(205, 240, 255, 0.75)'; ctx.lineWidth = 1.3; rr(ctx, cx - 15, cy - 16, 30, 31, 10); ctx.stroke();
ctx.fillStyle = 'rgba(255, 255, 255, 0.24)'; rr(ctx, cx - 11.5, cy - 12, 4.5, 13, 2.2); ctx.fill();
ctx.save(); ctx.shadowColor = '#8fe0ff'; ctx.shadowBlur = 7;
ctx.fillStyle = '#f1fbff'; ctx.beginPath(); ctx.moveTo(cx, cy - 9); ctx.bezierCurveTo(cx + 4, cy - 3, cx + 7, cy + 1, cx + 7, cy + 4); ctx.arc(cx, cy + 4, 7, 0, Math.PI); ctx.bezierCurveTo(cx - 7, cy + 1, cx - 4, cy - 3, cx, cy - 9); ctx.closePath(); ctx.fill(); ctx.restore();
ctx.fillStyle = 'rgba(50, 130, 180, 0.55)'; ctx.beginPath(); ctx.ellipse(cx - 2.4, cy + 5, 2.2, 2.8, 0.3, 0, TAU); ctx.fill();
ctx.fillStyle = '#9fe3ff'; ctx.beginPath(); ctx.arc(cx + 21, cy - 18, 2.4, 0, TAU); ctx.fill();
ctx.fillStyle = 'rgba(160, 230, 255, 0.7)'; ctx.beginPath(); ctx.arc(cx + 24, cy - 8, 1.5, 0, TAU); ctx.fill();
ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(cx - 18, cy + 17, 1.6, 0, TAU); ctx.fill();
}
function drawTreatment(ctx, cx, cy) {
shadow(ctx, cx, cy + 21, 27, 6, 0.4);
ctx.fillStyle = '#2b4854'; ctx.beginPath(); ctx.ellipse(cx, cy + 9, 25, 13, 0, 0, TAU); ctx.fill();
const wg = ctx.createRadialGradient(cx - 5, cy + 3, 2, cx, cy + 7, 22);
wg.addColorStop(0, '#b9f4e6'); wg.addColorStop(0.55, '#4bb7a0'); wg.addColorStop(1, '#1b5c5c');
ctx.fillStyle = wg; ctx.beginPath(); ctx.ellipse(cx, cy + 6, 21, 11, 0, 0, TAU); ctx.fill();
ctx.strokeStyle = 'rgba(200, 250, 240, 0.55)'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.ellipse(cx, cy + 6, 21, 11, 0, 0, TAU); ctx.stroke();
ctx.strokeStyle = 'rgba(235, 255, 250, 0.65)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(cx, cy + 6, 11, 5.5, 0, 0.3, Math.PI * 1.5); ctx.stroke();
ctx.fillStyle = 'rgba(235, 255, 250, 0.85)'; ctx.beginPath(); ctx.arc(cx + 2, cy + 6, 2.2, 0, TAU); ctx.fill();
ctx.strokeStyle = '#83b9c9'; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx + 21, cy + 5); ctx.lineTo(cx + 27, cy + 5); ctx.lineTo(cx + 27, cy - 7); ctx.stroke();
ctx.fillStyle = '#2f5361'; rr(ctx, cx - 22, cy + 15, 44, 6, 3); ctx.fill();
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
const g = ctx.createLinearGradient(cx - 22, cy - 10, cx + 22, cy + 17);
g.addColorStop(0, '#3f6b55'); g.addColorStop(1, '#1f3d33');
ctx.fillStyle = g; rr(ctx, cx - 22, cy - 10, 44, 27, 6); ctx.fill();
ctx.strokeStyle = 'rgba(12, 34, 26, 0.7)'; ctx.lineWidth = 1.2; rr(ctx, cx - 22, cy - 10, 44, 27, 6); ctx.stroke();
ctx.fillStyle = '#2c5a49'; rr(ctx, cx - 25, cy - 17, 50, 9, 4); ctx.fill();
ctx.fillStyle = '#9fe8b4'; rr(ctx, cx - 16, cy - 14.5, 32, 4, 2); ctx.fill();
ctx.fillStyle = '#183029'; rr(ctx, cx - 16, cy + 2, 13, 15, 3); ctx.fill(); rr(ctx, cx + 3, cy + 2, 13, 15, 3); ctx.fill();
ctx.fillStyle = 'rgba(141, 226, 141, 0.35)'; rr(ctx, cx - 14, cy + 4, 9, 4, 1.5); ctx.fill(); rr(ctx, cx + 5, cy + 4, 9, 4, 1.5); ctx.fill();
ctx.save(); ctx.strokeStyle = '#d9ffe6'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
ctx.beginPath(); ctx.arc(cx, cy - 25, 6.5, -2.5, -0.4); ctx.stroke();
ctx.beginPath(); ctx.moveTo(cx + 6.5, cy - 25); ctx.lineTo(cx + 6.5, cy - 29.5); ctx.lineTo(cx + 2.5, cy - 27.2); ctx.closePath(); ctx.fillStyle = '#d9ffe6'; ctx.fill();
ctx.beginPath(); ctx.arc(cx, cy - 25, 6.5, 0.64, 2.74); ctx.stroke();
ctx.beginPath(); ctx.moveTo(cx - 6.5, cy - 25); ctx.lineTo(cx - 6.5, cy - 20.5); ctx.lineTo(cx - 2.5, cy - 22.8); ctx.closePath(); ctx.fill();
ctx.restore();
ctx.save(); ctx.shadowColor = '#8de28d'; ctx.shadowBlur = 7; ctx.fillStyle = '#b9f7c6'; ctx.beginPath(); ctx.arc(cx + 19, cy + 14, 2.2, 0, TAU); ctx.fill(); ctx.restore();
}
function drawClinic(ctx, cx, cy) {
shadow(ctx, cx, cy + 21, 26, 6, 0.38);
const g = ctx.createLinearGradient(cx - 21, cy - 12, cx + 21, cy + 17);
g.addColorStop(0, '#f4fbf9'); g.addColorStop(0.6, '#c5e2dc'); g.addColorStop(1, '#7da9a5');
ctx.fillStyle = g; rr(ctx, cx - 21, cy - 10, 42, 27, 7); ctx.fill();
ctx.strokeStyle = 'rgba(24, 52, 52, 0.6)'; ctx.lineWidth = 1.2; rr(ctx, cx - 21, cy - 10, 42, 27, 7); ctx.stroke();
ctx.fillStyle = '#2f6f70'; rr(ctx, cx - 15, cy - 17, 30, 8, 3); ctx.fill();
ctx.fillStyle = '#b9fff0'; rr(ctx, cx - 9, cy - 15, 18, 4, 2); ctx.fill();
ctx.fillStyle = '#224852'; rr(ctx, cx - 16, cy + 4, 10, 13, 3); ctx.fill();
ctx.fillStyle = 'rgba(140, 230, 225, 0.7)'; rr(ctx, cx - 14, cy + 6, 6, 5, 1.5); ctx.fill();
ctx.save();
ctx.shadowColor = '#53e6c0'; ctx.shadowBlur = 10; ctx.fillStyle = '#1fb895';
rr(ctx, cx + 1, cy - 5, 7, 19, 2.4); ctx.fill(); rr(ctx, cx - 5, cy + 1, 19, 7, 2.4); ctx.fill();
ctx.restore();
ctx.fillStyle = 'rgba(255, 255, 255, 0.55)'; rr(ctx, cx + 2.6, cy - 3.4, 2.2, 7, 1); ctx.fill();
ctx.fillStyle = '#ff9f8a'; rr(ctx, cx + 12, cy + 11, 6, 6, 1.6); ctx.fill(); ctx.fillStyle = '#fff'; rr(ctx, cx + 13.4, cy + 9.6, 3.2, 2, 0.8); ctx.fill();
}
function drawLab(ctx, cx, cy) {
shadow(ctx, cx, cy + 21, 26, 6, 0.38);
const g = ctx.createLinearGradient(cx - 21, cy - 16, cx + 21, cy + 17);
g.addColorStop(0, '#efe9ff'); g.addColorStop(0.6, '#c4b6ee'); g.addColorStop(1, '#7d6bb0');
ctx.fillStyle = g; rr(ctx, cx - 21, cy - 6, 42, 23, 7); ctx.fill();
ctx.strokeStyle = 'rgba(34, 24, 60, 0.6)'; ctx.lineWidth = 1.2; rr(ctx, cx - 21, cy - 6, 42, 23, 7); ctx.stroke();
ctx.fillStyle = '#57458f'; ctx.beginPath(); ctx.arc(cx - 3, cy - 4, 15, Math.PI, 0); ctx.closePath(); ctx.fill();
ctx.fillStyle = 'rgba(180, 140, 255, 0.75)'; ctx.beginPath(); ctx.arc(cx - 3, cy - 4, 9.5, Math.PI, 0); ctx.closePath(); ctx.fill();
ctx.save(); ctx.translate(cx + 14, cy - 12); ctx.rotate(-0.6);
ctx.fillStyle = '#e8edf5'; rr(ctx, -3, -15, 6, 20, 3); ctx.fill();
ctx.fillStyle = '#ffb454'; rr(ctx, -4, -17, 8, 4, 1.5); ctx.fill();
ctx.fillStyle = '#3c2f66'; rr(ctx, -4, 2, 8, 4, 1.5); ctx.fill();
ctx.restore();
ctx.fillStyle = '#2d2350'; rr(ctx, cx - 18, cy + 4, 10, 13, 3); ctx.fill();
ctx.fillStyle = 'rgba(180, 140, 255, 0.8)'; rr(ctx, cx - 16, cy + 6, 6, 5, 1.5); ctx.fill();
ctx.save(); ctx.shadowColor = '#b48cff'; ctx.shadowBlur = 9; ctx.fillStyle = '#e0d2ff'; ctx.beginPath(); ctx.arc(cx + 18, cy + 15, 2.2, 0, TAU); ctx.fill(); ctx.restore();
}
function drawWellPump(ctx, cx, cy, anim) {
const th = activeTheme || THEMES.kepler;
shadow(ctx, cx, cy + 20, 25, 6, 0.4);
ctx.fillStyle = th.rim;
rr(ctx, cx - 22, cy + 12, 44, 9, 3.5);
ctx.fill();
ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
rr(ctx, cx - 20, cy + 13, 40, 1.6, 0.8);
ctx.fill();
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
function drawPondPump(ctx, cx, cy, anim) {
const th = activeTheme || THEMES.kepler;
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
ctx.fillStyle = '#14324a';
rr(ctx, cx - 22, cy + 8, 44, 9, 4);
ctx.fill();
ctx.fillStyle = 'rgba(150, 220, 240, 0.3)';
rr(ctx, cx - 20, cy + 9, 40, 1.6, 0.8);
ctx.fill();
ctx.strokeStyle = th.accent;
ctx.lineWidth = 3.4;
ctx.lineCap = 'round';
ctx.beginPath();
ctx.moveTo(cx - 14, cy + 10);
ctx.lineTo(cx - 14, cy + 17);
ctx.stroke();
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
ctx.fillStyle = th.accentDark;
rr(ctx, cx - 18, cy - 16, 36, 7, 3);
ctx.fill();
ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
rr(ctx, cx - 15, cy - 15, 30, 1.6, 0.8);
ctx.fill();
ctx.strokeStyle = th.accent;
ctx.lineWidth = 3.2;
ctx.lineCap = 'round';
ctx.beginPath();
ctx.moveTo(cx + 15, cy - 1);
ctx.lineTo(cx + 24, cy - 1);
ctx.lineTo(cx + 24, cy + 6);
ctx.stroke();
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
ctx.fillStyle = 'rgba(255, 196, 130, 0.22)';
ctx.beginPath();
ctx.ellipse(cx - 15, cy + 19.5, 9, 2.8, 0.05, 0, TAU);
ctx.fill();
ctx.beginPath();
ctx.ellipse(cx + 16, cy + 19.8, 7, 2.4, -0.05, 0, TAU);
ctx.fill();
}
}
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
ctx.strokeStyle = color;
ctx.lineWidth = 2;
rr(ctx, other.base.x * CELL + 4, other.base.y * CELL + 4, CELL - 8, CELL - 8, 8);
ctx.stroke();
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
function drawFenceNetwork(ctx, state, connectList) {
const list = (state.networks && state.networks.fence) || [];
if (!list.length) return;
const key = function (x, y) { return x + ',' + y; };
const own = new Set();
const full = connectList || list;
for (let i = 0; i < full.length; i += 1) own.add(key(full[i].x, full[i].y));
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
strokeSegs('rgba(8, 8, 12, 0.42)', 10);
strokeSegs('#7c5429', 6.8);
strokeSegs('#d59a52', 3.4);
strokeSegs('rgba(255, 224, 170, 0.6)', 1.1);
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
function drawFenceOnBuildings(ctx, state) {
const all = (state.networks && state.networks.fence) || [];
if (!all.length || !state.buildings.length) return;
const bset = new Set();
for (let i = 0; i < state.buildings.length; i += 1) bset.add(state.buildings[i].x + ',' + state.buildings[i].y);
const onB = all.filter(function (t) { return bset.has(t.x + ',' + t.y); });
if (!onB.length) return;
drawFenceNetwork(ctx, { buildings: state.buildings, networks: { fence: onB } }, all);
}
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
ctx.save();
ctx.strokeStyle = selected.connected ? '#fff3cf' : '#ffc2c2';
ctx.lineWidth = 2.4;
ctx.shadowColor = accent;
ctx.shadowBlur = 12;
rr(ctx, px + 3, py + 3, CELL - 6, CELL - 6, 10);
ctx.stroke();
ctx.restore();
for (let d = 0; selected.connected && d < SIDES.length; d += 1) {
const nx = selected.x + SIDES[d][0], ny = selected.y + SIDES[d][1];
if (!tileSet.has(key(nx, ny))) continue;
const mx = cx + SIDES[d][0] * CELL * 0.5, my = cy + SIDES[d][1] * CELL * 0.5;
ctx.save();
ctx.lineCap = 'round';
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
function drawRuin(ctx, type, cx, cy) {
ctx.save();
ctx.globalAlpha = 0.45;
try { ctx.filter = 'grayscale(0.9) brightness(0.62)'; } catch (e) {   }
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
function drawRocket(ctx) {
ctx.fillStyle = '#c9d3e6';
ctx.beginPath(); ctx.moveTo(-14, 6); ctx.lineTo(-28, 27); ctx.lineTo(-14, 21); ctx.closePath(); ctx.fill();
ctx.beginPath(); ctx.moveTo(14, 6); ctx.lineTo(28, 27); ctx.lineTo(14, 21); ctx.closePath(); ctx.fill();
ctx.strokeStyle = 'rgba(22, 32, 52, 0.55)'; ctx.lineWidth = 1.4;
ctx.beginPath(); ctx.moveTo(-14, 6); ctx.lineTo(-28, 27); ctx.lineTo(-14, 21); ctx.stroke();
ctx.beginPath(); ctx.moveTo(14, 6); ctx.lineTo(28, 27); ctx.lineTo(14, 21); ctx.stroke();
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
ctx.fillStyle = '#ff9f4a';
ctx.beginPath(); ctx.moveTo(0, -37); ctx.bezierCurveTo(9, -29, 12.5, -20, 13.5, -13); ctx.lineTo(-13.5, -13); ctx.bezierCurveTo(-12.5, -20, -9, -29, 0, -37); ctx.closePath(); ctx.fill();
ctx.fillStyle = 'rgba(42, 60, 96, 0.6)'; ctx.fillRect(-17, 14, 34, 5);
ctx.fillStyle = '#1d2b45'; ctx.beginPath(); ctx.arc(0, -2, 8.6, 0, TAU); ctx.fill();
const glass = ctx.createRadialGradient(-2.6, -4.8, 1, 0, -2, 8.4);
glass.addColorStop(0, '#e2f7ff'); glass.addColorStop(0.55, '#6fc3f2'); glass.addColorStop(1, '#2b6fa8');
ctx.fillStyle = glass; ctx.beginPath(); ctx.arc(0, -2, 6.2, 0, TAU); ctx.fill();
ctx.fillStyle = '#7d8aa5';
ctx.beginPath(); ctx.moveTo(-12, 24); ctx.lineTo(12, 24); ctx.lineTo(9, 31.5); ctx.lineTo(-9, 31.5); ctx.closePath(); ctx.fill();
}
function drawLanding(ctx, landing, now) {
const t = clamp((now - landing.start) / LANDING_MS, 0, 1);
const cx = landing.x * CELL + CELL / 2;
const cy = landing.y * CELL + CELL / 2;
const drop = 0.7;
const p = clamp(t / drop, 0, 1);
const ease = 1 - Math.pow(1 - p, 3);
const startY = -170;
const restY = cy + ROCKET_REST_Y;
const ry = startY + (restY - startY) * ease;
const q = clamp((t - drop) / (1 - drop), 0, 1);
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
const DAY_MS = 180000;
const WEATHER_MS = 45000;
function environmentFor(state, now) {
const seed = state && typeof state.seed === 'number' ? state.seed : 0;
const offset = (seed % 997) * 131;
const time = (((now + offset) % DAY_MS) + DAY_MS) % DAY_MS;
const dayPhase = time / DAY_MS;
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
const ROVER_CYCLE_MS = 56000;
const ROVER_TRIP_MS = 22000;
const ROVER_DWELL_MS = 1100;
const ROVER_CACHE = { key: '', plan: null };
function roverCellKey(x, y) { return x + ',' + y; }
function roverInBounds(x, y) { return x >= 0 && y >= 0 && x < MAP_COLS && y < MAP_ROWS; }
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
let zoom = 1;
let panX = HOME_PAN_X;
let panY = HOME_PAN_Y;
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
ctx.setTransform(dpr * zoom, 0, 0, dpr * zoom, -panX * dpr * zoom, -panY * dpr * zoom);
ctx.drawImage(terrainLayer, 0, 0, W, H);
const world = view ? view.world : null;
const others = world && Array.isArray(world.others) ? world.others : [];
for (let oi = 0; oi < others.length; oi += 1) {
const other = others[oi];
const pseudo = { base: other.base, buildings: other.buildings || [], networks: { link: other.links || [], fence: other.fences || [] } };
if (!pseudo.base) continue;
drawNetworks(ctx, pseudo);
drawFenceNetwork(ctx, pseudo);
}
drawNetworks(ctx, state);
drawFenceNetwork(ctx, state);
for (let oi = 0; oi < others.length; oi += 1) drawForeignColony(ctx, others[oi], now);
const bx = state.base.x * CELL + CELL / 2;
const by = state.base.y * CELL + CELL / 2;
const landingView = view ? view.landing : null;
const landingRunning = Boolean(landingView && (now - landingView.start) < LANDING_MS);
if (landingRunning) {
drawPad(ctx, bx, by);
} else {
drawBase(ctx, bx, by, now);
}
const buildings = state.buildings.slice().sort(function (a, b) {
return a.y - b.y || a.x - b.x;
});
let animating = false;
let ambient = false;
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
drawFenceOnBuildings(ctx, state);
const rover = reducedMotion ? null : roverExcursion(state, logic, now);
if (rover) {
drawRover(ctx, rover);
ambient = true;
}
drawEnvironment(ctx, env, now);
if (!reducedMotion && (env.weather !== 'clear' || env.night > 0.02)) ambient = true;
if (selected) drawSelection(ctx, state, selected);
if (hover) drawHover(ctx, hover, selectedTool, hoverValid);
const landing = view ? view.landing : null;
if (landing && !reducedMotion) {
const lt = clamp((now - landing.start) / LANDING_MS, 0, 1);
if (lt < 1) {
drawLanding(ctx, landing, now);
animating = true;
}
}
if (drawParticles(now)) animating = true;
const ambientOn = ambient && !reducedMotion;
ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
ctx.globalAlpha = 1;
return { fast: animating, ambient: ambientOn, env: env };
}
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
function panByScreen(dx, dy) {
panX -= (Number(dx) || 0) / zoom;
panY -= (Number(dy) || 0) / zoom;
clampPan();
}
function panByTiles(dx, dy) {
panX += (Number(dx) || 0) * CELL;
panY += (Number(dy) || 0) * CELL;
clampPan();
}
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
let cursor = null;
let pointerFocus = false;
const activePointers = new Map();
let drag = null;
let pinch = null;
const DRAG_THRESHOLD = 6;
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
function clearTouchTimer() { if (touchClearTimer) { window.clearTimeout(touchClearTimer); touchClearTimer = 0; } }
function scheduleTouchClear() {
clearTouchTimer();
touchClearTimer = window.setTimeout(function () { touchClearTimer = 0; if (!cursor) clearHover(); }, 220);
}
function touchMetrics() {
const pair = [];
activePointers.forEach(function (p) { pair.push(p); });
const dx = pair[0].x - pair[1].x, dy = pair[0].y - pair[1].y;
return { dist: Math.max(1, Math.hypot(dx, dy)), midX: (pair[0].x + pair[1].x) / 2, midY: (pair[0].y + pair[1].y) / 2 };
}
function updatePinch() {
if (activePointers.size < 2) return;
const m = touchMetrics();
if (!pinch) {
pinch = { startDist: m.dist, lastMidX: m.midX, lastMidY: m.midY, startZoom: options.getZoom ? options.getZoom() : 1 };
return;
}
if (options.onPan) options.onPan(m.midX - pinch.lastMidX, m.midY - pinch.lastMidY);
if (options.onZoomTo) options.onZoomTo(pinch.startZoom * (m.dist / pinch.startDist), m.midX, m.midY);
pinch.lastMidX = m.midX;
pinch.lastMidY = m.midY;
}
function onPointerMove(e) {
if (e.pointerType === 'touch' && activePointers.has(e.pointerId)) {
activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
if (activePointers.size >= 2) { updatePinch(); return; }
}
if (drag) {
if (!drag.moved && Math.abs(e.clientX - drag.startX) < DRAG_THRESHOLD && Math.abs(e.clientY - drag.startY) < DRAG_THRESHOLD) {
if (e.pointerType !== 'touch') updateHover(e.clientX, e.clientY);
return;
}
const dx = e.clientX - drag.lastX, dy = e.clientY - drag.lastY;
if (!drag.moved) { drag.moved = true; clearHover(); }
drag.lastX = e.clientX;
drag.lastY = e.clientY;
if (options.onPan) options.onPan(dx, dy);
if (e.pointerType !== 'touch') updateHover(e.clientX, e.clientY);
return;
}
if (e.pointerType !== 'touch') updateHover(e.clientX, e.clientY);
}
function capturePointer(pointerId) {
if (!canvas.setPointerCapture || pointerId === undefined) return;
try { canvas.setPointerCapture(pointerId); } catch (error) {   }
}
function releasePointer(pointerId) {
if (!canvas.releasePointerCapture || pointerId === undefined) return;
try { canvas.releasePointerCapture(pointerId); } catch (error) {   }
}
function onPointerDown(e) {
if (e.pointerType === 'touch') {
activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
if (activePointers.size >= 2) {
drag = null;
pinch = null;
clearHover();
updatePinch();
if (e.cancelable) e.preventDefault();
return;
}
} else if (e.button !== undefined && e.button !== 0) {
if (options.onPan) {
drag = { id: e.pointerId, startX: e.clientX, startY: e.clientY, lastX: e.clientX, lastY: e.clientY, moved: true, button: e.button };
capturePointer(e.pointerId);
if (e.cancelable) e.preventDefault();
}
return;
}
pointerFocus = true;
window.setTimeout(function () { pointerFocus = false; }, 0);
drag = { id: e.pointerId, startX: e.clientX, startY: e.clientY, lastX: e.clientX, lastY: e.clientY, moved: false, button: 0 };
capturePointer(e.pointerId);
const tile = options.toTile(e.clientX, e.clientY);
if (!tile) return;
if (cursor) { cursor.x = tile.x; cursor.y = tile.y; }
if (e.pointerType === 'touch') { clearTouchTimer(); lastHover = tile; options.onHoverChange(tile); }
else updateHover(e.clientX, e.clientY);
if (e.pointerType === 'touch' && e.cancelable) e.preventDefault();
}
function onPointerUp(e) {
if (e.pointerType === 'touch') activePointers.delete(e.pointerId);
if (activePointers.size < 2) pinch = null;
const d = drag;
if (!d || (e.pointerId !== undefined && d.id !== e.pointerId)) {
if (e.pointerType === 'touch') scheduleTouchClear();
return;
}
drag = null;
releasePointer(e.pointerId);
if (!d.moved && d.button === 0) {
const tile = options.toTile(e.clientX, e.clientY);
if (tile) {
if (cursor) { cursor.x = tile.x; cursor.y = tile.y; }
if (e.pointerType === 'touch') { clearTouchTimer(); lastHover = tile; options.onHoverChange(tile); }
else updateHover(e.clientX, e.clientY);
if (interactive()) options.onTileClick(tile);
}
}
if (e.pointerType === 'touch') scheduleTouchClear();
}
function onPointerCancel(e) {
if (e.pointerType === 'touch') { activePointers.delete(e.pointerId); clearTouchTimer(); }
if (drag && (e.pointerId === undefined || drag.id === e.pointerId)) drag = null;
if (activePointers.size < 2) pinch = null;
clearHover();
}
function onPointerLeave(e) {
if (e.pointerType !== 'touch' && !cursor && !drag) clearHover();
}
function onWheel(e) {
if (!options.onZoomBy) return;
if (e.cancelable) e.preventDefault();
const unit = e.deltaMode === 1 ? 0.045 : 0.0015;
const factor = Math.exp(-e.deltaY * unit);
options.onZoomBy(factor, e.clientX, e.clientY);
}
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
if ((e.key === '+' || e.key === '=') && options.onZoomBy) {
e.preventDefault();
options.onZoomBy(1.25);
return;
}
if ((e.key === '-' || e.key === '_') && options.onZoomBy) {
e.preventDefault();
options.onZoomBy(0.8);
return;
}
if (e.key === '0' && options.onZoomReset) {
e.preventDefault();
options.onZoomReset();
return;
}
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
canvas.addEventListener('wheel', onWheel, { passive: false });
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
canvas.removeEventListener('wheel', onWheel);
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
(function (root, factory) {
'use strict';
const api = factory(root);
if (typeof module === 'object' && module.exports) module.exports = api;
else { root.Exo = root.Exo || {}; root.Exo.profile = api; }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
'use strict';
const KEY_USERS = 'exo.users.v1';
const KEY_SESSION = 'exo.session.v1';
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
} catch (error) {   }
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
} catch (error) {   }
}
function cleanText(value, max) {
return String(value === undefined || value === null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, max);
}
const LANGUAGES = ['en', 'de', 'fr', 'es', 'tr', 'ar', 'ru', 'zh', 'ja', 'eo', 'tlh', 'it', 'uk', 'el', 'la', 'sw', 'hi', 'ha', 'am', 'pt', 'tpi', 'fj', 'sm', 'mi', 'id', 'bn', 'he', 'sv', 'fi', 'pl', 'da', 'nl', 'et', 'lv', 'lt', 'mt', 'sk', 'sl', 'cs', 'hu', 'bg', 'ga', 'ro', 'hr'];
function cleanUsername(value) {
const clean = cleanText(value, 64);
return typeof clean.normalize === 'function' ? clean.normalize('NFC') : clean;
}
let USERNAME_RE;
try { USERNAME_RE = new RegExp('^[\\p{L}\\p{M}\\p{N}._-]+$', 'u'); }
catch (error) { USERNAME_RE = /^[A-Za-z0-9ÄÖÜäöüß._-]+$/; }
function isValidUsername(name) {
const clean = cleanUsername(name);
const length = Array.from(clean).length;
return length >= 3 && length <= 20 && USERNAME_RE.test(clean);
}
function userKey(name) { return cleanUsername(name).toLowerCase(); }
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
} catch (error) {   }
}
return Promise.resolve({ scheme: 'fnv', hash: fallback, fallback: fallback });
}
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
function isLevelUnlocked(profile, index) {
const L = logic();
if (!L || index <= 0) return true;
const prev = L.LEVELS[index - 1];
return Boolean(prev && profile && profile.completed && profile.completed[prev.id]);
}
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
function clone(value) { return JSON.parse(JSON.stringify(value)); }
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
function listResumable() {
const items = [];
const auto = getAutosave();
if (auto) { auto.isAuto = true; items.push(auto); }
listSaves().forEach(function (rec) { rec.isAuto = false; items.push(rec); });
return items;
}
const BACKUP_FORMAT = 'exo-manager-backup';
const BACKUP_VERSION = 1;
function backupSignature(rec) {
return [rec.savedAt || 0, rec.round || 0, rec.colonyName || '', rec.manager || '', rec.population || 0].join('|');
}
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
function parseSessionLink(hash) {
const m = /^#mp=([A-Z2-9]{5}):([a-f0-9]{32})$/i.exec(String(hash || ''));
if (!m) return null;
return { code: m[1].toUpperCase(), token: m[2].toLowerCase() };
}
function sessionLink(code, token) {
const origin = root.location ? (root.location.origin + root.location.pathname) : '';
return origin + '#mp=' + encodeURIComponent(String(code || '').toUpperCase()) + ':' + encodeURIComponent(String(token || ''));
}
function captureSessionLink() {
if (!root.location) return null;
const parsed = parseSessionLink(root.location.hash);
if (!parsed) return null;
setSession(parsed.code, parsed.token);
try {
if (root.history && typeof root.history.replaceState === 'function') root.history.replaceState(null, '', root.location.pathname + root.location.search);
} catch (error) {   }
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
try { onState(state); } catch (error) {   }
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
try { onChange(); } catch (error) {   }
}
}
}
} catch (error) {   }
if (stopped) return;
if (ctrl) { try { ctrl.abort(); } catch (error) {   } ctrl = null; }
const lived = Date.now() - openedAt;
if (opened && lived >= HEALTHY_MS) {
quickFails = 0;
report('down');
schedule(200 + Math.random() * 300);
return;
}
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
if (ctrl) { try { ctrl.abort(); } catch (error) {   } ctrl = null; }
};
},
};
})(typeof globalThis !== 'undefined' ? globalThis : this);
(function (root) {
'use strict';
let ctx = null;
let enabled = true;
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
} catch (error) {   }
});
}
function setEnabled(value) { enabled = Boolean(value); }
function isEnabled() { return enabled; }
root.Exo = root.Exo || {};
root.Exo.audio = { play: play, setEnabled: setEnabled, isEnabled: isEnabled };
})(typeof globalThis !== 'undefined' ? globalThis : this);
(function () {
'use strict';
const L = window.Exo.logic;
const R = window.Exo.render;
const I = window.Exo.input;
const P = window.Exo.profile;
const T = window.Exo.i18n;
const A = window.Exo.audio || { play: function () {}, setEnabled: function () {}, isEnabled: function () { return true; } };
const MP = window.Exo.mp || {
available: function () { return Promise.resolve(false); },
getSession: function () { return null; }, setSession: function () {}, clearSession: function () {},
subscribe: function () { return function () {}; },
};
const MP_TRADE_RESOURCES = ['ore', 'silicon', 'ice', 'metal', 'chips', 'food', 'water', 'oxygen', 'energy', 'medicine'];
const APP_VERSION = '1.30.0';
const modsInfo = (function () {
try {
if (L && typeof L.loadMods === 'function') return L.loadMods((window.Exo && window.Exo.modData) || []);
} catch (error) {   }
return { mods: [], errors: [], signature: L && typeof L.modSignature === 'function' ? L.modSignature() : '' };
})();
const $ = (id) => document.getElementById(id);
function tr(text, params) { return T && typeof T.t === 'function' ? T.t(text, params) : String(text === undefined || text === null ? '' : text); }
const ICONS = {
home: 'b-home', oxygen: 'b-oxygen', greenhouse: 'b-greenhouse', clinic: 'b-clinic', solar: 'i-solar', wind: 'i-wind',
mine: 'i-pick', siliconMine: 'i-silicon', iceDrill: 'i-drill', smelter: 'i-flame', fab: 'b-fab', waterPlant: 'i-water',
wellPump: 'i-pipe', pondPump: 'i-water',
treatment: 'b-treatment', recycler: 'i-recycle', lab: 'b-lab', fence: 'b-fence', link: 'i-cable',
};
const TONE_ICONS = { info: 'i-info', good: 'i-good', warn: 'i-warn', bad: 'i-bad' };
const HOTKEY_LABELS = ['1', '2', '3', '4', '5', '6'];
const ACHIEVEMENTS = [
{ id: 'first_build', title: 'First building', desc: 'Build your first building.' },
{ id: 'ten_buildings', title: 'Master builder', desc: 'Build ten buildings in total.' },
{ id: 'pop_10', title: 'Growing colony', desc: 'Reach 10 residents in one colony.' },
{ id: 'round_10', title: 'Steady hand', desc: 'Complete ten rounds.' },
{ id: 'event_1', title: 'Decision maker', desc: 'Resolve an event card.' },
{ id: 'mission_1', title: 'Mission accomplished', desc: 'Complete a campaign mission.' },
{ id: 'all_missions', title: 'Coloniser', desc: 'Complete all campaign missions.' },
];
const STAT_DEFS = [
{ id: 'buildingsBuilt', label: 'Buildings built' },
{ id: 'roundsPlayed', label: 'Rounds played' },
{ id: 'eventsResolved', label: 'Event cards resolved' },
{ id: 'bestPopulation', label: 'Best population' },
{ id: 'missionsWon', label: 'Campaign missions completed' },
];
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
let landing = null;
let helperStep = '';
let profile = P.loadProfile();
let pendingAccount = null;
let mapAnnouncerTimer = 0;
let startView = 'home';
let authIntent = 'new';
let mp = null;
let tradeCounter = null;
let mpServerOk = null;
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
const AMBIENT_FRAME_MS = 250;
let ambientTimer = 0;
let weatherKey = '';
function updateWeatherLabel(env) {
if (!el.weatherLabel || !env) return;
const key = env.dayPart + '|' + env.weather;
if (key === weatherKey) return;
weatherKey = key;
const days = { morning: 'Morning', day: 'Day', evening: 'Evening', night: 'Night' };
const weathers = { clear: 'Clear', dust: 'Dust', rain: 'Rain' };
el.weatherLabel.textContent = tr(days[env.dayPart] || 'Day') + ' · ' + tr(weathers[env.weather] || 'Clear');
}
function updateSoundButton() {
const btn = $('sound-toggle');
if (!btn) return;
const on = A.isEnabled();
const label = on ? tr('Sound on') : tr('Sound off');
btn.setAttribute('aria-pressed', on ? 'true' : 'false');
btn.title = label;
btn.setAttribute('aria-label', label);
if ($('sound-label')) $('sound-label').textContent = label;
if ($('sound-icon')) $('sound-icon').setAttribute('href', on ? '#i-sound' : '#i-mute');
}
function toggleSound() {
A.setEnabled(!A.isEnabled());
profile.sound = A.isEnabled();
profile = P.saveProfile(profile);
updateSoundButton();
if (A.isEnabled()) A.play('click');
}
function toast(title, text) {
if (!el.toastStack) return;
const node = document.createElement('div');
node.className = 'toast';
node.innerHTML = '<b>' + escapeHtml(title) + '</b><span>' + escapeHtml(text) + '</span>';
el.toastStack.appendChild(node);
window.setTimeout(function () { node.classList.add('is-out'); }, 4200);
window.setTimeout(function () { if (node.parentNode) node.parentNode.removeChild(node); }, 4800);
}
function statAdd(key, amount) {
if (!profile.stats) profile.stats = {};
profile.stats[key] = (profile.stats[key] || 0) + amount;
}
function statMax(key, value) {
if (!profile.stats) profile.stats = {};
if ((profile.stats[key] || 0) < value) profile.stats[key] = value;
}
function unlockAchievement(id) {
if (!profile.achievements) profile.achievements = {};
if (profile.achievements[id]) return;
const def = ACHIEVEMENTS.filter(function (a) { return a.id === id; })[0];
if (!def) return;
profile.achievements[id] = true;
profile = P.saveProfile(profile);
toast(tr('Achievement unlocked'), tr(def.title));
A.play('achievement');
}
function checkAchievements() {
if (!profile.achievements) profile.achievements = {};
const s = profile.stats || {};
if ((s.buildingsBuilt || 0) >= 1) unlockAchievement('first_build');
if ((s.buildingsBuilt || 0) >= 10) unlockAchievement('ten_buildings');
if ((s.bestPopulation || 0) >= 10) unlockAchievement('pop_10');
if ((s.roundsPlayed || 0) >= 10) unlockAchievement('round_10');
if ((s.eventsResolved || 0) >= 1) unlockAchievement('event_1');
if ((s.missionsWon || 0) >= 1) unlockAchievement('mission_1');
if (L.LEVELS.every(function (level) { return profile.completed[level.id]; })) unlockAchievement('all_missions');
if (P.currentUser()) profile = P.saveProfile(profile);
}
function renderStats() {
if (!el.statsGrid || !el.achList) return;
const s = profile.stats || {};
el.statsGrid.innerHTML = STAT_DEFS.map(function (def) {
return '<div class="stat-cell"><span>' + escapeHtml(tr(def.label)) + '</span><b>' + (s[def.id] || 0) + '</b></div>';
}).join('');
let unlocked = 0;
el.achList.innerHTML = ACHIEVEMENTS.map(function (a) {
const done = Boolean(profile.achievements && profile.achievements[a.id]);
if (done) unlocked += 1;
return '<li class="ach-item' + (done ? ' is-done' : '') + '"><span class="ach-mark">' + (done ? '✓' : '·') + '</span><div><b>' + escapeHtml(tr(a.title)) + '</b><span>' + escapeHtml(tr(a.desc)) + '</span></div></li>';
}).join('');
if (el.achCount) el.achCount.textContent = unlocked + ' / ' + ACHIEVEMENTS.length;
}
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
updateWeatherLabel(out && out.env);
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
const tools = L.TOOL_ORDER.filter(function (id) {
return L.toolDef(id).category === activeCategory && L.toolAvailable(state, id);
});
Object.keys(hotkeyMap).forEach(function (key) { delete hotkeyMap[key]; });
tools.forEach(function (id, index) { if (HOTKEY_LABELS[index]) hotkeyMap[HOTKEY_LABELS[index]] = id; });
el.buildCards.innerHTML = tools.map(function (id, index) {
const def = L.toolDef(id);
const locked = state && L.missingCosts(state, id);
const req = state ? L.missingRequirement(state, id) : null;
const reqDef = req && L.BUILDINGS[req];
const lockText = reqDef ? tr('Locked – build {name} first', { name: tr(reqDef.name) }) : '';
const selected = selectedTool === id;
const hotkey = HOTKEY_LABELS[index] || '';
const keep = reqDef
? lockText
: (L.isNetTool(id)
? tr('Ongoing: {upkeep}', { upkeep: tr(def.upkeep) })
: tr('{connection} · Ongoing: {upkeep}', { connection: connectionLabel(id), upkeep: tr(def.upkeep) }));
const title = reqDef ? lockText + ' · ' + tr(def.summary) : tr(def.summary);
return '<button type="button" class="build-card' + (selected ? ' is-selected' : '') + (reqDef ? ' is-tree-locked' : '') + (locked ? ' is-locked' : '') + '" data-tool="' + id + '" style="--tone:' + def.accent + '" aria-pressed="' + selected + '"' + (reqDef ? ' aria-disabled="true"' : '') + ' title="' + escapeHtml(title) + '">' +
'<span class="bc-ico"><svg class="icon" viewBox="0 0 24 24"><use href="#' + ICONS[def.icon] + '"/></svg></span>' +
'<span class="bc-body">' +
'<span class="bc-head"><span class="bc-name">' + escapeHtml(tr(def.name)) + '</span>' + (hotkey ? '<kbd>' + hotkey + '</kbd>' : '') + '</span>' +
'<span class="bc-cost">' + escapeHtml(costString(def)) + '</span>' +
'<span class="bc-effect">' + escapeHtml(tr(def.card)) + '</span>' +
'<span class="bc-upkeep' + (reqDef ? ' bc-lock' : '') + '">' + escapeHtml(keep) + '</span>' +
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
if (L.toolLocked(state, tool)) {
selectedTool = null;
selectedBuildingId = null;
refreshHoverValid();
renderBuildCards();
scheduleDraw();
const req = L.missingRequirement(state, tool);
const hint = L.describePlacementFailure({ ok: false, reason: 'locked', requires: req }, state, tool);
setHint(hint.tone, hint.text, hint.detail);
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
A.play('error');
setHint(hint.tone, hint.text, hint.detail);
if (check.reason === 'cost') { selectedTool = null; renderBuildCards(); refreshHoverValid(); scheduleDraw(); }
return;
}
if (mpActive()) {
mpAct({ type: 'place', tool: type, x: tile.x, y: tile.y }).then(function (res) {
if (!mp || !state) return;
if (!res.ok) {
const fail = L.describePlacementFailure({ ok: false, reason: res.error || 'place' }, state, type);
A.play('error');
setHint(fail.tone, fail.text, fail.detail);
return;
}
if (L.missingCosts(state, type)) { selectedTool = null; renderBuildCards(); }
refreshHoverValid();
A.play(L.isNetTool(type) ? 'link' : 'place');
if (renderer) renderer.burst(tile.x, tile.y, (L.toolDef(type) || {}).accent || '#ffd166');
const hint = L.describePlacement(type, state);
if (res.unlocked && res.unlocked.length) hint.detail += ' ' + unlockText(res.unlocked);
setHint(hint.tone, hint.text, hint.detail);
renderBuildCards();
scheduleDraw();
});
return;
}
const result = L.placeBuilding(state, type, tile.x, tile.y, performance.now());
if (!result.ok) return;
if (L.missingCosts(state, type)) selectedTool = null;
refreshHoverValid();
renderBuildCards();
A.play(L.isNetTool(type) ? 'link' : 'place');
if (renderer) renderer.burst(tile.x, tile.y, (L.toolDef(type) || {}).accent || '#ffd166');
if (result.building) {
statAdd('buildingsBuilt', 1);
checkAchievements();
}
updateUI();
autoSave();
const hint = L.describePlacement(type, state);
if (result.unlocked && result.unlocked.length) hint.detail += ' ' + unlockText(result.unlocked);
setHint(hint.tone, hint.text, hint.detail);
scheduleDraw();
}
function unlockText(list) {
const names = list.map(function (t) {
const def = L.toolDef(t);
return def ? tr(def.name) : t;
});
return tr('New building unlocked: {name}.', { name: names.join(', ') });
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
if (state.pendingEvent) { showEventCard(); return; }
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
statAdd('roundsPlayed', 1);
statMax('bestPopulation', L.getPopulation(state).total);
checkAchievements();
if (state.phase === 'playing') autoSave();
else P.clearAutosave();
renderBuildCards();
updateUI();
const msg = result.message;
setHint(msg.tone, msg.text, msg.detail);
A.play(state.phase === 'won' ? 'win' : state.phase === 'lost' ? 'lose' : 'round');
if (state.phase === 'won' && renderer) renderer.celebrate();
if (state.phase !== 'playing') {
showEndOverlay();
hover = null;
} else if (state.pendingEvent) {
showEventCard();
}
refreshHoverValid();
scheduleDraw();
}
function showEventCard() {
if (!state || !state.pendingEvent || !el.eventOverlay) return;
const card = L.eventCardFor(state.pendingEvent.id);
if (!card) { state.pendingEvent = null; return; }
el.eventEyebrow.textContent = tr('Event card');
el.eventTitle.textContent = tr(card.title);
el.eventText.textContent = tr(card.text);
el.eventChoices.innerHTML = card.choices.map(function (choice, index) {
return '<button type="button" class="event-choice" data-choice="' + index + '"><b>' + escapeHtml(tr(choice.label)) + '</b><span>' + escapeHtml(tr(choice.result)) + '</span></button>';
}).join('');
el.eventOverlay.hidden = false;
const first = el.eventChoices.querySelector('button');
if (first) window.setTimeout(function () { first.focus(); }, 40);
}
function chooseEvent(index) {
if (!state || !state.pendingEvent) return;
const res = L.applyEventChoice(state, index);
if (!res) return;
if (el.eventOverlay) el.eventOverlay.hidden = true;
statAdd('eventsResolved', 1);
checkAchievements();
autoSave();
const parts = [];
Object.keys(res.deltas).forEach(function (key) {
if (!res.deltas[key]) return;
const name = key === 'satisfaction' ? tr('Satisfaction') : key === 'health' ? tr('Health') : tr(L.RESOURCE_NAMES[key] || key);
parts.push((res.deltas[key] > 0 ? '+' : '−') + Math.abs(res.deltas[key]) + ' ' + name);
});
setHint('info', tr(res.card.title), tr(res.choice.result) + (parts.length ? ' (' + parts.join(', ') + ')' : ''));
A.play('click');
if (renderer) renderer.burst(state.base.x, state.base.y, '#b48cff', 10);
updateUI();
refreshHoverValid();
scheduleDraw();
}
function recordLevelWon() {
const level = L.getLevel(state);
const outcome = P.markLevelWon(profile, level.id);
if (outcome.newlyCompleted) {
statAdd('missionsWon', 1);
profile = P.saveProfile(profile);
state.unlockedLevelId = outcome.unlocked || null;
}
}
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
const MODE_DESCRIPTIONS = {
fast: 'Fast: many starting resources, high consumption, short game with {rounds} rounds in multiplayer.',
standard: 'Standard: medium starting resources, lower consumption, {rounds} rounds in multiplayer.',
hard: 'Hard: few starting resources, low consumption, long tough game with {rounds} rounds in multiplayer.',
endless: 'Endless: free play without a round limit. Every {rounds} rounds a new stage begins: incidents become more likely and stronger, and consumption rises. Multiplayer keeps its fixed number of rounds.',
};
function modeInfo(id) { return L.GAME_MODES[L.normalizeGameMode(id)]; }
function modeLabel(id) { return tr(modeInfo(id).name); }
function modeDescription(id) { const m = modeInfo(id); return tr(MODE_DESCRIPTIONS[m.id], { rounds: m.rounds || L.ENDLESS.stageRounds }); }
function fillModeSelect(select, value, mp) {
if (!select) return;
const order = L.GAME_MODE_ORDER.filter(function (id) { return !mp || !modeInfo(id).endless; });
select.innerHTML = order.map(function (id) {
return '<option value="' + id + '">' + escapeHtml(modeLabel(id)) + '</option>';
}).join('');
const wanted = mp ? L.normalizeMpGameMode(value) : L.normalizeGameMode(value);
select.value = wanted;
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
fillModeSelect(el.startMode, startVal, false);
fillModeSelect(el.mpMode, mpVal, true);
updateModeNotes();
}
const GUIDE_FILES = {
en: 'docs/SPIELANLEITUNG.en.md',
de: 'docs/SPIELANLEITUNG.md',
fr: 'docs/SPIELANLEITUNG.fr.md',
es: 'docs/SPIELANLEITUNG.es.md',
tr: 'docs/SPIELANLEITUNG.tr.md',
ar: 'docs/SPIELANLEITUNG.ar.md',
ru: 'docs/SPIELANLEITUNG.ru.md',
zh: 'docs/SPIELANLEITUNG.zh.md',
ja: 'docs/SPIELANLEITUNG.ja.md',
eo: 'docs/SPIELANLEITUNG.eo.md',
tlh: 'docs/SPIELANLEITUNG.tlh.md',
it: 'docs/SPIELANLEITUNG.it.md',
uk: 'docs/SPIELANLEITUNG.uk.md',
el: 'docs/SPIELANLEITUNG.el.md',
la: 'docs/SPIELANLEITUNG.la.md',
sw: 'docs/SPIELANLEITUNG.sw.md',
hi: 'docs/SPIELANLEITUNG.hi.md',
ha: 'docs/SPIELANLEITUNG.ha.md',
am: 'docs/SPIELANLEITUNG.am.md',
pt: 'docs/SPIELANLEITUNG.pt.md',
tpi: 'docs/SPIELANLEITUNG.tpi.md',
fj: 'docs/SPIELANLEITUNG.fj.md',
sm: 'docs/SPIELANLEITUNG.sm.md',
mi: 'docs/SPIELANLEITUNG.mi.md',
id: 'docs/SPIELANLEITUNG.id.md',
bn: 'docs/SPIELANLEITUNG.bn.md',
he: 'docs/SPIELANLEITUNG.he.md',
sv: 'docs/SPIELANLEITUNG.sv.md',
fi: 'docs/SPIELANLEITUNG.fi.md',
pl: 'docs/SPIELANLEITUNG.pl.md',
da: 'docs/SPIELANLEITUNG.da.md',
nl: 'docs/SPIELANLEITUNG.nl.md',
et: 'docs/SPIELANLEITUNG.et.md',
lv: 'docs/SPIELANLEITUNG.lv.md',
lt: 'docs/SPIELANLEITUNG.lt.md',
mt: 'docs/SPIELANLEITUNG.mt.md',
sk: 'docs/SPIELANLEITUNG.sk.md',
sl: 'docs/SPIELANLEITUNG.sl.md',
cs: 'docs/SPIELANLEITUNG.cs.md',
hu: 'docs/SPIELANLEITUNG.hu.md',
bg: 'docs/SPIELANLEITUNG.bg.md',
ga: 'docs/SPIELANLEITUNG.ga.md',
ro: 'docs/SPIELANLEITUNG.ro.md',
hr: 'docs/SPIELANLEITUNG.hr.md',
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
let languageRequest = 0;
function changeLanguage(id) {
const target = T.normalizeLanguage(id);
const ticket = ++languageRequest;
if (T.isLoaded(target)) return applyLanguage(target);
T.loadOrFallback(target, APP_VERSION).then(function (lang) {
if (ticket === languageRequest) applyLanguage(lang);
});
return target;
}
function applyLanguage(id) {
const lang = T.setLanguage(id);
profile.lang = lang;
profile = P.saveProfile(profile);
T.apply(document);
['mp-error', 'trade-error', 'research-error', 'start-error', 'auth-error'].forEach(function (id) {
const box = $(id);
if (box && !box.hidden) { box.hidden = true; box.textContent = ''; }
});
syncLanguageSelects();
updateSoundButton();
weatherKey = '';
renderFocusButtons();
renderUpgradeButtons();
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
function upgradeErrorText(error) {
const map = {
upgradeUnknown: 'Unknown upgrade.',
upgradeOwned: 'Already researched.',
upgradeRequires: 'Finish the previous upgrade in this branch first.',
upgradePoints: 'Not enough research points.',
researchStock: 'Not enough research points.',
phase: 'Unknown upgrade.',
};
return tr(map[error] || 'Unknown upgrade.');
}
function renderUpgradeButtons() {
if (!el.upgradeList) return;
el.upgradeList.innerHTML = L.UPGRADE_BRANCHES.map(function (branch) {
const items = L.UPGRADE_ORDER.filter(function (id) { return L.UPGRADES[id].branch === branch.id; }).map(function (id) {
const def = L.UPGRADES[id];
return '<button type="button" class="upgrade-btn" data-upgrade="' + def.id + '" aria-pressed="false">' +
'<span class="upgrade-head"><b class="upgrade-name">' + escapeHtml(tr(def.name)) + '</b><span class="upgrade-cost"></span></span>' +
'<span class="upgrade-desc"></span></button>';
}).join('');
return '<div class="upgrade-branch"><h4 class="upgrade-branch-title">' + escapeHtml(tr(branch.name)) + '</h4>' + items + '</div>';
}).join('');
}
function renderUpgradeState() {
if (!state || !el.upgradeList) return;
const points = Math.max(0, Math.floor((state.resources && state.resources.research) || 0));
if (el.researchPoints) el.researchPoints.textContent = tr('Research points: {points}', { points: points });
const owned = Array.isArray(state.upgrades) ? state.upgrades : [];
Array.prototype.forEach.call(el.upgradeList.querySelectorAll('.upgrade-btn'), function (btn) {
const id = btn.getAttribute('data-upgrade');
const def = L.UPGRADES[id];
if (!def) return;
const isOwned = owned.indexOf(id) !== -1;
const locked = Boolean(def.requires && owned.indexOf(def.requires) === -1);
btn.classList.toggle('is-owned', isOwned);
btn.classList.toggle('is-locked', locked);
btn.disabled = isOwned || locked;
btn.setAttribute('aria-pressed', isOwned ? 'true' : 'false');
const cost = btn.querySelector('.upgrade-cost');
if (cost) cost.textContent = isOwned ? tr('Researched') : tr('Research · {cost} points', { cost: def.cost });
const desc = btn.querySelector('.upgrade-desc');
if (desc) desc.textContent = locked ? tr('Requires {name}', { name: tr(L.UPGRADES[def.requires].name) }) : tr(def.description);
btn.title = tr(def.description);
});
}
function handleUpgrade(id) {
if (!state || state.phase !== 'playing') return;
if (mpActive()) {
mpAct({ type: 'upgrade', id: id }).then(function (res) {
if (!res.ok && mp) setHint('bad', upgradeErrorText(res.error), '');
});
return;
}
const res = L.buyUpgrade(state, id);
if (!res.ok) { setHint('bad', upgradeErrorText(res.error), ''); return; }
const def = L.UPGRADES[id];
autoSave();
updateUI();
setHint('good', tr('Researched: {name}.', { name: tr(def.name) }), tr(def.description));
scheduleDraw();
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
let tutorialHomeParent = null;
let tutorialHomeNext = null;
function syncTutorialPlacement() {
const box = el.tutorialBox;
const slot = el.mobileTutorialSlot;
if (!box || !slot) return;
if (!tutorialHomeParent) { tutorialHomeParent = box.parentNode; tutorialHomeNext = box.nextSibling; }
const isMobile = window.matchMedia('(max-width: 980px)').matches;
if (isMobile) {
if (box.parentNode !== slot) slot.appendChild(box);
} else if (box.parentNode !== tutorialHomeParent) {
tutorialHomeParent.insertBefore(box, tutorialHomeNext);
}
}
function autoSave() {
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
if (el.eventOverlay) el.eventOverlay.hidden = true;
weatherKey = '';
renderBuildingInfo();
if (renderer) {
renderer.resetView();
renderer.invalidateTerrain();
}
updateZoomUI();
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
$('board-sub').textContent = tr('{cols} × {rows} tiles · {atmosphere}', { cols: L.COLS, rows: L.ROWS, atmosphere: tr(state.atmosphereText || planet.atmosphereText) });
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
if (state.pendingEvent) window.setTimeout(showEventCard, 80);
}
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
function renderModsStatus() {
const box = $('mods-status');
if (!box) return;
const mods = (modsInfo && modsInfo.mods) || [];
const errors = (modsInfo && modsInfo.errors) || [];
if (!mods.length && !errors.length) { box.hidden = true; box.innerHTML = ''; return; }
const parts = [];
if (mods.length) parts.push('<p class="mods-line">' + escapeHtml(tr('{count} mods loaded · signature {signature}', { count: mods.length, signature: modsInfo.signature })) + '</p>');
if (errors.length) {
parts.push('<p class="mods-line mods-line-bad">' + escapeHtml(tr('Some mods could not be loaded.')) + '</p>');
parts.push('<ul class="mods-errors">' + errors.slice(0, 8).map(function (e) {
return '<li><code>' + escapeHtml(String(e.file || '')) + '</code>: ' + escapeHtml(String(e.message || '')) + '</li>';
}).join('') + '</ul>');
}
box.innerHTML = parts.join('');
box.hidden = false;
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
function setSavesStatus(text) {
if (!el.savesStatus) return;
el.savesStatus.textContent = text || '';
el.savesStatus.hidden = !text;
}
function exportSaves() {
const data = P.exportBackup();
if (!data) return;
try {
const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url;
a.download = 'exo-manager-backup-' + new Date().toISOString().slice(0, 10) + '.json';
document.body.appendChild(a);
a.click();
a.remove();
setTimeout(function () { try { URL.revokeObjectURL(url); } catch (error) {   } }, 1000);
setSavesStatus(tr('Saves exported.'));
} catch (error) { setSavesStatus(''); }
}
function importSavesFile(file) {
if (!file) return;
const invalid = tr('This file is not an Exo-Manager backup.');
if (file.size > 5 * 1024 * 1024) { setSavesStatus(invalid); return; }
const reader = new FileReader();
reader.onerror = function () { setSavesStatus(invalid); };
reader.onload = function () {
let raw = null;
try { raw = JSON.parse(String(reader.result || '')); } catch (error) { raw = null; }
const result = P.importBackup(raw);
if (!result || !result.ok) { setSavesStatus(invalid); return; }
if (result.profile) profile = P.loadProfile();
renderResumeList();
setSavesStatus(result.imported > 0
? tr('Saves imported: {count}', { count: result.imported })
: tr('No new saves in this backup.'));
};
reader.readAsText(file);
}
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
tradeTarget: 'This offer is for another player.',
researchStock: 'You do not have enough semiconductors.',
modsMismatch: 'The mods in this room do not match your game. Use the same mods as the host.',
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
const MP_POLL_LIVE_MS = 30000;
const MP_POLL_DOWN_MS = 4000;
function mpVisible() {
if (!mp || document.hidden) return false;
if (mp.inGame) return Boolean(el.app && !el.app.hidden);
return Boolean(el.startScreen && !el.startScreen.hidden && startView === 'mp');
}
function mpDetachStream() {
if (!mp) return;
if (mp.stopStream) { try { mp.stopStream(); } catch (error) {   } mp.stopStream = null; }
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
try { window.prompt(tr('Copy session link'), link); } catch (error) {   }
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
if (ev.type === 'trade') {
let tradeLine = tr('{from} gave {to} {giveAmount} {give} for {wantAmount} {want}.', { from: ev.from, to: ev.to, give: tr(L.RESOURCE_NAMES[ev.give] || ev.give), giveAmount: ev.giveAmount, want: tr(L.RESOURCE_NAMES[ev.want] || ev.want), wantAmount: ev.wantAmount });
if (ev.fairness === 'oneSided') tradeLine += ' ' + tr('One-sided offer: {name} loses {n} satisfaction.', { name: ev.from, n: ev.penalty || 5 });
else if (ev.bonus) tradeLine += ' ' + tr('Trade accepted: both colonies gain {n} satisfaction.', { n: ev.bonus });
parts.push(tradeLine);
}
else if (ev.type === 'research') parts.push(tr('Shared research complete: {names} gain {n} satisfaction.', { names: (ev.names || []).join(', '), n: ev.bonus || 4 }));
else if (ev.type === 'deposit') parts.push(tr('Deposit {kind} at {coord} is used up.', { kind: tr(L.DEPOSIT_NAMES[ev.kind] || ev.kind), coord: L.coordLabel(ev.x, ev.y) }));
else if (ev.type === 'eliminated') parts.push(tr('{name} lost the colony.', { name: ev.name }));
else if (ev.type === 'left') parts.push(tr('{name} left the game.', { name: ev.name }));
else if (ev.type === 'join') parts.push(tr('{name} joined the room.', { name: ev.name }));
else if (ev.type === 'ended') parts.push(tr('The game has ended. The colonies supported each other.'));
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
const visible = function (t) { return !t.to || t.to === youId || t.from === youId; };
const open = trades.filter(function (t) { return t.status === 'open' && visible(t); });
const done = trades.filter(function (t) { return t.status !== 'open' && visible(t); }).slice(-3).reverse();
$('trade-note').textContent = open.length ? '(' + open.length + ')' : '';
let html = '';
if (!open.length && !done.length) html = '<p class="trade-empty">' + escapeHtml(tr('No offers yet. Make an offer to the other players.')) + '</p>';
open.forEach(function (t) {
const own = t.from === youId;
const fairTag = '<span class="trade-tag' + (t.fairness === 'oneSided' ? ' is-one-sided' : '') + '">' + escapeHtml(tr(t.fairness === 'oneSided' ? 'One-sided' : 'Fair deal')) + '</span>';
const forTag = t.to ? ' <span class="trade-for">' + escapeHtml(tr('For {name}', { name: t.toName || '—' })) + '</span>' : '';
const line = fairTag + '<b>' + escapeHtml(t.fromName) + '</b>' + forTag + ' ' + escapeHtml(tr('gives')) + ' <b>' + t.giveAmount + ' ' + escapeHtml(tr(L.RESOURCE_NAMES[t.give] || t.give)) + '</b> → <b>' + t.wantAmount + ' ' + escapeHtml(tr(L.RESOURCE_NAMES[t.want] || t.want)) + '</b>';
let action;
if (own) {
action = '<button class="mini-btn" type="button" data-trade-cancel="' + escapeHtml(t.id) + '">' + escapeHtml(tr('Cancel offer')) + '</button>';
} else if (t.to && t.to === youId) {
action = '<button class="mini-btn" type="button" data-trade-accept="' + escapeHtml(t.id) + '">' + escapeHtml(tr('Accept')) + '</button>' +
'<button class="mini-btn" type="button" data-trade-counter="' + escapeHtml(t.id) + '">' + escapeHtml(tr('Counter offer')) + '</button>';
} else {
action = '<button class="mini-btn" type="button" data-trade-accept="' + escapeHtml(t.id) + '">' + escapeHtml(tr('Accept')) + '</button>';
}
html += '<div class="trade-item"><span class="trade-text">' + line + '</span><span class="trade-actions">' + action + '</span></div>';
});
done.forEach(function (t) {
const statusText = t.status === 'accepted' ? tr('accepted by {name}', { name: t.toName || '—' }) : t.status === 'cancelled' ? tr('cancelled') : tr('failed');
html += '<div class="trade-item is-done"><span class="trade-text"><b>' + escapeHtml(t.fromName) + '</b>: ' + t.giveAmount + ' ' + escapeHtml(tr(L.RESOURCE_NAMES[t.give] || t.give)) + ' → ' + t.wantAmount + ' ' + escapeHtml(tr(L.RESOURCE_NAMES[t.want] || t.want)) + ' · ' + escapeHtml(statusText) + '</span></div>';
});
listEl.innerHTML = html;
const giveSel = $('trade-give'), wantSel = $('trade-want'), toSel = $('trade-to');
if (giveSel && wantSel) {
const giveVal = giveSel.value || 'ore';
const wantVal = wantSel.value || 'metal';
giveSel.innerHTML = resourceOptions(giveVal);
wantSel.innerHTML = resourceOptions(wantVal);
}
if (toSel) {
const keep = toSel.value || '';
let opts = '<option value="">' + escapeHtml(tr('Everyone')) + '</option>';
(view.players || []).forEach(function (p) {
if (p.id === youId || p.eliminated) return;
opts += '<option value="' + escapeHtml(p.id) + '"' + (p.id === keep ? ' selected' : '') + '>' + escapeHtml(p.name) + '</option>';
});
toSel.innerHTML = opts;
if (tradeCounter && tradeCounter.from !== toSel.value) resetTradeCounter();
}
renderMpResearch(view);
}
function resetTradeCounter() {
tradeCounter = null;
const hint = $('trade-counter');
if (hint) { hint.hidden = true; hint.textContent = ''; }
}
function renderMpResearch(view) {
const box = $('mp-research');
if (!box || !view) return;
const r = view.research || { goal: 2, pot: 0, done: 0, by: [] };
const progress = $('research-progress');
const fill = $('research-fill');
const text = $('research-text');
const btn = $('research-give');
const bar = box.querySelector('.research-bar');
const pct = r.goal > 0 ? Math.max(0, Math.min(100, Math.round((r.pot / r.goal) * 100))) : 0;
if (progress) progress.textContent = '(' + r.pot + ' / ' + r.goal + ')';
if (fill) fill.style.width = pct + '%';
if (bar) bar.setAttribute('aria-valuenow', String(pct));
const names = (r.by || []).map(function (b) { return b.name + ' (' + b.amount + ')'; }).join(', ') || '—';
if (text) text.textContent = tr('Shared research: {pot} of {goal} semiconductors. Contributors: {names}.', { pot: r.pot, goal: r.goal, names: names });
const chips = view.state && view.state.resources ? Number(view.state.resources.chips) || 0 : 0;
if (btn) btn.disabled = !(view.room && view.room.status === 'playing') || chips < 1;
}
function startTradeCounter(id) {
if (!mp || !mp.view) return;
const t = (mp.view.trades || []).filter(function (offer) { return offer.id === id && offer.status === 'open'; })[0];
if (!t || !t.to || t.to !== mp.view.you.id) return;
setMpError('trade-error', '');
const giveSel = $('trade-give'), wantSel = $('trade-want'), toSel = $('trade-to');
const giveAmt = $('trade-give-amt'), wantAmt = $('trade-want-amt');
if (!giveSel || !wantSel || !toSel) return;
giveSel.value = t.want;
wantSel.value = t.give;
if (giveAmt) giveAmt.value = String(Math.max(1, Math.min(99, t.wantAmount || 1)));
if (wantAmt) wantAmt.value = String(Math.max(1, Math.min(99, t.giveAmount || 1)));
toSel.value = t.from;
tradeCounter = { id: t.id, from: t.from };
const hint = $('trade-counter');
if (hint) { hint.textContent = tr('Counter offer to {name}', { name: t.fromName }); hint.hidden = false; }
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
$('mission-eyebrow').textContent = tr('Multiplayer · Round {round} of {total}', { round: room.round, total: room.roundsTotal });
$('mission-name').textContent = tr('Shared colony');
$('mission-intro').textContent = tr('Mode: {mode}. Play together for {total} rounds. Every tile and every deposit can only be used by one player.', { mode: modeLabel(room.gameMode), total: room.roundsTotal });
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
el.dialog.classList.remove('is-won', 'is-lost');
$('end-badge').textContent = tr('Multiplayer finished');
$('end-title').textContent = tr('The colonies stand together.');
$('end-text').textContent = tr('{rounds} rounds on {planet} are over. The colonies supported each other.', { rounds: view.room.roundsTotal, planet: view.room.planetName });
const unlockEl = $('end-unlock');
if (unlockEl) { unlockEl.textContent = ''; unlockEl.hidden = true; }
el.endStats.classList.add('is-ranking');
el.endStats.innerHTML = view.ranking.map(function (r) {
return '<div><span class="mp-dot" style="background:' + escapeHtml(r.color) + '"></span>' +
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
'<div class="mp-lobby-meta">' + escapeHtml(tr('{planet} · {count} of {max} players', { planet: room.planetName, count: members.length, max: room.maxPlayers })) + '<br>' + escapeHtml(tr('{mode} · {rounds} rounds · play together', { mode: modeLabel(room.gameMode), rounds: room.roundsTotal })) + '</div></div>' +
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
const gameMode = L.normalizeMpGameMode(el.mpMode ? el.mpMode.value : 'standard');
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
const toSel = $('trade-to');
const to = toSel ? toSel.value : '';
if (give === want) { setMpError('trade-error', mpErrorText('tradeRes')); return; }
if (!(ga >= 1 && ga <= 99) || !(wa >= 1 && wa <= 99)) { setMpError('trade-error', mpErrorText('tradeAmount')); return; }
const action = { type: 'tradeOffer', give: give, giveAmount: ga, want: want, wantAmount: wa };
if (to) action.to = to;
if (tradeCounter && tradeCounter.from === to) action.counterOf = tradeCounter.id;
mpAct(action).then(function (res) {
if (!mp) return;
if (!res.ok) { setMpError('trade-error', mpErrorText(res.error)); return; }
resetTradeCounter();
if (toSel) toSel.value = '';
});
}
function tradeRespond(type, id) {
setMpError('trade-error', '');
mpAct({ type: type, tradeId: id }).then(function (res) {
if (!mp) return;
if (!res.ok) setMpError('trade-error', mpErrorText(res.error));
});
}
function researchGive() {
setMpError('research-error', '');
mpAct({ type: 'researchGive', amount: 1 }).then(function (res) {
if (!mp) return;
if (!res.ok) setMpError('research-error', mpErrorText(res.error));
});
}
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
if (startView === 'stats' && !user) startView = 'home';
if (!user && (startView === 'new' || startView === 'saves')) startView = 'auth';
el.startHome.hidden = startView !== 'home';
el.authPanel.hidden = startView !== 'auth';
el.startNew.hidden = !(user && startView === 'new');
el.startSaves.hidden = !(user && startView === 'saves');
el.mpPanel.hidden = startView !== 'mp';
if (el.startStats) el.startStats.hidden = !(user && startView === 'stats');
el.startFoot.hidden = startView === 'home' || startView === 'mp' || startView === 'stats';
if (user && startView === 'stats') renderStats();
renderAuth();
renderMpStart();
if (user && startView === 'new') {
el.startManager.value = profile.manager;
el.startColony.value = profile.colonyName;
renderPlanets();
renderCampaignList();
renderModsStatus();
}
if (user && startView === 'saves') renderResumeList();
mpKickSync();
}
function openStartView(view, panel) {
hideStartError();
hideAuthError();
if (view === 'stats' && !P.currentUser()) {
startView = 'home';
renderStart();
return;
}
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
if (el.eventOverlay) el.eventOverlay.hidden = true;
el.app.hidden = true;
el.startScreen.hidden = false;
if (mp && mp.view && mp.view.room.status === 'ended') mpCloseSession();
profile = P.loadProfile();
A.setEnabled(profile.sound !== false);
updateSoundButton();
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
const perRound = function (n) { return signed(n); };
setRes('oxygen', 'chip-oxygen', 'res-oxygen', 'sub-oxygen', r.oxygen, perRound(f.oxygen.net), f.oxygen.net < 0 ? 'neg' : f.oxygen.net > 0 ? 'pos' : '', f.oxygen.shortage ? 'danger' : f.oxygen.net < 0 ? 'warn' : '');
setRes('food', 'chip-food', 'res-food', 'sub-food', r.food, perRound(f.food.net), f.food.net < 0 ? 'neg' : f.food.net > 0 ? 'pos' : '', f.food.shortage ? 'danger' : f.food.net < 0 ? 'warn' : '');
setRes('water', 'chip-water', 'res-water', 'sub-water', r.water, perRound(f.water.net), f.water.net < 0 ? 'neg' : f.water.net > 0 ? 'pos' : '', f.water.shortagePeople ? 'danger' : f.water.net < 0 ? 'warn' : '');
setRes('energy', 'chip-energy', 'res-energy', 'sub-energy', r.energy, perRound(f.energy.net), f.energy.net < 0 ? 'neg' : 'pos', f.powerShortage ? 'danger' : f.energy.net < 0 ? 'warn' : '');
setRes('population', 'chip-population', 'res-population', 'sub-population', pop.total, tr('{adults} adults · {children} children', { adults: pop.adults, children: pop.children }), '', pop.total >= level.target ? 'good' : '');
setRes('round', 'chip-round', 'res-round', 'sub-round', state.round, L.isEndless(state) ? tr('Endless · Stage {stage}', { stage: L.endlessStage(state) }) : tr('{mode} · Goal {target}', { mode: state.mode === 'sandbox' ? tr('Sandbox') : tr('Mission {n}', { n: level.index + 1 }), target: level.target }), '', '');
['ore', 'silicon', 'ice', 'metal', 'chips', 'medicine', 'wastewater', 'waste', 'research'].forEach(function (key) {
$( 'stock-' + key).textContent = r[key] || 0;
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
['oxygen', 'food', 'water', 'energy'].forEach(function (key) {
if (prevRes[key] !== undefined && prevRes[key] !== r[key]) flashChip('chip-' + key);
prevRes[key] = r[key];
});
if (prevRes.medicine !== undefined && prevRes.medicine !== r.medicine) flashChip('stock-chip-medicine');
prevRes.medicine = r.medicine;
el.levelTabs.innerHTML = levelTabHtml();
$('mission-eyebrow').textContent = L.isEndless(state) ? tr('Free play · Endless') : (state.mode === 'sandbox' ? tr('Free play · Sandbox') : tr('Mission {n} · {subtitle}', { n: level.index + 1, subtitle: tr(level.subtitle) }));
$('mission-name').textContent = tr(level.name);
$('mission-intro').textContent = L.isEndless(state) ? tr('The run has no round limit. Every {rounds} rounds a new stage starts with stronger dangers.', { rounds: L.ENDLESS.stageRounds }) : tr(level.intro);
const planetNow = L.getPlanet(state.planetId);
$('board-sub').textContent = tr('{cols} × {rows} tiles · {atmosphere}', { cols: L.COLS, rows: L.ROWS, atmosphere: tr(state.atmosphereText || planetNow.atmosphereText) });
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
const birthLabel = tr('Birth progress');
const demo = f.demography || { births: 0, oldAge: 0 };
if (tut && tut.done < tut.total - 1) {
waiting = true;
birthNote = tr('New arrivals start once basic supply is in place (connections, water, food, O₂, protection, clinic, wastewater plant).');
} else if (!f.birthReady) {
waiting = true;
if (f.events.pandemic && f.events.pandemic.active) birthNote = tr('No births during a pandemic – end the outbreak first.');
else if (f.satisfactionAfter < 50) birthNote = tr('New arrivals need satisfaction of at least 50.');
else if (f.healthAfter < 40) birthNote = tr('New arrivals need health of at least 40.');
else birthNote = tr('Fix shortages – without reliable supply the colony does not grow.');
} else {
birthNote = tr('{births} births expected this round', { births: demo.births }) + ' · ' + tr('{count} adults die of old age this round', { count: demo.oldAge }) + '. ' + tr('Children grow up after 3 rounds and then start families.');
}
if (f.housing.overcrowded) {
waiting = true;
birthNote += (birthNote ? ' ' : '') + tr('Overcrowded – build a Habitat so everyone has room.');
}
$('birth-label').textContent = birthLabel;
$('birth-pct').textContent = waiting && !f.birthReady ? tr('paused') : birthPct + ' %';
setBar('fill-birth', f.birthReady ? state.birthProgress * 100 : 0, false);
const birthBox = $('birth-box');
birthBox.classList.toggle('is-waiting', waiting);
$('birth-note').textContent = birthNote;
Array.prototype.forEach.call(el.focusGrid.querySelectorAll('.focus-btn'), function (btn) {
const active = btn.getAttribute('data-focus') === state.focus;
btn.classList.toggle('is-active', active);
btn.setAttribute('aria-pressed', active);
});
$('focus-desc').textContent = tr(L.FOCUSES[state.focus].description);
renderUpgradeState();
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
$('flow-note').textContent = (f.powerShortage ? tr('Energy shortage ahead') : tr('Forecast for round {round}', { round: state.round })) +
(f.work && f.work.quarantineMult && f.work.quarantineMult < 1 ? ' · ' + tr('Quarantine: facilities run at {percent} % output', { percent: f.work.productivity }) : '') +
(f.energy && f.energy.dust ? ' · ' + tr('Comet dust: solar arrays produce no power') : '');
function pct(p) { return Math.round(Math.max(0, Math.min(1, p)) * 100) + ' %'; }
const threats = [];
if (ev.endless) {
const e = ev.endless;
const eLabel = e.roundsToNext > 0
? tr('Next stage in {left} rounds: incidents +{chance} % more likely, consumption +{consume} %.', { left: e.roundsToNext, chance: Math.round(L.ENDLESS.chanceStep * 100), consume: Math.round(L.ENDLESS.consumeStep * 100) })
: tr('Highest stage reached: incidents and consumption stay at the maximum.');
threats.push('<div class="threat-row ' + (e.stage > 1 ? 'warn' : 'safe') + '">' +
'<span class="threat-ico"><svg class="icon" viewBox="0 0 24 24"><use href="#i-round"/></svg></span>' +
'<span class="threat-main"><b>' + escapeHtml(tr('Stage {stage} of {max}', { stage: e.stage, max: e.max })) + '</b><small>' + escapeHtml(eLabel) + '</small></span>' +
'<span class="threat-pill">' + escapeHtml(tr('Endless')) + '</span></div>');
}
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
const inc = ev.incident || { chance: 0, safety: false };
const incTone = inc.safety ? 'safe' : (inc.chance >= 0.15 ? 'warn' : 'safe');
const incLabel = tr('Accidents, explosions, oxygen leaks, dangerous games and even a murderer can hit the colony. The Safety policy lowers the risk.') + ' ' +
tr('A comet impact darkens the sky and stops solar power for several rounds. An earthquake damages buildings.');
threats.push('<div class="threat-row ' + incTone + '">' +
'<span class="threat-ico"><svg class="icon" viewBox="0 0 24 24"><use href="#i-flame"/></svg></span>' +
'<span class="threat-main"><b>' + escapeHtml(tr('Incidents · {chance}', { chance: pct(inc.chance) })) + '</b><small>' + escapeHtml(incLabel) + '</small></span>' +
'<span class="threat-pill">' + escapeHtml(inc.safety ? tr('protected') : tr('watch')) + '</span></div>');
const fort = ev.fortune || { chance: 0 };
if (fort.chance > 0) {
threats.push('<div class="threat-row safe">' +
'<span class="threat-ico"><svg class="icon" viewBox="0 0 24 24"><use href="#i-good"/></svg></span>' +
'<span class="threat-main"><b>' + escapeHtml(tr('Good fortune · {chance}', { chance: pct(fort.chance) })) + '</b><small>' + escapeHtml(tr('A positive event can happen this round: freighter, harvest blessing, meteor shower, wedding boom, festival or medical team.')) + '</small></span>' +
'<span class="threat-pill">' + escapeHtml(tr('possible')) + '</span></div>');
}
if (f.energy && f.energy.dust) {
const dustLeft = state.dust && typeof state.dust.roundsLeft === 'number' ? state.dust.roundsLeft : 0;
threats.push('<div class="threat-row warn">' +
'<span class="threat-ico"><svg class="icon" viewBox="0 0 24 24"><use href="#i-solar"/></svg></span>' +
'<span class="threat-main"><b>' + escapeHtml(tr('Comet dust · {rounds} rounds left', { rounds: dustLeft })) + '</b><small>' + escapeHtml(tr('Solar arrays produce no power – only wind turbines and habitats supply energy. Wind turbines need an atmosphere.')) + '</small></span>' +
'<span class="threat-pill">' + escapeHtml(tr('darkened')) + '</span></div>');
}
const pan = ev.pandemic || { chance: 0, active: false, roundsLeft: 0, deaths: 0, quarantined: false };
const panTone = pan.active ? (pan.deaths > 0 ? 'danger' : 'warn') : (pan.chance >= 0.2 ? 'warn' : 'safe');
const panTitle = pan.active ? tr('Pandemic · {rounds} rounds left', { rounds: pan.roundsLeft }) : tr('Pandemic · {chance}', { chance: pct(pan.chance) });
const panLabel = pan.active
? (pan.quarantined
? tr('Quarantine slows the spread: {rounds} rounds left, {count} deaths threaten this round.', { rounds: pan.roundsLeft, count: pan.deaths })
: tr('{rounds} rounds left – {count} deaths threaten this round. Quarantine slows the spread and shortens the outbreak.', { rounds: pan.roundsLeft, count: pan.deaths }))
: tr('No vaccine yet: a pandemic can break out any time. Quarantine slows the spread at −55 % output.');
threats.push('<div class="threat-row ' + panTone + '">' +
'<span class="threat-ico"><svg class="icon" viewBox="0 0 24 24"><use href="#i-warn"/></svg></span>' +
'<span class="threat-main"><b>' + escapeHtml(panTitle) + '</b><small>' + escapeHtml(panLabel) + '</small></span>' +
'<span class="threat-pill">' + escapeHtml(pan.active ? tr('outbreak') : tr('watch')) + '</span></div>');
const w = f.wastewater;
const wLevel = w.after > L.WASTE_NOTICE * 1.5 ? 'danger' : w.after > L.WASTE_NOTICE ? 'warn' : 'safe';
const wp = w.plants || { built: 0, active: 0, unconnected: 0, ruins: 0 };
const wNotes = [];
if (wp.unconnected > 0) wNotes.push(tr('{count} wastewater plants are not connected and do not count', { count: wp.unconnected }));
if (wp.ruins > 0) wNotes.push(tr('{count} wastewater plants are ruins and do not count', { count: wp.ruins }));
if (wp.active > 0 && f.powerShortage) wNotes.push(tr('Power shortage: treatment plants only run at half power'));
if (wp.active > 0 && f.work && f.work.shortage) wNotes.push(tr('Staff shortage: treatment plants only run at {percent} % output', { percent: f.work.productivity }));
if (w.before === w.after && w.produced > 0 && w.treated > 0) wNotes.push(tr('Treatment matches production – the stock stays at {stock}', { stock: w.after }));
const wLabel = tr('Stock {before} → {after} · Treatment plants handle {capacity} per round', { before: r.wastewater, after: w.after, capacity: w.capacity }) + wNotes.map(function (n) { return ' · ' + n; }).join('');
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
if (!state.log.length) {
el.logList.innerHTML = '<li class="log-empty">' + escapeHtml(tr('No round completed yet.')) + '</li>';
} else {
el.logList.innerHTML = state.log.slice().reverse().slice(0, 4).map(function (entry) {
return '<li data-tone="' + entry.tone + '"><span class="log-dot"></span><span class="log-round">' + escapeHtml(tr('R{n}', { n: entry.round })) + '</span><span>' + escapeHtml(entry.key ? tr(entry.key, entry.params || {}) : entry.text) + '</span></li>';
}).join('');
}
$('round-sub').textContent = tr('Round {round} · {mode} · Goal: {target} inhabitants', { round: state.round, mode: state.mode === 'sandbox' ? (L.isEndless(state) ? tr('Endless') : tr('Sandbox')) : tr('Mission {n}', { n: level.index + 1 }), target: level.target });
if (mp && mp.inGame) updateMpChrome();
renderBuildingInfo();
updateReadout();
}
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
function updateZoomUI() {
if (!renderer) return;
const view = renderer.getView();
if (el.zoomReset) el.zoomReset.textContent = Math.round(view.zoom * 100) + ' %';
if (el.zoomOut) el.zoomOut.disabled = view.zoom <= view.minZoom + 0.0001;
if (el.zoomIn) el.zoomIn.disabled = view.zoom >= view.maxZoom - 0.0001;
if (el.panLeft) el.panLeft.disabled = !view.canPanLeft;
if (el.panRight) el.panRight.disabled = !view.canPanRight;
if (el.panUp) el.panUp.disabled = !view.canPanUp;
if (el.panDown) el.panDown.disabled = !view.canPanDown;
}
function panMapByTiles(dx, dy) {
if (!renderer) return;
renderer.panByTiles(dx, dy);
updateZoomUI();
scheduleDraw();
}
function zoomMap(factor) {
if (!renderer) return;
renderer.zoomBy(factor);
updateZoomUI();
scheduleDraw();
}
function resetMapZoom() {
if (!renderer) return;
renderer.resetView();
updateZoomUI();
scheduleDraw();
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
function init() {
[
'hint-bar', 'hint-icon', 'hint-text', 'hint-detail', 'level-tabs', 'tutorial-box', 'tutorial-count', 'tutorial-title', 'tutorial-hint', 'tutorial-list', 'tutorial-toggle',
'val-satisfaction', 'val-health', 'delta-satisfaction', 'delta-health', 'fill-satisfaction', 'fill-health', 'val-housing', 'val-occupancy', 'val-hygiene', 'val-adults', 'val-children', 'val-workers', 'birth-box', 'birth-label', 'birth-pct', 'fill-birth', 'birth-note',
'focus-grid', 'focus-desc', 'upgrade-list', 'research-points', 'flow-list', 'flow-note', 'threat-list', 'log-list', 'category-tabs', 'build-cards', 'next-round', 'round-sub', 'end-overlay', 'end-badge', 'end-title', 'end-text', 'end-stats', 'next-level', 'restart-button', 'tutorial-button',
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
el.zoomIn = $('zoom-in');
el.zoomOut = $('zoom-out');
el.zoomReset = $('zoom-reset');
el.panUp = $('pan-up');
el.panDown = $('pan-down');
el.panLeft = $('pan-left');
el.panRight = $('pan-right');
el.mobileTutorialSlot = $('mobile-tutorial-slot');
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
el.upgradeList = $('upgrade-list');
el.researchPoints = $('research-points');
el.flowList = $('flow-list');
el.threatList = $('threat-list');
el.logList = $('log-list');
el.catTabs = $('category-tabs');
el.buildCards = $('build-cards');
el.endStats = $('end-stats');
el.shell = $('canvas-shell');
el.stage = $('board-stage');
el.canvas = $('map');
el.app = $('app');
el.skipLink = $('skip-link');
el.startWrap = $('start-main');
el.workspace = $('main-content');
el.startScreen = $('start-screen');
el.startHome = $('start-home');
el.startNew = $('start-new-panel');
el.startSaves = $('start-saves-panel');
el.startStats = $('start-stats-panel');
el.statsGrid = $('stats-grid');
el.achList = $('ach-list');
el.achCount = $('ach-count');
el.eventOverlay = $('event-overlay');
el.eventEyebrow = $('event-eyebrow');
el.eventTitle = $('event-title');
el.eventText = $('event-text');
el.eventChoices = $('event-choices');
el.toastStack = $('toast-stack');
el.weatherLabel = $('weather-label');
el.langButtons = $('lang-buttons');
el.startFoot = $('start-foot');
el.startManager = $('start-manager');
el.startColony = $('start-colony');
el.planetCards = $('planet-cards');
el.campaignList = $('campaign-list');
el.resumeList = $('resume-list');
el.savesExport = $('saves-export');
el.savesImport = $('saves-import');
el.savesImportFile = $('saves-import-file');
el.savesStatus = $('saves-status');
el.startError = $('start-error');
el.startCampaignBtn = $('start-campaign');
el.startSandboxBtn = $('start-sandbox');
el.campaignProgress = $('campaign-progress');
el.saveCount = $('save-count');
el.langSelect = $('lang-select');
el.langSelectGame = $('lang-select-game');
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
if ($('user-stats')) $('user-stats').addEventListener('click', function () { openStartView('stats', el.startStats); });
if ($('sound-toggle')) $('sound-toggle').addEventListener('click', toggleSound);
if (el.eventChoices) el.eventChoices.addEventListener('click', function (e) {
const btn = e.target.closest ? e.target.closest('[data-choice]') : null;
if (btn) chooseEvent(Number(btn.getAttribute('data-choice')));
});
Array.prototype.forEach.call(document.querySelectorAll('[data-start-back]'), function (btn) {
btn.addEventListener('click', backToStartHome);
});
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
el.savesExport.addEventListener('click', exportSaves);
el.savesImport.addEventListener('click', function () {
el.savesImportFile.value = '';
el.savesImportFile.click();
});
el.savesImportFile.addEventListener('change', function () {
importSavesFile(el.savesImportFile.files && el.savesImportFile.files[0]);
});
[el.startManager, el.startColony].forEach(function (input) {
input.addEventListener('keydown', function (e) {
if (e.key === 'Enter') { e.preventDefault(); startCampaignFromStart(); }
});
input.addEventListener('input', hideStartError);
});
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
if (cancelBtn) { tradeRespond('tradeCancel', cancelBtn.getAttribute('data-trade-cancel')); return; }
const counterBtn = e.target.closest ? e.target.closest('[data-trade-counter]') : null;
if (counterBtn) startTradeCounter(counterBtn.getAttribute('data-trade-counter'));
});
if ($('trade-to')) $('trade-to').addEventListener('change', function () {
if (tradeCounter && $('trade-to').value !== tradeCounter.from) resetTradeCounter();
});
if ($('research-give')) $('research-give').addEventListener('click', researchGive);
$('trade-offer').addEventListener('click', tradeOffer);
$('mp-leave').addEventListener('click', mpLeaveRoom);
$('save-game').addEventListener('click', handleSave);
$('to-start').addEventListener('click', showStart);
$('to-start-end').addEventListener('click', showStart);
renderFocusButtons();
el.focusGrid.addEventListener('click', function (e) {
const btn = e.target.closest ? e.target.closest('[data-focus]') : null;
if (btn) handleFocus(btn.getAttribute('data-focus'));
});
renderUpgradeButtons();
if (el.upgradeList) el.upgradeList.addEventListener('click', function (e) {
const btn = e.target.closest ? e.target.closest('[data-upgrade]') : null;
if (btn && !btn.disabled) handleUpgrade(btn.getAttribute('data-upgrade'));
});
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
el.tutorialToggle.addEventListener('click', function () {
tutorialOpen = !tutorialOpen;
el.tutorialList.hidden = !tutorialOpen;
el.tutorialToggle.setAttribute('aria-expanded', String(tutorialOpen));
el.tutorialToggle.textContent = tutorialOpen ? tr('Hide steps') : tr('Show all steps');
});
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
try {
renderer = R.createRenderer(el.canvas);
} catch (error) {
setHint('bad', tr('Canvas could not be started.'), tr(String(error && error.message ? error.message : error)));
return;
}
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
if (renderer && hover && renderer.ensureTileVisible(hover.x, hover.y)) updateZoomUI();
refreshHoverValid();
updateReadout();
scheduleDraw();
},
onTileClick: handlePlace,
onNextRound: handleNextRound,
onRestart: restartCurrent,
mapFocusKey: 'm',
onFocusMap: focusMap,
onZoomBy: function (factor, clientX, clientY) {
if (!renderer) return;
renderer.zoomBy(factor, clientX, clientY);
updateZoomUI();
scheduleDraw();
},
onZoomTo: function (value, clientX, clientY) {
if (!renderer) return;
renderer.setZoom(value, clientX, clientY);
updateZoomUI();
scheduleDraw();
},
onZoomReset: resetMapZoom,
onPan: function (dx, dy) {
if (!renderer) return;
renderer.panByScreen(dx, dy);
scheduleDraw();
},
getZoom: function () { return renderer ? renderer.getView().zoom : 1; },
});
if (el.zoomIn) el.zoomIn.addEventListener('click', function () { zoomMap(1.25); });
if (el.zoomOut) el.zoomOut.addEventListener('click', function () { zoomMap(0.8); });
if (el.zoomReset) el.zoomReset.addEventListener('click', resetMapZoom);
if (el.panLeft) el.panLeft.addEventListener('click', function () { panMapByTiles(-1, 0); });
if (el.panRight) el.panRight.addEventListener('click', function () { panMapByTiles(1, 0); });
if (el.panUp) el.panUp.addEventListener('click', function () { panMapByTiles(0, -1); });
if (el.panDown) el.panDown.addEventListener('click', function () { panMapByTiles(0, 1); });
updateZoomUI();
syncTutorialPlacement();
var mobileQuery = window.matchMedia('(max-width: 980px)');
if (mobileQuery.addEventListener) mobileQuery.addEventListener('change', syncTutorialPlacement);
else if (mobileQuery.addListener) mobileQuery.addListener(syncTutorialPlacement);
window.addEventListener('resize', function () { fitCanvas(); scheduleDraw(); });
if (typeof ResizeObserver !== 'undefined') {
const ro = new ResizeObserver(function () { fitCanvas(); scheduleDraw(); });
ro.observe(el.stage);
}
window.Exo.app = {
getState: function () { return state; },
getForecast: function () { return L.forecast(state); },
getSelectedTool: function () { return selectedTool; },
getView: function () { return renderer ? renderer.getView() : null; },
zoomBy: zoomMap,
panByTiles: panMapByTiles,
setZoom: function (value) { if (renderer) { renderer.setZoom(value); updateZoomUI(); scheduleDraw(); } },
resetZoom: resetMapZoom,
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
const initialLang = T.normalizeLanguage(profile.lang || T.detectLanguage());
const finishInit = function (lang) {
T.setLanguage(lang);
if (profile.lang !== lang) {
profile.lang = lang;
profile = P.saveProfile(profile);
}
T.apply(document);
const appVersionEl = $('app-version');
if (appVersionEl) appVersionEl.textContent = APP_VERSION;
MP.captureSessionLink();
A.setEnabled(profile.sound !== false);
updateSoundButton();
updateBrand();
showStart();
mpResumeSession();
document.addEventListener('visibilitychange', function () {
if (document.hidden) {
if (mp) { mpDetachStream(); mp.live = false; }
return;
}
if (mp) mpStartSync();
else mpResumeSession();
});
fitCanvas();
};
T.loadOrFallback(initialLang, APP_VERSION).then(function (lang) { finishInit(lang); });
}
if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
window.addEventListener('load', function () {
navigator.serviceWorker.register('sw.js').catch(function () {   });
});
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
