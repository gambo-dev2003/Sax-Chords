// Tonica service worker: works offline, picks up new versions as soon as it is online.
const VERSION = 'tonica-2.1.0';
const SHELL = [
  './',
  './index.html',
  './styles.css',
  './boot.js',
  './scene3d.js',
  './app.js',
  './manifest.webmanifest',
  './privacy.html',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
  './favicon-32.png',
  './fonts/accidentals.woff2',
  './fonts/besley.woff2',
  './fonts/besley-italic.woff2',
  './fonts/franklin.woff2',
  './fonts/franklin-ext.woff2',
  './fonts/hand.woff2',
  './fonts/noto-music.woff2',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches
      .open(VERSION)
      /* straight from the network: a copy left in the browser's own cache could belong to the old version */
      .then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Network first (with a short timeout) so updates arrive immediately; the cached copy when offline or slow.
function networkFirst(req, key) {
  return new Promise((resolve) => {
    let done = false;
    const fallback = () => caches.match(key || req).then((hit) => hit && !done && ((done = true), resolve(hit)));
    const timer = setTimeout(fallback, 3500);
    fetch(req)
      .then((r) => {
        if (r && r.ok) {
          const copy = r.clone();
          caches.open(VERSION).then((c) => c.put(key || req, copy));
        }
        clearTimeout(timer);
        if (!done) {
          done = true;
          resolve(r);
        }
      })
      .catch(() => {
        clearTimeout(timer);
        caches.match(key || req).then((hit) => {
          if (!done) {
            done = true;
            resolve(hit || Response.error());
          }
        });
      });
  });
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(networkFirst(req, './index.html'));
    return;
  }
  // Fonts never change: cache first
  if (url.pathname.includes('/fonts/')) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
    return;
  }
  e.respondWith(networkFirst(req));
});
