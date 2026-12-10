// Das eingebaute Wörterbuch deckt alle Wörter ab, die die App selbst zeigt: Satzbank, erzeugte Aufgaben, Land & Leute.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const BANK = app.get('BANK'), GENS = app.get('GENS'), KULTUR = app.get('KULTUR'), lookupWord = app.get('lookupWord'), tokens = app.get('tokens');
const missing = (lang, texts) => { const m = new Set(); texts.forEach(s => tokens(s).forEach(w => { if (/[a-zà-ÿ]/i.test(w) && !/^\d+$/.test(w) && !lookupWord(lang, w)) m.add(w.toLowerCase()); })); return [...m]; };

test('Satzbank: jedes Wort ist nachschlagbar', () => {
  for (const lang of ['sv', 'es']) assert.deepEqual(missing(lang, BANK[lang].filter(i => !i.own && !i.tat).map(i => i.target)), [], lang);
});
// Auch Alternativen und erzeugte Fassungen (Kombinationen, -se): Sie erscheinen nach dem Prüfen als „Auch richtig“ und sind antippbar
test('Satzbank: Alternativen und erzeugte Fassungen sind nachschlagbar', () => {
  for (const lang of ['sv', 'es']) assert.deepEqual(missing(lang, BANK[lang].filter(i => !i.own && !i.tat).flatMap(i => [...i.alts])), [], lang);
});
test('erzeugte Aufgaben: jedes Wort ist nachschlagbar (300 je Generator; Lesetext-Lücken ausgenommen, Texte haben eigene Hilfen)', () => {
  for (const g of Object.keys(GENS).filter(k => !GENS[k].noGloss)) {
    const texts = [];
    for (let k = 0; k < 300; k++) { const d = GENS[g].make(); texts.push(d.full || d.answers[0]); if (d.words) texts.push(d.words.join(' ')); }
    assert.deepEqual(missing(GENS[g].lang, texts), [], g);
  }
});
test('Land & Leute: Titel, Beispielsätze und Varianten sind nachschlagbar', () => {
  for (const lang of ['sv', 'es']) assert.deepEqual(missing(lang, KULTUR[lang].flatMap(e => [e.title, e.ex[0], ...(e.vars || []).map(v => v[1])])), [], lang);
});

// Postkarten (seit 24.135.1): Text, Jahreszeit-Sätze, Beispielsatz und Ort. Vorher fehlten über 300 Wörter, und einige zeigten
// eine Bedeutung, die im Zusammenhang nicht passt (viento helado war „Speiseeis“, patrona de barco „Schutzheilige“)
const POST = app.get('POST');
test('Postkarten: jedes Wort ist nachschlagbar', () => {
  for (const lang of ['sv', 'es']) assert.deepEqual(missing(lang, POST[lang].story.concat(POST[lang].fests || []).flatMap(c => [c.text.replace('{}', ''), c.place, ...Object.values(c.s || {}), ...(c.ex || []).slice(0, 1)])), [], lang);
});
test('Postkarten: Bedeutungen im Zusammenhang (Meldung vom 10.12. und Durchsicht aller Karten)', () => {
  const de = (lang, w) => lookupWord(lang, w).de;
  for (const [lang, w, re] of [['es', 'helado', /eisig/], ['es', 'patrona', /^Skipperin, Kapitänin/], ['es', 'cubierta', /Deck/], ['es', 'levante', /Ostwind/],
    ['es', 'sobre', /Briefumschlag/], ['es', 'velas', /^Segel/], ['es', 'enseñé', /zeigen/], ['es', 'ordenando', /aufräumen/], ['es', 'este', /Osten/],
    ['es', 'cara', /^Gesicht/], ['es', 'cometas', /^Drachen/], ['es', 'alta', /Entlassung/], ['es', 'avería', /^Panne/], ['es', 'fija', /^fest/],
    ['sv', 'tyska', /^Deutsch \(die Sprache/], ['sv', 'vår', /Frühling/], ['sv', 'mitt', /mitten in/], ['sv', 'tomten', /Weihnachtsmann/], ['sv', 'vinden', /Dachboden/], ['sv', 'märkt', /beschriftet/]])
    assert.match(de(lang, w), re, `${lang} ${w}`);
});
// Lesetexte (24.53.0): jedes Wort nachschlagbar, damit Antippen offline eine deutsche Bedeutung zeigt und Lesetext-Lücken
// aus jedem Satz entstehen können. Gebeugte Formen brauchen den Eintrag ihrer Grundform (deren Bedeutung ist der Hinweis).
const TEXTS = app.get('TEXTS'), GLOSS = app.get('GLOSS');
test('Lesetexte: jedes Wort ist nachschlagbar', () => {
  for (const lang of ['sv', 'es']) assert.deepEqual(missing(lang, TEXTS[lang].flatMap(t => [t.title, t.body])), [], lang);
});
// Bewusst ohne Grundform-Eintrag: Die vorhandene Grundform meint im Text etwas anderes (cambio = Wechsel, nicht „sich umziehen“)
const NO_BASE = { sv:['gifta sig'], es:['cambiarse', 'levantarse', 'ducharse', 'acordarse'] };
test('Lesetexte: gebeugte Formen haben einen Eintrag ihrer Grundform', () => {
  for (const lang of ['sv', 'es']) {
    const miss = new Set();
    TEXTS[lang].forEach(t => tokens(t.body).forEach(w => { const e = lookupWord(lang, w); if (e && e.l && !e.multi && !lookupWord(lang, e.l) && !NO_BASE[lang].includes(e.l.toLowerCase())) miss.add(e.l + ' ← ' + w); }));
    assert.deepEqual([...miss], [], lang);
  }
  assert.ok(GLOSS.sv.vindby && GLOSS.es.diputada);
});
