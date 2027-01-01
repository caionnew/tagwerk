// Uhrzeit und Preis hören im Tagwerk (24.117): spielt beim Erscheinen selbst, wenn „Lösung vorlesen“ an ist; die vorgelesene Lösung davor
// endet sofort; „Ohne Ton“ macht daraus die Lesevariante und schaltet Hören und Vorlesen für den Rest der Runde ab.
const { test, expect, APP, seed, richDB, freshDB, dayStr } = require('./helpers');
const today = () => { const t = new Date(); return dayStr(0, t); };
const price = (num, say) => ({ type:'gen', gen:'time_sv', data:{ kind:'time', mode:'hear', say, num, answers:[String(num)], full:say, note:'', label:'Hör zu und schreib den Preis als Zahl', trap:'zahl' } });
const clock = { type:'gen', gen:'time_sv', data:{ kind:'time', mode:'hear', say:'Klockan är kvart över sju.', clock:'7:15', h:7, m:15, answers:['7:15'], full:'Klockan är kvart över sju.', note:'', label:'Hör zu und schreib die Uhrzeit als Zahl', trap:'zeit' } };
const withRun = autoplay => {
  const db = richDB('sv');
  db.settings.autoplay = autoplay;
  db.run = { date:today(), lang:'sv', queue:[price(47, 'Det kostar fyrtiosju kronor.'), price(63, 'Det kostar sextiotre kronor.'), clock], idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 };
  return db;
};
const voice = () => {
  window.__log = [];
  const fake = { speak:u => window.__log.push('speak:' + u.text), cancel:() => window.__log.push('cancel'), getVoices:() => [{ lang:'sv-SE', name:'sv' }, { lang:'es-ES', name:'es' }], onvoiceschanged:null, addEventListener(){} };
  Object.defineProperty(window, 'speechSynthesis', { value:fake, configurable:true });
  window.SpeechSynthesisUtterance = function(t){ this.text = t; };
};
const said = page => page.evaluate(() => window.__log.filter(x => x.startsWith('speak:')).map(x => x.slice(6)));

test('Hören mit „Lösung vorlesen“: spielt von selbst, „Weiter“ beendet die alte Lösung sofort, „Ohne Ton“ gilt für den Rest der Runde', async ({ page }) => {
  await page.addInitScript(voice);
  await seed(page, withRun(true));
  await page.goto(APP);
  await page.click('.today [data-a=daily]');
  await expect.poll(() => said(page)).toEqual(['Det kostar fyrtiosju kronor.']);
  await page.fill('#answer', '47');
  await page.click('[data-a=check]');
  await expect(page.locator('#fb .verdict')).toHaveText('Richtig');
  await expect.poll(async () => (await said(page)).length).toBe(2);
  await page.evaluate(() => { window.__log = []; });
  await page.click('[data-a=next]');
  // Sofort Stille, der neue Ton kommt nach einer Pause
  expect(await page.evaluate(() => window.__log.slice())).toEqual(['cancel']);
  await expect.poll(() => said(page)).toEqual(['Det kostar sextiotre kronor.']);
  await page.click('[data-a=tquiet]');
  await expect(page.locator('[data-a=tplay]')).toHaveCount(0);
  await expect(page.locator('p.de').first()).toHaveText('Det kostar sextiotre kronor.');
  await expect(page.locator('#answer')).toBeFocused();
  await page.fill('#answer', '63');
  await page.click('[data-a=check]');
  await expect(page.locator('#fb .verdict')).toHaveText('Richtig');
  await page.click('[data-a=next]');
  // Die nächste Hörvariante kommt gleich als Lesevariante, ohne Ton
  await expect(page.locator('p.de').first()).toHaveText('Klockan är kvart över sju.');
  await expect(page.locator('[data-a=tplay]')).toHaveCount(0);
  await page.waitForTimeout(700);
  expect(await said(page)).toEqual(['Det kostar sextiotre kronor.']);
});
test('Hören ohne „Lösung vorlesen“: bleibt still bis zum Antippen', async ({ page }) => {
  await page.addInitScript(voice);
  await seed(page, withRun(false));
  await page.goto(APP);
  await page.click('.today [data-a=daily]');
  await expect(page.locator('[data-a=tquiet]')).toBeVisible();
  await page.waitForTimeout(700);
  expect(await said(page)).toEqual([]);
  await page.click('[data-a=tplay] >> nth=0');
  expect(await said(page)).toEqual(['Det kostar fyrtiosju kronor.']);
});
// Genau hinhören (seit 26.12.44)
const pair = { type:'gen', gen:'pair_sv', data:{ kind:'pair', rep:'sv-paar-6', say:'Jag hyr en båt.', full:'Jag hyr en båt.', deLine:'Ich miete ein Boot.', other:{ t:'Jag hör en båt.', de:'Ich höre ein Boot.' }, options:[{ t:'Jag hör en båt.', de:'Ich höre ein Boot.' }, { t:'Jag hyr en båt.', de:'Ich miete ein Boot.' }], answers:['Jag hyr en båt.'], label:'Was heißt der Satz?', trap:'laute', note:'‹y› ist ein ü, ‹ö› ein ö.' } };
test('Genau hinhören: spielt von selbst, eine Bedeutung antippen, danach beide Sätze zum Vergleichen; „Ohne Ton“ bringt eine Aufgabe ohne Hören', async ({ page }) => {
  await page.addInitScript(voice);
  const db = withRun(true); db.run.queue = [pair, JSON.parse(JSON.stringify(pair)), JSON.parse(JSON.stringify(pair))];
  await seed(page, db);
  await page.goto(APP);
  await page.click('.today [data-a=daily]');
  await expect.poll(() => said(page)).toEqual(['Jag hyr en båt.']);
  await expect(page.locator('#app')).not.toContainText('Jag hyr en båt');
  await page.getByRole('button', { name:'Ich höre ein Boot.' }).click();
  await expect(page.locator('#fb .verdict')).toHaveText('Falsch');
  await expect(page.locator('.prs li')).toHaveCount(2);
  await expect(page.locator('.prs li b')).toHaveText(['hyr', 'hör']);
  await page.evaluate(() => { window.__log = []; });
  await page.click('.prs li >> nth=1 >> button');
  await expect.poll(() => said(page)).toEqual(['Jag hör en båt.']);
  await page.click('[data-a=next]');
  await expect(page.locator('.tq-b')).toHaveCount(2);
  await page.click('[data-a=tquiet]');
  await expect(page.locator('[data-a=tplay]')).toHaveCount(0);
  await expect(page.locator('.spot')).toBeVisible();
});
// Satzpaare als Aufnahme (seit 27.1.8): Tonelement mit eigener Uhr, zehnmal so schnell; jeder Satz dauert 10 s
const fakeTon = () => {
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
const { loadApp } = require('../helpers/load.js');
const parList = app => { const J = c => JSON.parse(app.run(`JSON.stringify(${c})`)), texte = {}; for (let g = 0; g < 4; g++) { const m = J(`parSize('sv', ${g})`); texte[`sv:par-1-${g + 1}`] = { f:`sv-par-1-${g + 1}.0a0a0a0a.ogg`, h:J(`hash(parSents('sv', ${g}).join('\\n'))`), t:[...Array(2 * m + 1).keys()].map(i => i * 10), v:'Despina', ok:[...Array(m).keys()] }; } return { v:1, texte }; };
test('Genau hinhören mit Aufnahme: der richtige Ausschnitt klingt, das Gerät schweigt, danach beide Sätze in derselben Stimme', async ({ page }) => {
  const app = loadApp(), files = []; await page.addInitScript(voice); await page.addInitScript(fakeTon);
  await page.route('**/ton/**', r => { const u = r.request().url(); files.push(u.split('/').pop()); return u.endsWith('index.json') ? r.fulfill({ json:parList(app) }) : r.fulfill({ contentType:'audio/ogg', body:'ton' }); });
  await seed(page, freshDB('sv')); await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]'); await expect.poll(() => files.length).toBeGreaterThan(0);
  await page.click('[data-g=pair_sv]');
  const log = () => page.evaluate(() => window.__ton.flatMap(x => x.log)); await expect.poll(async () => (await log()).length).toBe(1);
  // Aus Datei und Stelle folgt der Satz: Seine Bedeutung ist die richtige Antwort
  const g = Number(/par-1-(\d)/.exec(files.find(x => x.startsWith('sv-par')))[1]) - 1, k = (await log())[0][0] / 10, satz = JSON.parse(app.run(`JSON.stringify(parSents('sv', ${g}))`))[k], p = JSON.parse(app.run('JSON.stringify(PAIRS.sv)')).find(x => x.includes(satz)), side = p[1] === satz ? 1 : 3;
  await expect(page.locator('#app')).not.toContainText(satz);
  await page.getByRole('button', { name:p[side + 1], exact:true }).click();
  await expect(page.locator('#fb .verdict')).toHaveText('Richtig'); await expect(page.locator('.prs [data-a=parsay]')).toHaveCount(2);
  const n = (await log()).length; await page.click('.prs li >> nth=1 >> button'); await expect.poll(async () => (await log()).length).toBe(n + 1);
  const k2 = (await log())[n][0] / 10; expect(JSON.parse(app.run(`JSON.stringify(parSents('sv', ${g}))`))[k2]).toBe(p[side === 1 ? 3 : 1]);
  expect(await said(page)).toEqual([]);
});
test('Genau hinhören: lädt die Aufnahme nicht, liest das Gerät denselben Satz', async ({ page }) => {
  const app = loadApp(); await page.addInitScript(voice); await page.addInitScript(fakeTon);
  await page.route('**/ton/**', r => (r.request().url().endsWith('index.json') ? r.fulfill({ json:parList(app) }) : r.abort()));
  await seed(page, freshDB('sv')); await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]'); await page.waitForTimeout(200); await page.click('[data-g=pair_sv]');
  await expect.poll(async () => (await said(page)).length).toBe(1); const s = (await said(page))[0];
  await page.click('[data-a=giveup]'); await expect(page.locator('.pr-s').first()).toHaveText(s);
});
