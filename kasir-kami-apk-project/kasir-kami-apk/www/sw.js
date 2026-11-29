const CACHE = 'kasir-kami-pos-v2-final-3';
const PRECACHE = ['./', './index.html','./manifest.webmanifest','./assets/tailwind.css','./assets/fonts.css','./assets/icons/icon-192.png','./assets/icons/icon-512.png','./assets/lucide.min.js','./assets/qrcode.min.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE).catch(() => {})).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(e.request);
    const net = fetch(e.request).then(r => { if (r && (r.status === 200 || r.type === 'opaque')) cache.put(e.request, r.clone()); return r; }).catch(() => null);
    return hit || (await net) || (e.request.mode === 'navigate' ? cache.match('./') : Response.error());
  }));
});
