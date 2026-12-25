// Keeps a copy of the game on the phone so solo play works offline.
// It asks the internet for the newest version first, and uses the copy if there is no signal.
const NAME = 'restawhile-13';
const FILES = ['./', 'index.html', 'app.js', 'part-net.js', 'part-chunk.js', 'config.js', 'manifest.webmanifest', 'head-600.woff2', 'body-400.woff2', 'body-700.woff2', 'icon-180.png', 'icon-192.png',
  ...['moves', 'props', 'gear', 'knight', 'brute', 'thief', 'witch', 'archer', 'husk', 'guard', 'stalker', 'seer'].map(m => 'models/' + m + '.glb')];
self.addEventListener('install', e => { e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== NAME && /^(side-quest|restawhile)-/.test(k)).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then(r => { if (r.ok) { const copy = r.clone(); caches.open(NAME).then(c => c.put(e.request, copy)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./'))));
});
