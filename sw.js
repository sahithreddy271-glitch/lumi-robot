// Minimal service worker: just enough to make the page installable and let it
// still open (showing a cached copy) if there's no internet for a moment.
const CACHE = 'lumi-v14';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', e => { self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (new URL(e.request.url).origin !== location.origin) return;   // never touch camera / AI requests
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
