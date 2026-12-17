/* Secteur 7 : service worker minimal, pour installer le jeu comme une application.
   La page et assets/index.json sont toujours demandés au réseau d'abord : une nouvelle
   version du jeu s'affiche tout de suite. Les fichiers de assets/ sont gardés hors ligne. */
const CACHE = 'secteur7-v20';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(CORE).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== location.origin) return;

  // page du jeu et liste des données (assets/index.json) : réseau d'abord, cache seulement si hors ligne
  const accept = req.headers.get('accept') || '';
  const isIndex = url.pathname.endsWith('/assets/index.json');
  if (req.mode === 'navigate' || accept.includes('text/html') || isIndex) {
    e.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req).then(r => r || (isIndex ? null : caches.match('./index.html'))))
    );
    return;
  }

  // données du jeu (assets/tex, assets/snd...) : cache tout de suite, mise à jour en arrière-plan
  if (url.pathname.includes('/assets/')) {
    e.respondWith(
      caches.match(req).then(hit => {
        const net = fetch(req).then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
          }
          return res;
        }).catch(() => hit || Response.error());
        return hit || net;
      })
    );
    return;
  }

  // icônes, manifeste, service worker : cache d'abord, réseau ensuite
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
      }
      return res;
    }))
  );
});
