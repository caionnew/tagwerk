// Niveau in den Einstellungen: gespeichert, beschrieben, Lesetexte danach sortiert.
const { test, expect, APP, seed, freshDB, stored } = require('./helpers');
const { loadApp } = require('../helpers/load.js');
// Themen mit Sätzen der Satzbank, für eine Leiter, die überall eine Sprosse unter dem Start steht
const TOPICS = (() => { const a = loadApp(); return lang => a.run(`TRAPS['${lang}'].map(t => t.id).filter(id => BANK['${lang}'].some(i => i.trap === id && !i.own && !i.tat))`); })();
test('Fortgeschritten wählen (je Sprache): gespeichert, schwerste Lesetexte (C1) zuerst, Modi richtig benannt', async ({ page }) => {
  await seed(page, freshDB('es'));
  await page.goto(APP);
  await page.click('[data-a=settings] >> nth=0');
  await page.click('[data-a=niveau][data-l=es][data-v=fort]');
  await expect(page.locator('[data-a=niveau][data-l=es][data-v=fort]')).toHaveAttribute('aria-checked', 'true');
  // Schwedisch bleibt, wie es war (seit 24.135.0 je Sprache)
  await expect(page.locator('[data-a=niveau][data-l=sv][data-v=mittel]')).toHaveAttribute('aria-checked', 'true');
  await expect(page.locator('#app')).toContainText('bei „Fortgeschritten“ auf B2; dort stehen auch die Aufgaben in der Sprache selbst');
  await page.waitForTimeout(300);
  expect((await stored(page)).settings.nivL).toEqual({ sv:'mittel', es:'fort' });
  await page.click('.backbar [data-a=tab]');
  await page.click('[data-a=tab][data-v=extra]');
  await page.click('[data-a=texts]');
  // Einzeltexte nach Niveau; die Karten der Reihen stehen darüber
  await expect(page.locator('.tcard:not(.scard) .tag >> nth=1')).toHaveText('C1');
  await expect(page.locator('[data-a=tdefmode][data-v=read]')).toHaveText('Lesen und hören');
  await page.click('.tcard:not(.scard) >> nth=0');
  await expect(page.locator('.pbtn.play.wide')).toContainText('Vorlesen');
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

test('Vorschlag zum Niveau auf „Heute“: wechseln lässt die Themen auf ihrer Stufe; „Nein“ blendet ihn aus', async ({ page }) => {
  const db = freshDB('es'); db.settings.niveau = 'fort'; db.settings.langMode = 'last';
  db.stair = { es:Object.fromEntries(TOPICS('es').map(id => [id, { o:-1, k:0 }])) };
  const pad = n => String(n).padStart(2, '0'), d = new Date(), t = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  db.nivS = { es:{ d:-1, n:14, last:t } };
  await seed(page, db);
  await page.goto(APP);
  const card = page.locator('.nivhint');
  await expect(card).toContainText('Spanisch: In');
  await expect(card).toContainText('kommen neue Sätze inzwischen auf B1 oder A2. Mit „Mittel“ stehen die Aufgaben auf Deutsch');
  await page.click('[data-a=nivset][data-l=es][data-v=mittel]');
  await expect(page.locator('.notice')).toContainText('Spanisch steht jetzt auf „Mittel“. Jedes Thema bleibt auf seiner Stufe.');
  await expect(card).toHaveCount(0);
  await page.waitForTimeout(300);
  const s = await stored(page);
  expect(s.settings.nivL).toEqual({ sv:'fort', es:'mittel' });
  expect(Object.values(s.stair.es).every(x => x.o === 0)).toBe(true);
  // Zweiter Fall: „Nein“ (neuer Tab, damit seed wieder greift)
  const p2 = await page.context().newPage();
  await seed(p2, db);
  await p2.goto(APP);
  const card2 = p2.locator('.nivhint');
  await expect(card2).toBeVisible();
  await p2.click('[data-a=nivno][data-l=es]');
  await expect(card2).toHaveCount(0);
  await p2.waitForTimeout(300);
  expect((await stored(p2)).nivS.es.no).toBe(t);
  await p2.reload();
  await expect(p2.locator('.hello')).toBeVisible();
  await expect(card2).toHaveCount(0);
});
