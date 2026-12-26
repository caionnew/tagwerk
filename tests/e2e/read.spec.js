// Lesen und Hören: Text lesen, Fragen beantworten, Satz übernehmen; Hören mit verdecktem Text; Wikipedia-Fundstück.
const { test, expect, APP, seed, freshDB, richDB, stored } = require('./helpers');
const fakeSpeech = () => {
  window.__said = []; let cur = null;
  Object.defineProperty(window, 'speechSynthesis', { configurable:true, value:{
    speak(u){ window.__said.push(u.text); cur = u; setTimeout(() => { if (cur === u && u.onend) u.onend(); }, 20); },
    cancel(){ cur = null; }, getVoices:() => [{ lang:'sv-SE' }, { lang:'es-ES' }, { lang:'de-DE' }], onvoiceschanged:null } });
  window.SpeechSynthesisUtterance = function(t){ this.text = t; };
};
test('Lesen: Fragen erst nach dem Text, einzeln mit Textstelle, Wörter in „Nachgeschlagen“, Satz anhören aus dem Wörterbuch', async ({ page }) => {
  await page.addInitScript(fakeSpeech);
  await seed(page, freshDB('sv'));
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]');
  await page.click('[data-a=texts]');
  await expect(page.locator('[data-a=tdefmode][data-v=read]')).toHaveAttribute('aria-checked', 'true');
  await page.click('[data-a=textopen][data-id=vasaforhoret]');
  await expect(page.locator('.rtitle')).toHaveText('Förhöret efter Vasa');
  await expect(page.locator('.tq')).toHaveCount(0);
  expect(await page.locator('.reader [data-a=lookup]').count()).toBeGreaterThan(50);
  await page.click('.reader [data-a=lookup][data-w=krigsskepp]');
  // Für Lesetext-Lücken gemerkt (mit Datum), auch nach dem Schließen des Textes
  await expect.poll(async () => Object.keys(((await stored(page)).used.looked || {})['sv:vasaforhoret'] || {})).toEqual(['krigsskepp']);
  await page.click('[data-a=tsay]');
  await expect.poll(() => page.evaluate(() => window.__said[0] || '')).toBe('Den 10 augusti 1628 sjönk Sveriges stoltaste krigsskepp mitt i Stockholm, efter ungefär 1 300 meter och inför en stor publik.');
  await page.click('[data-a=tplayall]');
  await expect(page.locator('.wtray .wchip')).toHaveCount(1);
  await page.click('[data-a=tquiz]');
  await expect(page.locator('.tq-head')).toContainText('Frage 1 von 3');
  // Die Fragekarte blendet bei einer neuen Frage ein, nicht beim Antippen einer Antwort
  await expect(page.locator('.tq.enter')).toHaveCount(1);
  await page.click('[data-a=tpick][data-k="0"][data-i="0"]');
  await expect(page.locator('.tq-src')).toContainText('Före avfärden hade kaptenen låtit trettio man springa fram och tillbaka över däcket');
  await expect(page.locator('.tq')).not.toHaveClass(/\benter\b/);
  await page.click('[data-a=tqnext]');
  await expect(page.locator('.tq.enter')).toHaveCount(1);
  await page.click('[data-a=tpick][data-k="1"][data-i="0"]');
  await page.click('[data-a=tqnext]');
  await page.click('[data-a=tpick][data-k="2"][data-i="1"]');
  await page.click('[data-a=tqnext]');
  await expect(page.locator('.tdone-h')).toHaveText('2 von 3 richtig.');
  await expect(page.locator('.reader .rs-s.ev')).toHaveCount(3);
  await page.waitForTimeout(300);
  let db = await stored(page);
  expect(db.used.texts['sv:vasaforhoret'].best).toBe(2);
  await page.click('[data-a=tkeep][data-k="0"]');
  // „Ins Tagwerk“ wie bei Land & Leute: Knopf, danach „✓ Im Tagwerk“
  await expect(page.locator('.tdone .kadd.on').first()).toHaveText('✓ Im Tagwerk');
  await expect(page.locator('[data-a=tkeep][data-k="0"]')).toHaveCount(0);
  await page.waitForTimeout(300);
  db = await stored(page);
  expect(db.own.sv.some(o => o.target === 'Men redan nästa dag började en annan: jakten på den skyldige.')).toBe(true);
  await page.click('[data-a=tnexttext]');
  await expect(page.locator('.rtitle')).not.toHaveText('Förhöret efter Vasa');
  await page.click('.backbar [data-a=tab]');
  await expect(page.locator('[data-a=textopen][data-id=vasaforhoret]')).toContainText('2 von 3');
});
test('Nur hören: vorher gewählt und gemerkt, Text verschwommen, Antippen spielt und deckt dann auf, Fragen kommen von selbst', async ({ page }) => {
  await page.addInitScript(fakeSpeech);
  await seed(page, freshDB('es'));
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]');
  await page.click('[data-a=texts]');
  await page.click('[data-a=tdefmode][data-v=listen]');
  await page.click('[data-a=textopen][data-id=diego]');
  const total = await page.locator('.reader .rs-s').count();
  await expect(page.locator('.reader .rs-s.veil')).toHaveCount(total);
  await expect.poll(() => page.evaluate(() => window.__said.length), { timeout:8000 }).toBeGreaterThanOrEqual(2);
  const said = await page.evaluate(() => window.__said);
  expect(said[0]).toBe('Diego pesa ochenta kilos, tiene más de cien años y unos ochocientos hijos.');
  expect(said[1]).toBe('Es una tortuga gigante, y durante mucho tiempo nadie supo lo valiosa que era.');
  // Erstes Antippen: Satz 2 noch einmal hören, zweites: aufdecken
  await page.click('.reader [data-a=treveal][data-i="1"]');
  await expect.poll(() => page.evaluate(() => window.__said.filter(x => x === 'Es una tortuga gigante, y durante mucho tiempo nadie supo lo valiosa que era.').length)).toBeGreaterThanOrEqual(2);
  await expect(page.locator('.reader .rs-s.veil')).toHaveCount(total);
  await page.click('.reader [data-a=treveal][data-i="1"]');
  await expect(page.locator('.reader .rs-s.veil')).toHaveCount(total - 1);
  await expect(page.locator('.tq')).toBeVisible({ timeout:20000 });
  for (let k = 0; k < 3; k++) { await page.click(`[data-a=tpick][data-k="${k}"][data-i="0"]`); await page.click('[data-a=tqnext]'); }
  await expect(page.locator('.tdone-h')).toHaveText('Alles verstanden.');
  await expect(page.locator('.reader .rs-s.veil')).toHaveCount(0);
  await page.waitForTimeout(300);
  const db = await stored(page);
  expect(db.used.texts['es:diego'].heard).toBe(true);
  expect(db.settings.textMode).toBe('listen');
  // Hinaus ohne Hochscrollen (seit 26.12.48): „Fertig“ steht in der Leiste, wo eben noch „Ergebnis“ stand
  const leave = page.locator('.reader-bar .pnext');
  await expect(leave).toHaveText('Fertig'); await expect(leave).toBeInViewport({ ratio:1 });
  await leave.click();
  await expect(page.locator('.tcard').first()).toBeVisible();
});
test('Wikipedia-Fundstück: nur ausgezeichnete Artikel, Bezug zum Kulturraum zuerst, Gesehenes nicht noch einmal', async ({ page }) => {
  let fail = false; const urls = [];
  const long = t => `${t} är ett ämne som har beskrivits utförligt i många källor och som fortfarande väcker intresse hos både forskare och allmänhet. `.repeat(4);
  await page.route('https://sv.wikipedia.org/w/api.php**', route => { urls.push(route.request().url()); return fail ? route.abort() : route.fulfill({ json:{ query:{ pages:[
    { title:'Kort', extract:'För kort.', fullurl:'https://sv.wikipedia.org/wiki/Kort' },
    { title:'Anne av Kleve', extract:long('Anne av Kleve var en engelsk drottning'), fullurl:'https://sv.wikipedia.org/wiki/Anne_av_Kleve' },
    { title:'Allmänna skyddsrum i Stockholm', extract:long('Allmänna skyddsrum i Stockholm byggdes under kalla kriget i Sverige'), fullurl:'https://sv.wikipedia.org/wiki/Allm%C3%A4nna_skyddsrum_i_Stockholm' }
  ] } } }); });
  await seed(page, freshDB('sv'));
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]');
  await page.click('[data-a=wiki] >> nth=0');
  await expect(page.locator('.rtitle')).toHaveText('Allmänna skyddsrum i Stockholm');
  expect(decodeURIComponent(urls[0])).toContain('generator=categorymembers&gcmtitle=Kategori:Wikipedia:Utmärkta artiklar');
  await expect(page.locator('.tchips')).toContainText('Exzellenter Artikel');
  await expect(page.locator('.legend')).toContainText('CC BY-SA 4.0');
  // Gesehenes kommt nicht wieder: jetzt bleibt nur der Artikel ohne Bezug zum Norden
  await page.click('.btnrow [data-a=wiki]');
  await expect(page.locator('.rtitle')).toHaveText('Anne av Kleve');
  fail = true;
  await page.click('.btnrow [data-a=wiki]');
  await expect(page.locator('#app')).toContainText('Dafür braucht es Internet');
});
test('Hören: nach der Antwort stehen Frage, Fundstelle und „Nächste Frage“ ohne Scrollen im Bild', async ({ page }) => {
  await seed(page, richDB('sv'));
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]');
  await page.click('[data-a=texts]');
  await page.click('[data-a=tdefmode][data-v=listen]');
  await page.click('[data-a=textopen][data-id=vasaforhoret]');
  await page.click('[data-a=tquiz]');
  await expect(page.locator('.reader.folded')).toHaveCount(1);
  await page.click('[data-a=tpick][data-k="0"][data-i="0"]');
  const next = page.locator('.reader-bar [data-a=tqnext]');
  await expect(next).toHaveText('Nächste Frage');
  await expect(page.locator('.tq [data-a=tqnext]')).toHaveCount(0);
  await page.waitForTimeout(500);
  // In einem Schritt gemessen: Solange der Text läuft, zeichnet die App die Seite etwa alle 0,6 s neu. $eval sucht und misst in
  // zwei Schritten; lag ein Neuzeichnen dazwischen, maß der Test ein abgehängtes Element (oben 0). Am 25.11. in jedem zweiten Lauf.
  const { barTop, src, q } = await page.evaluate(() => { const r = s => document.querySelector(s).getBoundingClientRect(); return { barTop:r('.reader-bar').top, src:r('.tq-src').bottom, q:r('.tq-q').top }; });
  expect(src).toBeLessThanOrEqual(barTop);
  expect(q).toBeGreaterThanOrEqual(0);
  await next.click();
  await expect(page.locator('.tq-head')).toContainText('Frage 2 von 3');
  await expect(page.locator('.reader-bar [data-a=tslow]')).toBeVisible();
});
test('Fragen: ein Wort in der Frage antippen schlägt es nach, nach der Wahl auch in den Antworten; die Zeilen springen dabei nicht', async ({ page }) => {
  const db = freshDB('sv'); db.settings.niveau = 'fort';
  await seed(page, db);
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]');
  await page.click('[data-a=texts]');
  await page.click('[data-a=textopen][data-id=vasaforhoret]');
  await page.click('[data-a=tquiz]');
  await page.click('.tq-q [data-w="faran"]');
  await expect(page.locator('.pop')).toContainText('Gefahr');
  await page.click('.pop [data-a=popclose].ghost');
  await expect(page.locator('.pop')).toHaveCount(0);
  await expect(page.locator('.tq.answered')).toHaveCount(0);
  const heights = () => page.evaluate(() => [...document.querySelectorAll('.tq-b')].map(b => Math.round(b.getBoundingClientRect().height)));
  const before = await heights();
  await page.click('[data-a=tpick][data-i="1"]');
  await expect(page.locator('.tq.answered')).toHaveCount(1);
  expect(await heights()).toEqual(before);
  await page.click('.tq-b.right [data-a=lookup]');
  await expect(page.locator('.pop')).toBeVisible();
});
test('Hören: „Text zeigen“ lässt sich mit „Verbergen“ wieder zurücknehmen', async ({ page }) => {
  await seed(page, richDB('sv'));
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]');
  await page.click('[data-a=texts]');
  await page.click('[data-a=tdefmode][data-v=listen]');
  await page.click('[data-a=textopen][data-id=vasaforhoret]');
  const chip = page.locator('.reader-bar [data-a=tshowall]');
  await expect(page.locator('.reader .rs-s.veil').first()).toBeVisible();
  await chip.click();
  await expect(page.locator('.reader .rs-s.veil')).toHaveCount(0);
  await expect(chip).toHaveText('Verbergen');
  await expect(chip).toHaveAttribute('aria-pressed', 'true');
  await chip.click();
  await expect(chip).toHaveText('Text zeigen');
  expect(await page.locator('.reader .rs-s.veil').count()).toBeGreaterThan(5);
});
test('Hören: Bei den Fragen spielt „Abspielen“ den ganzen Text von vorn, die Frage bleibt im Bild', async ({ page }) => {
  await page.addInitScript(fakeSpeech);
  await seed(page, freshDB('es'));
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]');
  await page.click('[data-a=texts]');
  await page.click('[data-a=tdefmode][data-v=listen]');
  await page.click('[data-a=textopen][data-id=diego]');
  await expect(page.locator('.tq')).toBeVisible({ timeout:20000 });
  const play = page.locator('.reader-bar [data-a=tplayall]');
  await expect(play).toHaveAttribute('aria-label', 'Von vorn hören');
  const before = await page.evaluate(() => window.__said.length);
  // In einem Schritt gemessen (wie oben): Beim Abspielen zeichnet die App neu, $eval könnte ein abgehängtes Element messen
  const top = () => page.evaluate(() => Math.round(document.querySelector('.tq-q').getBoundingClientRect().top));
  const qTop = await top();
  await play.click();
  await expect.poll(() => page.evaluate(n => window.__said.slice(n), before)).toContain('Diego pesa ochenta kilos, tiene más de cien años y unos ochocientos hijos.');
  await expect.poll(() => page.evaluate(n => window.__said.length - n, before), { timeout:8000 }).toBeGreaterThanOrEqual(3);
  expect(await top()).toBe(qTop);
});
test('Lückentext: aus dem Wikipedia-Fundstück und aus einem Lesetext, „Noch eine Runde“ bleibt beim selben Text', async ({ page }) => {
  const body = 'Allmänna skyddsrum i Stockholm byggdes under det kalla kriget för att skydda befolkningen. De flesta skyddsrummen ligger djupt under jorden och används i dag som garage eller förråd. Kommunen kontrollerar regelbundet att dörrarna fungerar och att ventilationen är intakt. Under en kris ska skyddsrummen kunna öppnas inom fyrtioåtta timmar. Många stockholmare vet inte var det närmaste skyddsrummet finns, trots att skyltarna sitter på husväggarna.';
  await page.route('https://sv.wikipedia.org/w/api.php**', route => route.fulfill({ json:{ query:{ pages:[{ title:'Allmänna skyddsrum i Stockholm', extract:body, fullurl:'https://sv.wikipedia.org/wiki/Skyddsrum' }] } } }));
  await seed(page, freshDB('sv'));
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]');
  await page.click('[data-a=wiki] >> nth=0');
  await expect(page.locator('.rtitle')).toHaveText('Allmänna skyddsrum i Stockholm');
  await page.click('[data-a=textgap][data-id=wiki]');
  await expect(page.locator('.runbar')).toBeVisible();
  await expect(page.locator('#app')).toContainText('Aus „Allmänna skyddsrum i Stockholm“');
  for (let k = 0; k < 20 && await page.$('.runbar'); k++) { await page.fill('#answer', 'zzz'); await page.click('[data-a=check]'); await page.click('[data-a=next]'); }
  await expect(page.locator('.done-h')).toBeVisible();
  await page.click('[data-a=again]');
  await expect(page.locator('#app')).toContainText('Aus „Allmänna skyddsrum i Stockholm“');
  // Eigener Lesetext: nach den Fragen Lückentext, dann noch eine Runde
  await page.click('[data-a=quit]');
  await page.click('[data-a=tab][data-v=extra]');
  await page.click('[data-a=texts]');
  await page.click('[data-a=textopen][data-id=vasaforhoret]');
  await page.click('[data-a=tquiz]');
  for (let k = 0; k < 3; k++) { await page.click(`[data-a=tpick][data-k="${k}"][data-i="0"]`); await page.click('[data-a=tqnext]'); }
  await page.click('[data-a=textgap][data-id=vasaforhoret]');
  await expect(page.locator('#app')).toContainText('Aus „Förhöret efter Vasa“');
  for (let k = 0; k < 20 && await page.$('.runbar'); k++) { await page.fill('#answer', 'zzz'); await page.click('[data-a=check]'); await page.click('[data-a=next]'); }
  await page.click('[data-a=again]');
  await expect(page.locator('#app')).toContainText('Aus „Förhöret efter Vasa“');
});

test('Nachschlagen im Lesetext: erst „Hier“ und „Wendung“, dann der Eintrag fürs ganze Wörterbuch', async ({ page }) => {
  await seed(page, freshDB('sv'));
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]');
  await page.click('[data-a=texts]');
  await page.click('[data-a=textopen][data-id=vasaforhoret]');
  // „Hade han varit full?“: hier betrunken, im Wörterbuch zuerst voll
  await page.click('.reader [data-a=lookup][data-w=full]');
  await expect(page.locator('.pop .pophere')).toHaveText(/^Hier betrunken/);
  await expect(page.locator('.pop .pop-sub')).toHaveText('Im Wörterbuch');
  await expect(page.locator('.pop')).toContainText('voll');
  await page.click('.pop [data-a=popclose] >> nth=-1');
  // „helt enkelt“: die Wendung, auch vom zweiten Wort aus
  await page.click('.reader [data-a=lookup][data-w=enkelt]');
  await expect(page.locator('.pop .pophere')).toHaveText('Wendung helt enkelt = einfach, schlicht');
  await page.click('.pop [data-a=popclose] >> nth=-1');
  // Ohne Wendung und ohne Bedeutung hier: nur der Eintrag, ohne Zwischentitel
  await page.click('.reader [data-a=lookup][data-w=krigsskepp]');
  await expect(page.locator('.pop .pophere')).toHaveCount(0);
  await expect(page.locator('.pop .pop-sub')).toHaveCount(0);
});
