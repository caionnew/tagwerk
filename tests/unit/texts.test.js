// Lesetexte: Aufbau, Fragen, übernehmbare Sätze stehen wörtlich im Text, Sätze lassen sich sauber trennen.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const { assertNoLengthTell } = require('../helpers/fragen.js');
const app = loadApp();
const TEXTS = app.get('TEXTS'), textSentences = app.get('textSentences');
test('je Sprache mindestens sechs Texte mit eindeutiger Kennung, Thema und Niveau', () => {
  for (const lang of ['sv', 'es']) {
    assert.ok(TEXTS[lang].length >= 6, lang);
    const ids = TEXTS[lang].map(t => t.id); assert.equal(new Set(ids).size, ids.length);
    for (const t of TEXTS[lang]) { assert.ok(t.title && t.topic && /^(A2|B1|B2|C1)$/.test(t.level), t.id); }
    assert.ok(new Set(TEXTS[lang].map(t => t.topic)).size >= 5, `${lang}: zu wenig Themenvielfalt`);
  }
});
test('Länge 70 bis 260 Wörter, jeder Satz endet mit Satzzeichen', () => {
  for (const lang of ['sv', 'es']) for (const t of TEXTS[lang]) {
    const n = t.body.split(/\s+/).length; assert.ok(n >= 70 && n <= 260, `${t.id}: ${n} Wörter`);
    for (const s of textSentences(t.body).flat()) assert.match(s, /[.!?]$/, `${t.id}: ${s}`);
  }
});
test('drei Fragen mit drei verschiedenen Antworten und belegender Textstelle, übernehmbare Sätze stehen im Text', () => {
  for (const lang of ['sv', 'es']) for (const t of TEXTS[lang]) {
    assert.equal(t.q.length, 3, t.id);
    for (const [q, opts, src] of t.q) {
      assert.ok(q.endsWith('?'), q); assert.equal(opts.length, 3); assert.equal(new Set(opts).size, 3, q);
      assert.ok(src && textSentences(t.body).flat().some(x => x.includes(src)), `${t.id}: Textstelle zu „${q}“ fehlt im Text`);
    }
    assert.ok(t.keep.length >= 2, t.id);
    const sents = textSentences(t.body).flat();
    for (const [s, de] of t.keep) { assert.ok(sents.includes(s), `${t.id}: „${s}“ ist kein ganzer Satz im Text`); assert.ok(de.length > 5); }
  }
});
test('Fragen: Die richtige Antwort verrät sich nicht durch ihre Länge', () => {
  for (const lang of ['sv', 'es']) for (const [k, name] of [[1, 'deutsch'], [4, 'Zielsprache']]) assertNoLengthTell(TEXTS[lang].flatMap(t => t.q.map(q => q[k])), `Lesetexte ${lang} ${name}`);
});
test('jede Frage auch in der Zielsprache; die richtige Antwort steht nicht wörtlich im Text', () => {
  for (const lang of ['sv', 'es']) for (const t of TEXTS[lang]) for (const q of t.q) {
    const [, , , ask, opts] = q;
    assert.match(ask || '', lang === 'es' ? /^¿.+\?$/ : /^[A-ZÅÄÖ].+\?$/, `${t.id}: ${q[0]}`);
    assert.equal(opts.length, 3, ask); assert.equal(new Set(opts).size, 3, ask);
    // Sonst wäre die Frage durch Wiederfinden zu lösen, ohne etwas zu verstehen
    assert.ok(!t.body.toLowerCase().includes(opts[0].toLowerCase()), `${t.id}: „${opts[0]}“ steht so im Text`);
  }
});
test('Fragen zum Lesetext: bei „Fortgeschritten“ in der Zielsprache, „Auf Deutsch“ zeigt diese eine deutsch; am Ende „Fertig“ in der Leiste', () => {
  const run = app.run, view = () => run('viewText()');
  run(`DB = freshDB(); DB.settings.niveau = 'fort'; S.lang = 'sv'; openText('sv', 'burken'); S.text.quiz = true;`);
  const ask = () => view().match(/<p class="tq-q[^>]*>(.*?)<\/p>/)[1].replace(/<[^>]+>/g, '');
  assert.equal(ask(), 'Varför hade taket lyft sig?'); assert.match(view(), /data-a="tqde">Auf Deutsch</);
  assert.doesNotMatch(view(), />Fertig</);
  run(`readCmd('tqde', {})`);
  assert.match(view(), /<p class="tq-q">Warum hat sich das Dach gehoben\?<\/p>/); assert.doesNotMatch(view(), /data-a="tqde"/);
  run(`S.text.picks[0] = 0; readCmd('tqnext', {})`);
  assert.equal(ask(), 'Vad ville Ruben Madsen göra med fisken?', 'die nächste wieder schwedisch');
  run(`S.text.picks[1] = 0; S.text.picks[2] = 0; S.text.qi = 3`);
  assert.match(view(), /data-a="tab" data-v="texts">Fertig<\/button>\s*<\/div>/);
  run(`DB.settings.niveau = 'mittel'; openText('sv', 'burken'); S.text.quiz = true;`);
  assert.match(view(), /<p class="tq-q">Warum hat sich das Dach gehoben\?<\/p>/); assert.doesNotMatch(view(), /tqde/);
});
test('Frage und Antworten zum Nachschlagen: Wörter der Frage immer, Antworten erst nach der Wahl; Nachgeschlagenes daraus zählt nicht als Textwort', () => {
  const run = app.run, view = () => run('viewText()').match(/<section class="tq[\s\S]*?<\/section>/)[0];
  run(`DB = freshDB(); DB.settings.niveau = 'fort'; S.lang = 'sv'; openText('sv', 'burken'); S.text.quiz = true;`);
  const word = /data-a="lookup"/g;
  assert.equal(view().match(word).length, 5, 'fünf Wörter in „Varför hade taket lyft sig?“'); assert.equal(view().match(/<button[^>]*data-a="tpick"/g).length, 3);
  assert.match(view(), /data-here="text:sv:burken"/);
  run('S.text.picks[0] = 1');
  assert.doesNotMatch(view(), /data-a="tpick"/); assert.ok(view().match(word).length > 15, 'Frage, drei Antworten und die Textstelle');
  run(`DB.settings.niveau = 'mittel'; openText('sv', 'burken'); S.text.quiz = true;`);
  assert.doesNotMatch(view(), word, 'deutsche Fragen ohne Wörterbuch');
});
test('Antworten gemischt, aber für denselben Text stabil; die richtige steht nicht immer oben', () => {
  const optionOrder = app.get('optionOrder');
  let firstTop = 0, total = 0;
  for (const lang of ['sv', 'es']) for (const t of TEXTS[lang]) t.q.forEach((_, k) => {
    const a = optionOrder(t.id, k, 3), b = optionOrder(t.id, k, 3);
    assert.deepEqual(Array.from(a), Array.from(b)); assert.deepEqual(Array.from(a).sort(), [0, 1, 2]);
    total++; if (a[0] === 0) firstTop++;
  });
  assert.ok(firstTop < total * 0.6, `richtige Antwort ${firstTop} von ${total} Mal oben`);
});
