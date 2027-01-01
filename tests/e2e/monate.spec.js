// Lernzeit je Monat, Jahr für Jahr und das Rückblick-Blatt (24.144.0, neu in 27.1.4), mit drei Jahren Nutzung (jahreDB)
const { test, expect, APP, seed, jahreDB } = require('./helpers');

test('Je Monat ohne Wischen, Jahr für Jahr mit einer Zeile je Jahr; das Blatt blättert, geht in Monat und Thema und zurück', async ({ page }) => {
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await seed(page, jahreDB('sv'));
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=progress]');
  await page.click('[data-a=ptab][data-t=all]');
  await expect(page.locator('h2.grp', { hasText:/^Lernzeit$/ })).toHaveCount(1);
  await expect(page.locator('.mins .mchart .mc')).toHaveCount(14);
  await page.click('[data-a=minmode][data-v=m]');
  await expect(page.locator('.mins .mchart .mc')).toHaveCount(12);
  expect(await page.locator('.mins .mchart').evaluate(e => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(1);
  await expect(page.locator('.mins .mc').last()).toHaveClass(/\bnow\b/);

  // Eine Zeile je Jahr, gleiche Monate genau untereinander
  const rows = page.locator('.yrs .yr');
  expect(await rows.count()).toBeGreaterThanOrEqual(3);
  const xs = await rows.evaluateAll(r => r.map(e => e.querySelectorAll('.yb > span')[6].getBoundingClientRect().left));
  expect(Math.max(...xs) - Math.min(...xs)).toBeLessThan(1);
  await page.click('[data-a=yrtab][data-k=n]');
  await expect(rows.nth(1)).toContainText('Aufgaben');

  // Letztes volles Jahr öffnen, zurückblättern: derselbe Bogen, oben beginnend
  await rows.nth(1).click();
  const pop = page.locator('#pop .pop'), y = Number(await pop.locator('.pop-h').innerText());
  expect(y).toBeGreaterThan(2000);
  await pop.locator('.popin').evaluate(e => { e.scrollTop = 400; });
  await pop.locator('.sp-h .iconbtn').first().evaluate(b => b.click());
  await expect(pop.locator('.pop-h')).toHaveText(String(y - 1));
  expect(await pop.locator('.popin').evaluate(e => e.scrollTop)).toBe(0);
  await pop.locator('.sp-h .iconbtn').last().click();
  // Ein Monat daraus, mit Kalender und dem Weg zurück ins Jahr
  await pop.locator(`.mc[data-k="${y}-03"]`).click();
  await expect(pop.locator('.pop-h')).toHaveText(`März ${y}`);
  await expect(pop.locator('.mcal rect')).not.toHaveCount(0);
  await pop.locator('.popfoot [data-a=span]').click();
  await expect(pop.locator('.pop-h')).toHaveText(String(y));
  // Nichts ragt über den Rand
  expect(await pop.locator('.popin').evaluate(e => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(1);
  // Ein Begriff legt sich darüber, die Zurück-Geste führt wieder zum Rückblick, die nächste schließt ihn
  await pop.locator('.term').first().click();
  await expect(page.locator('#pop .popunder')).toHaveCount(1);
  await page.goBack();
  await expect(pop.locator('.pop-h')).toHaveText(String(y));
  await page.goBack();
  await expect(pop).toHaveCount(0);
  await expect(page.locator('.yrs')).toBeVisible();
  expect(errors).toEqual([]);
});
