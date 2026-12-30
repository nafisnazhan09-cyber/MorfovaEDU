// Sentiasa ambil versi terkini dari internet; salinan simpanan hanya untuk luar talian
const CACHE = 'morfova-v3';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    fetch(r, {cache: 'no-cache'}).then(res => {
      if (res.ok) { const salin = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(r, salin))); }
      return res;
    }).catch(() => caches.match(r, {ignoreSearch: true}).then(x => x || Response.error()))
  );
});
