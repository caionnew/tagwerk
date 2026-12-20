// Wischen zwischen den Sprachen, Ansicht im Fortschritt oben rechts, Ring um „Heute“ und gleitende Markierung (24.172.0).
// Wischen mit echten Touch-Ereignissen über das Chrome-Protokoll, darum nur in Chromium.
const { test, expect, APP, seed, richDB, answerWrong, dayStr } = require('./helpers');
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
test('Leiste unten: Ring voll, wenn das Tagwerk heute erledigt ist', async ({ page }) => {
  const db = richDB('sv'), ds = dayStr(0); db.done[ds] = true; db.doneLang = { [ds]:{ sv:true } };
  await seed(page, db);
  await page.goto(APP);
  await expect(page.locator('#tabs .tring.full')).toHaveCount(1);
  await expect(page.locator('#tabs [data-v=home]')).toHaveAttribute('aria-label', 'Heute, Tagwerk erledigt');
});
// Die Statusleiste im Himmel (24.172.0) ist seit 24.172.1 abgeschaltet (SKY_STATUSBAR in part_sky.js), weil Firefox für Android
// `theme-color` in der installierten App nicht übernimmt. Wird sie wieder eingeschaltet: hier „nicht im Grund“ prüfen.
test('Statusleiste des Handys in der Grundfarbe der App, auch mit Himmel, in hell und dunkel', async ({ page }) => {
  await seed(page, richDB('sv'));
  for (const scheme of ['light', 'dark']) {
    await page.emulateMedia({ colorScheme:scheme });
    await page.goto(APP);
    await expect(page.locator('#app .today.hero')).toHaveCount(1);
    const m = await page.evaluate(() => ({ metas:[...document.querySelectorAll('meta[name="theme-color"]')].map(e => [e.getAttribute('content'), e.getAttribute('media')]), bg:getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(), sky:document.documentElement.style.getPropertyValue('--sk1') }));
    expect(m.sky, 'Himmel gezeichnet').not.toBe('');
    expect(m.metas.length).toBeGreaterThan(0);
    for (const [c, media] of m.metas) { expect(c.toLowerCase(), scheme).toBe(m.bg.toLowerCase()); expect(media).toBeNull(); }
  }
});
