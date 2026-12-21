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
    const activePointers = new Map(); // aktive Finger (für Zwei-Finger-Zoom)
    let drag = null; // laufender Zeiger: { id, startX, startY, lastX, lastY, moved, button }
    let pinch = null; // laufende Zwei-Finger-Geste: { startDist, lastMidX, lastMidY, startZoom }
    const DRAG_THRESHOLD = 6; // Pixel, ab denen ein Ziehen die Karte verschiebt statt zu klicken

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
      try { canvas.setPointerCapture(pointerId); } catch (error) { /* egal */ }
    }
    function releasePointer(pointerId) {
      if (!canvas.releasePointerCapture || pointerId === undefined) return;
      try { canvas.releasePointerCapture(pointerId); } catch (error) { /* egal */ }
    }

    function onPointerDown(e) {
      if (e.pointerType === 'touch') {
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (activePointers.size >= 2) {
          // Zwei Finger: zoomen und verschieben statt klicken.
          drag = null;
          pinch = null;
          clearHover();
          updatePinch();
          if (e.cancelable) e.preventDefault();
          return;
        }
      } else if (e.button !== undefined && e.button !== 0) {
        // Rechte oder mittlere Maustaste: Karte verschieben.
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

    // Klick erst beim Loslassen auslösen, damit Ziehen die Karte verschiebt und nicht baut.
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
      // Touch-Hover erst nach dem Loslassen des Fingers löschen, nicht schon während des Haltens.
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

    // Mausrad oder Trackpad: um den Zeiger herum zoomen.
    function onWheel(e) {
      if (!options.onZoomBy) return;
      if (e.cancelable) e.preventDefault();
      const unit = e.deltaMode === 1 ? 0.045 : 0.0015;
      const factor = Math.exp(-e.deltaY * unit);
      options.onZoomBy(factor, e.clientX, e.clientY);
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
