// Ton (26.12.16): eine Abspiel-Taste, runde Nebentasten, Vorlesen am Satz. Die Taste, die gerade klingt, trägt .on (Hof), bis
// die Stimme fertig ist; im Abspieler behält das Feld den Fokus. Feste Aufgaben und fester Tag, die Stimme ist die aus helpers.js
// (spricht je Wort 260 ms und meldet speaking wie der Browser).
const { test, expect, APP, seed, richDB, dayStr, fakeVoice } = require('./helpers');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const idOf = target => app.run(`BANK.sv.find(i => i.target === ${JSON.stringify(target)}).id`);
const DAY = new Date(2026, 10, 18, 14, 0, 0);
const SATZ = 'Jag har inte sett dig på flera år!', PREIS = 'Det kostar fyrtiosju kronor.';
const price = { type:'gen', gen:'time_sv', data:{ kind:'time', mode:'hear', say:PREIS, num:47, answers:['47'], full:PREIS, note:'', label:'Hör zu und schreib den Preis als Zahl', trap:'zahl' } };
async function open(page, queue, autoplay = false){
  const db = richDB('sv', DAY); db.settings.autoplay = autoplay;
  if (queue) db.run = { date:dayStr(0, DAY), lang:'sv', queue, idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 };
  await page.clock.setFixedTime(DAY); await page.addInitScript(fakeVoice); await seed(page, db); await page.goto(APP);
  if (queue) await page.click('[data-a=daily]');
}
const on = /(^| )on( |$)/, focus = page => page.evaluate(() => document.activeElement && document.activeElement.id);

test('Vorlesen am Satz: Die Taste trägt den Hof, solange gesprochen wird, und nur dann', async ({ page }) => {
  await open(page, [{ type:'cloze', id:idOf(SATZ) }]);
  await page.fill('#answer', 'i flera år'); await page.click('[data-a=check]');
  const b = page.locator('#fb .speak');
  await expect(b).toBeVisible(); await expect(b).not.toHaveClass(on);
  await b.click(); await expect(b).toHaveClass(on);
  // Die Wellen am Lautsprecher sind einzeln da (sie bewegen sich, solange es klingt)
  await expect(b.locator('.sw1, .sw2')).toHaveCount(2);
  // Acht Wörter, gut zwei Sekunden: danach ist der Hof weg, ohne dass jemand etwas antippt
  await expect(b).not.toHaveClass(on, { timeout:6000 });
  // Noch einmal und mittendrin etwas anderes: „Weiter“ beendet den Ton, die neue Ansicht zeigt keinen Hof
  await b.click(); await expect(b).toHaveClass(on);
  await page.click('[data-a=next]'); await expect(page.locator('.on[data-text]')).toHaveCount(0);
});

test('Lösung vorlesen: Die Taste der Rückmeldung leuchtet von selbst mit, obwohl sie erst mit der Rückmeldung entsteht', async ({ page }) => {
  await open(page, [{ type:'cloze', id:idOf(SATZ) }], true);
  await page.fill('#answer', 'i flera år'); await page.click('[data-a=check]');
  const b = page.locator('#fb .speak');
  await expect(b).toHaveClass(on);
  await expect(b).not.toHaveClass(on, { timeout:6000 });
});

test('Zahl hören: derselbe Abspieler wie im Hördiktat; Abspielen und Langsam leuchten einzeln, das Feld behält den Fokus', async ({ page }) => {
  await open(page, [price]);
  const play = page.locator('.dplayer .pbtn.play'), slow = page.locator('.dplayer .pbtn[data-rate="0.65"]');
  await expect(play).toHaveAttribute('aria-label', 'Abspielen'); await expect(slow).toHaveAttribute('aria-label', 'Langsam');
  // Eine Spur aus einem Balken (sie verrät nicht, wie viele Wörter die Zahl hat), „Ohne Ton“ steht darunter im Abspieler
  await expect(page.locator('.dplayer .dtrack .dp')).toHaveCount(1); await expect(page.locator('.dplayer [data-a=tquiet]')).toBeVisible();
  await page.locator('#answer').focus(); await page.keyboard.type('4');
  await play.click();
  await expect(play).toHaveClass(on); await expect(slow).not.toHaveClass(on); expect(await focus(page)).toBe('answer');
  await slow.click();
  await expect(slow).toHaveClass(on); await expect(play).not.toHaveClass(on); expect(await focus(page)).toBe('answer');
  await expect(page.locator('#answer')).toHaveValue('4');
  await expect(slow).not.toHaveClass(on, { timeout:6000 });
  // Nach dem Prüfen bleibt der Abspieler stehen, gleich hoch, ohne „Ohne Ton“
  const h = (await page.locator('.dplayer').boundingBox()).height;
  await page.keyboard.type('7'); await page.click('[data-a=check]'); await expect(page.locator('#fb')).toBeVisible();
  await expect(page.locator('.dplayer [data-a=tquiet]')).toHaveCount(0);
  expect((await page.locator('.dplayer').boundingBox()).height).toBe(h);
});

test('Hördiktat: Langsam leuchtet an der Schildkröte, Abspielen an der Abspiel-Taste; beim Schreiben bleibt die Tastatur', async ({ page }) => {
  await open(page, [{ type:'dict', id:idOf(SATZ), alt:{ type:'gen', gen:'time_sv' } }]);
  const play = page.locator('.dplayer .pbtn.play'), slow = page.locator('.dplayer .pbtn[data-slow]');
  await expect(page.locator('.dplayer .pbtn')).toHaveCount(2);
  await page.locator('#answer').focus(); await page.keyboard.type('Jag har');
  await slow.click();
  await expect(slow).toHaveClass(on); await expect(play).not.toHaveClass(on); expect(await focus(page)).toBe('answer');
  await play.click();
  await expect(play).toHaveClass(on); await expect(slow).not.toHaveClass(on); expect(await focus(page)).toBe('answer');
  // Ab einem Wort hören: auch das nimmt den Fokus nicht
  await page.locator('.dplayer .dp').nth(2).click(); expect(await focus(page)).toBe('answer');
  await expect(play).not.toHaveClass(on, { timeout:6000 });
});

test('Lesen und Hörrunde: dieselbe runde Abspiel-Taste mit Pause, Langsam als runde Taste daneben', async ({ page }) => {
  await open(page);
  await page.click('[data-a=tab][data-v=extra]'); await page.click('[data-a=texts]'); await page.click('[data-a=textopen][data-id=vasaforhoret]');
  const play = page.locator('.reader-bar .pbtn.play'), slow = page.locator('.reader-bar [data-a=tslow]');
  await expect(play).toHaveAttribute('aria-label', 'Vorlesen'); await expect(play).not.toHaveClass(on);
  await expect(slow).toHaveClass(/pbtn/); await expect(slow).toHaveAttribute('aria-pressed', 'false');
  // Alle runden Tasten der Leiste sind gleich groß bis auf die Abspiel-Taste
  const size = l => l.evaluate(e => { const r = e.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; });
  expect(await size(play)).toEqual([52, 52]); expect(await size(slow)).toEqual([44, 44]); expect(await size(page.locator('.reader-bar [data-a=treplay]'))).toEqual([44, 44]);
  await play.click(); await expect(play).toHaveAttribute('aria-label', 'Pause'); await expect(play).toHaveClass(on);
  await slow.click(); await expect(slow).toHaveAttribute('aria-pressed', 'true'); await expect(play).toHaveClass(on);
  await play.click(); await expect(play).toHaveAttribute('aria-label', 'Vorlesen'); await expect(play).not.toHaveClass(on);
  await slow.click(); await expect(slow).toHaveAttribute('aria-pressed', 'false');
  // Hörrunde
  await page.click('.backbar .x'); await page.click('.backbar .x'); await page.click('[data-a=radio]');
  const r = page.locator('[data-a=rplay]');
  await expect(r).toHaveClass(/pbtn play/); await expect(r).toHaveAttribute('aria-label', 'Pause'); await expect(r).toHaveClass(on);
  expect(await size(r)).toEqual([52, 52]);
  await r.click(); await expect(r).toHaveAttribute('aria-label', 'Weiter'); await expect(r).not.toHaveClass(on);
});
