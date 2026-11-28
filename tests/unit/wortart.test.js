// Fehlerquote je Wortart (24.112.0): dieselbe Wertung wie beim Thema, gruppiert nach der Wortart der geprüften Wörter, mit Nenner.
// Ersetzt die Fehlerarten als Anzahl, die vor allem zeigten, welche Aufgaben kamen (85 % „Form oder Funktionswort“).
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const text = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const wc = (lang, words, vocab = false, vt = false) => words.split(' ').map(w => run(`wordClassOf('${lang}', ${JSON.stringify(w)}, ${vocab}, ${vt})`));

test('Wortart eines Wortes: Präposition, Artikel/Pronomen, Verb (auch Hilfs- und Modalverben), kleines Wort, Endung, Wortwahl', () => {
  assert.deepEqual(wc('sv', 'på för den hennes flera har gick skulle vore läser att inte då nämligen bilen stort'),
    ['prep', 'prep', 'art', 'art', 'art', 'verb', 'verb', 'verb', 'verb', 'verb', 'func', 'func', 'func', 'func', 'form', 'form']);
  assert.deepEqual(wc('es', 'por para del la se otros he trabajado estaba hubiera fuera como ya aunque casas tensa'),
    ['prep', 'prep', 'prep', 'art', 'art', 'art', 'verb', 'verb', 'verb', 'verb', 'verb', 'func', 'func', 'func', 'form', 'form']);
  // Zahlwörter zählen nicht; in Wortschatz-Themen ist ein Inhaltswort Wortwahl; in Verb-Themen ein unbekanntes Wort ein Verb
  assert.deepEqual(wc('sv', 'två tolv'), ['', '']);
  assert.deepEqual(wc('es', 'dos veinte'), ['', '']);
  assert.deepEqual(wc('sv', 'skjortan fatta på', true), ['lex', 'lex', 'prep'], 'in Wortschatz-Themen auch Verben Wortwahl');
  assert.deepEqual(wc('es', 'imprimían', false, true), ['verb']);
  assert.deepEqual(wc('es', 'imprimían'), ['form']);
});

const rec = (lang, ex, c, good) => run(`(() => { DB = freshDB(); DB.tlog = {}; recordAnswer('${lang}', ${JSON.stringify(ex)}, ${JSON.stringify(c)}, ${good}); return DB.tlog[today()]['${lang}']; })()`);
const pick = L => Object.fromEntries(Object.entries(L).filter(([k]) => /^[wy]:/.test(k)));
test('Erfassung: Lücke, falsche Form, „Weiß ich nicht“, Wortkästchen, en oder ett', () => {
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
  // Wortkästchen: nur Wortstellung
  const it = run(`BANK.sv.find(i => i.trap === 'bisats').id`);
  assert.deepEqual(pick(rec('sv', { type:'tiles', id:it }, { input:'' }, false)), { 'w:order':[1, 1], 'y:order|bisats':[1, 1] });
  // en oder ett: Artikel
  const g = run(`(() => ({ type:'gen', gen:'genus_sv', data:GENS.genus_sv.make() }))()`);
  assert.deepEqual(pick(rec('sv', g, { input:g.data.answer }, true)), { 'w:art':[1, 0], 'y:art|genus':[1, 0] });
  // Uhrzeiten zählen nicht
  const t = run(`(() => ({ type:'gen', gen:'zeit_sv', data:GENS.zeit_sv.make() }))()`);
  assert.deepEqual(pick(rec('sv', t, { input:'zzz' }, false)), {});
});
test('Übersetzung: Die falsche Wortart zählt, die richtige im selben geprüften Teil nicht; Wortstellung je getipptem Satz', () => {
  // „Hoy he trabajado mucho“ als „Hoy trabajé mucho“ (andere Norm gefragt): beide Wörter Verbformen, also Verb falsch
  const item = run(`BANK.es.find(i => i.gap && /\\s/.test(i.gap) && i.trap === 'perfecto')`);
  const L = pick(rec('es', { type:'free', id:item.id }, { input:'zzz' }, false));
  assert.deepEqual(L['w:verb'], [1, 1]);
  assert.deepEqual(L['w:order'], [1, 0], 'kein Wortstellungsfehler erkannt');
  // Der geprüfte Teil stimmt (posOk): alles richtig, obwohl der Satz falsch ist
  const L2 = pick(rec('es', { type:'free', id:item.id }, { input:item.target.replace(/\S+$/, 'zzz'), posOk:true }, false));
  assert.ok(Object.keys(L2).filter(k => k.startsWith('w:')).every(k => L2[k][1] === 0), JSON.stringify(L2));
});
test('Karte „Wie du Fehler machst“, Reiter Wortart: Quote mit Bereich, aufklappbar mit den Themen der meisten Fehler', () => {
  run(`DB = freshDB(); S.lang = 'sv'; S.errTab = 'e'; S.wcOpen = null;
    DB.tlog = { [today()]: { sv: { 'w:verb':[40, 12], 'w:prep':[30, 12], 'w:art':[30, 3], 'w:form':[20, 1], 'w:order':[2, 1],
      'y:verb|tempus':[25, 9], 'y:verb|passiv':[15, 3], 'y:prep|tid':[30, 9], 'p:tempus':[25, 9] } } };`);
  let h = run(`errorWaysHtml('sv')`);
  assert.deepEqual([...h.matchAll(/data-a="errtab" data-t="(\w)"/g)].map(m => m[1]), ['e', 's'], 'ohne Übungsarten nur Wortart und Sätze');
  assert.match(h, /aria-checked="true" data-a="errtab" data-t="e">Wortart</);
  // Unter 3 Aufgaben (Wortstellung) keine Zeile; Reihenfolge nach Schätzung
  assert.deepEqual([...h.matchAll(/<span class="mname">([^<]+)<\/span>/g)].map(m => m[1]), ['Präpositionen', 'Verbformen', 'Artikel &amp; Pronomen', 'Endungen']);
  assert.match(h, /Schnitt der Wortarten/);
  // Mit Fehlern in den letzten 30 Tagen zum Aufklappen
  assert.match(h, /<button type="button" data-a="wcopen" data-t="verb" aria-expanded="false" class="mrow/);
  assert.doesNotMatch(h, /data-a="wcopen" data-t="art"/, 'ohne Themenangaben nicht aufklappbar');
  run(`S.wcOpen = 'verb'`);
  h = run(`errorWaysHtml('sv')`);
  assert.match(text(h), /Am häufigsten falsch: Präteritum oder Perfekt 9 von 25 ?, s‑Passiv, „man“ &amp; „det finns“ 3 von 15 ?, letzte 30 Tage\./);
  assert.match(h, /data-a="topic" data-t="tempus"/);
  // Ohne Wortart-Daten fehlt der Reiter
  run(`DB.tlog = { [today()]: { sv: { 't:gap':[30, 5], 't:free':[20, 3], 't:tiles':[20, 1] } } }; S.errTab = 'e';`);
  h = run(`errorWaysHtml('sv')`);
  assert.doesNotMatch(h, /data-t="e"/);
  assert.match(h, /aria-checked="true" data-a="errtab" data-t="t"/);
  run(`S.errTab = null; S.wcOpen = null; DB.tlog = {}`);
});
