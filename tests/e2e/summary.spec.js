// Rundenende: Ergebnisleiste, Fehler je Thema ohne sofortige Übungsrunde, passende Knöpfe. Tagesbilanz auf „Heute“.
const { test, expect, APP, seed, richDB, klarRunDB, topicItems, answerOnly, answerWrong, dayStr, stored } = require('./helpers');
// Größter Abstand der Kommas aller Zahlen einer Spalte am Rundenende
const commas = (page, sel) => page.$$eval(`.donebox ${sel}`, L => { const X = L.flatMap(e => { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); for (let n = w.nextNode(); n; n = w.nextNode()) { const i = n.data.indexOf(','); if (i >= 0) { const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 1); return [r.getBoundingClientRect().left]; } } return []; }); return X.length < 2 ? 99 : Math.max(...X) - Math.min(...X); });
test('Kurze Runde: Leiste je Aufgabe, Fehler beim Thema, keine sofortige Übungsrunde', async ({ page }) => {
  await seed(page, richDB('sv'));
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]');
  await page.click('[data-a=quick]');
  for (let k = 0; k < 30 && await page.$('.runbar'); k++) { await answerWrong(page); await page.click('[data-a=next]'); }
  const n = 6; // Kurze Runde: sechs Aufgaben, zweite Versuche zählen nicht
  await expect(page.locator('.done-h')).toHaveText('Runde beendet');
  await expect(page.locator('.rstrip .rs')).toHaveCount(n);
  await expect(page.locator('.rstrip .rs-bad')).toHaveCount(n);
  // Fehler stehen bei ihrem Thema (auch bei nur einem), keine eigene Liste daneben
  await expect(page.locator('.donebox h2.grp', { hasText:/^Them(a|en) dieser Runde$/ })).toHaveCount(1);
  await expect(page.locator('.donebox h2.grp', { hasText:'Noch nicht sicher' })).toHaveCount(0);
  await expect(page.locator('[data-a=retry]')).toHaveCount(0);
  await expect(page.locator('.actionbar [data-a=again]')).toBeVisible();
  await expect(page.locator('#tabs')).toBeHidden();
  const bar = await page.$eval('.actionbar', el => Math.round(innerHeight - el.getBoundingClientRect().bottom));
  expect(Math.abs(bar)).toBeLessThanOrEqual(1);
});
test('Tagwerk: Stempel, Leiste, Lesetipps, Fertig und Weiter üben', async ({ page }) => {
  await seed(page, richDB('sv'));
  await page.goto(APP);
  await page.click('[data-a=daily]');
  for (let k = 0; k < 80 && await page.$('.runbar'); k++) { await answerWrong(page); await page.click('[data-a=next]'); }
  await expect(page.locator('.done-h')).toHaveText('Tagwerk erledigt');
  await expect(page.locator('svg.stamp')).toBeVisible();
  expect(await page.locator('.rstrip .rs').count()).toBeGreaterThan(3);
  await expect(page.locator('.readtip a')).toHaveCount(3);
  await expect(page.locator('.actionbar [data-a=tab][data-v=home]')).toHaveText('Fertig');
  await expect(page.locator('#tabs')).toBeHidden();
  await page.click('.actionbar [data-a=tab][data-v=home]');
  await expect(page.locator('.today .num')).toHaveText('Tagwerk erledigt');
  await expect(page.locator('.today-kpis')).toContainText('Aufgaben');
});
// Seit 26.12.33: Die Leiste der Tageskarte führt zurück zum Rundenende, auch nach einem Neustart der App
test('Ergebnis noch einmal ansehen: Leiste antippen, derselbe Inhalt, auch nach dem Neuladen; ohne Stempelzeichnen und Aufleuchten', async ({ page }) => {
  const db = richDB('sv'), it = topicItems('sv', 'bisats').slice(0, 3); db.settings.autoplay = false;
  db.run = { date:dayStr(0), lang:'sv', queue:it.map(x => ({ type:'free', id:x.id })), idx:0, ok:0, bad:0, res:[], secs:200, combo:0, best:0 };
  await seed(page, db); await page.goto(APP); await page.click('.today [data-a=daily]'); await answerOnly(page, it.slice(0, 2));
  const text = () => page.locator('.donebox').innerText();
  await expect(page.locator('.done-h')).toHaveText('Tagwerk erledigt'); const first = await text(); expect(first).toContain('von 3 auf Anhieb richtig');
  await page.click('.actionbar [data-a=tab][data-v=home]');
  const bar = page.locator('.today .tagres'); await expect(bar).toHaveAttribute('aria-label', /^Tagwerk: 2 richtig, .*Ergebnis ansehen$/);
  expect((await bar.boundingBox()).height).toBeGreaterThanOrEqual(43.5);
  await bar.click(); await expect(page.locator('.done-h')).toHaveText('Tagwerk erledigt'); expect(await text()).toBe(first);
  await page.reload(); await bar.click(); expect(await text()).toBe(first);
  await expect(page.locator('.sky-flare, .stamp.draw, .rstrip.anim')).toHaveCount(0);
  await page.click('.actionbar [data-a=tab][data-v=home]'); await expect(page.locator('.today .num')).toHaveText('Tagwerk erledigt');
  // Die andere Sprache hat ihr eigenes Ergebnis: keins
  await page.click('.langseg [data-l=es]'); await expect(page.locator('.tagres')).toHaveCount(0);
});
test('Heute nach dem Tagwerk: Zeit, neue Sätze, Wiederholungen und Gefestigtes des Tages', async ({ page }) => {
  const db = richDB('sv'), t = new Date(), ds = dayStr(0, t);
  db.done[ds] = true; db.doneLang = { [ds]:{ sv:true } };
  db.log[ds] = { sv:{ n:31, ok:26, secs:742, fresh:5, rev:22, revOk:20, mat:2 } };
  await seed(page, db);
  await page.goto(APP);
  const tiles = page.locator('.today-kpis > div');
  await expect(tiles).toHaveCount(3);
  await expect(tiles.nth(0)).toContainText('12Minuten');
  await expect(tiles.nth(1)).toContainText('5neue Sätze');
  await expect(tiles.nth(2)).toContainText('20 von 22Wiederholungen gewusst');
  await expect(page.locator('.today-mat')).toHaveText('2 Sätze heute gefestigt.');
});
test('Heute: wenig geübt zeigt die Zahl der Aufgaben, ohne Übung keine Bilanz', async ({ page }) => {
  const db = richDB('sv'), t = new Date(), ds = dayStr(0, t);
  db.done[ds] = true; db.doneLang = { [ds]:{ sv:true, es:true } };
  db.log[ds] = { sv:{ n:4, secs:20 } };
  await seed(page, db);
  await page.goto(APP);
  await expect(page.locator('.today-kpis > div')).toHaveCount(1);
  await expect(page.locator('.today-kpis')).toContainText('4Aufgaben');
  await expect(page.locator('.today-mat')).toHaveCount(0);
  await page.click('[data-a=lang][data-l=es]');
  await expect(page.locator('.today .num')).toHaveText('Tagwerk erledigt');
  await expect(page.locator('.today-kpis')).toHaveCount(0);
});
test('Tagwerk-Ende: alle Themen mit Punkten, Quote und Veränderung, auch nach einem Neustart mittendrin; Tippen klappt deine Antworten auf, darin Regel mit „10 Aufgaben üben“', async ({ page }) => {
  await seed(page, richDB('sv'));
  await page.goto(APP);
  await page.click('[data-a=daily]');
  for (let k = 0; k < 80 && await page.$('.runbar'); k++) {
    await answerWrong(page); await page.click('[data-a=next]');
    // App nach der dritten Aufgabe neu geöffnet: Der Stand vor dem Tagwerk ist mit gespeichert
    if (k === 2) { await expect.poll(() => stored(page).then(d => d.run && d.run.idx)).toBe(3); await page.reload(); await page.click('.today [data-a=daily]'); await expect(page.locator('.runbar')).toBeVisible(); }
  }
  await expect(page.locator('.donebox')).toContainText('Themen dieser Runde');
  const rows = page.locator('.trow');
  expect(await rows.count()).toBeGreaterThanOrEqual(2);
  expect(await page.locator('.tdots i.d-bad').count()).toBeGreaterThanOrEqual(2);
  // Jede Aufgabe hat ihren Punkt: Kein Thema fehlt
  expect(await page.locator('.tdots i.d-bad, .tdots i.d-off').count()).toBe(await page.locator('.rstrip .rs-bad').count());
  // Quoten und Veränderungen je in einer Spalte; alles falsch: nach oben
  for (const s of ['.trow .rc-a', '.trow .rc-b']) await expect.poll(() => page.$$eval(s, els => new Set(els.map(e => Math.round(e.getBoundingClientRect().right))).size), s).toBe(1);
  // Der Name hat die ganze Breite für sich, Veränderung und Quote stehen auf Höhe der Punkte (26.12.21; vorher brachen die Namen um).
  // Geprüft an der Breite, nicht am Umbruch: Der hängt von den Schriften des Rechners ab
  expect(await page.$$eval('.trow:has(.rc-b)', L => L.filter(r => { const box = e => r.querySelector(e).getBoundingClientRect(), n = box('.rt'), v = box('.rc-b'), d = box('.tdots i');
    return Math.abs(n.width - box('.txt').width) > 1 || v.top < n.bottom - 1 || Math.abs((v.top + v.bottom) / 2 - (d.top + d.bottom) / 2) > 6; }).length)).toBe(0);
  await expect(page.locator('.trow .rc-a').first()).toHaveText(/^\+\d+,\d$/);
  await expect(page.locator('.donebox .rows .legend', { hasText:'Prozentpunkten' })).toHaveText('Geschätzte Fehlerquote, davor die Veränderung durch dieses Tagwerk in Prozentpunkten');
  // Antippen klappt auf: deine Antwort, die Lösung, ins Bild geholt über den Knöpfen; nochmal tippen klappt zu
  const first = page.locator('button.trow').first();
  await first.click();
  await expect(first).toHaveAttribute('aria-expanded', 'true');
  const det = page.locator('.tdet');
  await expect(det).toHaveCount(1);
  await expect(det.locator('.rk-s').first()).not.toBeEmpty();
  // Zuerst das Scrollen: Ein schmaleres Fenster mittendrin hält es an (bis 2.1.2027 war der Test deshalb ab und zu rot)
  // Ganz im Bild über den Knöpfen, oder (wenn länger als der Platz) der Kopf oben am Bildrand (intoView: 70 px). Geprüft am Kopf,
  // nicht an der Liste: Ein langer Themenname bricht um („Adjektivendungen & bestimmte Form“, Kopf 68 statt 46 px), dann beginnt
  // die Liste bei 138 px. Bis 24.128.1 hieß es „Liste ab höchstens 130 px“, und die CI scheiterte, wenn dieses Thema mit vielen
  // Aufgaben vorn stand.
  const inView = () => expect.poll(() => page.evaluate(() => { const d = document.querySelector('.tdet').getBoundingClientRect(), h = document.querySelector('.trow.open').getBoundingClientRect(), bar = document.querySelector('.actionbar').getBoundingClientRect(); return h.top >= 0 && (d.bottom <= bar.top || h.top <= 80); })).toBe(true);
  await inView();
  // Zeile und aufgeklapptes Thema: Komma unter Komma in beiden Spalten, auch schmal (26.12.36)
  for (const w of [412, 340]) { await page.setViewportSize({ width:w, height:860 }); for (const s of ['.rc-a', '.rc-b']) expect(await commas(page, s), `${s} bei ${w} px`).toBeLessThan(1); }
  await page.setViewportSize({ width:412, height:860 });
  await first.click();
  await expect(page.locator('.tdet')).toHaveCount(0);
  // Deine Antwort je Übungsart, in allen Themen: Welche Aufgaben die Runde bringt und welche vorn steht, ist zufällig (am 25.11.
  // stand in jeder fünften Runde eine Wortkästchen-Aufgabe vorn, und der Test prüfte nur die erste). Getippt „zzz qqq“ ohne
  // Anführungszeichen, das überzählige Wort gestrichen; Lücke und Auswahl in Anführungszeichen; Wortkästchen als gelegte
  // Reihenfolge; aufgegeben „Weiß ich nicht“.
  let typed = 0;
  for (let i = 0; i < await rows.count(); i++) {
    await rows.nth(i).click();
    await expect(rows.nth(i)).toHaveAttribute('aria-expanded', 'true');
    // Dieselbe Regel für jedes Thema der Runde. Dabei klappt jedes Mal das Thema darüber zu; bis 24.128.1 rutschte die angetippte
    // Zeile dann um dessen Höhe über den Bildrand (in 12 von 12 Läufen)
    await inView();
    // Je Aufgabe ein Zeichen und ein Satz; was von dir falsch war, steht gestrichen darin
    for (const el of await page.locator('.tdet .rk').all()) {
      await expect(el.locator('.rk-m')).toHaveCount(1); await expect(el.locator('.rk-s')).not.toBeEmpty();
      const x = await el.locator('.rk-s .w-extra').allTextContents();
      if (!x.some(t => t.includes('zzz'))) continue;
      typed++; expect(x.join(' ')).toBe('zzz qqq');
    }
  }
  expect(typed).toBeGreaterThan(0);
  // Wieder aufgeklappt: darin die Regel mit „10 Aufgaben üben“
  await page.locator('button.trow').first().click();
  await page.locator('.tdet [data-a=topic]:not([data-z])').click();
  await expect(page.locator('.pop')).toContainText('Thema');
  await expect(page.locator('.pop [data-a=trapgo]')).toHaveText('10 Aufgaben üben');
});
test('Runde mit einem Thema: Schätzung, von wo nach wo, falsche Aufgaben gleich offen, Tipp öffnet „Deine Zahlen“', async ({ page }) => {
  await seed(page, richDB('sv'));
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]');
  await page.click('[data-a=pickTopic]');
  await page.click('[data-a=trapgo][data-t=species]');
  for (let k = 0; k < 30 && await page.$('.runbar'); k++) { await answerWrong(page); await page.click('[data-a=next]'); }
  await expect(page.locator('.done-h')).toHaveText('Runde beendet');
  await expect(page.locator('.donebox h2.grp', { hasText:'Thema dieser Runde' })).toHaveCount(1);
  // Keine Punkte (die Leiste zeigt dasselbe), nichts aufzuklappen; alle zehn Aufgaben offen, weil alle falsch
  await expect(page.locator('.trow')).toHaveCount(0);
  await expect(page.locator('.tdet .rk .w-extra')).toHaveCount(await page.locator('.rstrip .rs').count());
  const row = page.locator('.donebox .mrowh[data-z]');
  await expect(row.locator('.mtop')).toHaveText(/^Fehlerquote\s*\d+,\d\s*→\s*\d+,\d\s%$/);
  // Adjektivendungen lagen vorher bei 77 % über dem Schnitt; zehn falsche machen sie „klar über Schnitt“: unter der Überschrift
  // genannt (24.78.1); die Legende wiederholt es nicht (24.78.2)
  await expect(page.locator('.donebox h2.grp:text-is("Thema dieser Runde") + .grp-lead')).toHaveText('Jetzt klar über deinem Schnitt.');
  await expect(page.locator('.donebox .rows .legend.inrows')).not.toContainText('klar über Schnitt');
  // Ring für vorher, Punkt für jetzt, auf einer Linie; alles falsch: Der Ring steht links. Er ist größer, damit er nie ganz verdeckt ist
  const [ring, dot] = await page.$$eval('.donebox .mstrip .mring, .donebox .mstrip .mdot', els => els.map(e => { const b = e.getBoundingClientRect(); return { w:b.width, m:b.left + b.width / 2, c:b.top + b.height / 2 }; }));
  expect(Math.abs(ring.c - dot.c)).toBeLessThanOrEqual(1);
  expect(ring.w - dot.w).toBeGreaterThanOrEqual(5); expect(ring.m).toBeLessThan(dot.m);
  await row.click();
  await expect(page.locator('.pop [data-a=toptab][data-t=num]')).toHaveAttribute('aria-checked', 'true');
});
// 24.78: Wechsel bei „klar über Schnitt“ oben, die Schätzung im aufgeklappten Thema. Gestern Nebensätze klar über dem Schnitt,
// Inversion knapp darunter; ein offenes Tagwerk aus je fünf Sätzen beider Themen, die Nebensätze richtig, Inversion falsch.
// Bis 24.78.1 begann der Test ein neues Tagwerk: Was es an neuen Sätzen und erzeugten Aufgaben dazu bringt, verschiebt den Schnitt,
// und in Firefox kam so kein Thema über die Schwelle (CI am 26.11.). Das offene Tagwerk hier hat keinen Stand beim Start (wie aus einer Fassung
// vor 26.12.20): keine Veränderung, verglichen wird mit gestern; die Veränderung prüfen die Einheitstests und „Runde mit einem Thema“.
test('Tagwerk-Ende: Thema rein und raus bei „klar über Schnitt“ (fortgesetztes Tagwerk), aufgeklapptes Thema als Zeile', async ({ page }) => {
  await seed(page, klarRunDB('sv', 'bisats', 'inversion'));
  await page.goto(APP);
  await page.click('.today [data-a=daily]');
  await answerOnly(page, topicItems('sv', 'bisats'));
  await expect(page.locator('.done-h')).toHaveText('Tagwerk erledigt');
  // Je Richtung eine Überschrift (24.78.1), „Jetzt“ zuerst, beide vor den Themen der Runde
  const order = await page.$$eval('.donebox h2.grp', hs => hs.map(h => h.textContent));
  const i = order.indexOf('Themen dieser Runde');
  expect(order.slice(i - 2, i)).toEqual(['Jetzt klar über Schnitt', 'Nicht mehr klar über Schnitt']);
  const on = page.locator('.donebox h2.grp:text-is("Jetzt klar über Schnitt") + .rows .mrowh'), off = page.locator('.donebox h2.grp:text-is("Nicht mehr klar über Schnitt") + .rows .mrowh');
  await expect(on).toHaveCount(1); await expect(off).toHaveCount(1);
  await expect(on.locator('.rt')).toHaveText('Inversion & „inte“');
  await expect(on.locator('.mpct.cl')).toHaveCount(1);
  await expect(off.locator('.rt')).toHaveText('Wortstellung im Nebensatz');
  await expect(off.locator('.mpct.cl')).toHaveCount(0);
  for (const r of [on, off]) await expect(r.locator('.rc-l')).toHaveText('Geschätzte Fehlerquote');
  await expect(page.locator('.donebox .mring, .donebox .rc-a')).toHaveCount(0);
  // In jedem Abschnitt dieselbe kurze Legende (24.78.2): „klar über Schnitt“ steht nur in den Überschriften
  const keys = page.locator('.donebox .legend.inrows:not(.dkey)');
  await expect(keys).toHaveCount(2);
  expect(await keys.nth(0).textContent()).toBe(await keys.nth(1).textContent());
  await expect(keys.nth(0)).toHaveText(/^Schätzung\s*Bereich\s*Schnitt \d+,\d\s%$/);
  // Tipp öffnet „Deine Zahlen“
  await off.click();
  await expect(page.locator('.pop [data-a=toptab][data-t=num]')).toHaveAttribute('aria-checked', 'true');
  await page.click('.pop [data-a=popclose]');
  // Aufgeklappt: Schätzung über den Aufgaben (seit 26.12.35), gebaut wie eine Zeile; die Pfeilspitze unter der des Themas
  await page.click('.trow[data-k=inversion]');
  const est = page.locator('.tdet .tdest');
  await expect(est).toHaveCount(1);
  await expect(est.locator('.mname')).toHaveText('Geschätzte Fehlerquote');
  // Alle Quoten der Seite, oben, in der Liste und aufgeklappt, enden an derselben Kante, Komma unter Komma
  expect(await page.locator('.donebox .rc-b').count()).toBeGreaterThanOrEqual(5); expect(await commas(page, '.rc-b')).toBeLessThan(1);
  await expect(est.locator('.msub')).toHaveCount(0);
  const [c1, c2] = await page.$$eval('.trow.open, .tdest', els => els.map(e => { const s = getComputedStyle(e, '::after'), r = e.getBoundingClientRect(); return r.right - parseFloat(getComputedStyle(e).paddingRight) - parseFloat(s.marginRight || 0); }));
  expect(Math.abs(c1 - c2)).toBeLessThan(1);
  // Kante an Kante, ohne Abstand: Firefox rechnet unten als oben + Höhe und landet dabei Bruchteile eines Pixels daneben (CI am 24.12.)
  const gap = await page.evaluate(() => document.querySelector('.tdet .rks').getBoundingClientRect().top - document.querySelector('.tdest').getBoundingClientRect().bottom);
  expect(gap).toBeGreaterThan(-1);
  await expect(page.locator('.tdet .rk-links .link')).toHaveText(['Regel und Beispiele', 'Thema üben']);
  await est.click();
  await expect(page.locator('.pop [data-a=toptab][data-t=num]')).toHaveAttribute('aria-checked', 'true');
});
test('Bonus „Eigener Satz“: aufklappen, Kopie und fehlender Ausdruck werden erkannt, eigene Sätze gleich mit LanguageTool', async ({ page }) => {
  await seed(page, richDB('sv'));
  let ltCalls = 0;
  // Verzögerte Antwort: Der nächste Satz wird getippt, während die vorige Prüfung noch läuft (so wie auf GitHub)
  await page.route('https://api.languagetool.org/**', async route => { ltCalls++; await new Promise(x => setTimeout(x, 600)); await route.fulfill({ json:{ matches:[] } }); });
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]');
  await page.click('[data-a=quick]');
  for (let k = 0; k < 30 && await page.$('.runbar'); k++) { await answerWrong(page); await page.click('[data-a=next]'); }
  await page.click('[data-a=bonus]');
  const box = page.locator('#bonusText');
  await expect(box).toBeFocused();
  const expr = (await page.locator('.bonus .bq b').textContent()).trim();
  const model = (await page.locator('.bonus .bmodel .rt').textContent()).trim();
  await box.fill(model);
  await page.click('[data-a=bonuscheck]');
  await expect(page.locator('.bres')).toHaveText('Das ist fast der Satz aus der Übung. Schreib einen eigenen.');
  expect(ltCalls).toBe(0);
  await box.fill('Vi åker till stan imorgon bitti.');
  await page.click('[data-a=bonuscheck]');
  await expect(page.locator('.bres.is-warn')).toContainText('kommt noch nicht vor');
  await expect(page.locator('.bonus .dots')).toHaveText('Wird geprüft');
  // Gespeichert wird 150 ms nach der letzten Änderung. Direkt nach dem Rundenende fehlte im Speicher noch die letzte Aufgabe;
  // war der Test schnell genug (auf GitHub am 25.11.), zählte „vorher“ eine zu wenig. „pagehide“ speichert sofort, wie beim Schließen.
  const tasks = () => page.evaluate(() => { dispatchEvent(new Event('pagehide')); const d = JSON.parse(localStorage.getItem('tagwerk-offline-v1')); const t = new Date(), p = x => String(x).padStart(2, '0'); return d.log[`${t.getFullYear()}-${p(t.getMonth() + 1)}-${p(t.getDate())}`].sv.n; });
  const before = await tasks();
  await box.fill(`Igår sa min granne något om ${expr} på bussen.`);
  await page.click('[data-a=bonuscheck]');
  // Ein Antippen: Ausdruck geprüft und gleich LanguageTool gefragt
  await expect(page.locator('.bres.is-ok')).toContainText(`${expr} steckt drin.`);
  await expect(box).toHaveValue(`Igår sa min granne något om ${expr} på bussen.`);
  await expect(page.locator('.bonus .lt-ok')).toHaveText('Keine Fehler gefunden.');
  await expect(page.locator('.bonus .dots')).toHaveCount(0);
  expect(ltCalls).toBe(2);
  // Weitertippen während der Prüfung: Die veraltete Antwort fällt weg, nichts bleibt auf „Wird geprüft“ hängen
  await page.click('[data-a=bonuscheck]');
  await box.fill(`Igår sa min granne något om ${expr} på tåget.`);
  await expect(page.locator('.bonus .dots')).toHaveCount(0, { timeout:3000 });
  await expect(page.locator('[data-a=bonuscheck]')).toBeEnabled();
  // Die Übung zählt als Aufgabe des Tages, aber nur einmal
  await page.click('[data-a=bonuscheck]');
  expect(await tasks()).toBe(before + 1);
});
