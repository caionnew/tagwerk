// Fortschritt mit sechs (für die Pfeile zehn) Wochen Daten: Kalender, Etappen, Kennzahlen, Themenliste, Karte „Wie du Fehler machst“,
// Themenblatt mit „Deine Zahlen“; dazu „Höchste Fehlerquoten“ auf Heute und „Thema üben“.
const { dayStr, test, expect, APP, seed, richDB, longDB, klar4DB } = require('./helpers');
test('Überblick: Kalender beginnt bei heute, Tageszeit und Etappen', async ({ page }) => {
  await seed(page, richDB('sv'));
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=progress]');
  const sc = await page.$eval('#calscroll', e => ({ left:Math.round(e.scrollLeft), max:e.scrollWidth - e.clientWidth }));
  expect(Math.abs(sc.left - sc.max)).toBeLessThanOrEqual(1);
  // Tageszeit als eigene Karte: die Verteilung über den Tag, dazu der Satz mit den häufigsten Stunden
  await expect(page.locator('svg.hours')).toBeVisible();
  await expect(page.locator('h2.grp', { hasText:'Wann du übst' })).toHaveCount(1);
  // Erstes Jahr: kein „Jahr für Jahr“, die Kopfkarte hat dieselben Zahlen. Bis Anfang Februar liegen die 40 Tage in zwei Jahren
  await expect(page.locator('h2.grp', { hasText:'Jahr für Jahr' })).toHaveCount(dayStr(40).slice(0, 4) === dayStr(0).slice(0, 4) ? 0 : 1);
  await expect(page.locator('.wrail .wl').first()).toBeVisible();
  await expect(page.locator('.wrail .wl-next').first()).toBeVisible();
});
test('Sprachreiter: Kennzahlen, Themenliste mit Pfeilen in einer Spalte, Karte „Wie du Fehler machst“, Themenblatt auf „Deine Zahlen“', async ({ page }) => {
  await seed(page, longDB('sv'));
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=progress]');
  await page.click('[data-a=ptab][data-t=sv]');
  await expect(page.locator('.kpis div')).toHaveCount(3);
  await expect(page.locator('.tgrid')).toHaveCount(0);
  await expect(page.locator('h2.grp', { hasText:/^Themen$/ })).toHaveCount(1);
  const rows = page.locator('.mrow[data-z="1"]');
  expect(await rows.count()).toBeGreaterThanOrEqual(4);
  // Jede Zeile hat eine Pfeilstelle; Pfeile und Quoten stehen genau untereinander, auch neben der rot hinterlegten Quote
  await expect(page.locator('.mrow[data-z="1"] .aslot')).toHaveCount(await rows.count());
  expect(await page.locator('.mrow[data-z="1"] .aslot svg.arw').count()).toBeGreaterThanOrEqual(1);
  const col = await page.evaluate(() => { const r = [...document.querySelectorAll('.mrow[data-z="1"]')];
    return { slot:r.map(x => Math.round(x.querySelector('.aslot').getBoundingClientRect().left * 2) / 2), val:r.map(x => Math.round(x.querySelector('.mval').getBoundingClientRect().right * 2) / 2), pill:r.some(x => x.querySelector('.mpct.cl')) }; });
  expect(new Set(col.slot).size).toBe(1); expect(new Set(col.val).size).toBe(1);
  expect(col.pill).toBe(true);
  await expect(page.locator('.legend.akey')).toContainText('kräftiger = sicherer');
  // Legende unter der Achse, innerhalb der Karte
  const ly = await page.evaluate(() => { const c = document.querySelector('.mrow[data-z="1"]').closest('.chart'), k = c.querySelector('.mkey'), a = c.querySelector('.maxis'); return { k:k.getBoundingClientRect().top, a:a.getBoundingClientRect().bottom, inside:c.contains(k) }; });
  expect(ly.inside).toBe(true); expect(ly.k).toBeGreaterThanOrEqual(ly.a - 1);
  // Karte „Wie du Fehler machst“: Übungsart und Wortart als Schätzung mit Streifen; Wortart aufklappbar mit Themen
  await expect(page.locator('h2.grp', { hasText:'Wie du Fehler machst' })).toHaveCount(1);
  await expect(page.locator('h2.grp', { hasText:/^Fehler$/ })).toHaveCount(0);
  const card = page.locator('.errseg').locator('xpath=..');
  await expect(card.locator('.mstrip').first()).toBeVisible();
  await page.click('[data-a=errtab][data-t=e]');
  await expect(card.locator('.mname', { hasText:'Verben' })).toBeVisible();
  expect(await page.locator('.errseg ~ .erows .mrow').count()).toBeGreaterThan(2);
  await page.click('[data-a=wcopen][data-t=verb]');
  await expect(page.locator('.wcdet .wccap')).toContainText('Verbformen');
  await expect(page.locator('.wcdet .wct').first()).toContainText('Letzte 30 Tage');
  await expect(page.locator('.wcdet .wct .link').first()).toContainText('Präteritum oder Perfekt');
  await expect(page.locator('[data-a=wcopen][data-t=verb]')).toHaveAttribute('aria-expanded', 'true');
  // Übungsart klappt genauso auf (seit 24.174.0)
  await page.click('[data-a=errtab][data-t=t]');
  await page.click('[data-a=etopen] >> nth=0');
  await expect(page.locator('[data-a=etopen] >> nth=0')).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('.wcdet .wct').first()).toContainText('Letzte 30 Tage');
  await page.click('[data-a=etopen] >> nth=0');
  await expect(page.locator('.wcdet')).toHaveCount(0);
  await page.click('[data-a=errtab][data-t=e]');
  // Tipp auf ein Thema: Themenblatt auf „Deine Zahlen“ mit Verlauf; „Regel“ zeigt die Erklärung
  await rows.first().click();
  await expect(page.locator('.pop [data-a=toptab][data-t=num]')).toHaveAttribute('aria-checked', 'true');
  await expect(page.locator('.pop')).toContainText('geschätzte Fehlerquote');
  await expect(page.locator('.pop .dverd')).toHaveText(/(besser|schlechter|Veränderung|Zu wenige)/);
  await expect(page.locator('.pop svg#tpsvg')).toBeVisible();
  await page.click('.pop [data-a=toptab][data-t=rule]');
  await expect(page.locator('.pop [data-a=toptab][data-t=rule]')).toHaveAttribute('aria-checked', 'true');
  await expect(page.locator('.pop svg#tpsvg')).toHaveCount(0);
  await expect(page.locator('.pop .popde')).toBeVisible();
});
test('Karte „Wie du Fehler machst“, Reiter „Sätze“: hartnäckige Sätze in beiden Sprachen, Aufbau wie die anderen Reiter, Tipp öffnet die Regel', async ({ page }) => {
  for (const lang of ['sv', 'es']) {
    const db = richDB(lang);
    // Zwei Sätze bei Wiederholungen mehrfach nicht gewusst und noch nicht gefestigt
    Object.keys(db.st).slice(1, 3).forEach((id, k) => Object.assign(db.st[id], { bad:3 - k, lapses:3 - k, ivl:6, d:8 }));
    const p = await page.context().newPage();
    await seed(p, db);
    await p.goto(APP);
    await p.click('[data-a=tab][data-v=progress]');
    await p.click(`[data-a=ptab][data-t=${lang}]`);
    await expect(p.locator('[data-a=hard]')).toHaveCount(0);
    await p.click('[data-a=errtab][data-t=s]');
    const rows = p.locator('.erows .mrow.msent');
    await expect(rows).toHaveCount(2);
    await expect(rows.first().locator('.mpct')).toHaveText('3×');
    const g = await rows.first().evaluate(r => ({ row:r.getBoundingClientRect().width, txt:r.querySelector('.mname').getBoundingClientRect().width }));
    expect(g.txt).toBeGreaterThan(g.row * 0.7);
    await p.click('button.mrow.msent >> nth=0');
    await expect(p.locator('.pop .pop-h')).toBeVisible();
    await p.close();
  }
});

test('Themenblatt „werden“: Übersicht mit fünf Verben, Hauptknopf ohne Scrollen sichtbar', async ({ page }) => {
  await seed(page, richDB('es'));
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=progress]');
  await page.click('[data-a=ptab][data-t=es]');
  // Noch ohne Schätzung: als Verweis unter der Themenliste, öffnet auf „Regel“
  await page.click('.chart [data-a=topic][data-t=cambio]');
  await expect(page.locator('.pop [data-a=toptab][data-t=rule]')).toHaveAttribute('aria-checked', 'true');
  await expect(page.locator('.pop .ttab .tt-r')).toHaveCount(5);
  await expect(page.locator('.pop [data-a=trapgo]')).toBeInViewport();
});
test('Heute „Höchste Fehlerquoten“ mit Schätzung und Bereich, nur über dem Schnitt; „Thema üben“ mit denselben oben', async ({ page }) => {
  const db = richDB('sv'); db.gen = { np:{ ok:2, bad:1, recent:[1, 0, 1] }, textgap_sv:{ ok:9, bad:3, recent:[1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0] } };
  await seed(page, db);
  await page.goto(APP);
  await expect(page.locator('h2.grp', { hasText:'Höchste Fehlerquoten' })).toHaveCount(1);
  await expect(page.locator('h2.grp', { hasText:'Fehlerquelle' })).toHaveCount(0);
  // Seit 24.140.0 nur Themen über dem Schnitt: zwei (Inversion liegt mit 20 % darunter und steht bei den Punkten)
  const rows = page.locator('.row.mrowh');
  await expect(rows).toHaveCount(2);
  await expect(rows.first()).toContainText('Adjektivendungen');
  await expect(page.locator('.row.mrest .mname')).toHaveText('2 weitere Themen');
  await expect(rows.first().locator('.mpct')).toHaveText(/^\d+\u00a0%$/);
  const names = await rows.locator('.rt').allTextContents();
  // Punkt im Bereich, Bereich im Streifen; Legende innen unter den Zeilen, mit „Schätzung“ zum Antippen
  const g = await rows.first().evaluate(r => { const b = e => r.querySelector(e).getBoundingClientRect(); const s = b('.mstrip'), w = b('.m95'), d = b('.mdot');
    return { s:[s.left, s.right], w:[w.left, w.right], d:(d.left + d.right) / 2 }; });
  expect(g.w[0]).toBeGreaterThanOrEqual(g.s[0] - 0.5); expect(g.w[1]).toBeLessThanOrEqual(g.s[1] + 0.5);
  expect(g.d).toBeGreaterThanOrEqual(g.w[0]); expect(g.d).toBeLessThanOrEqual(g.w[1]);
  await expect(page.locator('.rows .legend.inrows .mkey')).toHaveCount(1);
  // Klar über Schnitt: rot hinterlegte Quote, die Legende nennt es nur dann
  if (await page.locator('.row.mrowh .mpct.cl').count()) await expect(page.locator('.inrows')).toContainText('klar über Schnitt');
  else await expect(page.locator('.inrows')).not.toContainText('klar über Schnitt');
  await page.click('.inrows [data-a=term][data-k=schaetzung]');
  await expect(page.locator('.pop')).toContainText('Klar über Schnitt');
  await page.click('.pop [data-a=popclose] >> nth=-1');
  // Schwerpunkt als Begriff
  await page.click('.focusline [data-a=term][data-k=schwerpunkt]');
  await expect(page.locator('.pop .pop-h')).toHaveText('Schwerpunkt der Woche');
  await page.click('.pop [data-a=popclose] >> nth=-1');
  await page.click('[data-a=tab][data-v=extra]');
  await page.click('[data-a=pickTopic]');
  // Oben dieselben drei wie auf Heute, in derselben Reihenfolge, nicht doppelt; erzeugte Themen ohne Balken und ohne Generator-Quote
  await expect(page.locator('h2.grp >> nth=0')).toHaveText('Höchste Fehlerquoten');
  expect(await page.locator('.rows >> nth=0').locator('.rt').allTextContents()).toEqual(names);
  // Adjektivendungen haben seit 26.12.14 Sätze und darum einen Balken, noch ist keiner geübt
  await expect(page.locator('.row.bars[data-t=species]')).toHaveCount(1);
  await expect(page.locator('.row.bars[data-t=species] .bar')).toHaveCount(1);
  await expect(page.locator('.row.bars[data-t=species] .rd')).toHaveText(/Fehlerquote \d+\u00a0% · 53 Sätze$/);
  await expect(page.locator('.row.bars[data-t=lesen] .bar')).toHaveCount(0);
  await expect(page.locator('.row.bars[data-t=lesen] .rd')).not.toContainText('richtig');
  await expect(page.locator('.row.bars[data-t=inversion] .bar')).toHaveCount(1);
  await expect(page.locator('.row.bars[data-t=inversion] .rd')).toHaveText(/Fehlerquote \d+\u00a0% · \d+ von \d+ Sätzen geübt/);
  await page.click('.grp-lead [data-a=term][data-k=schaetzung]');
  await expect(page.locator('.pop')).toContainText('Klar über Schnitt');
  await page.click('.pop [data-a=popclose] >> nth=-1');
  await expect(page.locator('.grp-lead', { hasText:'Der Balken zeigt' })).toHaveCount(0);
});
// 24.139.0: Unter den höchsten Fehlerquoten die übrigen Themen als eine Zeile mit Punkten auf derselben Skala, darunter die Achse;
// Antippen führt zur Themenliste im Sprach-Tab. Ein Thema klar über Schnitt steht oben, auch wenn es nach der Schätzung Platz 4 hat.
test('Heute „Höchste Fehlerquoten“: übrige Themen als Punkte auf derselben Skala, Achse, Weg zur Themenliste', async ({ page }) => {
  await seed(page, longDB('sv'));
  await page.goto(APP);
  const card = page.locator('h2.grp:text-is("Höchste Fehlerquoten") + .rows');
  await expect(card.locator('.row.mrowh')).toHaveCount(3);
  const rest = card.locator('.row.mrest');
  await expect(rest).toHaveCount(1);
  await expect(rest.locator('.mname')).toHaveText('9 weitere Themen');
  await expect(rest.locator('.mval')).toHaveText(/^\d+–\d+ %$/);
  await expect(rest.locator('.mpt')).toHaveCount(9);
  // Eine Skala für alle: Streifen der Zeilen, Punkte der übrigen und Achse gleich breit, der Schnitt an derselben Stelle
  const g = await card.evaluate(c => { const b = e => e.getBoundingClientRect(), strips = [...c.querySelectorAll('.mstrip')].map(b), ax = b(c.querySelector('.maxis')), mus = [...c.querySelectorAll('.mmu')].map(e => (b(e).left + b(e).right) / 2);
    return { l:strips.map(s => s.left), r:strips.map(s => s.right), ax:[ax.left, ax.right], mus, dots:[...c.querySelectorAll('.mpt')].map(e => (b(e).left + b(e).right) / 2) }; });
  expect(g.l).toHaveLength(4);
  for (const v of g.l) expect(Math.abs(v - g.ax[0])).toBeLessThan(1);
  for (const v of g.r) expect(Math.abs(v - g.ax[1])).toBeLessThan(1);
  for (const v of g.mus) expect(Math.abs(v - g.mus[0])).toBeLessThan(1);
  for (const v of g.dots) { expect(v).toBeGreaterThanOrEqual(g.ax[0] - 0.5); expect(v).toBeLessThanOrEqual(g.ax[1] + 0.5); }
  await expect(card.locator('.raxis .maxis span').first()).toHaveText('0 %');
  // Keine Pfeile auf Heute (die stehen in der Themenliste)
  await expect(card.locator('.arw')).toHaveCount(0);
  await rest.click();
  await expect(page.locator('[data-a=ptab][data-t=sv]')).toHaveAttribute('aria-checked', 'true');
  await expect(page.locator('[data-a=tab][data-v=progress]')).toHaveAttribute('aria-current', 'page');
  const top = await page.locator('#themen').evaluate(e => e.getBoundingClientRect().top);
  expect(top).toBeGreaterThanOrEqual(-1); expect(top).toBeLessThan(40);
  await expect(page.locator('.mrow[data-z]')).toHaveCount(12);
});
test('Heute „Höchste Fehlerquoten“: ein Thema klar über Schnitt auf Platz 4 steht mit oben, auch in „Thema üben“', async ({ page }) => {
  await seed(page, klar4DB());
  await page.goto(APP);
  const card = page.locator('h2.grp:text-is("Höchste Fehlerquoten") + .rows'), rows = card.locator('.row.mrowh');
  await expect(rows).toHaveCount(4);
  const names = await rows.locator('.rt').allTextContents();
  expect(names[3]).toMatch(/^Inversion/);
  await expect(rows.nth(3).locator('.mpct.cl')).toHaveCount(1);
  await expect(rows.nth(2).locator('.mpct.cl')).toHaveCount(0);
  await expect(card.locator('.mrest .mname')).toHaveText('8 weitere Themen');
  await page.click('[data-a=tab][data-v=extra]');
  await page.click('[data-a=pickTopic]');
  expect(await page.locator('.rows >> nth=0').locator('.rt').allTextContents()).toEqual(names);
});

// 24.140.0: „Deine Zahlen“ mit Tabelle, Verlauf seit Beginn zum Antippen (Abschnitt und Aufgaben), Stand als Balken; Reiterwechsel
// ohne neues Hereingleiten des Blatts
test('Themenblatt „Deine Zahlen“: Verlauf seit Beginn zum Antippen, Einblenden nur beim Öffnen, Blatt bleibt beim Reiterwechsel stehen', async ({ page }) => {
  await seed(page, longDB('sv'));
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=progress]');
  await page.click('[data-a=ptab][data-t=sv]');
  await page.click('.mrow[data-z][data-t=species]');
  const pop = page.locator('.pop');
  await expect(pop.locator('.dkv')).toHaveCount(7);
  await expect(pop.locator('.dkv').first()).toContainText(/^95-%-Bereich\s*\d+–\d+\u00a0%$/);
  const svg = pop.locator('svg#tpsvg');
  await expect(svg).toHaveClass(/enter/);
  const date = pop.locator('.tpchart .pcdate'), vals = pop.locator('.tpchart [data-pv]');
  await expect(date).toHaveText(/ bis heute$/);
  await expect(vals.nth(3)).toHaveText(/^\d+ von \d+$/);
  const before = await vals.allTextContents();
  // Antippen links: ein früherer Abschnitt, Fadenkreuz sichtbar, Zahlen ändern sich ohne neues Zeichnen (Einblenden bleibt aus)
  await svg.scrollIntoViewIfNeeded();
  await expect(svg).toHaveClass(/inview/);
  const b = await svg.boundingBox();
  await page.mouse.click(b.x + b.width * 0.3, b.y + b.height * 0.4);
  await expect(date).toHaveText(/^\d+\.(\s\S+)?–\d+\. \S+( \d{4})?$/);
  await expect(pop.locator('.pcx')).toHaveClass(/on/);
  expect(await vals.allTextContents()).not.toEqual(before);
  // Säulen: so viele wie Abschnitte mit Aufgaben, alle unter der Linie
  const g = await svg.evaluate(s => { const base = [...s.querySelectorAll('.gl')].pop().getAttribute('y1'); return { bars:s.querySelectorAll('.vb').length, base:+base, bottoms:[...s.querySelectorAll('.vb')].map(r => +r.getAttribute('y') + +r.getAttribute('height')) }; });
  expect(g.bars).toBeGreaterThan(5);
  for (const y of g.bottoms) expect(Math.abs(y - g.base)).toBeLessThan(0.2);
  // Reiterwechsel: das Blatt gleitet nicht noch einmal herein; zurück auf „Deine Zahlen“ blendet der Verlauf wieder ein
  await page.click('.pop [data-a=toptab][data-t=rule]');
  await expect(page.locator('.pop')).toHaveClass(/stay/);
  await page.click('.pop [data-a=toptab][data-t=num]');
  await expect(page.locator('.pop svg#tpsvg')).toHaveClass(/enter/);
  // Ein anderes Blatt (Begriff) gleitet wie bisher herein
  await page.click('.pop .dkv [data-a=term][data-k=schaetzung]');
  await expect(page.locator('.pop')).not.toHaveClass(/stay/);
});

// 24.127.0: Wiederholungen und neue Sätze, links die letzten sieben Tage, rechts die Vorschau; Antippen zeigt den Tag als Karte
// (seit 24.128.0 wie bei den Lernminuten). Ohne Zahlenzeile „+N“ über den Säulen: In der CI ragte „+80“ über die letzte Säule hinaus.
test('Wiederholungen und neue Sätze: 14 Säulen ohne Überlauf, Trennlinie vor der Vorschau, Antippen zeigt den Tag, zweiter Tipp schließt', async ({ page }) => {
  await seed(page, richDB('sv'));
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=progress]');
  await page.click('[data-a=ptab][data-t=sv]');
  const chart = page.locator('.fchart'), card = page.locator('.chart:has(.fchart) .dcard');
  await expect(chart.locator('.mc')).toHaveCount(14);
  await expect(chart.locator('.mc.f0')).toHaveCount(1);
  expect(await chart.evaluate(e => e.scrollWidth <= e.clientWidth + 0.5)).toBe(true);
  // Keine Zahl ragt aus ihrer Säule
  expect(await chart.evaluate(e => [...e.querySelectorAll('.mcv')].every(v => v.scrollWidth <= v.parentElement.clientWidth + 0.5))).toBe(true);
  // Die Trennlinie liegt zwischen der siebten und der achten Säule
  const [l7, f0, r6] = await chart.evaluate(e => { const c = [...e.querySelectorAll('.mc')]; return [c[7].getBoundingClientRect().left, c.indexOf(e.querySelector('.mc.f0')), c[6].getBoundingClientRect().right]; });
  expect(f0).toBe(7); expect(l7).toBeGreaterThan(r6);
  const day = chart.locator('.mc').nth(3);
  await day.scrollIntoViewIfNeeded();
  const y0 = await page.evaluate(() => window.scrollY);
  await day.click();
  // Die Seite bleibt stehen (neu gezeichnet wird alles)
  expect(Math.abs(await page.evaluate(() => window.scrollY) - y0)).toBeLessThan(2);
  await expect(card).toHaveCount(1);
  await expect(card.locator('.dc-s')).toContainText('geübt');
  await expect(day).toHaveAttribute('aria-pressed', 'true');
  await page.locator('.fchart .mc').nth(3).click();
  await expect(card).toHaveCount(0);
  // Geplanter Tag: Karte mit „geplant“; anderer Reiter setzt die Auswahl zurück
  await page.locator('.fchart .mc').nth(10).click();
  await expect(card.locator('.dc-s')).toContainText('geplant');
  await page.click('[data-a=ptab][data-t=es]');
  await expect(card).toHaveCount(0);
});
// Screenshot vom 18.12.: Fortschritt auf Schwedisch, auf Heute Spanisch gewählt, zurück in Fortschritt stand der Reiter noch auf
// Schwedisch, Farbe aber Spanisch. Jetzt folgt der Reiter der Sprache; „Überblick“ bleibt Überblick.
test('Reiter in Fortschritt folgt der Sprache von Heute, Farbe passt', async ({ page }) => {
  await seed(page, richDB('es'));
  await page.goto(APP);
  const state = () => page.evaluate(() => ({ body:document.body.dataset.lang, tab:(document.querySelector('[data-a=ptab][aria-checked=true]') || {}).dataset.t }));
  await page.click('[data-a=tab][data-v=progress]');
  await page.click('[data-a=ptab][data-t=sv]');
  expect(await state()).toEqual({ body:'sv', tab:'sv' });
  await page.click('[data-a=tab][data-v=home]');
  await page.click('[data-a=lang][data-l=es]');
  await page.click('[data-a=tab][data-v=progress]');
  expect(await state()).toEqual({ body:'es', tab:'es' });
  await page.click('[data-a=ptab][data-t=all]');
  await page.click('[data-a=tab][data-v=home]');
  await page.click('[data-a=lang][data-l=sv]');
  await page.click('[data-a=tab][data-v=progress]');
  expect(await state()).toEqual({ body:'sv', tab:'all' });
});

test('Neue Sätze auf Anhieb: Kurve zum Antippen, Begriff dazu, nichts ragt über den Rand', async ({ page }) => {
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  const db = richDB('sv'), now = new Date(); db.first = { sv:{} };
  for (let i = 5; i >= 0; i--) { const d = new Date(now.getFullYear(), now.getMonth() - i, 1); db.first.sv[`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`] = { 'bisats:3':[12, 2 + i], 'prep:2':[8, 1] }; }
  await page.setViewportSize({ width:360, height:780 });
  await seed(page, db); await page.goto(APP);
  await page.click('[data-a=tab][data-v=progress]'); await page.click('[data-a=ptab][data-t=sv]');
  const card = page.locator('.anhc'); await card.scrollIntoViewIfNeeded();
  await expect(card.locator('.pcstat')).toContainText('richtig auf B2');
  const last = await card.locator('.pcdate').innerText(), box = await card.locator('#anhsvg').boundingBox();
  await page.mouse.click(box.x + box.width * 0.35, box.y + box.height / 2);
  await expect(card.locator('.pcdate')).not.toHaveText(last);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(await card.evaluate(c => Math.max(...[...c.querySelectorAll('.pcv span')].map(s => s.getBoundingClientRect().right)) - c.getBoundingClientRect().right)).toBeLessThanOrEqual(0);
  await card.locator('.term').click();
  await expect(page.locator('#pop .pop')).toContainText('Neu auf Anhieb');
  expect(errors).toEqual([]);
});
