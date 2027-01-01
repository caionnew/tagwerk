// Wischen zwischen den Sprachen, Ansicht im Fortschritt oben rechts, Ring um „Heute“ und gleitende Markierung (24.172.0).
// Wischen mit echten Touch-Ereignissen über das Chrome-Protokoll, darum nur in Chromium.
const { test, expect, APP, seed, richDB, jahreDB, answerWrong, dayStr } = require('./helpers');
test.use({ hasTouch:true });
async function swipe(page, x0, y0, x1, y1, steps = 10, pause = 12){
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Input.dispatchTouchEvent', { type:'touchStart', touchPoints:[{ x:x0, y:y0 }] });
  for (let i = 1; i <= steps; i++) {
    await cdp.send('Input.dispatchTouchEvent', { type:'touchMove', touchPoints:[{ x:x0 + (x1 - x0) * i / steps, y:y0 + (y1 - y0) * i / steps }] });
    await page.waitForTimeout(pause);
  }
  await cdp.send('Input.dispatchTouchEvent', { type:'touchEnd', touchPoints:[] });
  await page.waitForTimeout(450);
}
const lang = page => page.evaluate(() => document.querySelector('.langseg [aria-checked=true]').dataset.l || document.querySelector('.langseg [aria-checked=true]').dataset.t);
test('Heute und Üben: seitwärts wischen wechselt die Sprache, in beide Richtungen; senkrecht oder zu kurz nicht', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Touch über das Chrome-Protokoll');
  const db = richDB('sv'); db.settings.lang = 'sv';
  await seed(page, db);
  await page.goto(APP);
  const first = await lang(page), other = first === 'sv' ? 'es' : 'sv';
  // Senkrecht: Scrollen, kein Wechsel
  await swipe(page, 200, 600, 190, 300);
  expect(await lang(page)).toBe(first);
  // Vom Rand aus bleibt die Geste dem Browser und System (Zurück); im Test nicht nachgestellt, Chrome ginge eine Seite zurück
  // Zu kurz und langsam: federt zurück
  await swipe(page, 250, 500, 215, 500, 10, 40);
  expect(await lang(page)).toBe(first);
  await expect(page.locator('#app')).toHaveCSS('transform', 'none');
  // Nach links: die andere Sprache, mit Farbe und Himmel; nach rechts wieder zurück
  await swipe(page, 320, 500, 60, 510);
  await expect.poll(() => lang(page)).toBe(other);
  await expect(page.locator('body')).toHaveAttribute('data-lang', other);
  await expect(page.locator('.swipehint')).toHaveCount(0);
  await swipe(page, 60, 500, 320, 500);
  await expect.poll(() => lang(page)).toBe(first);
  // Üben genauso
  await page.click('[data-a=tab][data-v=extra]');
  await swipe(page, 320, 400, 60, 400);
  await expect.poll(() => lang(page)).toBe(other);
});
test('Fortschritt: Ansicht oben rechts (Alle, SV, ES) statt Reiterleiste; Wischen geht der Reihe nach, Diagramme zum Fahren wechseln nicht', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Touch über das Chrome-Protokoll');
  await seed(page, richDB('sv'));
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=progress]');
  await expect(page.locator('.ptabs')).toHaveCount(0);
  await expect(page.locator('.topline .langseg [data-t]')).toHaveCount(3);
  await expect(page.locator('.topline [data-t=all]')).toHaveAttribute('aria-checked', 'true');
  await swipe(page, 320, 300, 60, 300);
  await expect(page.locator('.topline [data-t=sv]')).toHaveAttribute('aria-checked', 'true');
  // Auf dem Verlauf (fährt selbst waagrecht): bleibt bei SV
  const chart = page.locator('svg.pcsvg').first();
  await chart.scrollIntoViewIfNeeded();
  const b = await chart.boundingBox();
  await swipe(page, b.x + b.width * 0.8, b.y + b.height / 2, b.x + b.width * 0.1, b.y + b.height / 2);
  await expect(page.locator('.topline [data-t=sv]')).toHaveAttribute('aria-checked', 'true');
  await page.evaluate(() => window.scrollTo(0, 0));
  await swipe(page, 320, 300, 60, 300);
  await expect(page.locator('.topline [data-t=es]')).toHaveAttribute('aria-checked', 'true');
  await swipe(page, 320, 300, 60, 300);
  await expect(page.locator('.topline [data-t=all]')).toHaveAttribute('aria-checked', 'true');
  // Tippen geht wie bisher
  await page.click('.topline [data-t=es]');
  await expect(page.locator('body')).toHaveAttribute('data-lang', 'es');
});
test('Leiste unten: Ring um „Heute“ erst ab begonnenem Tagwerk, voll mit Haken, wenn erledigt; Markierung liegt unter dem aktiven Reiter', async ({ page }) => {
  await seed(page, richDB('sv'));
  await page.goto(APP);
  await expect(page.locator('#tabs .tring')).toHaveCount(0);
  const under = () => page.evaluate(() => { const i = document.querySelector('#tabs .tabind').getBoundingClientRect(), c = document.querySelector('#tabs [aria-current]').getBoundingClientRect(); return Math.abs(i.left - c.left) < 1 && Math.abs(i.width - c.width) < 1; });
  await expect.poll(under).toBe(true);
  await page.click('[data-a=tab][data-v=extra]');
  await expect.poll(under).toBe(true);
  await page.click('[data-a=tab][data-v=home]');
  // Tagwerk beginnen, eine Aufgabe, Pause: Ring zum Teil
  await page.click('[data-a=daily]');
  await answerWrong(page); await page.click('[data-a=next]');
  await page.click('[data-a=quit]');
  if (await page.$('[data-a=tab][data-v=extra]')) await page.click('[data-a=tab][data-v=extra]');
  await expect(page.locator('#tabs .tring')).toHaveCount(1);
  await expect(page.locator('#tabs .tring.full')).toHaveCount(0);
  await expect(page.locator('#tabs [data-v=home]')).toHaveAttribute('aria-label', /^Heute, Tagwerk zu \d+\s% erledigt$/);
});
// 24.175.0: Auf dem Telefon machte die seitlich hinausgeschobene Ansicht die Seite kurz breiter; die Markierung maß in der breiten
// Leiste und blieb danach zu breit und verschoben (Foto vom 20.12.). Außerdem glitt sie bei jedem Neuzeichnen vom linken Rand herein.
test('Leiste unten auf dem Telefon: Wischen macht die Seite nicht breiter, die Markierung bleibt unter dem Reiter, auch beim Neuzeichnen', async ({ browser, browserName }) => {
  test.skip(browserName !== 'chromium', 'Touch über das Chrome-Protokoll');
  const ctx = await browser.newContext({ viewport:{ width:390, height:844 }, deviceScaleFactor:2.75, isMobile:true, hasTouch:true, reducedMotion:'no-preference' });
  const page = await ctx.newPage();
  await seed(page, richDB('sv'));
  await page.goto(APP);
  const under = () => page.evaluate(() => { const i = document.querySelector('#tabs .tabind').getBoundingClientRect(), c = document.querySelector('#tabs [aria-current]').getBoundingClientRect(); return Math.abs(i.left - c.left) < 1 && Math.abs(i.width - c.width) < 1; });
  await page.click('[data-a=tab][data-v=extra]');
  await expect.poll(under).toBe(true);
  const cdp = await ctx.newCDPSession(page), widths = [];
  await cdp.send('Input.dispatchTouchEvent', { type:'touchStart', touchPoints:[{ x:60, y:400 }] });
  for (let i = 1; i <= 10; i++) { await cdp.send('Input.dispatchTouchEvent', { type:'touchMove', touchPoints:[{ x:60 + 26 * i, y:402 }] }); widths.push(await page.evaluate(() => innerWidth)); }
  await cdp.send('Input.dispatchTouchEvent', { type:'touchEnd', touchPoints:[] });
  for (let i = 0; i < 8; i++) { await page.waitForTimeout(40); widths.push(await page.evaluate(() => innerWidth)); }
  expect(Math.max(...widths)).toBe(390);
  await expect.poll(under).toBe(true);
  // Neuzeichnen (Sprache oben umschalten): die Markierung steht sofort unter „Üben“, kein Hereingleiten vom Rand
  await page.click('.langseg button[aria-checked=false]');
  await page.waitForTimeout(30);
  expect(await under()).toBe(true);
  await ctx.close();
});
test('Leiste unten: Ring voll, wenn das Tagwerk heute erledigt ist', async ({ page }) => {
  const db = richDB('sv'), ds = dayStr(0); db.done[ds] = true; db.doneLang = { [ds]:{ sv:true } };
  await seed(page, db);
  await page.goto(APP);
  await expect(page.locator('#tabs .tring.full')).toHaveCount(1);
  await expect(page.locator('#tabs [data-v=home]')).toHaveAttribute('aria-label', 'Heute, Tagwerk erledigt');
});
// Statusleiste im Himmel (seit 24.172.0): Chrome färbt sie danach; Firefox für Android nimmt in der installierten App das Manifest
test('Statusleiste des Handys in der Farbe am oberen Rand des Himmels, nicht im Grund der App, in hell und dunkel', async ({ page }) => {
  await seed(page, richDB('sv'));
  for (const scheme of ['light', 'dark']) {
    await page.emulateMedia({ colorScheme:scheme });
    await page.goto(APP);
    await expect(page.locator('#app .today.hero')).toHaveCount(1);
    const m = await page.evaluate(() => ({ metas:[...document.querySelectorAll('meta[name="theme-color"]')].map(e => [e.getAttribute('content'), e.getAttribute('media')]), bg:getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() }));
    expect(m.metas.length).toBeGreaterThan(0);
    for (const [c, media] of m.metas) { expect(c, scheme).toMatch(/^#[0-9a-f]{6}$/); expect(c.toLowerCase(), scheme).not.toBe(m.bg.toLowerCase()); expect(media).toBeNull(); }
  }
});
test('Rückblick: seitwärts wischen blättert, am Ende und vom Rand aus nicht; ein Tag öffnet seine Karte, abwärts schließt', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Touch über das Chrome-Protokoll');
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await seed(page, jahreDB('sv'));
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=progress]');
  await page.click('[data-a=ptab][data-t=all]');
  await page.locator('.yrs .yr').first().click();
  const pop = page.locator('#pop .pop'), title = pop.locator('.sp-h .pop-h'), next = pop.locator('.sp-h .iconbtn').last();
  await expect(next).toBeDisabled();
  const t0 = await title.innerText();
  await page.waitForTimeout(700);
  const box = await pop.boundingBox(), y = box.y + box.height / 2;
  // Nach links käme das nächste Jahr, das gibt es noch nicht
  await swipe(page, 300, y, 120, y + 4); await expect(title).toHaveText(t0);
  await swipe(page, 10, y, 200, y + 4); await expect(title).toHaveText(t0);
  await swipe(page, 120, y, 300, y + 4); await expect(title).not.toHaveText(t0);
  const t1 = await title.innerText();
  // Zu kurz und langsam: federt zurück
  await swipe(page, 260, y, 225, y + 2, 8, 90); await expect(title).toHaveText(t1);
  expect(await pop.locator('.popin').evaluate(e => e.style.transform)).toBe('');
  // Ein Monat daraus: ein Tag, dann ein zweiter Tipp
  await pop.locator('.mc[data-k$="-03"]').click();
  const day = pop.locator('.mcal [data-a=spday]').nth(9);
  await day.click(); await expect(pop.locator('.dcard')).toHaveCount(1);
  await day.click(); await expect(pop.locator('.dcard')).toHaveCount(0);
  await page.waitForTimeout(450);
  const top = (await pop.boundingBox()).y; await swipe(page, 200, top + 12, 204, top + 300); await expect(pop).toHaveCount(0);
  expect(errors).toEqual([]);
});
