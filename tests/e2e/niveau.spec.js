// Niveau in den Einstellungen: gespeichert, beschrieben, Lesetexte danach sortiert.
const { test, expect, APP, seed, freshDB, stored } = require('./helpers');
test('Zielsprache „Alles“ wählen (je Sprache): gespeichert; Lesetexte nach der gemessenen Stufe, Modi richtig benannt', async ({ page }) => {
  // Seit 24.173.0 sortiert die gemessene Stufe die Lesetexte, nicht die Einstellung: Basis der Leitern auf B2
  const db = freshDB('es'); db.stairBase = { sv:1, es:2 };
  await seed(page, db);
  await page.goto(APP);
  await page.click('[data-a=settings] >> nth=0');
  await page.click('[data-a=niveau][data-l=es][data-v=fort]');
  await expect(page.locator('[data-a=niveau][data-l=es][data-v=fort]')).toHaveAttribute('aria-checked', 'true');
  await expect(page.locator('[data-a=niveau][data-l=es][data-v=fort]')).toHaveText('Alles');
  // Schwedisch bleibt, wie es war (seit 24.135.0 je Sprache)
  await expect(page.locator('[data-a=niveau][data-l=sv][data-v=mittel]')).toHaveAttribute('aria-checked', 'true');
  await expect(page.locator('#app')).toContainText('Wie schwer neue Sätze sind, passt die App je Thema selbst an.');
  await page.waitForTimeout(300);
  const s = await stored(page);
  expect(s.settings.nivL).toEqual({ sv:'mittel', es:'fort' });
  expect(s.stairBase).toEqual({ sv:1, es:2 });
  await page.click('.backbar [data-a=tab]');
  await page.click('[data-a=tab][data-v=extra]');
  await page.click('[data-a=texts]');
  // Einzeltexte nach Stufe; die Karten der Reihen stehen darüber
  await expect(page.locator('.tcard:not(.scard) .tag >> nth=1')).toHaveText('C1');
  await expect(page.locator('[data-a=tdefmode][data-v=read]')).toHaveText('Lesen und hören');
  await page.click('.tcard:not(.scard) >> nth=0');
  await expect(page.locator('.reader-bar .pbtn.play')).toHaveAttribute('aria-label', 'Vorlesen');
});

test('Schwerpunkt der Woche auf „Heute“, wechselbar', async ({ page }) => {
  await seed(page, freshDB('sv'));
  await page.goto(APP);
  const line = page.locator('.focusline b');
  await expect(line).toBeVisible();
  const before = await line.textContent();
  await page.click('[data-a=focusnext]');
  await expect(line).not.toHaveText(before);
});
