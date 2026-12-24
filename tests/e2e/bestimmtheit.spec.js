// Schwedisch „Adjektivendungen & bestimmte Form“ mit Sätzen (26.12.14): Lücke und freie Übersetzung aus der Satzbank,
// Themenblatt mit vier Punkten, „Thema üben“ mischt sieben Sätze und drei Aufgaben aus dem Generator
const { test, expect, APP, seed, freshDB, dayStr } = require('./helpers');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const idOf = target => app.run(`BANK.sv.find(i => i.target === ${JSON.stringify(target)}).id`);
const KOEK = 'Vårt nyrenoverade kök stod under vatten i två veckor efter vattenläckan.', BROAR = 'De två äldsta broarna i staden är avstängda för lastbilar.';
const type = async (page, v) => { await page.fill('#answer', v); await page.click('[data-a=check]'); await expect(page.locator('#fb')).toBeVisible(); };

test('Tagwerk: Lücke mit Grundform als Hinweis und Erklärung am Satz; frei übersetzt gilt auch die Fassung mit Genitiv', async ({ page }) => {
  const db = freshDB('sv'); db.settings.autoplay = false;
  db.run = { date:dayStr(0), lang:'sv', queue:[{ type:'cloze', id:idOf(KOEK) }, { type:'free', id:idOf(BROAR) }, { type:'free', id:idOf(BROAR) }], idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 };
  await seed(page, db);
  await page.goto(APP); await page.click('[data-a=daily]');
  await expect(page.locator('.ex')).toContainText('Unsere frisch renovierte Küche stand nach dem Wasserschaden zwei Wochen lang unter Wasser.');
  await expect(page.locator('.ex')).toContainText('Grundform: nyrenoverad');
  await expect(page.locator('.cloze')).toHaveText(/^Vårt\s+kök stod under vatten i två veckor efter vattenläckan\.$/);
  // Der typische Fehler: die t-Form nach „vårt“
  await type(page, 'nyrenoverat');
  await expect(page.locator('#fb .verdict')).toHaveText('Falsch');
  await expect(page.locator('#fb .expl')).toContainText('Nach vårt steht die bestimmte Form des Partizips');
  await expect(page.locator('#fb [data-a=rule], #fb [data-a=topic]').first()).toContainText('Adjektivendungen & bestimmte Form');
  await page.click('[data-a=next]');
  // Frei: zwei Endungen falsch, beide stehen im Vergleich
  await expect(page.locator('.ex')).toContainText('Die beiden ältesten Brücken der Stadt sind für Lastwagen gesperrt.');
  await type(page, 'De två äldsta broar i staden är avstängd för lastbilar');
  await expect(page.locator('#fb .verdict')).toHaveText('Falsch');
  await expect(page.locator('#fb .cmp dt')).toHaveText(['broar', 'broarna', 'avstängd', 'avstängda']);
  await page.click('[data-a=next]');
  // Nach einem Genitiv ohne Endung: auch richtig
  await type(page, 'Stadens två äldsta broar är avstängda för lastbilar.');
  await expect(page.locator('#fb .verdict')).toHaveText('Richtig');
});

test('Themenblatt: Übersicht mit „liten“ und t-Formen, vier Punkte; „Thema üben“ bringt Sätze und Generator', async ({ page }) => {
  const db = freshDB('sv'); db.settings.autoplay = false;
  await seed(page, db);
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]'); await page.click('[data-a=ref][data-r=topics]'); await page.click('[data-a=topic][data-t=species]');
  const pop = page.locator('.pop');
  await expect(pop).toContainText('ett litet hus, den lilla byn, små barn');
  await expect(pop).toContainText('badhuset är stängt');
  await expect(pop).toContainText('mitt eget rum');
  await expect(pop).toContainText('hela dagen, förra veckan · samma dag, nästa vecka');
  await page.click('.pop [data-a=trapgo]');
  let sentences = 0, generated = 0;
  for (let k = 0; k < 10; k++) {
    await expect(page.locator('#answer, .tiles').first()).toBeVisible();
    // Sätze aus der Satzbank kommen beim ersten Mal als Lücke mit dieser Zeile; die Aufgaben des Generators haben eigene Fragen
    if ((await page.locator('.kicker').first().textContent()).startsWith('Ergänze die Lücke')) sentences++; else generated++;
    await page.click('[data-a=giveup]'); await expect(page.locator('#fb')).toBeVisible();
    await page.click('[data-a=next]');
  }
  expect([sentences, generated]).toEqual([7, 3]);
});
