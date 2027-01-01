// Service Worker ohne Browser: was er beim Installieren lädt, woher die Seite beim Öffnen kommt, und dass er eine fremde Fassung nicht annimmt
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path'), vm = require('vm');
const SW = fs.readFileSync(path.join(__dirname, '..', '..', 'public', 'sw.js'), 'utf8').replace("'tagwerk-dev'", "'tagwerk-9.9.9-abc'"), BASE = 'https://x.test/tagwerk/';
function worker(pageText, { offline = false } = {}){
  const on = {}, net = [], stores = new Map(), abs = u => new URL(typeof u === 'string' ? u : u.url, BASE).href, bare = u => u.split('?')[0];
  const open = n => { if (!stores.has(n)) stores.set(n, new Map()); const m = stores.get(n); return {
    match:async (r, o) => { const u = abs(r), k = [...m.keys()].find(x => (o && o.ignoreSearch ? bare(x) === bare(u) : x === u)); return k ? m.get(k).clone() : undefined; },
    put:async (r, res) => { m.set(abs(r), res); }, async addAll(rs){ for (const r of rs) m.set(abs(r), await fetch_(r)); } }; };
  const fetch_ = async r => { const u = abs(r); net.push(u.replace(BASE, '')); if (offline) throw new TypeError('offline'); return new Response(/manifest|png/.test(u) ? 'x' : pageText); };
  const box = { self:{ addEventListener:(t, f) => { on[t] = f; }, skipWaiting:async () => {}, clients:{ claim(){} }, location:new URL(BASE + 'sw.js') }, caches:{ open:async n => open(n), keys:async () => [...stores.keys()], delete:async k => stores.delete(k) }, fetch:fetch_, URL, Request:class { constructor(u){ this.url = abs(u); } }, Response };
  vm.runInNewContext(SW, box);
  const install = async () => { let p; on.install({ waitUntil:x => { p = x; } }); await p; }, activate = async () => { let p; on.activate({ waitUntil:x => { p = x; } }); await p; };
  const get = async (u, mode = 'no-cors') => { let p = null; on.fetch({ request:{ url:abs(u), method:'GET', mode }, respondWith:x => { p = x; } }); return p ? (await p).text() : null; };
  return { install, activate, get, net, stores };
}
const PAGE = '<meta name="version" content="tagwerk-9.9.9-abc">neu';

test('Installieren: die Seite einmal, dazu Manifest und Symbole; danach kommt alles ohne Netz, auch mit Anhängsel und als index.html', async () => {
  const w = worker(PAGE); await w.install(); w.stores.set('tagwerk-alt', new Map()); w.stores.set('tagwerk-ton', new Map()); await w.activate();
  assert.deepEqual(w.net, ['?tagwerk-9.9.9-abc', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png']);
  assert.deepEqual([...w.stores.keys()].sort(), ['tagwerk-9.9.9-abc', 'tagwerk-ton']);
  w.net.length = 0;
  for (const [u, m] of [['./', 'navigate'], ['./?a=daily', 'navigate'], ['./index.html', 'navigate'], ['./icon-192.png']]) assert.ok(await w.get(u, m), u);
  assert.deepEqual(w.net, [], 'Ein Start lädt und schreibt nichts');
  assert.equal(await w.get('./ton/index.json'), null); assert.equal(await w.get('https://tatoeba.org/x'), null);
});
test('Gehört die Seite zu einer anderen Version, scheitert die Installation, und die alte App bleibt', async () => {
  const w = worker('<meta name="version" content="tagwerk-9.9.8-old">alt'); await assert.rejects(w.install(), /Seite gehört nicht/); assert.deepEqual([...w.stores.keys()], [], 'nichts Halbes im Speicher');
});
test('Hat der Browser den Speicher geräumt, kommt die Seite aus dem Netz und liegt beim nächsten Mal wieder da', async () => {
  const w = worker(PAGE); await w.install(); w.stores.clear(); w.net.length = 0;
  assert.equal(await w.get('./?text=hej', 'navigate'), PAGE); assert.equal(w.net.length, 1); assert.equal(await w.get('./', 'navigate'), PAGE); assert.equal(w.net.length, 1);
});
