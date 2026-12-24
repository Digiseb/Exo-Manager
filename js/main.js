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
  const A = window.Exo.audio || { play: function () {}, setEnabled: function () {}, isEnabled: function () { return true; } };
  const MP = window.Exo.mp || {
    available: function () { return Promise.resolve(false); },
    getSession: function () { return null; }, setSession: function () {}, clearSession: function () {},
    subscribe: function () { return function () {}; },
  };
  const MP_TRADE_RESOURCES = ['ore', 'silicon', 'ice', 'metal', 'chips', 'food', 'water', 'oxygen', 'energy', 'medicine'];
  const APP_VERSION = '1.30.0';

  // Mods (nur Daten, aus mods/*.json über js/mods-data.js) vor dem Profil laden,
  // damit ein gespeicherter Mod-Planet gültig bleibt. Fehler stoppen das Spiel nicht.
  const modsInfo = (function () {
    try {
      if (L && typeof L.loadMods === 'function') return L.loadMods((window.Exo && window.Exo.modData) || []);
    } catch (error) { /* Mods dürfen das Spiel nicht stoppen */ }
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
  let landing = null; // Startanimation: { start, x, y }
  let helperStep = ''; // merkt den letzten Tutorial-Schritt für die Sprechblasen-Animation
  let profile = P.loadProfile();
  let pendingAccount = null; // neues Konto, dessen Code gerade angezeigt wird
  let mapAnnouncerTimer = 0; // kurze Verzögerung, damit Screenreader die Kartenansage sicher lesen
  let startView = 'home'; // Startseite: 'home' | 'new' | 'saves' | 'mp' | 'auth' | 'stats'
  let authIntent = 'new'; // nach der Anmeldung: 'new' (neues Spiel) oder 'saves' (weiterspielen)
  let mp = null; // laufende Multiplayer-Sitzung: { code, token, view, inGame, ... }
  let tradeCounter = null; // Gegenangebot in Vorbereitung: { id, from }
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
      A.play('error');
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

  // Meldung für frisch freigespielte Gebäude aus dem Gebäude-Baum.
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

  // ---------------------------------------------------------------------------
  // Ereigniskarten
  // ---------------------------------------------------------------------------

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
    endless: 'Endless: free play without a round limit. Every {rounds} rounds a new stage begins: incidents become more likely and stronger, and consumption rises. Multiplayer keeps its fixed number of rounds.',
  };
  function modeInfo(id) { return L.GAME_MODES[L.normalizeGameMode(id)]; }
  function modeLabel(id) { return tr(modeInfo(id).name); }
  function modeDescription(id) { const m = modeInfo(id); return tr(MODE_DESCRIPTIONS[m.id], { rounds: m.rounds || L.ENDLESS.stageRounds }); }
  // Im Multiplayer fehlt „Endlos“: Dort gibt es immer eine feste Rundenzahl.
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

  // ---------------------------------------------------------------------------
  // Spielanleitung im Overlay (Markdown aus docs/)
  // ---------------------------------------------------------------------------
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

  // Sprache wechseln: Paket bei Bedarf nachladen, dann alle Texte neu beschriften.
  // Schlägt das Laden fehl, wechselt das Spiel auf Englisch.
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
    // Sichtbare Fehlermeldungen in der alten Sprache ausblenden; sie werden bei der nächsten Aktion neu gesetzt.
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

  // Forschungsbaum: Knöpfe einmal aufbauen, Zustand (erforscht, gesperrt, Kosten)
  // bei jedem Oberflächen-Update nur setzen, damit der Tastaturfokus bleibt.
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

  // Auf schmalen Bildschirmen steht der Tutorial-Assistent direkt unter der Karte
  // (zwischen Karte und Baumenü), auf großen Bildschirmen bleibt er in der Seitenleiste.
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

  // Spielstand-Sicherung: Export als JSON-Datei und Import einer solchen Datei.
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
      setTimeout(function () { try { URL.revokeObjectURL(url); } catch (error) { /* egal */ } }, 1000);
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
    // Gezielte Angebote sehen nur Absender und Empfänger.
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
    // Auswahllisten bei jedem Aufbau neu beschriften (Sprachwechsel), Auswahl bleibt erhalten.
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
      // Ein Gegenangebot gilt nur, solange der Empfänger noch der Antwortende ist.
      if (tradeCounter && tradeCounter.from !== toSel.value) resetTradeCounter();
    }
    renderMpResearch(view);
  }

  function resetTradeCounter() {
    tradeCounter = null;
    const hint = $('trade-counter');
    if (hint) { hint.hidden = true; hint.textContent = ''; }
  }

  // Gemeinsame Forschung: Fortschritt, Beitragende und Knopf für einen Halbleiter.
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
    // Gegenangebot: Ressourcen tauschen, Empfänger ist der Absender des Angebots.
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
    // Missionskarte zeigt im Multiplayer das gemeinsame Ziel.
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
    // Erfolge und Statistik gehören zum Benutzerkonto und öffnen nur angemeldet.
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
    if (el.eventOverlay) el.eventOverlay.hidden = true;
    el.app.hidden = true;
    el.startScreen.hidden = false;
    // Ein beendetes Multiplayer-Spiel wird beim Verlassen abgeschlossen.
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
    setRes('round', 'chip-round', 'res-round', 'sub-round', state.round, L.isEndless(state) ? tr('Endless · Stage {stage}', { stage: L.endlessStage(state) }) : tr('{mode} · Goal {target}', { mode: state.mode === 'sandbox' ? tr('Sandbox') : tr('Mission {n}', { n: level.index + 1 }), target: level.target }), '', '');

    // Lager (inklusive Medikamente)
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

    // Ressourcen-Flash nach Änderungen
    ['oxygen', 'food', 'water', 'energy'].forEach(function (key) {
      if (prevRes[key] !== undefined && prevRes[key] !== r[key]) flashChip('chip-' + key);
      prevRes[key] = r[key];
    });
    if (prevRes.medicine !== undefined && prevRes.medicine !== r.medicine) flashChip('stock-chip-medicine');
    prevRes.medicine = r.medicine;

    // Mission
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
      // Geburten laufen auch ohne freien Wohnraum; Überbelegung ist möglich.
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

    // Schwerpunkte
    Array.prototype.forEach.call(el.focusGrid.querySelectorAll('.focus-btn'), function (btn) {
      const active = btn.getAttribute('data-focus') === state.focus;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active);
    });
    $('focus-desc').textContent = tr(L.FOCUSES[state.focus].description);
    // Forschungsbaum
    renderUpgradeState();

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
    $('flow-note').textContent = (f.powerShortage ? tr('Energy shortage ahead') : tr('Forecast for round {round}', { round: state.round })) +
      (f.work && f.work.quarantineMult && f.work.quarantineMult < 1 ? ' · ' + tr('Quarantine: facilities run at {percent} % output', { percent: f.work.productivity }) : '') +
      (f.energy && f.energy.dust ? ' · ' + tr('Comet dust: solar arrays produce no power') : '');

    // Gefahrenlage
    function pct(p) { return Math.round(Math.max(0, Math.min(1, p)) * 100) + ' %'; }
    const threats = [];
    // Endlos-Modus: aktuelle Stufe und Prognose bis zur nächsten Stufe.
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
    // Zwischenfälle: Unfälle, Explosionen, Sauerstofflecks, tödliche Spiele, selten ein Mord.
    const inc = ev.incident || { chance: 0, safety: false };
    const incTone = inc.safety ? 'safe' : (inc.chance >= 0.15 ? 'warn' : 'safe');
    const incLabel = tr('Accidents, explosions, oxygen leaks, dangerous games and even a murderer can hit the colony. The Safety policy lowers the risk.') + ' ' +
      tr('A comet impact darkens the sky and stops solar power for several rounds. An earthquake damages buildings.');
    threats.push('<div class="threat-row ' + incTone + '">' +
      '<span class="threat-ico"><svg class="icon" viewBox="0 0 24 24"><use href="#i-flame"/></svg></span>' +
      '<span class="threat-main"><b>' + escapeHtml(tr('Incidents · {chance}', { chance: pct(inc.chance) })) + '</b><small>' + escapeHtml(incLabel) + '</small></span>' +
      '<span class="threat-pill">' + escapeHtml(inc.safety ? tr('protected') : tr('watch')) + '</span></div>');
    // Glücksfälle: positive Ereignisse als Gegenstück zu den Zwischenfällen.
    const fort = ev.fortune || { chance: 0 };
    if (fort.chance > 0) {
      threats.push('<div class="threat-row safe">' +
        '<span class="threat-ico"><svg class="icon" viewBox="0 0 24 24"><use href="#i-good"/></svg></span>' +
        '<span class="threat-main"><b>' + escapeHtml(tr('Good fortune · {chance}', { chance: pct(fort.chance) })) + '</b><small>' + escapeHtml(tr('A positive event can happen this round: freighter, harvest blessing, meteor shower, wedding boom, festival or medical team.')) + '</small></span>' +
        '<span class="threat-pill">' + escapeHtml(tr('possible')) + '</span></div>');
    }
    // Kometenstaub: Solaranlagen sind dunkel, nur Windräder und Wohnhabitate liefern Strom.
    if (f.energy && f.energy.dust) {
      const dustLeft = state.dust && typeof state.dust.roundsLeft === 'number' ? state.dust.roundsLeft : 0;
      threats.push('<div class="threat-row warn">' +
        '<span class="threat-ico"><svg class="icon" viewBox="0 0 24 24"><use href="#i-solar"/></svg></span>' +
        '<span class="threat-main"><b>' + escapeHtml(tr('Comet dust · {rounds} rounds left', { rounds: dustLeft })) + '</b><small>' + escapeHtml(tr('Solar arrays produce no power – only wind turbines and habitats supply energy. Wind turbines need an atmosphere.')) + '</small></span>' +
        '<span class="threat-pill">' + escapeHtml(tr('darkened')) + '</span></div>');
    }
    // Pandemie: kein Impfstoff. Quarantäne senkt Todesfälle, kostet aber Produktivität.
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
    // Zeigt, welche Kläranlagen wirklich zählen: nicht angeschlossene, Ruinen, halbe
    // Kraft bei Strommangel und anteilige Leistung bei Personalmangel.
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

    // Chronik
    if (!state.log.length) {
      el.logList.innerHTML = '<li class="log-empty">' + escapeHtml(tr('No round completed yet.')) + '</li>';
    } else {
      el.logList.innerHTML = state.log.slice().reverse().slice(0, 4).map(function (entry) {
        return '<li data-tone="' + entry.tone + '"><span class="log-dot"></span><span class="log-round">' + escapeHtml(tr('R{n}', { n: entry.round })) + '</span><span>' + escapeHtml(entry.key ? tr(entry.key, entry.params || {}) : entry.text) + '</span></li>';
      }).join('');
    }

    // Runden-Unterzeile
    $('round-sub').textContent = tr('Round {round} · {mode} · Goal: {target} inhabitants', { round: state.round, mode: state.mode === 'sandbox' ? (L.isEndless(state) ? tr('Endless') : tr('Sandbox')) : tr('Mission {n}', { n: level.index + 1 }), target: level.target });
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

  // Zoom-Anzeige und Knöpfe der Karte aktualisieren.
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

  // Karte um ganze Felder verschieben (Pfeilknöpfe an den Rändern).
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

    // Startseite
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
    if ($('user-stats')) $('user-stats').addEventListener('click', function () { openStartView('stats', el.startStats); });
    if ($('sound-toggle')) $('sound-toggle').addEventListener('click', toggleSound);
    if (el.eventChoices) el.eventChoices.addEventListener('click', function (e) {
      const btn = e.target.closest ? e.target.closest('[data-choice]') : null;
      if (btn) chooseEvent(Number(btn.getAttribute('data-choice')));
    });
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

    // Forschungsbaum
    renderUpgradeButtons();
    if (el.upgradeList) el.upgradeList.addEventListener('click', function (e) {
      const btn = e.target.closest ? e.target.closest('[data-upgrade]') : null;
      if (btn && !btn.disabled) handleUpgrade(btn.getAttribute('data-upgrade'));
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
        // Tastatur-Cursor: Ausschnitt folgt dem Feld, wenn es außerhalb liegt.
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

    // Tutorial-Assistent auf schmalen Bildschirmen direkt unter die Karte holen.
    syncTutorialPlacement();
    var mobileQuery = window.matchMedia('(max-width: 980px)');
    if (mobileQuery.addEventListener) mobileQuery.addEventListener('change', syncTutorialPlacement);
    else if (mobileQuery.addListener) mobileQuery.addListener(syncTutorialPlacement);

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

    // Sprache aus Profil, Speicher oder Browser übernehmen, nur dieses Paket laden und feste Texte übersetzen.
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

      // Sitzungslink (#mp=CODE:TOKEN) übernehmen, bevor die Startseite aufgebaut wird.
      MP.captureSessionLink();

      // startLevel(0) wird nicht mehr automatisch aufgerufen: zuerst die Startseite zeigen.
      A.setEnabled(profile.sound !== false);
      updateSoundButton();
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
    };
    // Bei Ladefehler startet das Spiel auf Englisch (loadOrFallback).
    T.loadOrFallback(initialLang, APP_VERSION).then(function (lang) { finishInit(lang); });
  }

  // PWA: Service Worker für den Offline-Modus registrieren (nur über http/https).
  if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { /* Offline-Modus nicht verfügbar */ });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
