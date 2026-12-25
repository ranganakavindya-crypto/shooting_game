/* Keeps a copy of the game on the phone, so it opens fast and works without internet. It fetches updates quietly for next time. */
const CACHE = 'black-pine-5', FILES = ['./', 'index.html', 'style.css', 'three.min.js', 'screen.js', 'soldiers.js', 'nature.js', 'kit.js', 'game.js', ...['m01', 'm03', 'm04', 'young', 'f01', 'f02'].map(n => `soldiers/${n}.js`), 'app.webmanifest', 'icon-192.png', 'icon-512.png', 'fonts/saira-stencil-one.woff2', 'fonts/sofia-sans-condensed.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('black-pine-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => { const old = await c.match(e.request, {ignoreSearch:true}), fresh = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }); if (old) { e.waitUntil(fresh.catch(() => {})); return old; } return fresh; }));
});
