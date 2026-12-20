// Thema „Relativsätze“ (Paket 9, 24.124.0): som, vars, vilket, där/dit/då, vad som; que, el que, lo que, cuyo, donde.
// Je Sprache 48 Sätze, ein Drittel B1. „falsch:“ in den Alternativen ist der typische Fehler (vad statt vilket, quien statt que,
// cuyo nach dem Besitzer); er gilt beim Übersetzen nie und gibt Aufgaben „Finde den Fehler“, wo er gleich viele Wörter hat.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
app.run('buildBank()');
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const BANK = app.get('BANK'), judgeX = app.get('judgeX'), answersFor = app.get('answersFor');
const items = lang => BANK[lang].filter(i => i.trap === 'relativ');
const item = (lang, t) => { const it = items(lang).find(i => i.target === t); assert.ok(it, t); return it; };
const judge = (lang, t, input) => judgeX(input, answersFor({ type:'free', id:item(lang, t).id }), lang).res;

test('je Sprache 48 Sätze, 16 davon B1; Themenblatt, Suchmuster für den Nachschub, Fehler finden', () => {
  for (const lang of ['sv', 'es']) {
    assert.equal(items(lang).length, 48, lang);
    assert.equal(items(lang).filter(i => i.lvl === 2).length, 16, lang);
    assert.ok(items(lang).every(i => i.lvl === 2 || i.lvl === 3), lang);
    const m = run(`(() => { const m = trapMeta('${lang}', 'relativ'); return { label:m.label, kind:m.kind, rows:m.table.length, short:rulePlain(m.short), rule:rulePoints(m).flat().map(rulePlain).join(' ') }; })()`);
    assert.equal(m.label, 'Relativsätze');
    assert.equal(m.kind, 'form');
    assert.ok(m.rows >= 8 && m.short.length <= 110, lang);
    assert.match(m.rule, lang === 'sv' ? /vilket/ : /lo que/);
    assert.ok(app.run(`TAT_Q.${lang}.relativ.length >= 5 && TAT_ADV.${lang}.relativ.length >= 5`), lang);
    assert.ok(run(`BANK_CATS.${lang}.includes('relativ') && SPOT_CATS.${lang}.relativ().trap === 'relativ'`), lang);
  }
});

test('Lücke: das Relativwort steht genau einmal im Satz; kein Hinweis verrät es (cuyo ohne „Grundform: cuyo“)', () => {
  for (const lang of ['sv', 'es']) for (const it of items(lang)) {
    const re = new RegExp(`(^|[\\s¿¡])${it.gap.replace(/ /g, '\\s')}(?=[\\s,.?!])`, 'gi');
    assert.equal((it.target.match(re) || []).length, 1, it.target);
  }
  const cuyo = items('es').filter(i => /^cuy/i.test(i.gap));
  assert.ok(cuyo.length >= 6);
  for (const lang of ['sv', 'es']) for (const it of items(lang)) assert.notEqual(it.hint.replace(/[()]/g, '').trim().toLowerCase(), it.gap.toLowerCase(), it.target);
});

test('„falsch:“ weicht nur im Lückenwort ab und gilt beim Übersetzen nicht', () => {
  for (const lang of ['sv', 'es']) {
    const withWrong = items(lang).filter(i => i.wrong.length);
    assert.ok(withWrong.length >= 8, lang);
    for (const it of withWrong) for (const w of it.wrong) {
      assert.equal(judgeX(w, answersFor({ type:'free', id:it.id }), lang).res, 'bad', w);
      const at = it.target.indexOf(it.gap), tail = it.target.slice(at + it.gap.length);
      assert.ok(at >= 0 && w.startsWith(it.target.slice(0, at)) && w.endsWith(tail), w);
    }
  }
});

test('Finde den Fehler: jedes „falsch:“ mit gleich vielen Wörtern wird eine Aufgabe, die Verbesserung ist das Relativwort', () => {
  for (const lang of ['sv', 'es']) {
    const same = items(lang).flatMap(it => it.wrong.filter(w => w.split(' ').length === it.target.split(' ').length));
    const spots = run(`bankSpots('${lang}').filter(f => f.trap === 'relativ').map(f => f())`);
    assert.equal(spots.length, same.length, lang);
    for (const d of spots) assert.ok(d.wrong.length === 1 && d.fix.length >= 1, d.full);
  }
  const d = run(`bankSpots('sv').filter(f => f.trap === 'relativ').map(f => f()).find(d => d.full === 'Brudgummen kom för sent, vilket irriterade alla.')`);
  assert.equal(d.words.join(' '), 'Brudgummen kom för sent, vad irriterade alla.');
  assert.deepEqual(d.wrong, [4]);
  assert.ok(d.fix.includes('vilket'));
  const e = run(`bankSpots('es').filter(f => f.trap === 'relativ').map(f => f()).find(d => d.full === 'Hemos alquilado una casa cuyo jardín llega hasta el río.')`);
  assert.equal(e.words.join(' '), 'Hemos alquilado una casa cuya jardín llega hasta el río.');
  assert.deepEqual(e.fix, ['cuyo']);
  // „vad som“ → „vad“ hat ein Wort weniger: keine Aufgabe, aber beim Übersetzen falsch
  assert.equal(judge('sv', 'Ingen vet vad som hände med den stulna målningen.', 'Ingen vet vad hände med den stulna målningen.'), 'bad');
});

test('Prüfen: die anderen richtigen Relativwörter gelten, ohne Präposition nicht', () => {
  const ok = [
    ['sv', 'Deckaren som du lånade ut till mig var spännande ända till sista sidan.', 'Deckaren du lånade ut till mig var spännande ända till sista sidan.'],
    ['sv', 'Det är förorten där jag växte upp.', 'Det är förorten som jag växte upp i.'],
    ['sv', 'Tolv personer sökte tjänsten, varav tre kom från Norge.', 'Tolv personer sökte tjänsten, av vilka tre kom från Norge.'],
    ['es', 'La amiga con la que me voy de crucero se marea en barco.', 'La amiga con quien me voy de crucero se marea en barco.'],
    ['es', 'El pueblo donde nací tiene trescientos habitantes.', 'El pueblo en el que nací tiene trescientos habitantes.'],
    // Ortografía 2010: crie ohne Akzent; crié gilt weiter
    ['es', 'El barrio en el que me crie está hoy lleno de pisos turísticos.', 'El barrio en el que me crié está hoy lleno de pisos turísticos.'],
  ];
  for (const [lang, t, a] of ok) assert.equal(judge(lang, t, a), 'ok', a);
  assert.notEqual(judge('es', 'El barrio en el que me crie está hoy lleno de pisos turísticos.', 'El barrio que me crie está hoy lleno de pisos turísticos.'), 'ok');
  assert.notEqual(judge('sv', 'Det är förorten där jag växte upp.', 'Det är förorten som jag växte upp.'), 'ok');
});

test('Wörterbuch: Relativwörter und die Formen von criar nach der Ortografía von 2010', () => {
  const lookupWord = app.get('lookupWord');
  for (const w of ['vars', 'varav', 'varpå', 'vilket']) assert.ok(lookupWord('sv', w), w);
  for (const w of ['cuyo', 'cuya', 'cuyos', 'cuyas', 'cual', 'cuales', 'adonde']) assert.ok(lookupWord('es', w), w);
  assert.equal(lookupWord('es', 'crie').l, 'criar');
  assert.match(lookupWord('es', 'crié').de, /^alte Schreibung/);
});
