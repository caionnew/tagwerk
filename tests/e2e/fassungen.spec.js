// „Auch richtig“ (26.12.19): bis zu drei andere Fassungen nach einem Fehler, angetippt mit dem ganzen Satz; eine Zeile nach „Richtig“
const { test, expect, APP, seed, freshDB, dayStr } = require('./helpers');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const idOf = (l, target) => app.run(`BANK.${l}.find(i => i.target === ${JSON.stringify(target)}).id`);
const type = async (page, v) => { await page.fill('#answer', v); await page.click('[data-a=check]'); await expect(page.locator('#fb')).toBeVisible(); };
const dayRun = (l, queue) => { const db = freshDB(l); db.settings.autoplay = false; db.run = { date:dayStr(0), lang:l, queue, idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 }; return db; };
const JUL = 'Före jul är det alltid fullt upp här.';
const start = async (page, ...targets) => { await seed(page, dayRun('sv', targets.map(t => ({ type:'free', id:idOf('sv', t) })))); await page.goto(APP); await page.click('[data-a=daily]'); };

test('Nach einem Fehler: drei Zeilen, angetippt der ganze Satz mit Vorlesen, immer nur einer offen, die Höhe wächst weich', async ({ page }) => {
  await page.setViewportSize({ width:390, height:844 });
  await start(page, JUL, JUL);
  await type(page, 'Inför jul är alltid mycket folk här');
  const row = page.locator('#fb .al-r'), box = page.locator('#fb .al-x');
  await expect(row).toHaveCount(3);
  await expect(row.nth(1)).toHaveText(/mycket på gång här\s*es passiert viel/);
  for (let i = 0; i < 3; i++) expect((await row.nth(i).boundingBox()).height).toBeGreaterThanOrEqual(44);
  // Zu: nicht zu sehen und nicht mit der Tabulatortaste erreichbar
  await expect(box.nth(1).locator('.al-s')).toBeHidden();
  expect((await box.nth(1).boundingBox()).height).toBeLessThan(1);
  // Im selben Moment wie der Klick gefragt, nicht ein paar Bilder später: Unter Last war die Bewegung dann manchmal schon vorbei
  const [first, moves] = await page.evaluate(() => { const x = document.getElementById('also-1'); x.previousElementSibling.click(); return [x.getBoundingClientRect().height, x.getAnimations().map(a => a.transitionProperty)]; });
  expect(first).toBeLessThan(5); expect(moves).toContain('grid-template-rows');
  await expect(row.nth(1)).toHaveAttribute('aria-expanded', 'true');
  await expect(box.nth(1).locator('.al-s')).toHaveText('Inför jul är det alltid mycket på gång här.');
  await expect.poll(async () => (await box.nth(1).boundingBox()).height).toBeGreaterThan(50);
  // Die Knöpfe unten verdecken ihn nicht
  await expect.poll(() => page.evaluate(() => { const b = document.getElementById('also-1').getBoundingClientRect(), a = document.querySelector('.actionbar').getBoundingClientRect(); return b.bottom <= a.top + 1; })).toBe(true);
  // Wörter nachschlagbar
  await box.nth(1).locator('[data-w=gång]').click();
  await expect(page.locator('.pop')).toBeVisible(); await page.click('.pop [data-a=popclose]'); await expect(page.locator('.pop')).toHaveCount(0);
  await expect(row.nth(1)).toHaveAttribute('aria-expanded', 'true');
  await row.nth(0).click();
  await expect(row.nth(1)).toHaveAttribute('aria-expanded', 'false'); await expect(box.nth(1).locator('.al-s')).toBeHidden();
  await expect(box.nth(0).locator('.al-s')).toBeVisible();
  await row.nth(0).click(); await expect(box.nth(0).locator('.al-s')).toBeHidden();
  await page.click('[data-a=next]'); await expect(page.locator('#fb .al-r')).toHaveCount(0);
});

test('Nach „Richtig“ eine Zeile, auf 320 Pixeln ohne Querscrollen, mit der Tastatur zu öffnen', async ({ page }) => {
  await page.setViewportSize({ width:320, height:568 });
  await start(page, 'Du måste se upp.', JUL);
  await type(page, 'Du måste se upp.');
  await expect(page.locator('#fb .verdict')).toHaveText('Richtig');
  const row = page.locator('#fb .al-r'); await expect(row).toHaveCount(1);
  await row.focus(); await page.keyboard.press('Enter');
  await expect(page.locator('#fb .al-s')).toBeVisible(); await expect(page.locator('#fb .verdict')).toHaveText('Richtig');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
