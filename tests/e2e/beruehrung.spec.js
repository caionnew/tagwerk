// Berührung (26.12.15): Alles Antippbare antwortet auf Druck (style.css, „Berührung“), in den festen Leisten schon beim
// Aufsetzen des Fingers (part_events.js). Alle Ansichten prüft `npm run sicht -- --druck`, hier die wichtigsten.
const { test, expect, APP, seed, richDB, dayStr, pressDead, PRESS_TAG } = require('./helpers');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const idOf = target => app.run(`BANK.sv.find(i => i.target === ${JSON.stringify(target)}).id`);
// Feste Aufgaben statt des gewürfelten Tagwerks: eine Lücke (Knopfleiste mit „Weiß ich nicht“ und „Prüfen“), dann frei übersetzen
const KOEK = 'Vårt nyrenoverade kök stod under vatten i två veckor efter vattenläckan.', BROAR = 'De två äldsta broarna i staden är avstängda för lastbilar.';
// Fester Tag wie in der Sichtprüfung: „Heute“ zeigt je Tag andere Karten (Fest, Land und Leute), der Test soll jeden Tag dasselbe drücken
const DAY = new Date(2026, 10, 18, 14, 0, 0);
const open = async page => {
  const db = richDB('sv', DAY); db.settings.autoplay = false;
  db.run = { date:dayStr(0, DAY), lang:'sv', queue:[{ type:'cloze', id:idOf(KOEK) }, { type:'free', id:idOf(BROAR) }], idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 };
  await page.clock.setFixedTime(DAY); await seed(page, db); await page.goto(APP);
};
const wrong = async page => { await page.fill('#answer', 'nyrenoverat'); await page.click('[data-a=check]'); await expect(page.locator('#fb')).toBeVisible(); };
const names = r => r.dead.map(d => `${d.kind} „${d.text}“`);

test('Alles Antippbare zeigt beim Drücken etwas: Heute, Üben, Fortschritt, Einstellungen, Aufgabe, Themenblatt', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', ':active wird über das Entwicklerprotokoll erzwungen');
  await open(page);
  let n = 0;
  const check = async where => { const r = await pressDead(page); expect(names(r), where).toEqual([]); expect(r.n, where).toBeGreaterThan(3); n += r.n; };
  await check('Heute');
  await page.click('[data-a=tab][data-v=extra]'); await check('Üben');
  await page.click('[data-a=ref][data-r=topics]'); await page.locator('[data-a=topic]').first().click(); await expect(page.locator('.pop')).toBeVisible(); await check('Themenblatt');
  await page.click('.popfoot [data-a=popclose]');
  await page.click('.backbar .x'); await page.click('[data-a=tab][data-v=progress]'); await check('Fortschritt');
  await page.click('[data-a=settings]'); await check('Einstellungen');
  await page.click('.backbar .x'); await page.click('[data-a=tab][data-v=home]'); await page.click('[data-a=daily]'); await check('Aufgabe');
  await wrong(page); await check('Rückmeldung');
  await page.click('[data-a=next]'); await expect(page.locator('#answer')).toBeVisible(); await check('Freie Übersetzung');
  expect(n).toBeGreaterThan(100);
});

test('Drei Antworten: Tasten geben nach, Zeilen färben sich, Text bekommt einen Marker; Gewähltes bleibt, wie es ist', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', ':active wird über das Entwicklerprotokoll erzwungen');
  await page.emulateMedia({ reducedMotion:'reduce' });
  await open(page);
  const cdp = await page.context().newCDPSession(page); await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
  const look = async sel => {
    const { root } = await cdp.send('DOM.getDocument', { depth:0 }), { nodeId } = await cdp.send('DOM.querySelector', { nodeId:root.nodeId, selector:sel });
    const read = () => page.evaluate(s => { const cs = getComputedStyle(document.querySelector(s)); return { transform:cs.transform, bg:cs.backgroundColor }; }, sel);
    const before = await read(); await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses:['active'] });
    const after = await read(); await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses:[] });
    return { before, after };
  };
  const scale = t => +t.transform.match(/matrix\(([\d.]+)/)[1];
  // Taste, breit und klein
  let l = await look('.primary[data-a=daily]'); expect(l.before.transform).toBe('none'); expect(scale(l.after)).toBeCloseTo(0.96, 3); expect(l.after.bg).toBe(l.before.bg);
  // Zeile und Reiter: Tinte, keine Bewegung
  l = await look('#tabs button:not([aria-current])'); expect(l.after.transform).toBe('none'); expect(l.after.bg).not.toBe(l.before.bg);
  l = await look('.langseg button[aria-checked=false]'); expect(l.after.bg).not.toBe(l.before.bg);
  // Schon gewählt: nichts
  l = await look('#tabs button[aria-current]'); expect(l.after).toEqual(l.before);
  l = await look('.langseg button[aria-checked=true]'); expect(l.after).toEqual(l.before);
  // Kleine runde Taste: gibt stärker nach; Zeile zur Regel: Tinte; Wort im Lösungssatz: Marker
  await page.click('[data-a=daily]'); await wrong(page);
  l = await look('#fb .speak'); expect(scale(l.after)).toBeCloseTo(0.92, 3);
  l = await look('#fb .fbrule'); expect(l.after.transform).toBe('none'); expect(l.after.bg).not.toBe(l.before.bg);
  l = await look('.ex [data-a=lookup]'); expect(l.after.transform).toBe('none'); expect(l.after.bg).not.toBe(l.before.bg);
});

test('Direkt nach dem Schließen: Die Tasten des weggleitenden Blatts zählen nicht mit, die der Seite schon', async ({ page }) => {
  await open(page); await page.click('[data-a=tab][data-v=extra]'); await page.click('[data-a=ref][data-r=topics]');
  await page.locator('[data-a=topic]').first().click(); await expect(page.locator('.pop')).toBeVisible();
  const [there, tagged, all] = await page.evaluate(`(() => { document.querySelector('.popfoot [data-a=popclose]').click(); (${PRESS_TAG})();
    return ['#popbye button', '#popbye [data-press]', '[data-press]'].map(s => document.querySelectorAll(s).length); })()`);
  expect(there).toBeGreaterThan(3); expect(tagged).toBe(0); expect(all).toBeGreaterThan(3);
});

test('Feste Leisten: Die Taste ist gedrückt, sobald der Finger aufsetzt, und lässt beim Abheben und beim Abbruch los', async ({ page }) => {
  await open(page);
  const tab = page.locator('#tabs button[data-v=extra]'), touch = { pointerType:'touch', isPrimary:true, bubbles:true };
  await tab.dispatchEvent('pointerdown', touch); await expect(tab).toHaveClass(/pressed/);
  await tab.dispatchEvent('pointerup', touch); await expect(tab).not.toHaveClass(/pressed/);
  await tab.dispatchEvent('pointerdown', touch); await expect(tab).toHaveClass(/pressed/);
  // Der Browser bricht ab, wenn aus dem Tipp ein Wischen wird
  await tab.dispatchEvent('pointercancel', touch); await expect(tab).not.toHaveClass(/pressed/);
  // Mit der Maus ist :active sofort da, die Klasse braucht es nicht; ein zweiter Finger zählt nicht
  await tab.dispatchEvent('pointerdown', { pointerType:'mouse', isPrimary:true, bubbles:true }); await expect(tab).not.toHaveClass(/pressed/);
  await tab.dispatchEvent('pointerdown', { pointerType:'touch', isPrimary:false, bubbles:true }); await expect(tab).not.toHaveClass(/pressed/);
  // Im scrollenden Inhalt wartet der Browser, damit beim Scrollen nichts aufblitzt
  const row = page.locator('button.row').first();
  await row.dispatchEvent('pointerdown', touch); await expect(row).not.toHaveClass(/pressed/);
  // Knopfleiste der Aufgabe
  await page.click('[data-a=daily]');
  const go = page.locator('.actionbar .primary');
  await go.dispatchEvent('pointerdown', touch); await expect(go).toHaveClass(/pressed/);
  // Ein neuer Finger woanders löst den alten Druck
  await page.locator('.actionbar .ghost').dispatchEvent('pointerdown', touch); await expect(go).not.toHaveClass(/pressed/); await expect(page.locator('.actionbar .ghost')).toHaveClass(/pressed/);
  await page.locator('.actionbar .ghost').dispatchEvent('pointerup', touch); await expect(page.locator('.pressed')).toHaveCount(0);
});

test('Zeichnet die App zwischen Drücken und Loslassen neu, kommt der Klick trotzdem an, einmal, und nur bei derselben Taste', async ({ page }) => {
  await open(page);
  const redraw = (from = '', to = '') => page.evaluate(([a, b]) => { const t = document.querySelector('#tabs'); t.innerHTML = t.innerHTML.replace(a, b); }, [from, to]);
  await page.evaluate(() => { window.__hits = []; document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) window.__hits.push(b.dataset.v); }, true); });
  const box = await page.locator('#tabs [data-v=extra]').boundingBox(), hits = () => page.evaluate(() => window.__hits.splice(0));
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down(); await page.mouse.up(); await page.waitForTimeout(200); expect(await hits()).toEqual(['extra']);
  await page.click('#tabs [data-v=home]'); await hits(); await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down(); await redraw(); await page.mouse.up(); await page.waitForTimeout(200); expect(await hits()).toEqual(['extra']); await expect(page.locator('#tabs [data-v=extra]')).toHaveAttribute('aria-current', 'page');
  // Steht dort inzwischen eine andere Taste, war sie nicht gemeint
  await page.click('#tabs [data-v=home]'); await hits(); await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down(); await redraw('data-v="extra"', 'data-v="progress"'); await page.mouse.up(); await page.waitForTimeout(200); expect(await hits()).toEqual([]);
});
