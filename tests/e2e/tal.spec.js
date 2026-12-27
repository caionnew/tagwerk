// Alltagssprache: Hördiktat aus einer Aufnahme mit verschliffen gesprochenen Sätzen (part_tal.js)
const { test, expect, APP, seed, freshDB } = require('./helpers'), { loadApp } = require('../helpers/load.js');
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
  await page.fill('#answer', x.spoken); await page.keyboard.press('Enter');
  await expect(page.locator('.gloss')).toBeVisible();
  if (x.spoken !== x.target) await expect(page.locator('.tal-s')).toContainText(x.spoken);
  if (x.say.size) await expect(page.locator('#fb .verdict')).toContainText('Fast richtig');
});
