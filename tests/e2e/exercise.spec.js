// Übungen: Tagwerk vollständig durchlaufen, Wortkästchen bleiben beim Antippen an ihrem Platz.
const { test, expect, APP, seed, freshDB, richDB, answerWrong, stored } = require('./helpers');
test('Tagwerk von Anfang bis Ende, Ergebnis zählt nur den ersten Versuch', async ({ page }) => {
  await seed(page, freshDB('sv'));
  await page.goto(APP);
  await page.click('[data-a=daily]');
  for (let k = 0; k < 60 && await page.$('.runbar'); k++) {
    await answerWrong(page);
    await expect(page.locator('#fb')).toBeVisible();
    await page.click('[data-a=next]');
  }
  await expect(page.locator('#app')).toContainText('auf Anhieb richtig');
  const db = await stored(page);
  expect(Object.keys(db.st).length).toBeGreaterThan(0);
  expect(Object.values(db.log).length).toBe(1);
});
// Mit fester Runde statt Suchen im Zufallstagwerk: bis 24.118 übersprang sich der Test, wenn keine Wortkästchen kamen
test('Wortkästchen: Antippen verschiebt die übrigen Kästchen nicht', async ({ page }) => {
  const db = richDB('sv'), t = new Date(), pad = n => String(n).padStart(2, '0');
  db.run = { date:`${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`, lang:'sv', queue:[{ type:'tiles', id:Object.keys(db.st)[0] }], idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 };
  await seed(page, db);
  await page.goto(APP);
  await page.click('[data-a=daily]');
  await expect(page.locator('.tiles-pool')).toBeVisible();
  const pos = () => page.$$eval('.tiles-pool .tile', els => els.map(e => { const r = e.getBoundingClientRect(); return `${Math.round(r.x)},${Math.round(r.y)}`; }));
  const before = await pos();
  await page.click('.tiles-pool button.tile:not(.ghost) >> nth=0');
  await page.click('.tiles-pool button.tile:not(.ghost) >> nth=0');
  expect(await pos()).toEqual(before);
});
