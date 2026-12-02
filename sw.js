/* Blackveil — offline cache
   Pages and content.js go to the network FIRST, so a new deploy shows up
   on the next load instead of being hidden by the old copy.
   Images, songs and icons are served from cache first (they never change). */

const CACHE = 'blackveil-v24';

const CORE = [
  './',
  './index.html',
  './content.js',
  './manifest.json',
  './icon.png',
  './icon-192.png',
  './icon-512.png',
  './favicon-32.png',
  './maskable-512.png',
  './blackveil-logo.jpg',
  './bg-horror.jpg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.allSettled(CORE.map((u) => c.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then((list) => {
        /* a visitor still on the old worker gets moved to the new build straight away */
        list.forEach((client) => {
          try { client.navigate(client.url); } catch (e) {}
        });
      })
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== location.origin) return;   // fonts / outbound links: straight to the network

  const isPage = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('index.html');
  const isText = url.pathname.endsWith('.js') || url.pathname.endsWith('.json');

  if (isPage || isText) {
    /* network first — a fresh deploy wins, the cache is only the offline fallback */
    e.respondWith(
      fetch(req, { cache: 'no-store' })
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then((hit) => hit || caches.match('./index.html'))
        )
    );
    return;
  }

  /* everything else: cache first, refresh in the background */
  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});