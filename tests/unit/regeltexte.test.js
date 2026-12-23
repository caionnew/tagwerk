// Regeltexte (24.174.0): Kernsatz, Satzbau, Übersicht und Punkte mit Beispielzeile; ‹…› markiert Wörter der Zielsprache.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const TRAPS = run('TRAPS');
const plain = s => run(`rulePlain(${JSON.stringify(s)})`);
const sheet = (lang, trap) => run(`topicSheetHtml({ lang:'${lang}', trap:'${trap}', tab:'rule', examples:[], err:null })`);

test('Jedes Thema: kurzer Kernsatz, höchstens vier Punkte, Markierungen geschlossen, Punkte als Satz oder [Satz, Beispiel, Übersetzung]', () => {
  for (const lang of ['sv', 'es']) for (const tr of TRAPS[lang]) {
    const texts = [tr.short, ...[].concat(tr.rule || []).flat(), ...(tr.table || []).map(r => r[1])];
    for (const s of texts) {
      assert.equal(typeof s, 'string', tr.id);
      assert.ok(!/[‹›]/.test(plain(s)), `${lang} ${tr.id}: offene Markierung in „${s}“`);
    }
    assert.ok(plain(tr.short).length <= 110, `${lang} ${tr.id}: Kernsatz ${plain(tr.short).length} Zeichen`);
    const pts = [].concat(tr.rule || []);
    assert.ok(pts.length <= 4, `${lang} ${tr.id}: ${pts.length} Punkte`);
    pts.forEach(p => { if (Array.isArray(p)) assert.ok(p.length >= 2 && p.length <= 3 && p.every(x => typeof x === 'string' && x.length), `${lang} ${tr.id}`); });
    // Beispiele und Übersicht sind schon Zielsprache: dort keine Markierung
    for (const s of [...pts.filter(Array.isArray).map(p => p[1]), ...(tr.table || []).flatMap(r => [r[0], r[2]])]) assert.ok(!/[‹›]/.test(s), `${lang} ${tr.id}: ${s}`);
  }
});
test('Satzbau: nur bei Wortstellung, jede Zeile so breit wie die Spalten, die farbige Spalte ist nicht die erste', () => {
  const with_ = [];
  for (const lang of ['sv', 'es']) for (const tr of TRAPS[lang].filter(t => t.schema)) {
    with_.push(`${lang}:${tr.id}`);
    assert.equal(tr.kind, 'order', tr.id);
    const { cols, hi, rows } = tr.schema;
    assert.ok(hi > 0 && hi < cols.length, tr.id);
    assert.ok(rows.length >= 2 && rows.every(r => r.length === cols.length && r[hi] !== undefined), tr.id);
  }
  assert.deepEqual(with_.sort(), ['sv:bisats', 'sv:inversion', 'sv:partikel']);
});
test('Themenblatt: Zielsprache kursiv mit lang, Satzbau als Tabelle, „Gut zu wissen“ nur nach Satzbau oder Übersicht', () => {
  const h = sheet('sv', 'bisats');
  assert.match(h, /<b>Im <button[^>]*>Nebensatz<\/button> stehen <span class="tlw" lang="sv">inte<\/span>, <span class="tlw" lang="sv">aldrig<\/span>/);
  assert.doesNotMatch(h, /[‹›]/);
  assert.match(h, /<table aria-label="Satzbau"><thead><tr><th scope="col">Einleitung<\/th><th scope="col">Subjekt<\/th><th scope="col" class="sc-hi">inte &amp; Co\.<\/th>/);
  assert.match(h, /<tbody lang="sv"><tr><td>att<\/td><td>han<\/td><td class="sc-hi">inte<\/td><td>kommer<\/td><td class="sc-0">–<\/td><\/tr>/);
  assert.match(h, /<p class="pop-sub">Gut zu wissen<\/p><ul class="rpts m0"><li>/);
  assert.match(h, /<span class="rpx"><span lang="sv">Han kommer inte\. · …att han inte kommer\.<\/span><\/span>/);
  // Ohne Übersicht und Satzbau: Punkte direkt unter dem Kernsatz
  const s = sheet('sv', 'passiv');
  assert.doesNotMatch(s, /Gut zu wissen|class="schema"|class="ttab"/);
  assert.match(s, /<\/b><\/p>\s*<ul class="rpts"><li>Im /);
  // Reihenfolge: Übersicht vor den Punkten; Übersetzung in Anführungszeichen hinter dem Beispiel
  const c = sheet('es', 'cambio');
  assert.ok(c.indexOf('class="ttab"') < c.indexOf('Gut zu wissen'));
  assert.match(c, /<span lang="es">se me hace difícil<\/span> <span class="rpg">„es fällt mir schwer“<\/span>/);
  // Ein einzelner Punkt ohne Aufzählung
  assert.match(sheet('es', 'kollok'), /Gut zu wissen<\/p><p class="pop-t">Am besten als Ganzes lernen\.<\/p>/);
  // Markierung auch in der Übersicht
  assert.match(sheet('es', 'falsos'), /Firma \(<span class="tlw" lang="es">firma<\/span> heißt Unterschrift\)/);
});
// 23.12.: „Lena och ~~sin~~ bror“ stand ohne Erklärung neben „sin, wenn der Besitzer das Subjekt ist“ und schien ihr zu widersprechen
test('Typischer Fehler: immer mit Erklärung, in jedem Thema; sin/hennes sagt, dass sin nie im Subjekt steht', () => {
  for (const lang of ['sv', 'es']) for (const trap of run(`Object.keys(SPOT_CATS.${lang})`)) {
    const h = run(`(openTopic('${lang}', '${trap}'), topicSheetHtml(S.pop))`);
    assert.match(h, /Typischer Fehler<\/p><p class="errx"[^>]*>.*?<\/p><p class="okx"[^>]*>.*?<\/p><p class="pop-t errwhy">.{10,}/s, `${lang} ${trap}`);
  }
  const s = sheet('sv', 'sin').replace(/<[^>]+>/g, '');
  assert.match(s, /Im Subjekt selbst stehen sie nie: dort hans, hennes, deras\./);
  assert.match(s, /im Subjekt: immer, auch beim eigenen BruderAnna och hennes bror bor i Lund\./);
  assert.match(run(`noteOf(BANK.sv.find(i => /^Lena och hennes bror har ärvt/.test(i.target)))`), /Das Subjekt ist „Lena och hennes bror“\. Darin steht nie sin/);
});
test('Liste „Grammatik kurz erklärt“ zeigt den Kernsatz ohne Markierung', () => {
  const h = run(`(() => { S.lang = 'sv'; S.ref = 'topics'; return viewRef(); })()`);
  assert.match(h, /Im Nebensatz stehen inte, aldrig, alltid und ähnliche Wörter vor dem Verb\. Das Verb …/);
  assert.doesNotMatch(h.split('class="rows"')[1], /[‹›]/, 'der Zurück-Knopf zeigt ‹, die Liste nicht');
});
