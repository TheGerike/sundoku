// Minden kiadásnál emeld a verziót: ettől frissül a telefonokon.
const CACHE = 'sundoku-1.1.0', FILES = ['./', 'engine.js', 'levels.js', 'game.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-180.png', 'fonts/baloo-2-latin-500-normal.woff2', 'fonts/baloo-2-latin-ext-500-normal.woff2', 'fonts/baloo-2-latin-700-normal.woff2', 'fonts/baloo-2-latin-ext-700-normal.woff2', 'fonts/baloo-2-latin-800-normal.woff2', 'fonts/baloo-2-latin-ext-800-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
// csak a saját régi tárát törli, a címen futó többi alkalmazásét nem
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('sundoku-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), hit = await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true });
    if (hit) return hit;
    const r = await fetch(e.request); if (r.ok) c.put(e.request.mode === 'navigate' ? './' : e.request, r.clone()); return r;
  })());
});
