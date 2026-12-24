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
  const loaded = {}; // Sprachen, deren Paket bereits geladen wurde
  const pending = {}; // laufende Ladevorgänge je Sprache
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

  function isPluralEntry(value) {
    return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
  }

  // Neue Sprachpakete ergänzen; vorhandene Schlüssel der Sprache werden überschrieben.
  // Ein Wert ist entweder ein Text oder ein Pluralobjekt { one, few, many, two, zero, other }.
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

  // Lädt das Sprachpaket als eigenes Skript (js/lang/<code>.js) nur bei Bedarf.
  // Liefert ein Promise, das true (geladen) oder false (Fehler) ergibt.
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

  // Lädt die Sprache; schlägt das fehl, fällt es auf Englisch zurück.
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

  // Zahl, nach der sich die Pluralform richtet: der erste Zahlenwert in params in dieser Reihenfolge.
  // So funktioniert die Pluralform auch in gespeicherten Protokolltexten, die nur key und params haben.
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
    } catch (error) { /* Ausweichlösung unten */ }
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

  // Text in der aktuellen Sprache. Fehlt eine Übersetzung, bleibt der englische Basistext stehen.
  // Bei Pluralobjekten wählt count (oder die Zahl in params) die Form nach Intl.PluralRules.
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

  // Übersetzt alle Elemente mit data-i18n* im Dokument (oder in rootEl).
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
