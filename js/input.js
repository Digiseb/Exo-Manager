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
    let lastHover = null;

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
    function onPointerDown(e) {
      if (e.button !== undefined && e.button !== 0) return;
      const tile = options.toTile(e.clientX, e.clientY);
      if (!tile) return;
      if (e.pointerType === 'touch') { lastHover = tile; options.onHoverChange(tile); }
      else updateHover(e.clientX, e.clientY);
      if (interactive()) options.onTileClick(tile);
      if (e.pointerType === 'touch') { e.preventDefault(); window.setTimeout(clearHover, 220); }
    }
    function onPointerLeave(e) { if (e.pointerType !== 'touch') clearHover(); }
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
      if (e.key === 'Escape') { if (interactive()) options.onSelectTool(null); return; }
      if (Object.prototype.hasOwnProperty.call(hotkeys, e.key)) { if (interactive()) { e.preventDefault(); toggleTool(hotkeys[e.key]); } return; }
      if (nextRoundKey && e.key.toLowerCase() === nextRoundKey) { if (interactive()) { e.preventDefault(); options.onNextRound(); } }
    }

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('pointercancel', clearHover);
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
        canvas.removeEventListener('pointercancel', clearHover);
        canvas.removeEventListener('contextmenu', onContextMenu);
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
