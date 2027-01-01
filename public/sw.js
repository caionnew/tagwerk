// Wird beim Bauen durch tools/build.js ersetzt (Version + Inhalts-Hash), damit installierte Apps jede neue Fassung erkennen.
const CACHE = 'tagwerk-dev';
// Bilder der Postkarten (seit 24.114.0): eigener Speicher, der bei neuen Fassungen bleibt; einmal geladen, offline da
const PICS = 'tagwerk-bilder';
// Aufnahmen der Lesetexte (seit 26.12.50): füllt die App selbst (part_ton.js), hier nur vor dem Aufräumen geschützt
const TON = 'tagwerk-ton';
const ASSETS = ['./manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];
// Am Browser-Zwischenspeicher vorbei laden: GitHub Pages erlaubt ihn 10 Minuten, sonst landen beim Update alte Dateien im neuen Cache.
// Die Seite nur einmal, als „./“ (bis 27.1.13 lud jede neue Version sie dreimal), und nur, wenn sie zu dieser Datei gehört: Verteilt GitHub
// die neue Seite später als sw.js, scheitert die Installation, und der Browser versucht es beim nächsten Öffnen noch einmal
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const page = await fetch(`./?${CACHE}`, { cache:'reload' });
    if (!page.ok || !(await page.clone().text()).includes(`content="${CACHE}"`)) throw new Error('Seite gehört nicht zu dieser Version');
    const c = await caches.open(CACHE); await c.put('./', page);
    await c.addAll(ASSETS.map(u => new Request(u, { cache:'reload' })));
    await self.skipWaiting();
  })());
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
  // Aus dem eigenen Speicher, ohne Nachfragen: Eine neue Version meldet sich über diese Datei hier, nach der der Browser bei jedem Öffnen
  // fragt. Bis 27.1.13 schrieb jeder Start die ganze Seite (4 MB) neu in den Speicher, auch wenn sich nichts geändert hatte. Fehlt etwas
  // (der Browser hat den Speicher geräumt), kommt es aus dem Netz und wieder hinein
  const key = req.mode === 'navigate' || url.pathname.endsWith('/index.html') ? './' : req;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), hit = await c.match(key, { ignoreSearch:true });
    if (hit) return hit;
    const res = await fetch(req); if (res.ok) await c.put(key, res.clone());
    return res;
  })());
});
