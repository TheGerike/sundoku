// Minden kiadásnál emeld a verziót: ettől frissül a telefonokon.
const CACHE = 'sundoku-1.7.0', FILES = ['./', 'engine.js', 'levels.js', 'quiz.js', 'deeds.js', 'game.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-180.png', 'fonts/baloo-2-latin-500-normal.woff2', 'fonts/baloo-2-latin-ext-500-normal.woff2', 'fonts/baloo-2-latin-700-normal.woff2', 'fonts/baloo-2-latin-ext-700-normal.woff2', 'fonts/baloo-2-latin-800-normal.woff2', 'fonts/baloo-2-latin-ext-800-normal.woff2'];
let old = false;
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
// csak a saját régi tárát törli, a címen futó többi alkalmazásét nem
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => (old = k.some(n => /^sundoku-(1\.0\.|1\.1\.|1\.2\.[01]$)/.test(n)), Promise.all(k.filter(n => n.startsWith('sundoku-') && n !== CACHE).map(n => caches.delete(n))))).then(() => self.clients.claim()).then(async () => {
  // az 1.2.2 előtti oldalak nem tudnak maguktól újratölteni, őket innen frissítjük
  if (old) for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate?.(c.url)?.catch?.(() => {});   // nem várjuk meg: az oldal épp ránk vár
})));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || e.request.url.includes('version.json')) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), hit = await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true });
    if (hit) return hit;
    const r = await fetch(e.request); if (r.ok) c.put(e.request.mode === 'navigate' ? './' : e.request, r.clone()); return r;
  })());
});
