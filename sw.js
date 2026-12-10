const CACHE = 'fazzini-v12';
const CORE = [
  './', './index.html', './negozio.html', './galline.html', './storia.html',
  './consegna.html', './sconti.html', './privacy.html', './app.html', './style.css', './cart.js', './manifest.webmanifest',
  './logo.png', './icon-192.png', './icon-512.png', './icon-maskable-512.png',
  './favicon-32.png', './apple-touch-icon.png', './cd-cover.png',
  './livornesi-bianche.jpg', './moroseta-bianco.jpg', './moroseta-nero.jpg', './paypal-qr.jpg'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  // Pagine e codice: prima la rete, cosi HTML e JavaScript restano
  // sempre della stessa versione (niente cache mista per chi ritorna).
  // Immagini e audio: prima la cache, per velocita.
  const fresh = e.request.mode === 'navigate' || /\.(html|js|css|webmanifest)$/.test(url.pathname) || url.pathname.endsWith('/');
  if (fresh) {
    e.respondWith(
      fetch(e.request).then(res => {
        if (res.ok) caches.open(CACHE).then(c => c.put(e.request, res.clone()));
        return res;
      }).catch(() => caches.match(e.request))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then(hit => {
      const net = fetch(e.request).then(res => {
        if (res.ok) caches.open(CACHE).then(c => c.put(e.request, res.clone()));
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
