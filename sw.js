/*
 * Exo-Manager – Service Worker für den Offline-Modus
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 *
 * Hält die App-Hülle (Startseite, Gestaltung, Skripte, Symbole) und bereits
 * geladene Dateien (Sprachpakete, Anleitung) im Cache. So läuft der
 * Einzelspieler auch ohne Internet. Multiplayer braucht weiter den Server.
 * CACHE_VERSION wird von scripts/build.js auf den Stand von VERSION gesetzt;
 * bei jedem Release ändert sich damit der Cache-Name und alte Caches werden
 * gelöscht. /api/ wird nie gecacht.
 */
'use strict';

const CACHE_VERSION = '1.31.0';
const CACHE_NAME = 'exo-manager-' + CACHE_VERSION;
const CORE = [
  './',
  'index.html',
  'styles.css?v=' + CACHE_VERSION,
  'js/app.bundle.js?v=' + CACHE_VERSION,
  'js/lang/en.js?v=' + CACHE_VERSION,
  'js/lang/de.js?v=' + CACHE_VERSION,
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'images/titelbild.jpg',
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(CORE.map(function (url) {
        return new Request(url, { cache: 'reload' });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (key) {
        return key.indexOf('exo-manager-') === 0 && key !== CACHE_NAME;
      }).map(function (key) { return caches.delete(key); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  const request = event.request;
  if (request.method !== 'GET') return;
  let url;
  try { url = new URL(request.url); } catch (error) { return; }
  if (url.origin !== self.location.origin) return;
  if (url.pathname.indexOf('/api/') === 0) return;

  // Seitenaufruf: erst Netz, sonst die gespeicherte Startseite.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).then(function (response) {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) { cache.put('index.html', copy); });
        }
        return response;
      }).catch(function () {
        return caches.match('index.html').then(function (hit) {
          return hit || caches.match('./');
        });
      })
    );
    return;
  }

  // Alles andere: erst Cache, sonst Netz; erfolgreiche Antworten landen im Cache
  // (z. B. Sprachpakete, die beim Sprachwechsel nachgeladen werden).
  event.respondWith(
    caches.match(request).then(function (hit) {
      if (hit) return hit;
      return fetch(request).then(function (response) {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) { cache.put(request, copy); });
        }
        return response;
      });
    })
  );
});
