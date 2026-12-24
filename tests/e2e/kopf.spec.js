// Kopf der Runden (26.12.16): überall dieselbe Leiste (Beenden oder Pause, Fortschritt, Zähler) und darunter sofort die Aufgabe,
// im Tagwerk, in „Thema üben“ und im endlosen Grammatik-Training. Kein Name des Themas als eigene Zeile, „Zweiter Versuch“ als Marke.
const { test, expect, APP, seed, richDB, dayStr } = require('./helpers');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const idOf = target => app.run(`BANK.sv.find(i => i.target === ${JSON.stringify(target)}).id`);
const DAY = new Date(2026, 10, 18, 14, 0, 0), SATZ = 'Jag har inte sett dig på flera år!';
async function open(page, lang, queue){
  const db = richDB(lang, DAY); db.settings.lang = lang; db.settings.autoplay = false;
  if (queue) db.run = { date:dayStr(0, DAY), lang, queue, idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 };
  await page.clock.setFixedTime(DAY); await seed(page, db); await page.goto(APP);
}
// Abstand zwischen Leiste und Anweisung, und was zwischen beiden steht
const head = page => page.evaluate(() => { const bar = document.querySelector('.runbar'), k = document.querySelector('.ex .kicker');
  return { gap:Math.round(k.getBoundingClientRect().top - bar.getBoundingClientRect().bottom), between:bar.nextElementSibling.className.split(' ')[0], parts:[...bar.children].map(e => e.className.split(' ')[0]) }; });

test('Tagwerk, Thema üben und endloses Training haben denselben Kopf: Leiste, gleicher Abstand, kein Titel', async ({ page }) => {
  await open(page, 'sv', [{ type:'cloze', id:idOf(SATZ) }]);
  await page.click('[data-a=daily]');
  const daily = await head(page);
  expect(daily.parts).toEqual(['x', 'progress', 'count']); expect(daily.between).toBe('ex');
  await expect(page.locator('.runbar .count')).toHaveText('1/1');
  // Thema üben: zehn Aufgaben, das Thema steht nicht mehr als Zeile unter der Leiste
  await page.click('[data-a=quit]'); await page.click('[data-a=tab][data-v=extra]'); await page.click('[data-a=pickTopic]'); await page.click('[data-a=trapgo][data-t=bisats]');
  await expect(page.locator('.runbar .count')).toHaveText('1/10'); await expect(page.locator('.runbar .seg')).toHaveCount(10);
  expect(await head(page)).toEqual(daily);
  await expect(page.locator('#app')).not.toContainText('Wortstellung im Nebensatz');
  // Endlos: dieselbe Leiste, ein Feld je Aufgabe von links, der Zähler nennt die Nummer
  await page.click('[data-a=quit]'); await page.click('[data-a=tab][data-v=extra]'); await page.click('[data-a=forms]'); await page.click('[data-a=gengo][data-g=verb_sv]');
  await expect(page.locator('.runbar .progress.open .seg')).toHaveCount(1); await expect(page.locator('.runbar .count')).toHaveText('1');
  expect(await head(page)).toEqual(daily);
  await expect(page.locator('.runbar')).not.toContainText('richtig');
  await page.click('[data-a=giveup]'); await expect(page.locator('.runbar .seg.s-bad')).toHaveCount(1);
  await page.click('[data-a=next]');
  // Was nach dem Fehler vorgemerkt ist, steht nicht als leeres Feld da: Die Runde hat kein Ende
  await expect(page.locator('.runbar .seg')).toHaveCount(2); await expect(page.locator('.runbar .seg.s-cur')).toHaveCount(1); await expect(page.locator('.runbar .count')).toHaveText('2');
  const w = await page.locator('.runbar .seg').evaluateAll(es => es.map(e => Math.round(e.getBoundingClientRect().width)));
  expect(w).toEqual([20, 20]);
});

test('Zweiter Versuch steht als Marke an der Anweisung, die Aufgabe beginnt auf derselben Höhe wie beim ersten Mal', async ({ page }) => {
  await open(page, 'sv', [{ type:'cloze', id:idOf(SATZ) }]);
  await page.click('[data-a=daily]');
  const first = await head(page);
  await expect(page.locator('.kicker .hintw')).toHaveCount(0);
  await page.fill('#answer', 'i flera år'); await page.click('[data-a=check]'); await page.click('[data-a=next]');
  await expect(page.locator('.runbar .count')).toHaveText('2/2');
  await expect(page.locator('.kicker .hintw')).toHaveText('Zweiter Versuch');
  expect(await head(page)).toEqual(first);
});
