// AppQora Store service worker: offline fallback + update notification.
const CACHE = 'appqora-store-v3';
const SHELL = ['./', 'index.html', 'logo.png', 'icon-192.png', 'icon-512.png', 'icon-maskable.png', 'splash.jpg', 'manifest.webmanifest'];
self.addEventListener('install', e => {
  // No skipWaiting here: the page shows an "update available" bar and asks the worker to activate.
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))));
});
self.addEventListener('message', e => { if (e.data === 'SKIP') self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(
    fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); } return res; })
      .catch(() => caches.match(r).then(m => m || (r.mode === 'navigate' ? caches.match('./') : undefined)))
  );
});
