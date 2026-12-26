// Nacherzählen (seit 26.12.45): Geschichten, Zuordnung der eigenen Sätze, Entwurf und Reihenfolge.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp({ voices:true }), run = c => app.run(c), J = c => JSON.parse(run(`JSON.stringify(${c})`));
run('buildBank()');
const TELL = J('TELL'), story = (l, id) => TELL[l].find(x => x.id === id).s;
const cmp = (l, id, text) => J(`tellCompare('${l}', TELL.${l}.find(x => x.id === '${id}').s, ${JSON.stringify(text)})`);

test('Geschichten: Länge, Kennungen, Stichwörter in der Folge des Textes, jedes Wort nachschlagbar', () => {
  for (const lang of ['sv', 'es']) {
    assert.ok(TELL[lang].length >= 12); assert.equal(new Set(TELL[lang].map(x => x.id)).size, TELL[lang].length);
    for (const x of TELL[lang]) {
      const text = x.s.join(' '), n = run(`wTokens(${JSON.stringify(text)}).length`); let at = -1;
      assert.ok(x.s.length >= 5 && x.s.length <= 7 && n >= 45 && n <= 75, `${x.id} ${n}`);
      assert.deepEqual(J(`sentSplit(${JSON.stringify(text)})`), x.s, x.id);
      x.k.forEach(k => { const p = text.toLowerCase().indexOf(k.toLowerCase(), at + 1); assert.ok(p > at, `${x.id}: ${k}`); at = p; });
      assert.deepEqual(J(`tokens(${JSON.stringify(x.t + ' ' + text)}).filter(w => /[a-zà-ÿ]/i.test(w) && !lookupWord('${lang}', w))`), [], x.id);
    }
  }
});
test('Vergleich: das Original selbst passt Satz für Satz, nichts ist kräftig', () => {
  for (const lang of ['sv', 'es']) for (const x of TELL[lang]) {
    const c = cmp(lang, x.id, x.s.join(' '));
    assert.equal(c.told, x.s.length, x.id); assert.deepEqual(c.blocks.map(b => [b.o, b.u]), x.s.map((_, i) => [[i], [i]]), x.id); assert.deepEqual(c.extra, []);
  }
});
test('Vergleich: in eigenen Worten, mit Lücke, Zusatz und zusammengefassten Sätzen', () => {
  let c = cmp('sv', 'buss', 'I går morse tog Karin fel buss. Solen var varm och hon tog av sig skorna. Hon märkte det när hon såg havet. Hon blev inte stressad, hon gick av och drack en kaffe. Hon sa att det var det bästa mötet på veckan.');
  assert.deepEqual(c.blocks.map(b => b.u), [[0], [2], [], [3], [], [4]]); assert.deepEqual(c.extra, [1]); assert.equal(c.told, 4);
  // Ein Satz für zwei des Textes
  c = cmp('sv', 'katt', 'En svart katt kom varje kväll till oss. Vi gav den fisk för vi trodde att den inte hade något hem. Den blev tjock. Grannen sökte sin katt. Tre familjer gav den mat och nu har den en lapp på halsen.');
  assert.deepEqual(c.blocks[4], { o:[4, 5], gap:[], u:[4] }); assert.equal(c.told, 6);
  // Ohne gemeinsame Wörter, aber an der einzigen freien Stelle
  c = cmp('es', 'luz', 'El sábado no había luz en el barrio. La gente no estaba contenta. Alguien trajo una radio y sillas. Escuchamos el partido juntos. Después todos queríamos quedarnos fuera. Perdimos pero fue una noche estupenda.');
  assert.deepEqual(c.blocks[4].u, [4]); assert.deepEqual(c.extra, []);
  // Ein einziger langer Satz ohne Punkte: was dazwischen fehlt, steht an seiner Stelle
  c = cmp('sv', 'brod', 'Sara ville baka bröd och det första blev hårt och det andra fastnade i formen men hennes pappa sa att han också misslyckas ibland');
  assert.deepEqual(c.blocks[0], { o:[0, 1, 2, 3], gap:[2], u:[0] }); assert.equal(c.told, 3);
});
test('Kräftig: nur was in einer Fassung steht; frei erzählt bleibt ruhig', () => {
  const m = (a, b) => J(`tellMarks(${JSON.stringify(a)}, ${JSON.stringify(b)}).map(s => [...s])`);
  assert.deepEqual(m('Tocaba siempre la misma canción.', 'Tocó siempre la misma canción.'), [['tocaba'], ['tocó']]);
  assert.deepEqual(m('Cuando volvió la luz, nadie quiso subir a casa.', 'Todos querían quedarse fuera.'), [[], []]);
});
test('Reihenfolge: erst die nicht erzählten, dann die am längsten vergangene; „Andere“ bringt nie dieselbe', () => {
  run('DB = freshDB()'); const ids = TELL.sv.map(x => x.id);
  assert.equal(run(`tellNext('sv')`), ids[0]); assert.equal(run(`tellNext('sv', '${ids[0]}')`), ids[1]);
  run(`DB.tell = { sv:{ at:{ ${ids.map((id, i) => `${id}:'2026-12-${String(28 - i).padStart(2, '0')}'`).join(', ')} } } }`);
  assert.equal(run(`tellNext('sv')`), ids.at(-1)); assert.equal(run(`tellNext('sv', '${ids.at(-1)}')`), ids.at(-2));
});
test('Ablauf: Entwurf bleibt beim Verlassen, nach dem Vergleichen nur der Tag; zu kurz wird nicht verglichen', () => {
  run(`DB = freshDB(); S.lang = 'sv'; document.querySelector = () => null; tellCmd('tell')`);
  assert.deepEqual(J('[S.view, S.tell.step, S.tell.id]'), ['tell', 'hear', 'buss']);
  assert.ok(!run('viewTell()').includes('Karin'), 'der Text bleibt verborgen');
  run(`tellCmd('tellwrite'); S.tell.text = 'Karin tog fel buss.'; tellCmd('tellcmp')`);
  assert.deepEqual(J('[S.tell.step, S.tell.short]'), ['write', true]);
  run(`tellKeep(); tellCmd('tell')`); assert.deepEqual(J('[S.tell.step, S.tell.text, S.tell.old]'), ['write', 'Karin tog fel buss.', true]);
  run(`S.tell.text = ${JSON.stringify(story('sv', 'buss').slice(0, 4).join(' '))}; tellCmd('tellcmp')`);
  assert.equal(run('S.tell.step'), 'done'); assert.match(run('viewTell()'), /4 von 6 Sätzen erzählt/); assert.match(run('viewTell()'), /Nicht erzählt/);
  assert.deepEqual(J('DB.tell.sv'), { at:{ buss:run('today()') } }); assert.equal(run(`dayLog(today(), 'sv').n`), 1);
  // Weiterschreiben und noch einmal vergleichen zählt nicht doppelt
  run(`tellCmd('tellback'); tellCmd('tellcmp')`); assert.equal(run(`dayLog(today(), 'sv').n`), 1);
  run(`tellCmd('tellnext')`); assert.equal(run('S.tell.id'), 'katt');
});
