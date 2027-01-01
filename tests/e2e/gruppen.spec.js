// Gliederung des Fortschritts (27.1.9): Gruppen von heute bis zum Anfang, zuletzt die Jahre; beim Wischen zur anderen Sprache bleibt
// derselbe Abschnitt stehen.
const { test, expect, APP, seed, jahreDB, richDB } = require('./helpers');
test.use({ hasTouch:true });

const open = async (page, t) => { await page.click('[data-a=tab][data-v=progress]'); await page.click(`[data-a=ptab][data-t=${t}]`); };
// Gruppen mit ihren Abschnitten; ein Abschnitt ohne Gruppe stünde unter „ohne“
const outline = page => page.evaluate(() => {
  const r = [['ohne']];
  for (const h of document.querySelectorAll('#app .sec, #app .grp')) { if (h.matches('.sec')) r.push([h.textContent]); else r[r.length - 1].push(h.textContent); }
  return r;
});
const SECS = { all:['Gewohnheit', 'Auf lange Sicht'], sv:['Sätze und Wörter', 'Grammatik und Fehler', 'Hören und Schreiben', 'Auf lange Sicht'] };

test('Jeder Abschnitt steht in einer Gruppe, die Jahre stehen zuletzt; allein trägt er die Überschrift der Gruppe', async ({ page }) => {
  await seed(page, jahreDB('sv'));
  await page.goto(APP);
  await open(page, 'all');
  const all = await outline(page);
  expect(all[0]).toEqual(['ohne']);
  expect(all.slice(1).map(g => g[0])).toEqual(SECS.all);
  expect(all[1].slice(1)).toEqual(['Übungstage', 'Lernzeit', 'Wann du übst']);
  expect(all[2].slice(1)).toEqual(['Jahr für Jahr', 'Dein Weg']);
  // Der Stand je Sprache steht über allen Gruppen
  const y = await page.evaluate(() => ['.langsums', '.sec'].map(s => document.querySelector(s).getBoundingClientRect().top));
  expect(y[0]).toBeLessThan(y[1]);
  await open(page, 'sv');
  const sv = await outline(page);
  expect(sv[0]).toEqual(['ohne']);
  expect(sv[1][0]).toBe('Sätze und Wörter');
  expect(sv[1].slice(1)).toEqual(['Verlauf', 'Behalten, letzte 30 Tage', 'Wiederholungen und neue Sätze']);
  expect(sv[sv.length - 1]).toEqual(['Jahr für Jahr']);
  for (const g of sv.slice(1)) { if (SECS.sv.includes(g[0])) expect(g.length).toBeGreaterThan(2); else expect(g).toHaveLength(1); }
});

test('Wischen zur anderen Sprache lässt den Abschnitt stehen, zu „Alle“ beginnt die Seite oben', async ({ page, browserName }) => {
  // Touch-Ereignisse selbst erzeugen geht verlässlich nur in Chromium (wie in popup.spec.js)
  test.skip(browserName !== 'chromium', 'Touch-Ereignisse nur in Chromium');
  await seed(page, richDB('sv'));
  await page.goto(APP);
  await open(page, 'sv');
  const top = () => page.evaluate(() => { const h = [...document.querySelectorAll('#app .sec, #app .grp')].find(x => x.textContent.startsWith('Wiederholungen')); return h ? Math.round(h.getBoundingClientRect().top) : null; });
  const wipe = async dx => {
    for (let k = 0; k <= 9; k++) {
      await page.evaluate(([k, dx]) => {
        const el = document.querySelector('#app'), x = 206 - dx / 2 + dx * Math.min(k, 8) / 8, t = new Touch({ identifier:1, target:el, clientX:x, clientY:400 });
        el.dispatchEvent(new TouchEvent(k === 0 ? 'touchstart' : k === 9 ? 'touchend' : 'touchmove', { touches:k === 9 ? [] : [t], changedTouches:[t], bubbles:true, cancelable:true }));
      }, [k, dx]);
    }
    await expect(page.locator('#app')).toHaveCSS('transform', 'none');
  };
  await page.evaluate(() => { const h = [...document.querySelectorAll('#app .sec, #app .grp')].find(x => x.textContent.startsWith('Wiederholungen')); window.scrollTo(0, h.getBoundingClientRect().top + window.scrollY - 150); });
  expect(await top()).toBe(150);
  await wipe(-220);
  await expect(page.locator('[data-a=ptab][data-t=es]')).toHaveAttribute('aria-checked', 'true');
  expect(Math.abs(await top() - 150)).toBeLessThanOrEqual(1);
  await wipe(220);
  await expect(page.locator('[data-a=ptab][data-t=sv]')).toHaveAttribute('aria-checked', 'true');
  expect(Math.abs(await top() - 150)).toBeLessThanOrEqual(1);
  await wipe(220);
  await expect(page.locator('.langsums')).toBeVisible();
  expect(await page.evaluate(() => Math.round(window.scrollY))).toBe(0);
});
