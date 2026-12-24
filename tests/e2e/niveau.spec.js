// Niveau in den Einstellungen: gespeichert, beschrieben, Lesetexte danach sortiert.
const { test, expect, APP, seed, freshDB, stored, dayStr } = require('./helpers');
const { loadApp } = require('../helpers/load.js');
// Themen mit Sätzen der Satzbank, für eine Leiter, die überall eine Sprosse unter dem Start steht
const TOPICS = (() => { const a = loadApp(); return lang => a.run(`TRAPS['${lang}'].map(t => t.id).filter(id => BANK['${lang}'].some(i => i.trap === id && !i.own && !i.tat))`); })();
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

test('Alter Stand mit Niveau und Vorschlag: Basis der Leitern festgeschrieben, kein Vorschlag auf „Heute“', async ({ page }) => {
  const db = freshDB('es'); db.settings.niveau = 'fort'; db.settings.langMode = 'last'; delete db.stairBase;
  db.stair = { es:Object.fromEntries(TOPICS('es').map(id => [id, { o:-1, k:0 }])) };
  db.nivS = { es:{ d:-1, n:14, last:dayStr(0, new Date()) } };
  await seed(page, db);
  await page.goto(APP);
  await expect(page.locator('.hello')).toBeVisible();
  await expect(page.locator('.nivhint')).toHaveCount(0);
  await page.click('[data-a=settings] >> nth=0');
  await page.click('[data-a=niveau][data-l=es][data-v=grund]');
  await page.waitForTimeout(300);
  const s = await stored(page);
  expect(s.stairBase).toEqual({ sv:2, es:2 });
  expect(s.nivS).toBeUndefined();
  expect(Object.values(s.stair.es).every(x => x.o === -1)).toBe(true);
  expect(s.settings.nivL).toEqual({ sv:'fort', es:'grund' });
});
