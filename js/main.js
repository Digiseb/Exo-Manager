/*
 * Exo-Manager – Steuerung
 * Verbindet Spiellogik, Zeichnen, Eingabe und Oberfläche.
 */
(function () {
  'use strict';

  const L = window.Exo.logic;
  const R = window.Exo.render;
  const I = window.Exo.input;
  const P = window.Exo.profile;
  const T = window.Exo.i18n;

  const $ = (id) => document.getElementById(id);
  function tr(text, params) { return T && typeof T.t === 'function' ? T.t(text, params) : String(text === undefined || text === null ? '' : text); }
  const ICONS = {
    home: 'b-home', oxygen: 'b-oxygen', greenhouse: 'b-greenhouse', clinic: 'b-clinic', solar: 'i-solar', wind: 'i-wind',
    mine: 'i-pick', siliconMine: 'i-silicon', iceDrill: 'i-drill', smelter: 'i-flame', fab: 'b-fab', waterPlant: 'i-water',
    treatment: 'b-treatment', fence: 'b-fence', link: 'i-cable',
  };
  const TONE_ICONS = { info: 'i-info', good: 'i-good', warn: 'i-warn', bad: 'i-bad' };
  const HOTKEY_LABELS = ['1', '2', '3', '4', '5'];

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
      const animating = renderer.render(state, { hover: hover, selectedTool: selectedTool, hoverValid: hoverValid, now: now, selected: selected, landing: landing });
      if (animating) scheduleDraw();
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
    if (el.buildingBody) el.buildingBody.innerHTML = html;
    const repairBtn = $('repair-button');
    if (repairBtn) repairBtn.addEventListener('click', handleRepairBuilding);
    card.hidden = false;
  }

  function handleRepairBuilding() {
    if (!state || selectedBuildingId === null) return;
    const b = findSelectedBuilding();
    if (!b) return;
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
      if (clearBuildingSelection()) setHint('info', tr('Selection cleared.'), tr('Pick a building below or change your focus.'));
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
      return '<button type="button" class="cat-btn' + (cat.id === activeCategory ? ' is-active' : '') + '" data-category="' + cat.id + '" role="tab" aria-selected="' + (cat.id === activeCategory) + '">' + escapeHtml(tr(cat.name)) + '</button>';
    }).join('');
  }

  function connectionLabel(id) {
    const rule = L.BUILDING_RULES[id];
    if (!rule) return tr('No connection needed');
    return rule.connect ? tr('Needs a connection') : tr('No connection needed');
  }

  function renderBuildCards() {
    const tools = L.TOOL_ORDER.filter(function (id) { return L.toolDef(id).category === activeCategory; });
    Object.keys(hotkeyMap).forEach(function (key) { delete hotkeyMap[key]; });
    tools.forEach(function (id, index) { hotkeyMap[HOTKEY_LABELS[index]] = id; });

    el.buildCards.innerHTML = tools.map(function (id, index) {
      const def = L.toolDef(id);
      const locked = state && L.missingCosts(state, id);
      const selected = selectedTool === id;
      const keep = L.isNetTool(id)
        ? tr('Ongoing: {upkeep}', { upkeep: tr(def.upkeep) })
        : tr('{connection} · Ongoing: {upkeep}', { connection: connectionLabel(id), upkeep: tr(def.upkeep) });
      return '<button type="button" class="build-card' + (selected ? ' is-selected' : '') + (locked ? ' is-locked' : '') + '" data-tool="' + id + '" style="--tone:' + def.accent + '" aria-pressed="' + selected + '" title="' + escapeHtml(tr(def.summary)) + '">' +
        '<span class="bc-ico"><svg class="icon" viewBox="0 0 24 24"><use href="#' + ICONS[def.icon] + '"/></svg></span>' +
        '<span class="bc-body">' +
          '<span class="bc-head"><span class="bc-name">' + escapeHtml(tr(def.name)) + '</span><kbd>' + HOTKEY_LABELS[index] + '</kbd></span>' +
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
      setHint('info', tr('Selection cleared.'), tr('Pick a building below or change your focus.'));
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
    const result = L.setFocus(state, focusId);
    if (!result.ok) return;
    updateUI();
    const def = L.FOCUSES[focusId];
    const next = L.tutorialInfo(state);
    let detail = tr(def.description);
    if (next && next.active) detail += ' ' + tr('Next goal: {title}', { title: tr(next.active.title) });
    autoSave();
    setHint('info', tr('Focus: {name}.', { name: tr(def.name) }), detail);
    scheduleDraw();
  }

  function handleNextRound() {
    if (!state || state.phase !== 'playing') return;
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
  }

  // Sprache wechseln: alle festen Texte und die laufende Oberfläche sofort neu beschriften.
  function changeLanguage(id) {
    const lang = T.setLanguage(id);
    profile.lang = lang;
    profile = P.saveProfile(profile);
    T.apply(document);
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
    if (state && state.phase === 'playing') P.setAutosave(state);
  }

  function beginGame(nextState) {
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

  function startSandboxGame(planetId) {
    beginGame(L.createGame(0, undefined, {
      planetId: planetId || profile.planetId,
      mode: 'sandbox', manager: profile.manager, colonyName: profile.colonyName,
    }));
    startLandingAnimation();
  }

  // Kompatibilität zur Debug-Schnittstelle: startet eine Kampagnen-Mission.
  function startLevel(levelIndex, seed) { startCampaignLevel(levelIndex, seed); }

  function restartCurrent() {
    if (!state) return;
    if (state.mode === 'sandbox') startSandboxGame(state.planetId);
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
      return '<button type="button" class="planet-card' + (selected ? ' is-selected' : '') + '" data-planet="' + planet.id + '" role="radio" aria-checked="' + selected + '" style="--planet:' + planet.color + '">' +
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

  // Anmeldung: ohne Konto zeigt die Startseite nur die Anmeldung (neues Konto oder Code).
  function renderAuth() {
    const user = P.currentUser();
    if (!user) {
      el.startGrid.hidden = true;
      el.startFoot.hidden = true;
      el.authPanel.hidden = false;
      el.userChip.hidden = true;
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
    el.authPanel.hidden = true;
    el.startGrid.hidden = false;
    el.startFoot.hidden = false;
    el.userChip.hidden = false;
    el.userChipName.textContent = tr('Signed in as {name}', { name: user });
  }

  function renderStart() {
    syncLanguageSelects();
    hideStartError();
    hideAuthError();
    renderAuth();
    if (!P.currentUser()) return;
    el.startManager.value = profile.manager;
    el.startColony.value = profile.colonyName;
    renderPlanets();
    renderCampaignList();
    renderResumeList();
  }

  function finishLogin(name) {
    profile = P.loadProfile();
    if (!profile.manager) profile.manager = name || P.currentUser();
    profile.lang = T.getLanguage();
    profile = P.saveProfile(profile);
    el.authName.value = '';
    el.authCode.value = '';
    el.authNewName.value = '';
    hideAuthError();
    renderStart();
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
    profile = P.loadProfile();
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
    startSandboxGame(profile.planetId);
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
    bar.style.width = Math.max(0, Math.min(100, pct)) + '%';
    bar.classList.toggle('low', Boolean(low));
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
    ['ore', 'silicon', 'ice', 'metal', 'chips', 'medicine', 'wastewater'].forEach(function (key) {
      $( 'stock-' + key).textContent = r[key];
    });
    const medChip = $('stock-chip-medicine');
    if (medChip) medChip.classList.toggle('is-warn', !ev.infection.safe && ev.infection.chance >= 0.2);
    const wasteChip = $('stock-chip-wastewater');
    wasteChip.classList.toggle('is-danger', r.wastewater > 30);
    wasteChip.classList.toggle('tone-warn', r.wastewater > 20 && r.wastewater <= 30);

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
    $('val-housing').textContent = pop.total + ' / ' + f.housing.capacity;
    $('val-adults').textContent = pop.adults;
    $('val-children').textContent = pop.children;

    const birthPct = Math.min(99, Math.floor(state.birthProgress * 100));
    let birthNote = '';
    let waiting = false;
    let birthLabel = tr('Birth progress');
    if (pop.total >= f.housing.capacity) {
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
    if (f.metal.produced > 0 || r.metal > 0) matRows.push(flowRow('i-metal', tr('Metal'), tr('+{n} smelted', { n: f.metal.produced }), '+' + f.metal.produced, 'pos', false));
    if (f.chips.produced > 0 || r.chips > 0) matRows.push(flowRow('i-chips', tr('Semiconductors'), tr('+{n} manufactured', { n: f.chips.produced }), '+' + f.chips.produced, 'pos', false));
    if (f.wastewater.produced > 0 || f.wastewater.treated > 0 || r.wastewater > 0) {
      const wClass = f.wastewater.after > 30 ? 'neg' : f.wastewater.after > 20 ? 'warn' : '';
      matRows.push(flowRow('i-wastewater', tr('Wastewater'), '+' + f.wastewater.produced + ' / −' + f.wastewater.treated, signed(f.wastewater.net), wClass, f.wastewater.after > 20));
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
    const wLevel = w.after > 30 ? 'danger' : w.after > 20 ? 'warn' : 'safe';
    const wLabel = tr('Stock {before} → {after} · Treatment plants handle {capacity} per round', { before: r.wastewater, after: w.after, capacity: w.capacity });
    threats.push('<div class="threat-row ' + wLevel + '">' +
      '<span class="threat-ico"><svg class="icon" viewBox="0 0 24 24"><use href="#i-recycle"/></svg></span>' +
      '<span class="threat-main"><b>' + escapeHtml(tr('Wastewater · {chance} extra risk', { chance: pct(Math.min(0.25, w.after / 100)) })) + '</b><small>' + escapeHtml(wLabel) + '</small></span>' +
      '<span class="threat-pill">' + escapeHtml(wLevel === 'danger' ? tr('overflowing') : wLevel === 'warn' ? tr('watch') : tr('under control')) + '</span></div>');
    el.threatList.innerHTML = threats.join('');

    // Chronik
    if (!state.log.length) {
      el.logList.innerHTML = '<li class="log-empty">' + escapeHtml(tr('No round completed yet.')) + '</li>';
    } else {
      el.logList.innerHTML = state.log.slice().reverse().slice(0, 4).map(function (entry) {
        return '<li data-tone="' + entry.tone + '"><span class="log-dot"></span><span class="log-round">' + escapeHtml(tr('R{n}', { n: entry.round })) + '</span><span>' + escapeHtml(entry.text) + '</span></li>';
      }).join('');
    }

    // Runden-Unterzeile
    $('round-sub').textContent = tr('Round {round} · {mode} · Goal: {target} inhabitants', { round: state.round, mode: state.mode === 'sandbox' ? tr('Sandbox') : tr('Mission {n}', { n: level.index + 1 }), target: level.target });
    renderBuildingInfo();
    updateReadout();
  }

  function updateReadout() {
    if (!el.readout) return;
    if (!hover || !state) { el.readout.textContent = tr('Field —'); return; }
    const coord = L.coordLabel(hover.x, hover.y);
    if (L.isBaseTile(state, hover.x, hover.y)) { el.readout.textContent = tr('Field {coord} · Base camp', { coord: coord }); return; }
    const b = L.buildingAt(state, hover.x, hover.y);
    if (b) { el.readout.textContent = tr('Field {coord} · {name}', { coord: coord, name: tr(L.BUILDINGS[b.type].name) }); return; }
    const tile = L.tileAt(state, hover.x, hover.y);
    const netsHere = [];
    if (L.utilityAt(state, hover.x, hover.y)) netsHere.push(tr(L.UTILITIES.link.name));
    if (L.fenceAt(state, hover.x, hover.y)) netsHere.push(tr(L.FENCE.name));
    let text = tr('Field {coord} · {rest}', { coord: coord, rest: (netsHere.length ? netsHere.join(' + ') + ' · ' : '') + tr(L.terrainName(tile ? tile.kind : 'regolith')) });
    if (tile && tile.deposit) text += ' · ' + tr(L.DEPOSIT_NAMES[tile.deposit]);
    el.readout.textContent = text;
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
      'val-satisfaction', 'val-health', 'delta-satisfaction', 'delta-health', 'fill-satisfaction', 'fill-health', 'val-housing', 'val-adults', 'val-children', 'birth-box', 'birth-label', 'birth-pct', 'fill-birth', 'birth-note',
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
    el.overlay = $('end-overlay');
    el.dialog = el.overlay.querySelector('.end-dialog');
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
    el.startScreen = $('start-screen');
    el.startGrid = $('start-grid');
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

    el.planetCards.addEventListener('click', function (e) {
      const card = e.target.closest ? e.target.closest('[data-planet]') : null;
      if (!card) return;
      profile.planetId = card.getAttribute('data-planet');
      hideStartError();
      renderPlanets();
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

    // Ende-Dialog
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
      setHint('bad', tr('Canvas could not be started.'), String(error && error.message ? error.message : error));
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
      canInteract: function () { return Boolean(state && state.phase === 'playing'); },
      getSelectedTool: function () { return selectedTool; },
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
      startSandbox: function (planetId) { startSandboxGame(planetId); },
      resume: resumeFromStart,
      showStart: showStart,
      getProfile: function () { return profile; },
      getUser: function () { return P.currentUser(); },
      logout: handleLogout,
      getLanguage: function () { return T.getLanguage(); },
      setLanguage: changeLanguage,
      save: handleSave,
    };

    // Sprache aus Profil, Speicher oder Browser übernehmen und feste Texte übersetzen.
    const initialLang = T.normalizeLanguage(profile.lang || T.detectLanguage());
    T.setLanguage(initialLang);
    if (profile.lang !== initialLang) {
      profile.lang = initialLang;
      profile = P.saveProfile(profile);
    }
    T.apply(document);

    // startLevel(0) wird nicht mehr automatisch aufgerufen: zuerst die Startseite zeigen.
    updateBrand();
    showStart();
    fitCanvas();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
