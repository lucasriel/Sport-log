// Erst das Netz, damit Updates sofort da sind. Ohne Empfang die gespeicherte Fassung.
const C = 'sport-log-1', FILES = ['./', 'archivo.woff2', 'icon-192.png', 'manifest.webmanifest'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const cached = () => caches.match(e.request, {ignoreSearch: true}).then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : Response.error()));
  const net = fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; });
  net.catch(() => {});
  // Bei sehr schlechtem Empfang nicht ewig warten
  const slow = new Promise(ok => setTimeout(() => caches.match(e.request, {ignoreSearch: true}).then(r => r && ok(r)), 3500));
  e.respondWith(Promise.race([net, slow]).catch(cached));
});
