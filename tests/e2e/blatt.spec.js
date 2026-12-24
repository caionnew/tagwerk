// Blätter (Thema, Wort, Begriff, Postkarte), seit 26.12.18: schließen mit derselben Bewegung, mit der sie kommen; der Inhalt läuft
// am Rand weich aus, solange er weitergeht; ein Wort aus dem Themenblatt legt sich darüber, das Themenblatt bleibt liegen;
// wegwischen am Griff geht auch, wenn der Inhalt gescrollt ist. (Kurzer und langer Zug: popup.spec.js)
const { test, expect, APP, seed, richDB, freshDB } = require('./helpers');
const openTopic = async page => { await page.goto(APP); await page.click('[data-a=tab][data-v=extra]'); await page.click('[data-a=ref][data-r=topics]'); await page.click('[data-a=topic][data-t=prep]'); await expect(page.locator('.pop')).toBeVisible(); };
const scrollTo = (page, y) => page.locator('.pop .popin').evaluate((e, y) => { e.scrollTop = y; }, y);
const top = page => page.locator('.pop .popin').evaluate(e => Math.round(e.scrollTop));
// Klassen des Blatts über 20 Bilder: Es muss ruhig stehen (ein erster Entwurf wechselte am Ende bei jedem Bild hin und her)
const classes = page => page.evaluate(async () => { const s = new Set(); for (let k = 0; k < 20; k++) { await new Promise(r => requestAnimationFrame(r)); if (k > 4) s.add(['scr-b', 'scr-t'].filter(c => document.querySelector('.pop').classList.contains(c)).join(' ')); } return [...s]; });

test('Schließen: Das Blatt geht mit Bewegung, die Seite darunter ist sofort wieder frei; ohne Bewegung ist es gleich weg', async ({ page }) => {
  await seed(page, freshDB('sv')); await openTopic(page);
  const gone = await page.evaluate(() => { document.querySelector('.pop [data-a=popclose]').click();
    const g = document.querySelector('#popbye .popgone'), o = document.querySelector('#popbye .popov');
    return { open:document.querySelectorAll('.pop').length, cls:document.body.className.includes('has-pop'), sheet:getComputedStyle(g).animationName, scrim:getComputedStyle(o).animationName, hit:getComputedStyle(g).pointerEvents + getComputedStyle(o).pointerEvents, inert:document.getElementById('popbye').inert }; });
  expect(gone).toEqual({ open:0, cls:false, sheet:'popOut', scrim:'fadeOut', hit:'nonenone', inert:true });
  await expect(page.locator('#popbye > *')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion:'reduce' });
  await page.click('[data-a=topic][data-t=prep]');
  expect(await page.evaluate(() => { document.querySelector('.pop [data-a=popclose]').click(); return document.querySelectorAll('.pop, #popbye > *').length; })).toBe(0);
});

test('Weicher Rand: unten, solange es weitergeht, oben, sobald gescrollt ist; der Fuß bleibt stehen, nichts zuckt', async ({ page }) => {
  await seed(page, freshDB('sv')); await openTopic(page);
  expect(await classes(page)).toEqual(['scr-b']);
  const foot = await page.locator('.popfoot').boundingBox();
  await scrollTo(page, 200); expect(await classes(page)).toEqual(['scr-b scr-t']);
  await scrollTo(page, 99999); expect(await classes(page)).toEqual(['scr-t']);
  expect(await page.locator('.popfoot').boundingBox()).toEqual(foot);
  // Ein kurzes Blatt hat keinen Rand und ist nicht höher als sein Inhalt
  await page.goto(APP); await page.click('.hello-g [data-a=lookup] >> nth=0');
  expect(await classes(page)).toEqual(['']);
});

test('Wort aus dem Themenblatt: legt sich darüber; Schließen und Zurück führen ins Themenblatt an dieselbe Stelle', async ({ page }) => {
  await seed(page, freshDB('sv')); await openTopic(page);
  const word = page.locator('.pop .exl [data-a=lookup]').first();
  await word.scrollIntoViewIfNeeded(); const y = await top(page); expect(y).toBeGreaterThan(100);
  await word.click();
  await expect(page.locator('.pop')).toHaveAttribute('aria-label', 'Wörterbuch');
  await expect(page.locator('.popunder')).toHaveAttribute('aria-label', 'Verben mit Präposition');
  expect(await page.locator('.popunder .popin').evaluate(e => Math.round(e.scrollTop))).toBe(y);
  await page.click('.popfoot [data-a=popclose]');
  await expect(page.locator('.pop')).toHaveAttribute('aria-label', 'Verben mit Präposition'); await expect(page.locator('.popunder')).toHaveCount(0);
  expect(await top(page)).toBe(y);
  // Begriff, dann die Zurück-Geste: ein Schritt, nicht alles zu
  await page.locator('.pop [data-a=term]').first().click();
  await expect(page.locator('.popunder')).toHaveCount(1);
  await page.goBack();
  await expect(page.locator('.pop')).toHaveAttribute('aria-label', 'Verben mit Präposition');
  await page.goBack();
  await expect(page.locator('.pop')).toHaveCount(0);
});

test.describe('mit dem Finger', () => {
  test.use({ hasTouch:true });
  test.skip(({ browserName }) => browserName !== 'chromium', 'Touch-Ereignisse nur in Chromium');
  // Ein Finger entlang der Punkte ys, je 20 ms; end: touchend oder touchcancel
  const drag = (page, sel, ys, end = 'touchend') => page.evaluate(async ([sel, ys, end]) => {
    const el = document.querySelector(sel), r = el.getBoundingClientRect(), x = r.left + r.width / 2, y0 = r.top + r.height / 2;
    const send = (type, y) => { const t = new Touch({ identifier:1, target:el, clientX:x, clientY:y0 + y }); el.dispatchEvent(new TouchEvent(type, { touches:/end|cancel/.test(type) ? [] : [t], changedTouches:[t], bubbles:true, cancelable:true })); };
    send('touchstart', 0); for (const y of ys) { await new Promise(f => setTimeout(f, 20)); send('touchmove', y); } send(end, ys[ys.length - 1]);
  }, [sel, ys, end]);
  const DOWN = [10, 40, 80, 120, 150, 170];

  test('Wegwischen: am Griff immer, im gescrollten Inhalt nie; abgebrochen oder wieder hochgezogen bleibt es offen', async ({ page }) => {
    await seed(page, freshDB('sv')); await openTopic(page);
    await scrollTo(page, 200);
    await drag(page, '.pop .popin', DOWN); await expect(page.locator('.pop')).toHaveCount(1);
    await drag(page, '.popgrip', DOWN, 'touchcancel'); await expect(page.locator('.pop')).toHaveCount(1);
    await expect.poll(() => page.locator('.pop').evaluate(e => e.style.transform)).toBe('');
    await drag(page, '.popgrip', DOWN.concat([140, 110, 90])); await expect(page.locator('.pop')).toHaveCount(1);
    await drag(page, '.popgrip', DOWN); await expect(page.locator('.pop')).toHaveCount(0);
  });

  test('Weggewischt fällt das obere Blatt von dort, wo der Finger es losließ; darunter liegt wieder das Themenblatt', async ({ page }) => {
    await seed(page, freshDB('sv')); await openTopic(page);
    await page.locator('.pop [data-a=term]').first().click(); await expect(page.locator('.popunder')).toHaveCount(1);
    await drag(page, '.pop .popgrip', DOWN);
    await expect(page.locator('.pop')).toHaveAttribute('aria-label', 'Verben mit Präposition');
    await expect(page.locator('.popunder')).toHaveCount(0);
    await expect(page.locator('#popbye > *')).toHaveCount(0);
  });
});

test('Handy: Griff sichtbar, mit der Maus nicht', async ({ browser, browserName }) => {
  test.skip(browserName !== 'chromium', 'isMobile nur in Chromium');
  for (const mobile of [true, false]) {
    const ctx = await browser.newContext({ viewport:{ width:390, height:844 }, isMobile:mobile, hasTouch:mobile }), page = await ctx.newPage();
    await seed(page, richDB('sv')); await openTopic(page);
    expect(await page.evaluate(() => getComputedStyle(document.querySelector('.popgrip'), '::before').width)).toBe(mobile ? '36px' : 'auto');
    await ctx.close();
  }
});
