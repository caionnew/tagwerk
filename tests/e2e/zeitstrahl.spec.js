// Zeitstrahl (24.166.0, Feinschliff 24.167.0): Bild direkt über dem Satz, nach dem Prüfen die Lösung im Bild. Auch in Firefox,
// das SVG mit CSS-Variablen und transform-box zeichnet.
const { test, expect, APP, seed, richDB } = require('./helpers');
// Eine Runde des Generators über einen eingefügten Knopf (der Zeitstrahl steht nicht in der Übungsliste)
const start = (page, lang) => page.evaluate(g => { const b = document.createElement('button'); b.dataset.a = 'form'; b.dataset.g = g; document.body.appendChild(b); b.click(); }, `strahl_${lang}`);
for (const lang of ['sv', 'es']) test(`Zeitstrahl ${lang}: Bild über dem Satz, nach dem Prüfen die Lösung im Bild`, async ({ page }) => {
  await seed(page, richDB(lang));
  await page.goto(APP);
  await start(page, lang);
  const tl = page.locator('.ex-a > .tl');
  await expect(tl).toBeVisible();
  // Das Bild steht über dem Satz mit der Lücke und hat eine Beschreibung
  const [a, b] = await Promise.all([tl.boundingBox(), page.locator('.cloze').boundingBox()]);
  expect(a.y + a.height).toBeLessThanOrEqual(b.y + 2);
  expect(await tl.getAttribute('aria-label')).toBeTruthy();
  await page.fill('#answer', 'xyz');
  await page.click('[data-a=check]');
  await expect(page.locator('.tl.solved .tl-sol').first()).toBeVisible();
  await expect(page.locator('#fb')).toBeVisible();
});
