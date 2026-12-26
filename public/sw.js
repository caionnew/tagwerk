// Wird beim Bauen durch tools/build.js ersetzt (Version + Inhalts-Hash), damit installierte Apps jede neue Fassung erkennen.
const CACHE = 'tagwerk-dev';
// Bilder der Postkarten (seit 24.114.0): eigener Speicher, der bei neuen Fassungen bleibt; einmal geladen, offline da
const PICS = 'tagwerk-bilder';
// Aufnahmen der Lesetexte (seit 26.12.50): füllt die App selbst (part_ton.js), hier nur vor dem Aufräumen geschützt
const TON = 'tagwerk-ton';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];
// Am Browser-Zwischenspeicher vorbei laden: GitHub Pages erlaubt ihn 10 Minuten, sonst landen beim Update alte Dateien im neuen Cache
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache:'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== PICS && k !== TON).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Postkarten-Bilder von Wikimedia Commons: aus dem Speicher, sonst laden und ablegen. Mit CORS geladen, damit der Speicher die
  // echte Größe kennt (undurchsichtige Antworten zählen mehrere MB); scheitert das, ohne Speichern wie gewohnt
  if (url.hostname === 'upload.wikimedia.org') {
    e.respondWith(caches.open(PICS).then(c => c.match(req.url).then(hit => hit || fetch(req.url, { mode:'cors', credentials:'omit' })
      .then(res => { if (res.ok) c.put(req.url, res.clone()); return res; }).catch(() => fetch(req)))));
    return;
  }
  // Online-Dienste (Tatoeba, LanguageTool, Wiktionary, Audio) nie zwischenspeichern
  if (url.origin !== self.location.origin || url.pathname.includes('/ton/')) return;
  e.respondWith(caches.match(req, { ignoreSearch:true }).then(hit => {
    // Im Hintergrund beim Server nachfragen (kurz, mit ETag), statt dem Browser-Zwischenspeicher zu glauben
    const net = fetch(req.url, { cache:'no-cache', credentials:'same-origin' }).then(res => {
      if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined));
    return hit || net;
  }));
});
