// Aufnahmen zu Lesetexten (part_ton.js): läuft am Stück, der Text läuft mit, sonst die Stimme des Geräts
const { test, expect, APP, seed, freshDB } = require('./helpers');
const { loadApp } = require('../helpers/load.js');
const app = loadApp(), TEXT = app.get('TEXTS').sv.find(t => t.id === 'burken'), N = app.get('textSentences')(TEXT.body).flat().length;
// Tonelement mit eigener Uhr, zehnmal so schnell: In der CI gibt es keine Tonausgabe, dort bliebe ein echtes stehen
const fakes = () => {
  window.__said = []; window.__ton = [];
  window.SpeechSynthesisUtterance = function(t){ this.text = t; };
  Object.defineProperty(window, 'speechSynthesis', { value:{ getVoices:() => [{ lang:'sv-SE', name:'S' }, { lang:'es-ES', name:'E' }], speak(u){ window.__said.push(u.text); setTimeout(() => { if (u.onstart) u.onstart(); if (u.onend) u.onend(); }, 60); }, cancel(){}, speaking:false, pending:false, addEventListener(){} }, configurable:true });
  window.Audio = class {
    constructor(){ this.at = 0; this.from = 0; this.paused = true; this.ended = false; this.rate = 1; window.__ton.push(this); }
    // Wie im Browser: Ein neues Tempo gilt ab jetzt, nicht rückwirkend
    get playbackRate(){ return this.rate; } set playbackRate(v){ const t = this.currentTime; this.at = t; this.from = performance.now(); this.rate = v; }
    canPlayType(){ return 'probably'; }
    get currentTime(){ return this.paused ? this.at : Math.min(this.dur || 1e9, this.at + (performance.now() - this.from) / 100 * this.playbackRate); }
    set currentTime(v){ this.at = v; this.from = performance.now(); this.ended = false; }
    play(){ this.dur = window.__dur; this.paused = false; this.from = performance.now(); this.plays = (this.plays || 0) + 1; clearInterval(this.iv);
      this.iv = setInterval(() => { if (!this.paused && this.currentTime >= this.dur) { this.at = this.dur; this.paused = true; this.ended = true; clearInterval(this.iv); if (this.onpause) this.onpause(); if (this.onended) this.onended(); } }, 20); return Promise.resolve(); }
    pause(){ if (this.paused) return; this.at = this.currentTime; this.paused = true; clearInterval(this.iv); setTimeout(() => this.onpause && this.onpause(), 0); }
  };
};
const start = async (page, { h = app.get('hash')(TEXT.body), secs = 6, mode = 'listen' } = {}) => {
  const files = [];
  await page.addInitScript(fakes); await page.addInitScript(d => { window.__dur = d; }, N * secs);
  await page.route('**/ton/**', r => { const u = r.request().url(); files.push(u.split('/').pop());
    return u.endsWith('index.json') ? r.fulfill({ json:{ v:1, texte:{ 'sv:burken':{ f:'sv-burken.0a0a0a0a.ogg', h, t:[...Array(N + 1).keys()].map(i => i * secs), v:'Kore' } } } }) : r.fulfill({ contentType:'audio/ogg', body:'ton' }); });
  await seed(page, freshDB('sv')); await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]'); await page.click('[data-a=texts]');
  if (mode === 'listen') await page.click('[data-a=tdefmode][data-v=listen]');
  return files;
};
const on = page => page.locator('.reader .rs-s.on').getAttribute('data-i').then(Number);
test('Aufnahme: in der Übersicht gekennzeichnet, läuft am Stück durch, der Text läuft mit, danach die Fragen; beim zweiten Mal aus dem Speicher', async ({ page }) => {
  const files = await start(page, { secs:3 });
  await expect(page.locator('.tcard', { has:page.locator('.tag:text-is("Aufnahme")') })).toHaveCount(1);
  await expect(page.locator('[data-a=textopen]').first()).toHaveAttribute('data-id', 'burken');
  await page.click('[data-a=textopen][data-id=burken]');
  await expect.poll(() => on(page)).toBeGreaterThan(1);
  await expect(page.locator('.tq')).toBeVisible({ timeout:15000 });
  expect(await page.evaluate(() => [window.__said.length, window.__ton.filter(x => x.plays).map(x => x.plays)])).toEqual([0, [1]]);
  await page.click('[data-a=back], .backbar button >> nth=0'); await page.click('[data-a=textopen][data-id=burken]');
  await expect.poll(() => on(page)).toBeGreaterThan(0);
  expect(files.filter(f => f.endsWith('.ogg'))).toHaveLength(1);
});
test('Aufnahme: Pause, Weiter, „Satz noch einmal“, „Langsam“ ohne Neubeginn, Satz antippen; ein vorgelesenes Wort hält sie an', async ({ page }) => {
  await start(page, { secs:30, mode:'read' }); await page.click('[data-a=textopen][data-id=burken]');
  const play = page.locator('.reader-bar [data-a=tplayall]'), el = () => page.evaluate(() => { const x = window.__ton.find(y => y.plays); return x && { t:x.currentTime, off:x.paused, rate:x.playbackRate, plays:x.plays }; });
  await play.click(); await expect.poll(async () => ((await el()) || {}).t).toBeGreaterThan(3);
  await page.click('.reader-bar [data-a=tslow]'); let s = await el(); expect(s.rate).toBeLessThan(0.9); expect([s.off, s.plays]).toEqual([false, 1]); expect(s.t).toBeGreaterThan(3);
  await play.click(); await expect(play).toHaveAttribute('aria-label', 'Vorlesen'); expect((await el()).off).toBe(true);
  await play.click(); await expect.poll(async () => (await el()).off).toBe(false);
  await page.waitForTimeout(1300); await page.click('.reader-bar [data-a=treplay]'); await page.waitForTimeout(100); s = await el(); expect(s.off).toBe(false); expect(s.t).toBeLessThan(3);
  await page.click('.reader .rs-s[data-i="0"] [data-a=lookup] >> nth=3'); await page.click('.pop [data-a=speak] >> nth=0');
  await expect.poll(async () => (await el()).off).toBe(true); expect(await page.evaluate(() => window.__said.length)).toBe(1);
});
test('Aufnahme: passt der Text nicht mehr dazu, liest die Stimme des Geräts', async ({ page }) => {
  const files = await start(page, { h:'alt' }); await page.click('[data-a=textopen][data-id=burken]');
  await expect.poll(() => page.evaluate(() => window.__said.length)).toBeGreaterThan(1);
  expect(files.filter(f => f.endsWith('.ogg'))).toHaveLength(0);
});
test('Aufnahme beim Nacherzählen: läuft durch, zählt als gehört, „Langsam“ ohne Neubeginn; ohne Stimme auf dem Gerät macht sie das Hören möglich', async ({ page }) => {
  const story = app.get('TELL').sv[0], n = story.s.length, h = app.get('hash')(story.s.join(' '));
  await page.addInitScript(fakes); await page.addInitScript(d => { window.__dur = d; delete window.speechSynthesis; Object.defineProperty(window, 'speechSynthesis', { value:undefined, configurable:true }); }, n * 4);
  await page.route('**/ton/**', r => (r.request().url().endsWith('index.json') ? r.fulfill({ json:{ v:1, texte:{ ['sv:nz-' + story.id]:{ f:`sv-nz-${story.id}.0a0a0a0a.ogg`, h, t:[...Array(n + 1).keys()].map(i => i * 4), v:'Gacrux' } } } }) : r.fulfill({ contentType:'audio/ogg', body:'ton' })));
  const db = freshDB('sv'); db.tell = { sv:{ at:Object.fromEntries(app.get('TELL').sv.slice(1).map(x => [x.id, '2026-01-01'])) } };
  await seed(page, db); await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]'); await page.click('[data-a=tell]');
  await page.click('[data-a=tellplay]'); await expect(page.locator('[data-a=tellplay]')).toHaveAttribute('aria-label', 'Pause');
  await expect(page.locator('.dtrack .dp.on')).toHaveCount(1);
  await page.click('[data-a=tellslow]'); expect(await page.evaluate(() => { const x = window.__ton.find(y => y.plays); return [x.plays, x.paused, x.playbackRate < 0.9]; })).toEqual([1, false, true]);
  await expect(page.locator('.dsub')).toContainText('Einmal gehört', { timeout:10000 });
  await expect(page.locator('.dtrack .dp.t')).toHaveCount(n);
});
test('Aufnahme auf der Postkarte: Die Taste spielt sie ab, noch einmal tippen hält an; ohne Aufnahme liest das Gerät', async ({ page }) => {
  const card = app.get('POST').sv.story[0], day = '2026-12-20', text = app.get('postSaid')('sv', card, day), h = app.get('hash')(text);
  await page.addInitScript(fakes); await page.addInitScript(() => { window.__dur = 60; });
  await page.route('**/ton/**', r => (r.request().url().endsWith('index.json') ? r.fulfill({ json:{ v:1, texte:{ ['sv:pk-' + h]:{ f:`sv-pk-${h}.0a0a0a0a.ogg`, h, t:[0, 60], v:'Leda' } } } }) : r.fulfill({ contentType:'audio/ogg', body:'ton' })));
  const db = freshDB('sv'); db.post = { sv:{ v:2, n:1, got:[{ id:card.id, d:day }] } };
  await seed(page, db); await page.goto(APP); await page.waitForTimeout(2000);
  await page.click('[data-a=tab][data-v=extra]'); await page.click('[data-a=ref][data-r=post]'); await page.click('.ptile');
  const say = page.locator('[data-a=postsay]'), el = () => page.evaluate(() => { const x = window.__ton.find(y => y.plays); return x ? [x.plays, x.paused] : null; });
  await say.click(); await expect.poll(el).toEqual([1, false]); expect(await page.evaluate(() => window.__said.length)).toBe(0);
  await say.click(); await expect.poll(el).toEqual([1, true]); await expect(page.locator('.postpop .pcard')).toBeVisible();
});
