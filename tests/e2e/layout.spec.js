// Aufgabe oben, Antwort unten: Bei jeder Übungsart sitzt die Antwortzone in der unteren Bildhälfte, höchstens 30 % der
// Bildhöhe unter der Aufgabe (auf kleinen Handys direkt über der Leiste); nach dem Antworten steht die Rückmeldung
// zwischen Antwort und „Weiter“. Keine Übung schaltet von selbst weiter.
const { test, expect, APP, seed, freshDB, richDB, answerWrong } = require('./helpers');
const gap = page => page.evaluate(() => {
  const a = document.querySelector('.ex-a'), sp = document.querySelector('.ex-sp'), bar = document.querySelector('.actionbar');
  if (!a || !sp || !bar) return null;
  const ar = a.getBoundingClientRect(), toBar = Math.round(bar.getBoundingClientRect().top - ar.bottom);
  return { toBar, spacer:Math.round(sp.getBoundingClientRect().height), max:Math.round(innerHeight * 0.3), lowHalf:ar.bottom >= innerHeight * 0.45 };
});
test('Antwortzone über der Leiste bei allen Übungsarten eines Tagwerks', async ({ page }) => {
  await seed(page, richDB('sv'));
  await page.goto(APP);
  await page.click('[data-a=daily]');
  const seen = new Set();
  for (let k = 0; k < 40 && await page.$('.runbar'); k++) {
    const kind = await page.evaluate(() => (document.querySelector('.tiles-pool') && 'tiles') || (document.querySelector('.spot') && 'spot') || (document.querySelector('.genus-opts') && 'genus') || (document.querySelector('.cloze') && 'cloze') || (document.querySelector('textarea#answer') && 'text') || (document.querySelector('input#answer') && 'input') || 'andere');
    const g = await gap(page);
    expect(g, kind).not.toBeNull();
    expect(g.spacer, `${kind}: Abstand Aufgabe–Antwort`).toBeLessThanOrEqual(g.max + 1);
    expect(g.lowHalf, `${kind}: Antwort in der unteren Bildhälfte`).toBe(true);
    expect(g.toBar <= 24 || g.spacer >= g.max - 1, `${kind}: entweder direkt über der Leiste oder mit vollem Abstand`).toBe(true);
    seen.add(kind);
    await answerWrong(page);
    await expect(page.locator('#fb')).toBeVisible();
    const fb = await page.evaluate(() => { const f = document.querySelector('#fb').getBoundingClientRect(), a = document.querySelector('.ex-a').getBoundingClientRect(); return f.top >= a.bottom - 1; });
    expect(fb, `${kind}: Rückmeldung unter der Antwort`).toBe(true);
    await page.click('[data-a=next]');
  }
  expect(seen.size).toBeGreaterThanOrEqual(3);
});
test('Genus: auch nach richtiger Antwort erst mit „Weiter“, wie überall', async ({ page }) => {
  await seed(page, freshDB('es'));
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]');
  await page.click('[data-a=form][data-g=genus_es]');
  // Seit 24.165.0 wechselt der Träger (el/la, este/esta, otro/otra …): der erste Knopf, dann der zweite, falls die Wahl noch offen ist
  for (let k = 0; k < 2; k++) {
    if (!(await page.$('[data-a=genuspick]:not([disabled])'))) break;
    await page.locator('[data-a=genuspick]:not([disabled])').first().click();
  }
  await page.waitForTimeout(1200);
  await expect(page.locator('#fb')).toBeVisible();
  await expect(page.locator('[data-a=next]')).toBeVisible();
});
// Feiertag (24.90.0): langer Gruß mit Zeichen bleibt auf schmalem Gerät in einer Zeile neben der Woche. fitGreeting misst in der
// Schrift des Geräts; geprüft auch mit DejaVu Serif, die breiter läuft als alles auf Handys (in 24.90.0 brach er in der CI so um).
for (const wide of [false, true]) test(`Kopf am Heiligabend auf 360 px${wide ? ', breite Schrift' : ''}: „¡Feliz Nochebuena!“ mit Stern in einer Zeile neben der Woche`, async ({ page }) => {
  await page.setViewportSize({ width:360, height:780 });
  await page.clock.setFixedTime(new Date('2026-12-24T10:30:00'));
  const db = richDB('es'); db.settings.lang = 'es';
  await seed(page, db);
  // Vor dem ersten Zeichnen und stärker als :root der App, sonst misst fitGreeting noch die alte Schrift
  if (wide) await page.addInitScript(() => {
    const st = document.createElement('style'); st.textContent = 'html:root{ --serif:"DejaVu Serif", "Bitstream Vera Serif", serif; }';
    new MutationObserver((_, o) => { if (document.head) { document.head.appendChild(st); o.disconnect(); } }).observe(document, { childList:true, subtree:true });
  });
  await page.goto(APP);
  await expect(page.locator('.hello-g')).toHaveText('¡Feliz Nochebuena!');
  await expect(page.locator('.hello-g .orn-star')).toHaveCount(1);
  const m = await page.evaluate(() => {
    const g = document.querySelector('.hello-g'), rg = document.createRange(); rg.selectNodeContents(g);
    const t = rg.getBoundingClientRect();
    return { h:t.height, fs:parseFloat(getComputedStyle(g).fontSize), right:t.right, strip:document.querySelector('.weekstrip').getBoundingClientRect().left };
  });
  expect(m.h).toBeLessThan(m.fs * 1.8);
  expect(m.right).toBeLessThanOrEqual(m.strip);
  // ¡ hängt vor der Kante (24.94.0): „F“ fluchtet mit dem Datum darunter, gemessen in der Schrift des Geräts
  const al = await page.evaluate(() => {
    const first = (el, i) => { const tn = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode:n => (n.textContent.trim() ? 1 : 3) }).nextNode(), r = document.createRange(); r.setStart(tn, i); r.setEnd(tn, i + 1); return r.getBoundingClientRect().left; };
    const g = document.querySelector('.hello-g [data-w]'), tn = [...g.childNodes].find(n => n.nodeType === 3), r = document.createRange(); r.setStart(tn, 0); r.setEnd(tn, 1);
    return { letter:r.getBoundingClientRect().left, date:first(document.querySelector('.hello-d'), 0), mark:document.querySelector('.hello-g .hang').getBoundingClientRect().left };
  });
  expect(Math.abs(al.letter - al.date)).toBeLessThan(1);
  expect(al.mark).toBeLessThan(al.date - 3);
  // Untergrenze von fitGreeting; mit DejaVu Serif in der CI knapp unter 14 px (auf Handys um 20 px)
  expect(m.fs).toBeGreaterThanOrEqual(wide ? 12 : 14);
});
// Auch im Spanischen: Bis 24.88 traf die Regel für den deutschen Satz (.de) die Felder mit spanischem Tagwerk (wk de), die Woche stand
// dort 16 px über der Grundlinie des Grußes
for (const lang of ['sv', 'es']) test(`Kopf von „Heute“ (${lang}): zwei Zeilen mit gemeinsamen Grundlinien, rechte Kante bündig, Serie führt zum Kalender`, async ({ page }) => {
  const db = richDB(lang); db.settings.lang = lang;
  await seed(page, db);
  await page.goto(APP);
  const m = await page.evaluate(() => {
    const base = el => { const s = document.createElement('span'); s.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'; el.appendChild(s); const y = s.getBoundingClientRect().top; s.remove(); return y; };
    const g = document.querySelector('.hello-g'), d = document.querySelector('.hello-d'), c = document.querySelector('.wkc');
    const sq = [...document.querySelectorAll('.weekstrip .wk i')], last = sq[sq.length - 1].getBoundingClientRect();
    const rg = document.createRange(); rg.selectNodeContents(c);
    return { greet:base(g), sqBottom:sq[0].getBoundingClientRect().bottom, sqSpread:Math.max(...sq.map(x => x.getBoundingClientRect().bottom)) - Math.min(...sq.map(x => x.getBoundingClientRect().bottom)), date:base(d), streak:base(c), fd:getComputedStyle(d).fontSize, fc:getComputedStyle(c).fontSize,
      outlineRight:last.right + 3, textRight:rg.getBoundingClientRect().right, gearRight:document.querySelector('.topline .iconbtn svg').getBoundingClientRect().right };
  });
  expect(Math.abs(m.sqBottom - m.greet)).toBeLessThan(1);
  expect(m.sqSpread).toBeLessThan(0.5);
  expect(Math.abs(m.streak - m.date)).toBeLessThan(1);
  expect(m.fc).toBe(m.fd);
  expect(Math.abs(m.outlineRight - m.textRight)).toBeLessThan(1.5);
  expect(Math.abs(m.gearRight - m.textRight)).toBeLessThan(1.5);
  await expect(page.locator('.wkc')).toHaveAttribute('aria-hidden', 'true');
  await page.click('.wkc');
  await expect(page.locator('.ptabs')).toBeVisible();
});
// 28.11. (24.109.0): Über und unter dem Zuruf am Rundenende gleich viel Luft, von der Unterlänge der Schrift (gemessen an „g“)
// bis zur Versalhöhe der nächsten Zeile; vorher 2 und 10 px. Säulen der Vorschau gleich breit, auch unter „morgen“ (vorher breiter, weil die Beschriftung länger ist).
const baseGaps = page => page.evaluate(() => {
  const cv = document.createElement('canvas').getContext('2d');
  const m = ['.done-st', '.done-z', '.done-r'].map(sel => {
    const el = document.querySelector(sel), cs = getComputedStyle(el), probe = document.createElement('span');
    probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
    el.insertBefore(probe, el.firstChild); const base = probe.getBoundingClientRect().top; probe.remove();
    cv.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    return { desc:base + cv.measureText('g').actualBoundingBoxDescent, capTop:base - cv.measureText('H').actualBoundingBoxAscent };
  });
  return [m[1].capTop - m[0].desc, m[2].capTop - m[1].desc];
});
test('Rundenende: Zuruf mit gleichem Abstand nach oben und unten', async ({ page }) => {
  const db = richDB('sv'), t = new Date(), pad = n => String(n).padStart(2, '0'), today = `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`;
  db.run = { date:today, lang:'sv', queue:[{ type:'free', id:Object.keys(db.st)[0] }], idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 };
  await seed(page, db);
  await page.goto(APP);
  await page.click('[data-a=daily]');
  for (let k = 0; k < 6 && await page.$('.runbar'); k++) { await answerWrong(page); await page.click('[data-a=next]'); }
  await expect(page.locator('.done-z')).toBeVisible();
  const [above, below] = await baseGaps(page);
  // Mit text-box (Chrome, Safari) bis auf die Unterlängen der Schriften genau; Firefox kann das nicht, dort hängt es an den Ersatzschriften
  // (CI 28.11.: 2,3 px). Der behobene Fehler waren 8 px.
  const exact = await page.evaluate(() => CSS.supports('text-box', 'trim-both cap alphabetic'));
  expect(Math.abs(above - below)).toBeLessThanOrEqual(exact ? 1.5 : 3);
  expect(above).toBeGreaterThan(2);
});
// Seit 24.127.0 vierzehn Säulen: sieben geübt, sieben geplant; heute fett
test('Wiederholungen und neue Sätze: alle 14 Säulen gleich breit', async ({ page }) => {
  await seed(page, richDB('sv'));
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=progress]');
  await page.click('.ptabs [role=tab]:has-text("Schwedisch")');
  await expect(page.locator('.fchart .mc.now')).toHaveCount(1);
  const w = await page.locator('.fchart .mcb').evaluateAll(els => els.map(e => e.getBoundingClientRect().width));
  expect(w).toHaveLength(14);
  expect(Math.max(...w) - Math.min(...w)).toBeLessThan(0.5);
});
// 13.12.: Das Kästchen für heute („beide Sprachen, nur etwas geübt“, pb) stand rechts unterhalb der Reihe. Die Regel für die
// Rückseite der Postkarten (.pb) gab ihm Innenabstand, und die Maske des geteilten Rands schnitt den Ring für heute ab.
// Alle Arten von Tagen auf einmal: jedes Kästchen 14 px, auf einer Linie, im Abstand von 18 px; der Ring liegt am Platz.
test('Wochenleiste: jede Art von Tag steht an ihrem Platz, der Ring für heute ist sichtbar', async ({ page }) => {
  const db = richDB('sv'), pad = n => String(n).padStart(2, '0'), t = new Date();
  const ds = k => { const d = new Date(t.getFullYear(), t.getMonth(), t.getDate() - k); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  for (let k = 0; k <= 6; k++) { delete db.done[ds(k)]; delete db.log[ds(k)]; }
  db.doneLang = {};
  const day = (k, sv, es, done) => { db.log[ds(k)] = Object.assign({}, sv ? { sv:{ n:12 } } : {}, es ? { es:{ n:12 } } : {}); if (done) { db.done[ds(k)] = true; db.doneLang[ds(k)] = Object.assign({}, sv ? { sv:true } : {}, es ? { es:true } : {}); } };
  day(6, 1, 0, 1); day(5, 0, 1, 1); day(4, 1, 1, 1); day(3, 1, 0, 0); day(2, 0, 1, 0); day(1, 1, 1, 1); day(0, 1, 1, 0);
  await seed(page, db);
  await page.goto(APP);
  await expect(page.locator('.weekstrip .wk')).toHaveCount(7);
  const m = await page.evaluate(() => [...document.querySelectorAll('.weekstrip .wk')].map(w => { const r = w.querySelector('i').getBoundingClientRect(), o = w.getBoundingClientRect(); return { cls:w.className, x:r.left, y:r.top, w:r.width, h:r.height, dx:r.left - o.left, dy:r.top - o.top, ring:getComputedStyle(w).outlineStyle }; }));
  expect(m.map(c => c.cls.split(' ')[1])).toEqual(['ds', 'de', 'db', 'ps', 'pe', 'db', 'pb']);
  m.forEach((c, i) => {
    expect([c.w, c.h, c.dx, c.dy]).toEqual([14, 14, 0, 0]);
    expect(Math.abs(c.y - m[0].y)).toBeLessThan(0.5);
    expect(Math.abs(c.x - m[0].x - 18 * i)).toBeLessThan(0.5);
  });
  expect(m[6].ring).toBe('solid');
  expect(m.slice(0, 6).every(c => c.ring === 'none')).toBe(true);
});
