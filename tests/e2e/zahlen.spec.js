// Zahlen (26.12.13): Sätze statt immer „Det kostar … kronor“, beim Schreiben der Satz mit Ziffern, nach falschen Ziffern die getippte
// Zahl in Worten; Aufgaben, die eine ältere Fassung gestellt hat, laufen weiter
const { test, expect, APP, seed, freshDB, stored, dayStr } = require('./helpers');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const task = (lang, start, n, mode, year = false) => JSON.parse(JSON.stringify(app.run(`(() => { const orig = Math.random; Math.random = () => 0.9; try { return numTask('${lang}', NUM_FRAMES.${lang}.findIndex(f => f[0].startsWith(${JSON.stringify(start)})), ${n}, ${year}, '${mode}'); } finally { Math.random = orig; } })()`)));
const withRun = (lang, tasks) => { const db = freshDB(lang); Object.assign(db.settings, { autoplay:false });
  db.run = { date:dayStr(0), lang, queue:tasks.map(d => ({ type:'gen', gen:`time_${lang}`, data:d })), idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 }; return db; };
const type = async (page, v) => { await page.fill('#answer', v); await page.click('[data-a=check]'); await expect(page.locator('#fb')).toBeVisible(); };
// Nichts ragt rechts aus der Karte
const fits = page => page.evaluate(() => { const c = document.querySelector('#fb').getBoundingClientRect(); return [...document.querySelectorAll('#fb .cmp dt, #fb .cmp dd, #fb .sol, #fb .expl')].every(e => e.getBoundingClientRect().right <= c.right + 0.5) && document.documentElement.scrollWidth <= window.innerWidth; });

test('Schwedisch: Jahr in Worten schreiben, Preis mit zwei üblichen Formen, gehörte Zahl mit Vergleich', async ({ page }) => {
  await seed(page, withRun('sv', [task('sv', 'Hon är född', 1987, 'write', true), task('sv', 'Jackan kostar', 1500, 'write'), task('sv', 'Staden har', 45000, 'read'), task('sv', 'Cykeln kostar', 2500, 'read')]));
  await page.goto(APP); await page.click('[data-a=daily]');
  // Schreiben: der Satz mit der Zahl in Ziffern, kein Währungszeichen bei einem Jahr
  await expect(page.locator('.numq')).toHaveText('Hon är född 1987.'); await expect(page.locator('.numq b')).toHaveText('1987');
  await expect(page.locator('.unitwrap')).toHaveCount(0);
  await type(page, 'nittonhundra åttiosju'); await expect(page.locator('#fb .verdict')).toHaveText('Richtig');
  await expect(page.locator('#fb .expl')).toHaveCount(0);
  await page.click('[data-a=next]');
  await expect(page.locator('.numq')).toHaveText('Jackan kostar 1 500 kronor.');
  await type(page, 'femtonhundra'); await expect(page.locator('#fb .verdict')).toHaveText('Richtig');
  await expect(page.locator('#fb .sol')).toContainText('1 500 kr = Jackan kostar'); await expect(page.locator('#fb .legend')).toHaveText(/Auch richtig: (femtonhundra|ettusenfemhundra)/);
  await page.click('[data-a=next]');
  // Lesen: Ziffern mit oder ohne Lücke; Einwohner ohne „kr“ neben dem Feld
  await expect(page.locator('.ex p.de')).toHaveText('Staden har fyrtiofemtusen invånare.'); await expect(page.locator('.unitwrap')).toHaveCount(0);
  await expect(page.locator('#answer')).toHaveAttribute('inputmode', 'numeric');
  await type(page, '45 000'); await expect(page.locator('#fb .verdict')).toHaveText('Richtig');
  await page.click('[data-a=next]');
  // Falsche Ziffern: die getippte Zahl in Worten über der richtigen
  await expect(page.locator('.unitwrap')).toHaveCount(1);
  await type(page, '2050'); await expect(page.locator('#fb .verdict')).toHaveText('Falsch');
  await expect(page.locator('#fb .cmp dt')).toHaveText(['tvåtusenfemtio', /tvåtusenfemhundra|tjugofemhundra/]); await expect(page.locator('#fb .cmp dd')).toHaveText(['2 050', '2 500']);
  expect(await fits(page)).toBe(true);
  // Ein Wort des Vergleichs lässt sich nachschlagen
  await page.click('#fb .cmp dt.w-fix span >> nth=0'); await expect(page.locator('.pop')).toContainText(/2000|2500|zweitausend/i);
});

test('Spanisch auf schmalem Bildschirm: weibliche Hunderter im Vergleich, nichts ragt aus der Karte', async ({ page }) => {
  await page.setViewportSize({ width:320, height:640 });
  await seed(page, withRun('es', [task('es', 'En el pueblo viven', 3300, 'read'), task('es', 'El libro tiene', 200, 'write'), task('es', 'Cuesta', 47, 'read')]));
  await page.goto(APP); await page.click('[data-a=daily]');
  await expect(page.locator('.ex p.de')).toHaveText('En el pueblo viven tres mil trescientas personas.');
  await type(page, '3200'); await expect(page.locator('#fb .verdict')).toHaveText('Falsch');
  await expect(page.locator('#fb .cmp dt')).toHaveText(['tres mil doscientas', 'tres mil trescientas']);
  await expect(page.locator('#fb .expl')).toHaveText('Vor einem weiblichen Nomen: doscientas, quinientas.');
  expect(await fits(page)).toBe(true);
  await page.click('[data-a=next]');
  await expect(page.locator('.numq')).toHaveText('El libro tiene 200 páginas.');
  await type(page, 'doscientos'); await expect(page.locator('#fb .verdict')).toHaveText('Falsch');
  await expect(page.locator('#fb .sol')).toHaveText('200 = El libro tiene doscientas páginas.');
  expect(await fits(page)).toBe(true);
});

test('Schwedisch auf schmalem Bildschirm: Auch das längste Zahlwort bleibt im Bild', async ({ page }) => {
  await page.setViewportSize({ width:320, height:640 });
  await seed(page, withRun('sv', [task('sv', 'Hyran är', 9977, 'read'), task('sv', 'Hyran är', 9977, 'write'), task('sv', 'Det kostar', 47, 'read')]));
  await page.goto(APP); await page.click('[data-a=daily]');
  await expect(page.locator('.ex p.de')).toHaveText('Hyran är niotusenniohundrasjuttiosju kronor i månaden.');
  const inside = () => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth && [...document.querySelectorAll('.ex p.de, #fb .sol, #fb .cmp dt')].every(e => e.getBoundingClientRect().right <= window.innerWidth));
  expect(await inside()).toBe(true);
  await type(page, '9967'); await expect(page.locator('#fb .cmp dt')).toHaveText(['niotusenniohundrasextiosju', 'niotusenniohundrasjuttiosju']);
  expect(await inside()).toBe(true); expect(await fits(page)).toBe(true);
  await page.click('[data-a=next]');
  await type(page, 'niotusen niohundra sjuttiosju'); await expect(page.locator('#fb .verdict')).toHaveText('Richtig');
  expect(await inside()).toBe(true);
});

test('Eine Zahlen-Aufgabe, die eine ältere Fassung gestellt hat, läuft weiter wie bisher', async ({ page }) => {
  const old = [{ kind:'time', mode:'write', num:75, cur:'kronor', answers:['sjuttiofem', 'sjuttio fem', 'sjuttiofem kronor'], full:'Det kostar sjuttiofem kronor.', note:'Zusammengeschrieben, Zehner zuerst: fyrtiosju.', label:'Schreib den Preis in Worten', trap:'zahl' },
    { kind:'time', mode:'read', say:'Det kostar fyrtiosju kronor.', num:47, answers:['47'], full:'Det kostar fyrtiosju kronor.', note:'', label:'Schreib den Preis als Zahl', trap:'zahl' }];
  await seed(page, withRun('sv', old));
  await page.goto(APP); await page.click('[data-a=daily]');
  await expect(page.locator('.clockbig')).toHaveText('75 kr');
  await type(page, 'sjuttiofem'); await expect(page.locator('#fb .verdict')).toHaveText('Richtig');
  await page.click('[data-a=next]');
  await expect(page.locator('.ex p.de')).toHaveText('Det kostar fyrtiosju kronor.'); await expect(page.locator('.unitwrap')).toHaveCount(1);
  await type(page, '74'); await expect(page.locator('#fb .verdict')).toHaveText('Falsch');
  await expect(page.locator('#fb .cmp')).toHaveCount(0);
  await expect(page.locator('#fb .sol')).toHaveText('Det kostar fyrtiosju kronor = 47');
  await page.click('[data-a=next]');
  await expect.poll(async () => (await stored(page)).run).toBeFalsy();
});

test('Thema „Zahlen“ üben: zehn Aufgaben, verschiedene Sätze, nicht nur zweistellige Zahlen', async ({ page }) => {
  const db = freshDB('sv'); Object.assign(db.settings, { autoplay:false, niveau:'fort' });
  await seed(page, db);
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]'); await page.click('[data-a=ref][data-r=topics]'); await page.click('[data-a=topic][data-t=zahl]');
  await expect(page.locator('.pop')).toContainText('nittonhundraåttiosju'); await expect(page.locator('.pop')).toContainText('femtonhundra kronor');
  await page.click('.pop [data-a=trapgo]');
  const frames = JSON.parse(JSON.stringify(app.run('NUM_FRAMES.sv'))).map(f => f[0].split('#')[0].trim()), sols = [];
  for (let k = 0; k < 10; k++) {
    await page.click('[data-a=giveup]'); await expect(page.locator('#fb .sol')).toBeVisible();
    sols.push((await page.locator('#fb .sol').textContent()).replace(/\u00a0/g, ' '));
    await page.click('[data-a=next]');
  }
  await expect(page.locator('.donebox')).toBeVisible();
  const nums = sols.map(t => Number(t.replace(/ /g, '').match(/\d+/)[0]));
  const used = sols.map(t => frames.map((f, i) => [f, i]).filter(([f]) => t.includes(f)).sort((x, y) => y[0].length - x[0].length)[0][1]);
  expect(nums.filter(n => n >= 100).length, sols.join(' | ')).toBeGreaterThanOrEqual(3);
  expect(new Set(used).size, sols.join(' | ')).toBeGreaterThanOrEqual(6);
});
