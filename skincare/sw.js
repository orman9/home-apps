// Keeps the app working with no signal. Shows the saved copy at once and fetches a newer one for next time.
const APP = 'skincare-', CACHE = APP + '1622b3bbc1';
const FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'fonts/archivo-500.woff2', 'fonts/archivo-700.woff2', 'fonts/archivo-800.woff2', 'fonts/serif-400.woff2'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(APP) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request)));
});
