/* Blackveil — offline cache
   Pages and content.js go to the network FIRST, so a new deploy shows up
   on the next load instead of being hidden by the old copy.
   Images, songs and icons are served from cache first (they never change). */

const CACHE = 'blackveil-v29';

const CORE = [
  './',
  './index.html',
  './content.js',
  './site.css',
  './manifest.json',
  './icon.png',
  './icon-192.png',
  './icon-512.png',
  './favicon.ico',
  './favicon-32.png',
  './maskable-512.png',
  './blackveil-logo.jpg',
  './social.png',
  './bg-horror.jpg',
  './bg-horror-portrait.jpg'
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
  if (url.origin !== location.origin) return;

  const isPage = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html');
  const isText = url.pathname.endsWith('.js') || url.pathname.endsWith('.json') || url.pathname.endsWith('.css');

  if (isPage || isText) {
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

  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => hit);
      return hit ? ranged(req, hit) : net;
    })
  );
});

/* Cached songs are stored whole. A seek asks for a byte range, so slice
   the cached file and answer 206 — otherwise the progress bar cannot move. */
function ranged(req, res) {
  const range = req.headers.get('range');
  if (!range || !res || res.status !== 200) return Promise.resolve(res);
  return res.arrayBuffer().then((buf) => {
    const size = buf.byteLength;
    const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    if (!m || !size) return res;
    let start = m[1] ? parseInt(m[1], 10) : 0;
    let end = m[2] ? parseInt(m[2], 10) : size - 1;
    if (!m[1] && m[2]) {
      start = Math.max(size - parseInt(m[2], 10), 0);
      end = size - 1;
    }
    if (start >= size) {
      return new Response(null, {
        status: 416,
        headers: { 'Content-Range': 'bytes */' + size }
      });
    }
    end = Math.min(end, size - 1);
    const slice = buf.slice(start, end + 1);
    const headers = new Headers(res.headers);
    headers.set('Content-Range', 'bytes ' + start + '-' + end + '/' + size);
    headers.set('Content-Length', String(slice.byteLength));
    headers.set('Accept-Ranges', 'bytes');
    return new Response(slice, { status: 206, statusText: 'Partial Content', headers: headers });
  });
}
