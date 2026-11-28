// Service Worker: Spiel offline verfuegbar machen.
// Strategie: erst aus dem Cache antworten, im Hintergrund aktualisieren.
// Nach einer neuen Veroeffentlichung sehen Spieler die neue Version beim naechsten Oeffnen.
const CACHE = 'pruefungsfit-v5';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/style.css',
  './vendor/three.module.min.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './src/main.js',
  './src/parser.js',
  './src/exam.js',
  './src/storage.js',
  './src/game.js',
  './src/world.js',
  './src/mouse.js',
  './src/ui-card.js',
  './src/icons.js',
  './src/audio.js',
  './src/preview.js',
  './src/view.js',
  './src/certificate.js',
  './src/glossary.js',
  './src/boss.js',
  './src/achievements.js',
  './src/data/fragen.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(e.request, { ignoreSearch: true });
      const network = fetch(e.request)
        .then((res) => {
          if (res.ok) cache.put(e.request, res.clone());
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
