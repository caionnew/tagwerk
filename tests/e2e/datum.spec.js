// Datum und Ordnungszahlen (26.12.27): schreiben, hören, Jahrhundert; nach falschen Ziffern nur der falsche Teil; nichts ragt aus der Karte
const { test, expect, APP, seed, freshDB, dayStr } = require('./helpers');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const task = (lang, start, o, dir) => JSON.parse(JSON.stringify(app.run(`(() => { const orig = Math.random; Math.random = () => 0.9; try { return dateTask('${lang}', DATE_FRAMES.${lang}.findIndex(f => f[0].startsWith(${JSON.stringify(start)})), ${JSON.stringify(o)}, '${dir}'); } finally { Math.random = orig; } })()`)));
const withRun = (lang, tasks) => { const db = freshDB(lang); Object.assign(db.settings, { autoplay:false });
  db.run = { date:dayStr(0), lang, queue:tasks.map(d => ({ type:'gen', gen:`time_${lang}`, data:d })), idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 }; return db; };
const type = async (page, v) => { await page.fill('#answer', v); await page.click('[data-a=check]'); await expect(page.locator('#fb')).toBeVisible(); };
const fits = page => page.evaluate(() => { const c = document.querySelector('#fb').getBoundingClientRect(); return [...document.querySelectorAll('#fb .cmp dt, #fb .cmp dd, #fb .sol, #fb .expl')].every(e => e.getBoundingClientRect().right <= c.right + 1) && document.documentElement.scrollWidth <= window.innerWidth; });

test('Schwedisch: Datum in Worten, Jahrhundert, König; die andere übliche Form darunter', async ({ page }) => {
  await seed(page, withRun('sv', [task('sv', 'Vi ses', { n:17, m:3 }, 'write'), task('sv', 'Slottet', { n:18 }, 'read'), task('sv', 'Karl # dog', { n:12 }, 'write'), task('sv', 'Vi bor', { n:3 }, 'read')]));
  await page.goto(APP); await page.click('[data-a=daily]');
  await expect(page.locator('.numq')).toHaveText('Vi ses den 17/3.');
  await type(page, 'den sjuttonde mars'); await expect(page.locator('#fb .verdict')).toHaveText('Richtig');
  await expect(page.locator('#fb .legend')).toHaveText('Auch richtig: sjuttonde i tredje'); await expect(page.locator('#fb .expl')).toHaveCount(0);
  await page.click('[data-a=next]');
  await expect(page.locator('.ex p.de')).toHaveText('Slottet byggdes på sjuttonhundratalet.');
  await type(page, '17'); await expect(page.locator('#fb .verdict')).toHaveText('Falsch');
  await expect(page.locator('#fb .cmp dt')).toHaveText(['sextonhundratalet', 'sjuttonhundratalet']); await expect(page.locator('#fb .cmp dd')).toHaveText(['17. Jh.', '18. Jh.']);
  await expect(page.locator('#fb .expl')).toHaveText('sjuttonhundratalet sind die Jahre 1700 bis 1799, also das 18. Jahrhundert.');
  // Das Wort lässt sich nachschlagen
  await page.click('#fb .cmp dt.w-fix span >> nth=0'); await expect(page.locator('.pop')).toContainText('18. Jahrhundert');
  await page.locator('.pop [data-a=popclose]').first().click(); await expect(page.locator('.pop')).toHaveCount(0);
  await page.click('[data-a=next]');
  await expect(page.locator('.numq')).toHaveText('Karl XII dog i Norge.');
  await type(page, 'tolv'); await expect(page.locator('#fb .verdict')).toHaveText('Falsch');
  await expect(page.locator('#fb .sol')).toHaveText('XII = Karl den tolfte dog i Norge.');
  await expect(page.locator('#fb')).toContainText('Datum & Ordnungszahlen');
});

test('Spanisch auf schmalem Bildschirm: volles Datum mit getippter Schreibweise, Vergleich nur mit dem falschen Teil', async ({ page }) => {
  await page.setViewportSize({ width:320, height:640 });
  await seed(page, withRun('es', [task('es', 'Vendieron', { n:31, m:8, y:1987 }, 'read'), task('es', 'Vendieron', { n:31, m:8, y:1987 }, 'read'), task('es', 'Vivimos', { n:3, form:'m' }, 'write'), task('es', 'Nos vemos', { n:3, m:5 }, 'write')]));
  await page.goto(APP); await page.click('[data-a=daily]');
  await expect(page.locator('#answer')).toHaveAttribute('inputmode', 'decimal');
  await type(page, '31/8/87'); await expect(page.locator('#fb .verdict')).toHaveText('Richtig'); expect(await fits(page)).toBe(true);
  await page.click('[data-a=next]');
  await type(page, '31.8.1977'); await expect(page.locator('#fb .verdict')).toHaveText('Falsch');
  await expect(page.locator('#fb .cmp dt')).toHaveText(['mil novecientos setenta y siete', 'mil novecientos ochenta y siete']); expect(await fits(page)).toBe(true);
  await page.click('[data-a=next]');
  await expect(page.locator('.numq')).toHaveText('Vivimos en el 3.er piso.');
  await type(page, 'tercero'); await expect(page.locator('#fb .verdict')).toHaveText('Falsch'); await expect(page.locator('#fb .expl')).toContainText('Vor einem männlichen Nomen kurz');
  await page.click('[data-a=next]');
  await type(page, 'el tres de mayo'); await expect(page.locator('#fb .verdict')).toHaveText('Richtig');
});
