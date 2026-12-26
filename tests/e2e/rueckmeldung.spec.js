// 24.77: Fälle aus den Screenshots vom 25.11. Pause nach der Antwort übersteht einen Neustart, Urteil und „wann wieder“ auf einer
// Höhe, Lücken ohne wiederholten Satz, zweiter Versuch als ganzer Satz, wenn die Lücke schon stimmte.
const { test, expect, APP, seed, richDB, stored, hash, fakeVoice, dayStr } = require('./helpers');
const { loadApp } = require('../helpers/load.js');
const today = () => { const t = new Date(); return dayStr(0, t); };
const JAHRE = 'sv:' + hash('Jag har inte sett dig på flera år!'), SITZUNG = 'es:' + hash('La reunión se puso tensa cuando salió el tema de los sueldos.');
// Offenes Tagwerk mit genau diesen Aufgaben
const withRun = (lang, queue) => { const db = richDB(lang); db.run = { date:today(), lang, queue, idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 }; return db; };

test('Pause nach der Antwort, App neu geöffnet: „Fortsetzen“ zeigt die Rückmeldung, gezählt wird einmal', async ({ page }) => {
  const db = withRun('sv', [{ type:'cloze', id:JAHRE }, { type:'cloze', id:JAHRE, requeue:true }]);
  await seed(page, db);
  await page.goto(APP);
  await page.click('.today [data-a=daily]');
  await page.fill('#answer', 'på flera år');
  await page.click('[data-a=check]');
  await expect(page.locator('#fb .verdict')).toHaveText('Richtig');
  await page.click('[data-a=quit]');
  // Speichern auslösen wie beim Schließen der App (sonst liest der Test vor dem verzögerten Speichern)
  await page.evaluate(() => window.dispatchEvent(new Event('pagehide')));
  const before = await stored(page);
  expect(before.run.cur.result).toBe('ok');
  expect((before.log[today()] || {}).sv).toBeUndefined();
  await page.reload();
  await page.click('.today [data-a=daily]');
  // Dieselbe Rückmeldung statt derselben Frage
  await expect(page.locator('#fb .verdict')).toHaveText('Richtig');
  await expect(page.locator('#answer')).toHaveCount(0);
  await expect(page.locator('.cloze .gapdone.ok')).toHaveText('på flera år');
  await page.click('[data-a=next]');
  await expect(page.locator('.count')).toHaveText('2/2');
  await page.evaluate(() => window.dispatchEvent(new Event('pagehide')));
  const after = await stored(page);
  expect(after.log[today()].sv.n).toBe(1);
  expect(after.st[JAHRE].ok).toBe(1);
  expect(after.run.idx).toBe(1);
  expect(after.run.cur).toBeUndefined();
});

test('Rückmeldung: Urteil und „wann wieder“ auf einer Höhe; Lücke ohne wiederholten Satz, Vorlesen rechts daneben', async ({ page }) => {
  await page.addInitScript(fakeVoice);
  await seed(page, withRun('sv', [{ type:'cloze', id:JAHRE }, { type:'free', id:JAHRE }]));
  await page.goto(APP);
  await page.click('.today [data-a=daily]');
  await page.fill('#answer', 'på flera år');
  await page.click('[data-a=check]');
  await expect(page.locator('#fb .sol')).toHaveCount(0);
  // In einem Schritt messen, nachdem die Karte eingeblendet ist: Sie gleitet 8 px herauf (fbIn). Bis 24.78.1 maß der Test in drei
  // Schritten; in Firefox lag dazwischen ein Stück Bewegung (1,9 px statt höchstens 1,5, CI am 25. und 26.11.).
  // Endlose Bewegung (Himmel, Schimmer im Fortschritt, seit 24.169.0) zählt nicht
  await page.waitForFunction(() => document.getAnimations().every(a => a.playState !== 'running' || a.effect.getTiming().iterations === Infinity));
  const [pill, btn, fb] = await page.evaluate(() => {
    const r = s => document.querySelector(s).getBoundingClientRect().toJSON();
    return [r('#fb .verdict'), r('#fb .vrow > [data-a=speak]'), r('#fb')];
  });
  expect(Math.abs((pill.top + pill.height / 2) - (btn.top + btn.height / 2))).toBeLessThan(1.5);
  expect(btn.left).toBeGreaterThan(pill.right);
  // Zeichen und Wort stehen ohne Pille bündig mit dem Text der Karte (Innenabstand 16 px und Rand, seit 26.12.5)
  expect(Math.abs(pill.left - (fb.left + 17))).toBeLessThan(1.5);
  await expect(page.locator('#fb')).not.toContainText('wieder');
  await expect(page.locator('#fb .vrow > [data-a=speak]')).toHaveAttribute('data-text', 'Jag har inte sett dig på flera år!');
  // Oben ist der Satz jetzt die Lösung zum Nachschlagen
  await page.click('.cloze [data-a=lookup][data-w=sett]');
  await expect(page.locator('.pop')).toBeVisible();
  await page.click('.pop [data-a=popclose].ghost');
  await page.click('[data-a=next]');
  // Übersetzung: Der Lösungssatz steht in der Rückmeldung, der Knopf mittig zu seiner ersten Zeile
  await page.fill('#answer', 'Jag har inte sett dig i flera år');
  await page.click('[data-a=check]');
  // Wie oben in einem Schritt nach dem Einblenden: In zwei Schritten lag dazwischen ein Stück fbIn (Firefox, CI am 3.12.: 3,18 px)
  // Endlose Bewegung (Himmel, Schimmer im Fortschritt, seit 24.169.0) zählt nicht
  await page.waitForFunction(() => document.getAnimations().every(a => a.playState !== 'running' || a.effect.getTiming().iterations === Infinity));
  const [line, knob] = await page.evaluate(() => { const rg = document.createRange(); rg.selectNodeContents(document.querySelector('#fb .sol'));
    const b = rg.getClientRects()[0], k = document.querySelector('#fb .solrow .speak').getBoundingClientRect(); return [b.top + b.height / 2, k.top + k.height / 2]; });
  expect(Math.abs(knob - line)).toBeLessThan(3);
});

test('Fall aus dem Screenshot: „sesión“ und „surgió“ gelten, der zweite Versuch ist wieder der ganze Satz', async ({ page }) => {
  await seed(page, withRun('es', [{ type:'free', id:SITZUNG }]));
  await page.goto(APP);
  await page.click('.today [data-a=daily]');
  await page.fill('#answer', 'La sesión se puso tenso cuando surgió el tema de los sueldos');
  await page.click('[data-a=check]');
  await expect(page.locator('#fb .verdict')).toHaveText('Falsch');
  await expect(page.locator('.tw-done .w-extra')).toHaveText(['tenso']);
  await expect(page.locator('#fb .sol .w-near, #fb .sol .w-miss')).toHaveText(['tensa']);
  // Vergleich statt Sätzen: Wort und Form, das Richtige zum Nachschlagen; am Fuß der Karte die Regel, die zum Fehler gehört
  await expect(page.locator('#fb .cmp dt')).toHaveText(['tenso', 'tensa']);
  await expect(page.locator('#fb .cmp dd')).toHaveText(['männlich', 'weiblich']);
  await expect(page.locator('#fb .fbrule')).toHaveText('RegelÜbereinstimmung im Satz');
  await page.click('#fb .fbrule');
  await expect(page.locator('.pop .pop-h')).toHaveText('Übereinstimmung im Satz');
  await page.click('.pop [data-a=popclose]');
  // LanguageTool findet nichts: kein grünes „Keine Fehler gefunden“ neben „Falsch“
  await page.route('https://api.languagetool.org/**', r => r.fulfill({ headers:{ 'Access-Control-Allow-Origin':'*' }, json:{ matches:[] } }));
  await page.click('[data-a=ltfree]');
  await expect(page.locator('#fb .lt-none')).toHaveText('Geprüft von LanguageTool: nichts gefunden.');
  await expect(page.locator('#fb .lt-ok')).toHaveCount(0);
  await page.click('[data-a=next]');
  // Die Lücke („se puso“) stimmte schon: noch einmal der ganze Satz statt „La reunión ___ tensa …“
  await expect(page.locator('.kicker')).toContainText('Übersetze ins Spanische'); await expect(page.locator('.kicker .hintw')).toHaveText('Zweiter Versuch');
  await page.fill('#answer', 'La reunión se puso tensa cuando surgió el tema de los salarios');
  await page.click('[data-a=check]');
  await expect(page.locator('#fb .verdict')).toHaveText('Richtig');
});

// 24.78, Screenshot vom 26.11. (Thema üben, „te acostumbras“ richtig): unter „Richtig“ ein leerer Streifen, vorgelesen die Hauptlösung
const COSTUMBRE = 'es:' + hash('Con el tiempo te acostumbrarás al ritmo de la ciudad.');
test('Lücke richtig mit Alternative: „Auch richtig“ mit der Hauptlösung, vorgelesen wird, was oben steht; kein leerer Streifen', async ({ page }) => {
  await page.addInitScript(fakeVoice);
  await seed(page, withRun('es', [{ type:'cloze', id:COSTUMBRE }, { type:'cloze', id:COSTUMBRE }]));
  await page.goto(APP);
  await page.click('.today [data-a=daily]');
  await page.fill('#answer', 'te acostumbras');
  await page.click('[data-a=check]');
  await expect(page.locator('#fb .verdict')).toHaveText('Richtig');
  await expect(page.locator('.cloze .gapdone.ok')).toHaveText('te acostumbras');
  await expect(page.locator('#fb .also')).toHaveText('Auch richtig: te acostumbrarás, te habitúas');
  await expect(page.locator('#fb .vrow > [data-a=speak]')).toHaveAttribute('data-text', 'Con el tiempo te acostumbras al ritmo de la ciudad.');
  // Nachschlagen auch dort
  await page.click('#fb .also [data-a=lookup][data-w=acostumbrarás]');
  await expect(page.locator('.pop')).toBeVisible();
  await page.click('.pop [data-a=popclose].ghost');
  // Steht nichts unter der Zeile (im Thema-Üben fehlt „Thema: …“), ist der Abstand oben und unten gleich (vorher 16 und 26 px)
  const gap = await page.evaluate(() => { const fb = document.getElementById('fb'); [...fb.children].filter(e => !e.classList.contains('vrow')).forEach(e => e.remove());
    const f = fb.getBoundingClientRect(), v = fb.querySelector('.vrow').getBoundingClientRect(); return [v.top - f.top, f.bottom - v.bottom]; });
  expect(Math.abs(gap[0] - gap[1])).toBeLessThan(1);
});

// 23.12.: „der Bildschirm flickert kurz nach jeder Aufgabe, wenn die Tastatur schließt“. Die Tastatur verkleinert das Fenster; hier
// nachgestellt durch die Fenstergröße. Vorher sprang die Antwort beim Prüfen von 294 auf 203 und dann auf 443 px, bei „Weiter“ zurück.
test('Tastatur: Aufgabe und Antwort bleiben beim Prüfen und bei der nächsten Aufgabe stehen, während sie zu- und aufgeht', async ({ page }) => {
  const KB = { width:412, height:540 }, FULL = { width:412, height:860 };
  await page.setViewportSize(FULL);
  const id = t => 'sv:' + hash(t);
  await seed(page, withRun('sv', ['Hennes debattartikel väckte stor uppmärksamhet i hela landet.', 'Det tar tid att lära sig att spela fiol ordentligt.', 'Kommunen har stängt simhallen, vilket upprör många barnfamiljer.'].map(t => ({ type:'free', id:id(t) }))));
  await page.goto(APP);
  await page.click('.today [data-a=daily]');
  // Lage auf der Seite; gerollt wird nur, wenn die Karte sonst nicht ganz zu sehen wäre, und erst, wenn die Tastatur zu ist
  const top = sel => page.evaluate(s => Math.round(document.querySelector(s).getBoundingClientRect().top + scrollY), sel);
  await page.setViewportSize(KB);
  for (const text of ['Sin debattartikel väckte stor uppmärksamhet i hela landet', 'Det tar tid att lära sig spelar fiol rätt']) {
    await expect(page.locator('#answer')).toBeVisible();
    await page.fill('#answer', text);
    const q = await top('.ex .de'), a = await top('#answer');
    await page.click('[data-a=check]');
    // Tastatur noch offen, dann zu: nichts verschiebt sich
    expect([await top('.ex .de'), await top('.tw-done')]).toEqual([q, a]); expect(await page.evaluate(() => scrollY)).toBe(0);
    await page.setViewportSize(FULL);
    await page.waitForTimeout(900);
    // Fehlt der Karte Platz, gibt ihn zuerst der Abstand her (seit 26.12.39): Der Satz bleibt stehen, gerollt wird erst, wenn der Abstand aufgebraucht ist
    expect(await top('.ex .de')).toBe(q); expect(await top('.tw-done')).toBeLessThanOrEqual(a); expect(await page.evaluate(() => scrollY === 0 || document.querySelector('.ex-sp').getBoundingClientRect().height < 19)).toBe(true);
    // Die Karte ist ganz zu sehen
    expect(await page.evaluate(() => document.querySelector('#fb').getBoundingClientRect().bottom <= document.querySelector('.actionbar').getBoundingClientRect().top + 1)).toBe(true);
    // Nächste Aufgabe: schon so hoch wie mit Tastatur, die gerade aufgeht
    await page.click('[data-a=next]');
    const a2 = await top('#answer');
    await page.setViewportSize(KB);
    await page.waitForTimeout(100);
    expect(await top('#answer')).toBe(a2);
  }
  // Seit 26.12.7: Die Tastatur geht in Schritten zu und auf (Zwischenstände zählen nicht als ihre Höhe) und ist einmal etwas höher
  // oder niedriger (Vorschlagsleiste): Der Satz rückt beim Öffnen nicht mehr nach
  await page.fill('#answer', 'Kommunen har stängt simhallen, vilket upprör många barnfamiljer.');
  await page.click('[data-a=check]');
  // Seit 26.12.8 auch dann, wenn das Zugehen stockt: Eine halb geschlossene Tastatur zählt nach dem Prüfen nie als ihre Höhe
  for (const h of [600, 700, 860]) { await page.setViewportSize({ width:412, height:h }); await page.waitForTimeout(250); }
  await page.waitForTimeout(400);
  // Auch die erste Aufgabe nach dem Neustart der App liegt gleich richtig
  await page.reload(); await page.click('.today [data-a=daily]');
  if (await page.locator('[data-a=next]').count()) await page.click('[data-a=next]');
  const a3 = await top('#answer');
  for (const h of [700, 590, 560]) { await page.setViewportSize({ width:412, height:h }); expect(await top('#answer')).toBe(a3); }
  await page.waitForTimeout(400);
  expect(await top('#answer')).toBe(a3);
  expect(await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)).toBeLessThanOrEqual(0);
  // Bleibt die Tastatur zu, steht nach kurzer Zeit alles in voller Höhe
  await page.fill('#answer', 'Kommunen har stängt simhallen, vilket upprör många barnfamiljer.');
  await page.click('[data-a=check]'); await page.setViewportSize(FULL);
  await expect(page.locator('body')).not.toHaveClass(/kb-ahead/);
});

// 26.12.22, „Tabelle? Was anderes?“: dein Wort, Pfeil, das richtige, unter jedem, was es ist; mehrere Stellen fluchten
test('Vergleich mit Pfeil: beide Wörter auf einer Höhe, Erklärung darunter, mehrere Stellen in Spalten, nichts ragt hinaus', async ({ page }) => {
  const id = 'sv:' + hash('Kirurgen som patienten har att tacka för sitt liv är numera pensionerad.');
  await page.setViewportSize({ width:320, height:700 });
  await seed(page, withRun('sv', [{ type:'free', id }, { type:'free', id:JAHRE }]));
  await page.goto(APP);
  await page.click('.today [data-a=daily]');
  await page.fill('#answer', 'Kirurgen som patienten har att tacka för sitt liv är nu i pension');
  await page.click('[data-a=check]');
  await expect(page.locator('#fb .cmp dt')).toHaveText(['är', 'har … gått']); await expect(page.locator('#fb .cmp dd')).toHaveText(['sein, Präsens', 'gehen, Perfekt']);
  await expect(page.locator('#fb .expl')).toContainText('gehört zu');
  // Maße in einem Zug: Die Karte darf sich dabei noch bewegen
  const box = () => page.$$eval('#fb .cmp dt, #fb .cmp dd', L => L.map(e => { const b = e.getBoundingClientRect(); return { k:e.parentElement.className.slice(0, 2) + e.tagName, l:b.left, t:b.top, r:b.right, b:b.bottom, over:e.scrollWidth > e.clientWidth + 1 }; }));
  const [a, ad, b, bd] = await box();
  expect(Math.abs(a.t - b.t)).toBeLessThan(1); expect(Math.abs(ad.l - a.l)).toBeLessThan(1); expect(Math.abs(bd.l - b.l)).toBeLessThan(1); expect(ad.t).toBeGreaterThanOrEqual(a.b - 1); expect(b.l).toBeGreaterThan(a.r + 17);
  // Drei Stellen (fehlt, anders, zu viel) in denselben Spalten; hier gesetzt, damit die Wörter feststehen
  const rows = loadApp().get('diffRowsHtml')([[['w', 'nu', 'fehlt (jetzt)']], [['m', 'habría', 'Konditional Perfekt'], ['w', 'hubiera', 'Pluscuamperfecto de subjuntivo']], [['m', 'med', 'zu viel']], [['m', 'Uniavslut', ''], ['w', 'universitetsexamen', 'die Prüfung']]], 'sv');
  await page.evaluate(h => { document.querySelector('#fb .cmp').outerHTML = h; }, rows);
  const G = await box(), right = G.filter(x => x.k === 'cwDT'), left = G.filter(x => x.k === 'cmDT');
  expect(new Set(right.slice(0, 3).map(x => Math.round(x.l))).size).toBe(1);
  expect(G.filter(x => x.over || x.r > 320 - 14)).toEqual([]);
  // Die Beschriftung links steht direkt unter ihrem Wort, auch wenn rechts zwei Zeilen stehen
  expect(G[1].t - left[0].b).toBeLessThan(6);
  // Lange Wörter untereinander
  expect(right[3].t).toBeGreaterThanOrEqual(left[3].b - 1);
});
