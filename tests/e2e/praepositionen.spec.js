// „Verben mit Präposition“ mit Sätzen (26.12.17): Lücke und freie Übersetzung aus der Satzbank, die feste Verbindung nach einer
// falschen Präposition neben der Lücke, Themenblatt mit vier Punkten, „Thema üben“ mischt sieben Sätze und drei Auswahlaufgaben
const { test, expect, APP, seed, freshDB, dayStr } = require('./helpers');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const idOf = (l, target) => app.run(`BANK.${l}.find(i => i.target === ${JSON.stringify(target)}).id`);
const type = async (page, v) => { await page.fill('#answer', v); await page.click('[data-a=check]'); await expect(page.locator('#fb')).toBeVisible(); };
const dayRun = (l, queue) => { const db = freshDB(l); db.settings.autoplay = false; db.run = { date:dayStr(0), lang:l, queue, idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 }; return db; };

test('Schwedisch: Die Lücke ist die Präposition; falsch mit Erklärung am Satz, frei gilt auch die andere Stellung', async ({ page }) => {
  const FEHL = 'Fårbönderna på ön är beroende av bidrag från Bryssel.', NIE = 'Det pratar vi aldrig om.';
  await seed(page, dayRun('sv', [{ type:'cloze', id:idOf('sv', FEHL) }, { type:'free', id:idOf('sv', NIE) }]));
  await page.goto(APP); await page.click('[data-a=daily]');
  await expect(page.locator('.ex')).toContainText('Die Schafzüchter auf der Insel sind auf Zuschüsse aus Brüssel angewiesen.');
  await expect(page.locator('.cloze')).toHaveText(/^Fårbönderna på ön är beroende\s+bidrag från Bryssel\.$/);
  await type(page, 'på');
  await expect(page.locator('#fb .verdict')).toHaveText('Falsch');
  await expect(page.locator('#fb .expl')).toContainText('beroende på heißt je nach');
  await expect(page.locator('#fb [data-a=rule], #fb [data-a=topic]').first()).toContainText('Verben mit Präposition');
  await page.click('[data-a=next]');
  await type(page, 'Vi pratar aldrig om det');
  await expect(page.locator('#fb .verdict')).toHaveText('Richtig');
});

test('Spanisch: Neben der Lücke falsch verbunden, die Rückmeldung nennt die feste Verbindung', async ({ page }) => {
  const NOVIOS = 'El padrino brindó por los novios y se olvidó del discurso.';
  await seed(page, dayRun('es', [{ type:'free', id:idOf('es', NOVIOS) }, { type:'free', id:idOf('es', NOVIOS) }]));
  await page.goto(APP); await page.click('[data-a=daily]');
  await type(page, 'El padrino brindó por los novios y se olvidó al discurso.');
  await expect(page.locator('#fb .verdict')).toHaveText('Falsch');
  await expect(page.locator('#fb .expl')).toHaveText('vergessen = olvidarse de.');
});

for (const [l, rule] of [['sv', 'Vi räknar med att hon kommer.'], ['es', 'Me di cuenta de que mentía.']]) test(`Themenblatt und „Thema üben“ (${l}): vier Punkte, sieben Sätze und drei Auswahlaufgaben`, async ({ page }) => {
  const db = freshDB(l); db.settings.autoplay = false;
  await seed(page, db);
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]'); await page.click('[data-a=ref][data-r=topics]'); await page.click('[data-a=topic][data-t=prep]');
  await expect(page.locator('.pop')).toContainText(rule);
  await page.click('.pop [data-a=trapgo]');
  let sentences = 0, generated = 0;
  for (let k = 0; k < 10; k++) {
    await expect(page.locator('#answer').first()).toBeVisible();
    if ((await page.locator('.kicker').first().textContent()).startsWith('Ergänze die Lücke')) sentences++; else generated++;
    await page.click('[data-a=giveup]'); await expect(page.locator('#fb')).toBeVisible();
    await page.click('[data-a=next]');
  }
  expect([sentences, generated]).toEqual([7, 3]);
});
