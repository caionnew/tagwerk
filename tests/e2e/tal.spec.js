// Alltagssprache: Hördiktat aus einer Aufnahme mit verschliffen gesprochenen Sätzen (part_tal.js)
const { test, expect, APP, seed, freshDB, stored } = require('./helpers'), { loadApp } = require('../helpers/load.js');
const app = loadApp();
// Tonelement mit eigener Uhr (wie in aufnahme.spec.js), zehnmal so schnell
const fakes = () => {
  window.__ton = [];
  window.Audio = class {
    constructor(){ this.at = 0; this.from = 0; this.paused = true; this.ended = false; this.playbackRate = 1; this.log = []; window.__ton.push(this); }
    canPlayType(){ return 'probably'; }
    get currentTime(){ return this.paused ? this.at : this.at + (performance.now() - this.from) / 100 * this.playbackRate; }
    set currentTime(v){ this.at = v; this.from = performance.now(); }
    play(){ this.paused = false; this.from = performance.now(); this.log.push([this.at, this.playbackRate]); return Promise.resolve(); }
    pause(){ if (this.paused) return; this.at = this.currentTime; this.paused = true; setTimeout(() => this.onpause && this.onpause(), 0); }
  };
};
test('Alltagssprache: zehn Sätze aus der Aufnahme, nur der eigene Satz klingt; Gesprochenes hingeschrieben ist fast richtig und wird erklärt', async ({ page }) => {
  await page.addInitScript(fakes);
  const t = [...Array(21).keys()].map(i => i * 10), h = app.get('hash')(app.get('talText')('sv', 0));
  await page.route('**/ton/**', r => (r.request().url().endsWith('index.json') ? r.fulfill({ json:{ v:1, texte:{ 'sv:tal-1':{ f:'sv-tal-1.0a0a0a0a.ogg', h, t, v:'Zubenelgenubi' } } } }) : r.fulfill({ contentType:'audio/ogg', body:'ton' })));
  await seed(page, freshDB('sv')); await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]'); await page.click('[data-a=tal]');
  await expect(page.locator('.kicker')).toContainText('Alltagssprache');
  // Satz an der Zeit erkennen, zu der die Aufnahme eingestiegen ist
  await expect.poll(() => page.evaluate(() => window.__ton.flatMap(x => x.log).length)).toBeGreaterThan(0);
  const at = () => page.evaluate(() => { const x = window.__ton.find(y => y.log.length); return { from:x.log[x.log.length - 1][0], now:x.currentTime, off:x.paused, rate:x.log[x.log.length - 1][1] }; });
  const first = await at(), k = first.from / 10, x = app.get('talParse')(app.get('ALLTAG').sv[0][k][0], 'sv');
  await expect.poll(async () => (await at()).off, { timeout:5000 }).toBe(true); const end = await at(); expect(end.now).toBeGreaterThan(first.from + 9); expect(end.now).toBeLessThan(first.from + 11.5);
  await page.click('.dplayer [data-slow]'); await expect.poll(async () => (await at()).rate).toBeLessThan(0.8);
  const heard = x.html.replace(/<[^>]+>/g, ''); await page.fill('#answer', heard); await page.keyboard.press('Enter');
  await expect(page.locator('.gloss')).toBeVisible();
  if (x.say.size) await expect(page.locator('.tal-s')).toContainText(heard);
  // nåt, nån, sen darf man auch so schreiben, å und dom sind fast richtig
  if ([...x.say.values()].some(w => /^(å|dom|va)$/.test(w))) await expect(page.locator('#fb .verdict')).toContainText('Fast richtig');
});
test('Spanisch: erst deutlich, nach der Lösung zum Vergleich wie unter Freunden; ganz verstanden zählt', async ({ page }) => {
  await page.addInitScript(fakes);
  const texte = {}, hash = app.get('hash'), text = app.get('talText');
  for (const d of [false, true]) texte[app.get('talKey')('es', 0, d)] = { f:`es-tal${d ? 'd' : ''}-1.0a0a0a0a.ogg`, h:hash(text('es', 0, d)), t:[...Array(21).keys()].map(i => i * 10), v:'x' };
  await page.route('**/ton/**', r => (r.request().url().endsWith('index.json') ? r.fulfill({ json:{ v:1, texte } }) : r.fulfill({ contentType:'audio/ogg', body:'ton' })));
  const db = freshDB('es'); db.ear = { es:{ h:2.4, n:20, w:{} } }; await seed(page, db); await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]'); await page.click('[data-a=tal]');
  await expect(page.locator('.kicker')).toContainText('Alltag, deutlich');
  const log = () => page.evaluate(() => window.__ton.flatMap(x => x.log)), plays = async () => (await log()).length;
  await expect.poll(plays).toBeGreaterThan(0); const k = (await log())[0][0] / 10, cur = app.get('talParse')(app.get('ALLTAG').es[0][k][0], 'es').target;
  await page.fill('#answer', cur); await page.keyboard.press('Enter');
  const cmp = page.locator('.tal-s [data-a=talsay]'); await expect(cmp).toBeVisible(); await expect(page.locator('.tal-s')).toContainText('Unter Freunden');
  const n = await plays(); await cmp.click(); await expect(cmp).toHaveClass(/on/); await expect.poll(plays).toBe(n + 1);
  await page.click('[data-a=next]'); await expect.poll(async () => (await stored(page)).ear.es.t).toEqual([k]);
});
// Echter Ton: zwanzig Sätze zu 1 s, jeder so laut wie seine Nummer und bis zur Grenze durchgehend, damit jeder Rest vom Nachbarn auffällt
function stufenTon(n, sec, sr = 24000){
  const x = Buffer.alloc(44 + n * sec * sr * 2); x.write('RIFF', 0); x.writeUInt32LE(x.length - 8, 4); x.write('WAVEfmt ', 8); x.writeUInt32LE(16, 16); x.writeUInt16LE(1, 20); x.writeUInt16LE(1, 22); x.writeUInt32LE(sr, 24); x.writeUInt32LE(sr * 2, 28); x.writeUInt16LE(2, 32); x.writeUInt16LE(16, 34); x.write('data', 36); x.writeUInt32LE(x.length - 44, 40);
  for (let i = 0; i < n * sec * sr; i++) x.writeInt16LE((1 + Math.floor(i / (sec * sr))) * 1000, 44 + i * 2);
  return x;
}
test('Der Ausschnitt ist ein eigener Ton: vom Satz danach ist nichts darin, und am Ende geht die Taste aus', async ({ page }) => {
  await page.addInitScript(() => { window.__wav = []; const mk = URL.createObjectURL.bind(URL); URL.createObjectURL = b => { if (b.type === 'audio/wav') window.__wav.push(b); return mk(b); }; });
  const t = [...Array(21).keys()], h = app.get('hash')(app.get('talText')('sv', 0));
  await page.route('**/ton/**', r => (r.request().url().endsWith('index.json') ? r.fulfill({ json:{ v:1, texte:{ 'sv:tal-1':{ f:'sv-tal-1.0a0a0a0a.ogg', h, t, v:'Zubenelgenubi' } } } }) : r.fulfill({ contentType:'audio/ogg', body:stufenTon(20, 1) })));
  await seed(page, freshDB('sv')); await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]'); await page.click('[data-a=tal]');
  await expect.poll(() => page.evaluate(() => window.__wav.length)).toBeGreaterThan(0);
  const stufen = await page.evaluate(async () => { const v = new DataView(await window.__wav[0].arrayBuffer()), s = new Set(); for (let i = 44 + 960; i < v.byteLength; i += 2) s.add(Math.round(v.getInt16(i, true) / 1000)); return { s:[...s], sec:(v.byteLength - 44) / 48000 }; });
  expect(stufen.s).toHaveLength(1); expect(stufen.sec).toBeCloseTo(1, 2);
  // Mitgeschrieben statt hingeschaut: Ohne Tonausgabe, wie auf GitHub, spielt Firefox die ganze Sekunde in 10 bis 30 ms ab, und der Strich
  // war oft schon weg, bevor der Test nachsah (rot am 1.1.2027)
  const play = page.locator('.dplayer .pbtn.play'); await expect(play).not.toHaveClass(/\bon\b/, { timeout:4000 });
  await page.evaluate(() => { window.__l = []; const btn = document.querySelector('.dplayer .pbtn.play'); let on = false;
    new MutationObserver(ms => {
      if (btn.classList.contains('on') !== on) { on = !on; window.__l.push(on ? 'Taste an' : 'Taste aus'); }
      for (const m of ms) for (const e of m.addedNodes) if (e.className === 'dhead') window.__l.push([e.getAnimations()[0].effect.getKeyframes()[0].transform, document.querySelector('.ex .dp').offsetLeft]);
    }).observe(document.querySelector('.dplayer'), { childList:true, subtree:true, attributes:true, attributeFilter:['class'] }); });
  await play.click();
  const log = () => page.evaluate(() => window.__l);
  await expect.poll(async () => (await log()).at(-1), { timeout:4000 }).toBe('Taste aus');
  const l = await log(); expect(l).toHaveLength(3); expect(l[0]).toBe('Taste an');
  // Der Strich beginnt beim ersten Balken, nicht mitten im Satz
  expect(l[1][0]).toBe(`translateX(${l[1][1]}px)`);
});
