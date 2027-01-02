// Hörstück im Tagwerk (part_hoer.js): Karte, Leser mit Aufnahme, Fragen, zurück und fertig
const { test, expect, APP, seed, richDB, stored } = require('./helpers'), { loadApp } = require('../helpers/load.js');
const app = loadApp(), T = app.get('TEXTS').sv.find(t => t.id === 'burken'), n = app.get('textSentences')(T.body).flat().length;
// Tonelement mit eigener Uhr, zwanzigmal so schnell
const fakes = () => {
  window.__ton = [];
  window.Audio = class {
    constructor(){ this.at = 0; this.from = 0; this.paused = true; this.ended = false; this.playbackRate = 1; window.__ton.push(this); }
    canPlayType(){ return 'probably'; }
    get currentTime(){ return this.paused ? this.at : Math.min(98, this.at + (performance.now() - this.from) / 50); }
    set currentTime(v){ this.at = v; this.from = performance.now(); }
    play(){ this.paused = false; this.from = performance.now(); this.plays = (this.plays || 0) + 1; this.iv = setInterval(() => { if (!this.paused && this.currentTime >= 98) { this.at = 98; this.paused = true; this.ended = true; clearInterval(this.iv); if (this.onended) this.onended(); } }, 20); return Promise.resolve(); }
    pause(){ if (this.paused) return; this.at = this.currentTime; this.paused = true; clearInterval(this.iv); setTimeout(() => this.onpause && this.onpause(), 0); }
  };
};
const day = d => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
const open = async (page, more = {}) => {
  await page.addInitScript(fakes);
  await page.route('**/ton/**', r => (r.request().url().endsWith('index.json') ? r.fulfill({ json:{ v:1, texte:{ 'sv:burken':{ f:'sv-burken.0a0a0a0a.ogg', h:app.get('hash')(T.body), t:[...Array(n + 1).keys()].map(i => i * 98 / n), v:'Kore' } } } }) : r.fulfill({ contentType:'audio/ogg', body:'ton' })));
  const db = richDB('sv'); db.settings.autoplay = false; Object.assign(db, more);
  db.run = { date:day(Date.now()), lang:'sv', queue:[{ type:'gen', gen:'time_sv' }, { type:'hoer', t:'burken' }], idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 };
  await seed(page, db); await page.goto(APP); await page.waitForTimeout(2200); await page.click('[data-a=daily]');
};
const skipFirst = async page => { await page.click('[data-a=giveup]'); await page.click('[data-a=next]'); while (await page.locator('[data-a=giveup]').count()) { await page.click('[data-a=giveup]'); await page.click('[data-a=next]'); } };
test('Tagwerk mit Hörstück: Karte nach dem zweiten Versuch, Aufnahme läuft bis zu den Fragen, danach „Weiter“ und fertig', async ({ page }) => {
  await open(page); await skipFirst(page);
  await expect(page.locator('.kicker')).toHaveText('Zum Schluss: zuhören'); await expect(page.locator('.ex.hoer .rtitle')).toHaveText('Burken under taket'); await expect(page.locator('.ex.hoer')).toContainText('1:38'); await expect(page.locator('#app')).not.toContainText('Trysil');
  await page.click('[data-a=hoergo]'); await expect(page.locator('.backbar .vt')).toHaveText('Zuhören'); await expect.poll(() => page.evaluate(() => window.__ton.some(x => x.plays))).toBe(true);
  // Zurück ins Tagwerk und wieder hinein
  await page.click('.backbar .x'); await expect(page.locator('[data-a=hoergo]')).toBeVisible(); await page.click('[data-a=hoergo]');
  await expect(page.locator('.tq')).toBeVisible({ timeout:15000 });
  for (let k = 0; k < T.q.length; k++) { await page.click(`[data-a=tpick][data-k="${k}"][data-i="0"]`); await page.click('[data-a=tqnext]'); }
  await expect(page.locator('.reader-bar [data-a=hoerdone]')).toBeVisible(); await expect(page.locator('[data-a=tnexttext]')).toHaveCount(0); await page.click('[data-a=hoerdone]');
  await expect(page.locator('.done-h')).toHaveText('Tagwerk erledigt'); await expect(page.locator('#app')).toContainText('Zugehört'); await expect(page.locator('#app')).toContainText('3 von 3 Fragen richtig');
  await page.waitForTimeout(400); const db = await stored(page); expect(db.ear.sv.z).toBe(day(Date.now())); expect(db.ear.sv.n).toBe(1); expect(db.run).toBe(null);
  // Von der Auswertung in den Text und zurück, an dieselbe Stelle, mit dem Pfeil und mit „Zurück“ des Handys (seit 26.12.69)
  // Sehr niedriges Fenster, damit die Auswertung an jedem Tag länger ist als die Seite: Ohne Monatsbilanz passt sie ganz in 600 px, der Test
  // war deshalb nur am Monatsersten grün (bis 2.1.2027)
  await page.setViewportSize({ width:412, height:400 });
  const back = page.locator('[data-a=textopen]'); await back.evaluate(e => e.scrollIntoView({ block:'center' })); const y = await page.evaluate(() => scrollY);
  expect(y).toBeGreaterThan(20);
  for (const how of [() => page.click('.backbar .x'), () => page.goBack()]) {
    await back.click(); await expect(page.locator('.backbar .vt')).toHaveText('Zuhören'); await expect(page.locator('.rtext, .reader, article').first()).toContainText('Trysil'); await expect(page.locator('[data-a=tnexttext]')).toHaveCount(0);
    await how(); await expect(page.locator('.done-h')).toHaveText('Tagwerk erledigt'); await expect(back).toBeVisible(); expect(Math.abs(await page.evaluate(() => scrollY) - y)).toBeLessThan(3);
  }
});
test('„Heute nicht“ beendet das Tagwerk; nach einem Neustart steht die Karte wieder da', async ({ page }) => {
  await open(page); await skipFirst(page); await expect(page.locator('[data-a=hoerskip]')).toBeVisible(); await page.waitForTimeout(400);
  await page.reload(); await page.waitForTimeout(2200); await page.click('[data-a=daily]'); await expect(page.locator('.kicker')).toHaveText('Zum Schluss: zuhören');
  await page.click('[data-a=hoerskip]'); await expect(page.locator('.done-h')).toHaveText('Tagwerk erledigt'); await expect(page.locator('#app')).not.toContainText('Zugehört');
});
