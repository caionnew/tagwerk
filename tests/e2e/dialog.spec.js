// Dialoge (part_dialog.js): zuhören und Fragen, reagieren, eigene Rolle, Nachsprechen; aus dem Tagwerk
const { test, expect, APP, seed, richDB, stored } = require('./helpers'), { loadApp } = require('../helpers/load.js');
const app = loadApp(), D = app.get('DIALOGE').sv.find(d => d.id === 'buss'), said = i => app.get('dlgLine')('sv', D, i).target, SECS = 40;
// Tonelement mit eigener Uhr, zwanzigmal so schnell; merkt sich, ab wo gespielt wurde. Abgespielt wird erst, wenn die Aufnahme zerlegt ist
// (clipPart), auf GitHub merklich später: auf den Anfang immer warten (expect.poll)
const fakes = () => {
  window.__from = [];
  window.Audio = class {
    constructor(){ this.at = 0; this.from = 0; this.paused = true; this.ended = false; this.playbackRate = 1; }
    canPlayType(){ return 'probably'; }
    get currentTime(){ return this.paused ? this.at : this.at + (performance.now() - this.from) / 50; }
    set currentTime(v){ this.at = v; this.from = performance.now(); }
    play(){ this.paused = false; this.from = performance.now(); window.__from.push(Math.round(this.at)); return Promise.resolve(); }
    pause(){ if (this.paused) return; this.at = this.currentTime; this.paused = true; setTimeout(() => this.onpause && this.onpause(), 0); }
  };
};
const day = d => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
const start = async (page, more = () => {}) => {
  await page.addInitScript(fakes);
  await page.route('**/ton/**', r => (r.request().url().endsWith('index.json') ? r.fulfill({ json:{ v:1, texte:{ 'sv:dlg-buss':{ f:'sv-dlg-buss.0a0a0a0a.ogg', h:app.get('hash')(D.s.join('\n')), t:[...Array(11).keys()].map(i => i * SECS / 10), v:'x' } } } }) : r.fulfill({ body:'ogg', contentType:'audio/ogg' })));
  const db = richDB('sv'); db.settings.autoplay = false; more(db); await seed(page, db); await page.goto(APP); await page.waitForTimeout(2200);
};
const open = async page => { await page.click('[data-a=tab][data-v=extra]'); await page.click('[data-a=dlgs]'); await page.click('[data-a=dlgopen][data-id=buss]'); };
const from = page => page.evaluate(() => window.__from);
test('Zuhören: Text verborgen, Pause und weiter an derselben Zeile, danach die Fragen; dann alles zum Nachlesen', async ({ page }) => {
  await start(page); await open(page); await expect(page.locator('#app')).not.toContainText('bussen kom aldrig');
  await page.click('[data-a=dlgplay]'); await page.waitForSelector('.dp.on.dl-me'); await page.click('[data-a=dlgplay]'); await expect(page.locator('.pbtn.play')).toHaveAttribute('aria-label', 'Abspielen'); await expect(page.locator('.tq')).toHaveCount(0);
  await page.click('[data-a=dlgplay]'); await expect(page.locator('.tq')).toBeVisible({ timeout:9000 }); const f = await from(page); expect(f.length).toBe(2); expect(f[1]).toBeGreaterThan(0);
  await page.click('[data-a=dlgpick][data-i="1"]'); await expect(page.locator('.tq .dl-src')).toContainText('bussen kom aldrig'); await page.click('[data-a=dlgnext]');
  for (const k of [1, 2]) { await page.click('[data-a=dlgpick][data-i="0"]'); await page.click('[data-a=dlgnext]'); if (k === 2) break; }
  await expect(page.locator('.tdone-h')).toHaveText('2 von 3 richtig.'); await expect(page.locator('.dl-all > li')).toHaveCount(10); await expect(page.locator('.dl-done')).toHaveText(/Zuhören/);
  await page.click('[data-a=dlgkeep] >> nth=0'); await expect(page.locator('.kadd.on')).toHaveCount(1);
  await page.click('[data-a=dlgsay][data-i="7"]'); await expect(page.locator('.speak.on')).toHaveCount(1); await expect.poll(async () => (await from(page)).pop()).toBe(28); await expect(page.locator('.speak.on')).toHaveCount(0);
  await page.waitForTimeout(400); const db = await stored(page), rec = db.used.texts['sv:dlg-buss']; expect(rec).toEqual({ best:2, n:1, last:day(Date.now()), heard:true }); expect(db.ear.sv.n).toBe(1); expect(db.own.sv.some(o => o.target === D.keep[0][0])).toBe(true);
});
test('Reagieren: hält vor deiner Zeile an, falsch zeigt den Grund und lässt noch einmal wählen, nur der erste Versuch zählt', async ({ page }) => {
  await start(page); await open(page); await page.click('[data-a=dlgstep][data-v=react]'); await page.click('[data-a=dlggo]');
  await expect(page.locator('[data-a=dlgre]')).toHaveCount(3); await expect(page.locator('.tq')).not.toContainText('genomblöt'); await page.click('[data-a=dlgpeek]'); await expect(page.locator('.tq .dl-src')).toContainText('genomblöt');
  await page.click('[data-a=dlgre][data-i="2"]'); await expect(page.locator('.tq-b.wrong .dl-why')).toHaveText(/passt zu einem Ort/); await expect(page.locator('[data-a=dlgnext]')).toHaveCount(0);
  await page.click('[data-a=dlgre][data-i="0"]'); await expect(page.locator('.tq-b.right')).toHaveText(said(3)); await expect.poll(async () => (await from(page)).pop()).toBe(12);
  for (const at of [5, 7]) { await page.click('[data-a=dlgnext]'); await page.waitForSelector('[data-a=dlgre]'); expect((await from(page)).pop()).toBe((at - 1) * 4); await page.click('[data-a=dlgre][data-i="0"]'); }
  await page.click('[data-a=dlgnext]'); await expect(page.locator('.tdone-h')).toHaveText('2 von 3 auf Anhieb.'); await expect(page.locator('.primary[data-a=dlgstep]')).toHaveText('Weiter: Deine Rolle');
  await page.waitForTimeout(400); expect((await stored(page)).used.texts['sv:dlg-buss']).toEqual({ r:2 });
});
test('Deine Rolle: geschrieben oder gesprochen, Original daneben, kein Urteil; am Ende Nachsprechen aus der Aufnahme', async ({ page }) => {
  await start(page); await open(page); await page.click('[data-a=dlgstep][data-v=role]'); await page.click('[data-a=dlggo]'); await expect.poll(async () => (await from(page)).pop()).toBe(0); await expect(page.locator('.tq')).toContainText(D.cue[1]); await expect(page.locator('.tq')).not.toContainText('Förlåt');
  await page.fill('#dtext', 'Förlåt, min buss kom aldrig.'); await page.waitForTimeout(500); await expect(page.locator('#dtext')).toHaveValue('Förlåt, min buss kom aldrig.');
  await page.click('[data-a=dlgorig]'); await expect(page.locator('.tq .nz-o')).toHaveText(said(1)); await expect(page.locator('.tq .nz-u')).toContainText('min buss kom aldrig'); await expect(page.locator('.tq .right, .tq .wrong')).toHaveCount(0);
  // Vor jeder eigenen Zeile klingt die davor, danach das Original
  for (let k = 1; k < 5; k++) { await page.click('[data-a=dlgnext]'); await expect.poll(async () => (await from(page)).pop()).toBe(8 * k); await page.click('[data-a=dlgorig]'); await expect.poll(async () => (await from(page)).pop()).toBe(8 * k + 4); }
  await page.click('[data-a=dlgnext]'); await expect(page.locator('.dl-all .nz-u')).toHaveCount(1); await page.waitForTimeout(400); expect((await stored(page)).used.texts['sv:dlg-buss'].me).toBe(day(Date.now()));
  await page.click('[data-a=dlgsh]'); await expect(page.locator('#app')).toContainText('bussen kom aldrig'); await expect(page.locator('.gloss')).toHaveText(D.de[1]); await expect.poll(async () => (await from(page)).pop()).toBe(4);
});
test('Im Tagwerk: Karte, Zuhören, danach ist „Weiter“ der Hauptweg und das Tagwerk fertig; Verlassen hält den Ton an', async ({ page }) => {
  await start(page, db => { db.run = { date:day(Date.now()), lang:'sv', queue:[{ type:'gen', gen:'time_sv', got:'ok' }, { type:'hoer', t:'dlg-buss' }], idx:1, ok:1, bad:0, res:[], secs:0, combo:0, best:0 }; });
  await page.click('[data-a=daily]'); await expect(page.locator('.ex.hoer')).toContainText('Strax framme'); await page.click('[data-a=hoergo]'); await page.click('[data-a=dlgplay]'); await page.waitForSelector('.dp.on');
  await page.click('.backbar .x'); await expect(page.locator('[data-a=hoergo]')).toBeVisible(); await page.click('[data-a=hoergo]'); await expect(page.locator('.dp.on')).toHaveCount(0); await page.click('[data-a=dlgquiz]');
  for (let k = 0; k < 3; k++) { await page.click('[data-a=dlgpick][data-i="0"]'); await page.click('[data-a=dlgnext]'); }
  await expect(page.locator('.ghost[data-a=dlgstep][data-v=react]')).toBeVisible(); await page.click('.actionbar [data-a=hoerdone]'); await expect(page.locator('.done-h')).toHaveText('Tagwerk erledigt'); await expect(page.locator('#app')).toContainText('3 von 3 Fragen richtig');
  await page.click('[data-a=dlgopen]'); await expect(page.locator('.rtitle')).toHaveText('Strax framme');
  await page.click('.backbar .x'); await expect(page.locator('.done-h')).toHaveText('Tagwerk erledigt');
});
