// Fehlerquote je Wortart (24.112.0): dieselbe Wertung wie beim Thema, gruppiert nach der Wortart der geprüften Wörter, mit Nenner.
// Ersetzt die Fehlerarten als Anzahl, die vor allem zeigten, welche Aufgaben kamen (85 % „Form oder Funktionswort“).
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const wc = (lang, words, vt = false) => words.split(' ').map(w => run(`wordClassOf('${lang}', ${JSON.stringify(w)}, ${vt})`));

test('Wortart eines Wortes: Präposition, Artikel/Pronomen, Verb (auch Hilfs- und Modalverben), Konjunktion/Partikel, Nomen/Adjektiv', () => {
  assert.deepEqual(wc('sv', 'på för den hennes flera har gick skulle vore läser att inte då nämligen bilen stort'),
    ['prep', 'prep', 'art', 'art', 'art', 'verb', 'verb', 'verb', 'verb', 'verb', 'func', 'func', 'func', 'func', 'form', 'form']);
  assert.deepEqual(wc('es', 'por para del la se otros he trabajado estaba hubiera fuera como ya aunque casas tensa'),
    ['prep', 'prep', 'prep', 'art', 'art', 'art', 'verb', 'verb', 'verb', 'verb', 'verb', 'func', 'func', 'func', 'form', 'form']);
  // Zahlwörter zählen nicht; in Verb-Themen ist ein unbekanntes Wort ein Verb
  assert.deepEqual(wc('sv', 'två tolv'), ['', '']);
  assert.deepEqual(wc('es', 'dos veinte'), ['', '']);
  assert.deepEqual(wc('es', 'imprimían', true), ['verb']);
  assert.deepEqual(wc('es', 'imprimían'), ['form']);
});

const rec = (lang, ex, c, good) => run(`(() => { DB = freshDB(); DB.tlog = {}; recordAnswer('${lang}', ${JSON.stringify(ex)}, ${JSON.stringify(c)}, ${good}); return DB.tlog[today()]['${lang}']; })()`);
const pick = L => Object.fromEntries(Object.entries(L).filter(([k]) => /^[wy]:/.test(k)));
test('Erfassung: Lücke, falsche Form, „Weiß ich nicht“, en oder ett; nicht: Wortkästchen, Wortschatz-Themen, Uhrzeiten', () => {
  // Lücke por/para richtig: eine Präposition, gezählt auch beim Thema
  const pp = run(`(() => { const d = GENS.porpara.make(); return { type:'gen', gen:'porpara', data:d }; })()`);
  assert.deepEqual(pick(rec('es', pp, { input:pp.data.answers[0] }, true)), { 'w:prep':[1, 0], 'y:prep|porpara':[1, 0] });
  // Verbform falsch
  const cj = run(`(() => { const d = GENS.conj.make(); return { type:'gen', gen:'conj', data:d }; })()`);
  assert.deepEqual(pick(rec('es', cj, { input:'zzz' }, false)), { 'w:verb':[1, 1], 'y:verb|konjugation':[1, 1] });
  // Weiß ich nicht: alle Wortarten des geprüften Teils falsch, keine Wortstellung
  const np = run(`(() => { for (let k = 0; k < 200; k++) { const d = GENS.np.make(); if (d.gap && /\\s/.test(d.answers[0])) return { type:'gen', gen:'np', data:d }; } return null; })()`);
  if (np) {
    const L = pick(rec('sv', np, { input:'', gaveUp:true }, false));
    assert.ok(Object.keys(L).filter(k => k.startsWith('w:')).every(k => L[k][1] === 1), JSON.stringify(L));
    assert.equal(L['w:order'], undefined);
  }
  // Wortkästchen fragen die Reihenfolge, Wortschatz-Themen das Wort: keine Wortart
  const it = run(`BANK.sv.find(i => i.trap === 'bisats').id`);
  assert.deepEqual(pick(rec('sv', { type:'tiles', id:it }, { input:'' }, false)), {});
  const iv = run(`BANK.sv.find(i => i.trap === 'idiom' && i.gap).id`);
  assert.deepEqual(pick(rec('sv', { type:'cloze', id:iv }, { input:'zzz' }, false)), {});
  // en oder ett: Artikel
  const g = run(`(() => ({ type:'gen', gen:'genus_sv', data:GENS.genus_sv.make() }))()`);
  assert.deepEqual(pick(rec('sv', g, { input:g.data.answer }, true)), { 'w:art':[1, 0], 'y:art|genus':[1, 0] });
  // Uhrzeiten zählen nicht
  const t = run(`(() => ({ type:'gen', gen:'zeit_sv', data:GENS.zeit_sv.make() }))()`);
  assert.deepEqual(pick(rec('sv', t, { input:'zzz' }, false)), {});
});
test('Übersetzung: Die falsche Wortart zählt, die richtige im selben geprüften Teil nicht', () => {
  // „Hoy he trabajado mucho“ als „Hoy trabajé mucho“ (andere Norm gefragt): beide Wörter Verbformen, also Verb falsch
  const item = run(`BANK.es.find(i => i.gap && /\\s/.test(i.gap) && i.trap === 'perfecto')`);
  const L = pick(rec('es', { type:'free', id:item.id }, { input:'zzz' }, false));
  assert.deepEqual(L['w:verb'], [1, 1]);
  assert.equal(L['w:order'], undefined, 'Wortstellung ist keine Wortart');
  // Der geprüfte Teil stimmt (posOk): alles richtig, obwohl der Satz falsch ist
  const L2 = pick(rec('es', { type:'free', id:item.id }, { input:item.target.replace(/\S+$/, 'zzz'), posOk:true }, false));
  assert.ok(Object.keys(L2).filter(k => k.startsWith('w:')).every(k => L2[k][1] === 0), JSON.stringify(L2));
});
test('Karte „Wie du Fehler machst“, Reiter Wortart: Quote mit Bereich, gleiche Zeilen ohne Unterzeile, jede klappt auf', () => {
  run(`DB = freshDB(); S.lang = 'sv'; S.errTab = 'e'; S.wcOpen = null;
    DB.tlog = { [today()]: { sv: { 'w:verb':[40, 12], 'w:prep':[30, 12], 'w:art':[30, 3], 'w:form':[20, 1], 'w:lex':[30, 20], 'w:order':[30, 20],
      'y:verb|tempus':[25, 9], 'y:verb|passiv':[15, 3], 'y:prep|tid':[30, 12], 'p:tempus':[25, 9] } } };`);
  let h = run(`errorWaysHtml('sv')`);
  assert.deepEqual([...h.matchAll(/data-a="errtab" data-t="(\w)"/g)].map(m => m[1]), ['e', 's'], 'ohne Übungsarten nur Wortart und Sätze');
  assert.match(h, /aria-checked="true" data-a="errtab" data-t="e">Wortart</);
  // Nur echte Wortarten (Wortwahl und Wortstellung aus 24.112.0 nicht), nach Schätzung; keine Unterzeilen
  assert.deepEqual([...h.matchAll(/<span class="mname">([^<]+)<\/span>/g)].map(m => m[1]), ['Präpositionen', 'Verben', 'Artikel &amp; Pronomen', 'Nomen &amp; Adjektive']);
  assert.doesNotMatch(h, /class="msub"/);
  assert.match(h, /Schnitt der Wortarten/);
  // Jede Zeile klappt auf, auch ohne Fehler
  assert.equal((h.match(/data-a="wcopen"/g) || []).length, 4);
  assert.match(h, /<button type="button" class="mrow" data-a="wcopen" data-t="verb" aria-expanded="false" aria-controls="wcd-verb"/);
  run(`S.wcOpen = 'verb'`);
  h = run(`errorWaysHtml('sv')`);
  assert.match(h, /class="mrow open" data-a="wcopen" data-t="verb" aria-expanded="true"/);
  // Seit 24.174.0: erst was zur Wortart gehört, dann die 30 Tage als Zeile, die Themen unter einer Überschrift
  assert.match(h, /<div class="wcdet" id="wcd-verb"><p class="wccap">Verbformen, auch Hilfs- und Modalverben wie <span class="tlw" lang="sv">är<\/span>, <span class="tlw" lang="sv">har<\/span>, <span class="tlw" lang="sv">ska<\/span>\.<\/p><p class="wct"><span class="wck">Letzte 30 Tage<\/span><span><b>12<\/b> von 40 falsch<\/span><\/p><p class="wcsub">Am häufigsten falsch in<\/p><p class="wct"><button type="button" class="link" data-a="topic" data-t="tempus">Präteritum oder Perfekt<\/button><span>9 von 25<\/span><\/p><p class="wct"><button type="button" class="link" data-a="topic" data-t="passiv">[^<]+<\/button><span>3 von 15<\/span><\/p><\/div>/);
  // Alles aus einem Thema: nur der Verweis, nicht dieselbe Zahl ein zweites Mal
  run(`S.wcOpen = 'prep'`);
  h = run(`errorWaysHtml('sv')`);
  assert.match(h, /<p class="wct"><span class="wck">Letzte 30 Tage<\/span><span><b>12<\/b> von 30 falsch<\/span><\/p><p class="wct"><span class="wck">Alle Fehler im Thema <button type="button" class="link inl" data-a="topic" data-t="tid">Präpositionen bei Zeit &amp; Ort<\/button><\/span><\/p><\/div>/);
  assert.doesNotMatch(h, /12 von 30<\/span>/);
  // Ohne Fehler: nur die Anzahl; letzte Zeile ohne Linie darunter
  run(`S.wcOpen = 'form'`);
  h = run(`errorWaysHtml('sv')`);
  assert.match(h, /<div class="wcdet mlast" id="wcd-form"><p class="wccap">Endungen von Nomen und Adjektiven für Zahl, Genus und Bestimmtheit\.<\/p><p class="wct"><span class="wck">Letzte 30 Tage<\/span><span><b>1<\/b> von 20 falsch<\/span><\/p><\/div>/);
  // Ohne Wortart-Daten fehlt der Reiter
  run(`DB.tlog = { [today()]: { sv: { 't:gap':[30, 5], 't:free':[20, 3], 't:tiles':[20, 1] } } }; S.errTab = 'e';`);
  h = run(`errorWaysHtml('sv')`);
  assert.doesNotMatch(h, /data-t="e"/);
  assert.match(h, /aria-checked="true" data-a="errtab" data-t="t"/);
  run(`S.errTab = null; S.wcOpen = null; DB.tlog = {}`);
});
