// Zum Moment (seit 26.12.30): Himmelsblatt über das Zeichen neben dem Gruß, Bild auf der Karte „Land & Leute“, zwölf Trauben
const { test, expect, APP, seed, richDB, stored, dayStr, topicItems, answerOnly } = require('./helpers');
const at = (page, when) => page.clock.setFixedTime(new Date(when));
const wide = page => page.evaluate(() => { const i = document.querySelector('.popin'); return Math.max(document.documentElement.scrollWidth - innerWidth, i ? i.scrollWidth - i.clientWidth : 0); });

test('Himmelsblatt: Zeichen neben dem Gruß mit 44 px Tippfläche; Wörter nachschlagen, das Blatt bleibt darunter', async ({ page }) => {
  await page.setViewportSize({ width:360, height:740 });
  await at(page, '2027-03-10T12:00:00'); await seed(page, richDB('es')); await page.goto(APP);
  const area = await page.locator('.skyb').evaluate(b => { const s = getComputedStyle(b, '::after'), r = b.getBoundingClientRect(); const hit = (x, y) => document.elementFromPoint(x, y) === b; return { w:s.width, h:s.height, right:hit(r.right + 5, r.top + r.height / 2), up:hit(r.left + 4, r.top + r.height / 2 - 18), seg:!hit(document.querySelector('.langseg').getBoundingClientRect().left + 2, r.top + r.height / 2) }; });
  expect(area).toEqual({ w:'44px', h:'44px', right:true, up:true, seg:true });
  await page.click('.skyb');
  await expect(page.locator('.pop .pop-h')).toHaveText('Madrid ahora mismo');
  await expect(page.locator('.pop .htab tr')).toHaveCount(7);
  expect(await wide(page)).toBeLessThanOrEqual(0);
  await page.click('.pop .htab [data-w=luna] >> nth=0');
  await expect(page.locator('.pop .popw')).toHaveText('luna'); await expect(page.locator('.popunder .htab')).toHaveCount(1);
  await page.click('.pop [data-a=popclose]'); await expect(page.locator('.pop .pop-h')).toHaveText('Madrid ahora mismo');
});

test('Land & Leute zum Moment: Grund über der Karte, Bild darin, gemerkt, wann sie kam', async ({ page }) => {
  await at(page, '2026-11-18T17:30:00'); await seed(page, richDB('es')); await page.goto(APP);
  await expect(page.locator('.find .find-k')).toHaveText('Land & Leute · Zeit für die Merienda');
  await expect(page.locator('.find .kbild')).toHaveAttribute('aria-label', /Schokolade/);
  await expect.poll(async () => (await stored(page)).used.kw).toEqual({ merendar:'2026-11-18' });
});

test('Bilder bewegen sich auf „Heute“, nicht bei „Bewegung reduzieren“ und nicht in der Sammlung; Hell und Dunkel haben eigene Farben', async ({ page }) => {
  await page.emulateMedia({ colorScheme:'light' });
  await at(page, '2026-11-20T18:30:00'); await seed(page, richDB('sv')); await page.goto(APP);
  await expect(page.locator('.find .find-k')).toHaveText('Land & Leute · Mond über Stockholm');
  const pic = page.locator('.kbild').first(), shot = () => pic.evaluate(c => c.toDataURL()), changed = async () => { const a = await shot(); await page.waitForTimeout(400); return a !== await shot(); };
  await pic.scrollIntoViewIfNeeded(); await expect(pic).toHaveAttribute('data-art', 'light'); expect(await changed()).toBe(true);
  // Scharf auf dem Gerät: so viele Bildpunkte wie Punkte auf dem Schirm, höchstens dreifach
  expect(await pic.evaluate(c => Math.abs(c.width - c.clientWidth * Math.min(3, devicePixelRatio)) <= 2 && c.width === 2 * c.height)).toBe(true);
  await page.emulateMedia({ colorScheme:'dark' }); await expect(pic).toHaveAttribute('data-art', 'dark');
  await page.emulateMedia({ colorScheme:'dark', reducedMotion:'reduce' }); await page.reload(); await expect(pic).toHaveAttribute('data-art', 'dark'); expect(await changed()).toBe(false);
  await page.emulateMedia({ colorScheme:'dark', reducedMotion:'no-preference' });
  await page.click('.find [data-r=kultur]'); await expect(page.locator('.kcard .kbild')).toHaveCount(6); await expect(pic).toHaveAttribute('data-art', 'dark'); expect(await changed()).toBe(false);
  // Weiter unten erst, wenn man hinkommt
  const last = page.locator('.kcard .kbild').last(); await last.scrollIntoViewIfNeeded(); await expect(last).toHaveAttribute('data-art', 'dark');
});

// Ein Tagwerk, dem nur noch ein Satz fehlt
const finish = async (page, lang, trap) => {
  const db = richDB(lang), it = topicItems(lang, trap)[0]; db.settings.autoplay = false;
  db.run = { date:dayStr(0), lang, queue:[{ type:'free', id:it.id }], idx:0, ok:0, bad:0, res:[], secs:200, combo:0, best:0 };
  await seed(page, db); await page.goto(APP); await page.click('.today [data-a=daily]'); await answerOnly(page, [it]); await expect(page.locator('.done-h')).toHaveText('Tagwerk erledigt');
};

test('Aufleuchten: nach dem Tagwerk hinter der Schrift, von selbst wieder weg', async ({ page }) => {
  await finish(page, 'sv', 'bisats');
  const f = page.locator('.sky-flare'); await expect(f).toHaveCount(1); await expect(f).toHaveAttribute('data-kind', /^(aurora|sol|stern)$/);
  expect(await f.evaluate(e => { const c = getComputedStyle(e); return [c.zIndex, c.pointerEvents, e.getAttribute('aria-hidden')]; })).toEqual(['-1', 'none', 'true']);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  await expect(f).toHaveCount(0, { timeout:9000 });
});

test('Aufleuchten: nicht bei „Bewegung reduzieren“', async ({ page }) => {
  await page.emulateMedia({ reducedMotion:'reduce' }); await finish(page, 'es', 'prep');
  await expect(page.locator('.sky-flare')).toHaveCount(0);
});

test('Trauben an Silvester: jede verschwindet mit Monat und Wunsch, nach der zwölften die Liste; danach gemerkt', async ({ page }) => {
  await page.setViewportSize({ width:320, height:640 });
  await at(page, '2026-12-31T20:00:00'); await seed(page, richDB('es')); await page.goto(APP);
  await page.click('.find [data-a=uvas]'); await expect(page.locator('.uva')).toHaveCount(12);
  await page.click('.uva[data-i="4"]');
  await expect(page.locator('.uv-w')).toHaveText(/^enero: \S+/); await expect(page.locator('.uva.ate')).toHaveCount(1); await expect(page.locator('.pop')).toHaveCount(1);
  for (const i of [0, 1, 2, 3, 5, 6, 7, 8, 9, 10, 11]) await page.click(`.uva[data-i="${i}"]`);
  await expect(page.locator('.uv-w')).toHaveText('¡Feliz Año Nuevo!'); await expect(page.locator('.uvl > div')).toHaveCount(12);
  expect(await wide(page)).toBeLessThanOrEqual(0);
  await expect.poll(async () => (await stored(page)).used.uvas).toBe(2026);
  await page.click('.pop [data-a=popclose]'); await page.reload();
  await page.click('.find [data-a=uvas]'); await expect(page.locator('.uvl')).toHaveCount(1);
});
