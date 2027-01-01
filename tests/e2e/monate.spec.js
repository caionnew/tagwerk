// Lernzeit je Monat und Jahr für Jahr (24.144.0), mit drei Jahren Nutzung (jahreDB)
const { test, expect, APP, seed, jahreDB } = require('./helpers');

test('Lernzeit: je Monat seit Beginn, jüngster Monat im Bild, Monat antippen und zurück; Jahr für Jahr als Tabelle', async ({ page }) => {
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await seed(page, jahreDB('sv'));
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=progress]');
  await page.click('[data-a=ptab][data-t=all]');
  await expect(page.locator('h2.grp', { hasText:/^Lernzeit$/ })).toHaveCount(1);
  await expect(page.locator('.mins .mchart .mc')).toHaveCount(14);
  await page.click('[data-a=minmode][data-v=m]');
  const strip = page.locator('#moscroll');
  await expect(strip).toBeVisible();
  await expect.poll(() => strip.evaluate(e => e.scrollWidth - e.clientWidth - e.scrollLeft)).toBeLessThan(2);
  await expect(page.locator('.mins .kpis')).toContainText(/Stunden seit \S+ \d{4}/);
  const last = page.locator('[data-a=mopick]').last();
  await expect(last).toHaveClass(/\bnow\b/);
  await page.locator('[data-a=mopick]').nth(-2).click();
  await expect(page.locator('.mins .dcard .dc-h')).toHaveText(/^\S+ \d{4}$/);
  await expect(page.locator('.mins .dcard tbody tr')).toHaveCount(6);
  await page.locator('[data-a=mopick]').nth(-2).click();
  await expect(page.locator('.mins .dcard')).toHaveCount(0);
  await page.click('[data-a=minmode][data-v=d]');
  await expect(page.locator('.mins .mchart .mc')).toHaveCount(14);
  // Jahr für Jahr: je Jahr eine Tabelle mit beiden Sprachen
  const y = page.locator('.ycard').first();
  await expect(y.locator('table.yt thead th')).toHaveText(['Zahl', 'Schwedisch', 'Spanisch']);
  await expect(y.locator('table.yt tbody th')).toHaveText(['Tagwerke', 'Neue Sätze', 'Neu gefestigt', 'Aufgaben', 'Lernzeit', /Stand/, 'Gefestigt', 'Verankert', 'Wörter', 'Fehlerquote', 'Behalten']);
  // Ältere Jahre sind zugeklappt und lassen sich öffnen
  const old = page.locator('[data-a=yearfold]').last();
  await expect(old).toHaveAttribute('aria-expanded', 'false');
  await old.click();
  await expect(old).toHaveAttribute('aria-expanded', 'true');
  expect(errors).toEqual([]);
});
