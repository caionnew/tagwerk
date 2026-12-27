// Nacherzählen (seit 26.12.45): Geschichten, Zuordnung der eigenen Sätze, Entwurf und Reihenfolge.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp({ voices:true }), run = c => app.run(c), J = c => JSON.parse(run(`JSON.stringify(${c})`));
run('buildBank()');
const TELL = J('TELL');
const cmp = (l, id, text) => J(`tellCompare('${l}', TELL.${l}.find(x => x.id === '${id}').s, ${JSON.stringify(text)})`);

test('Geschichten: Länge, Kennungen, Stichwörter in der Folge des Textes, jedes Wort nachschlagbar', () => {
  for (const lang of ['sv', 'es']) {
    assert.ok(TELL[lang].length >= 12); assert.equal(new Set(TELL[lang].map(x => x.id)).size, TELL[lang].length);
    // Hintergrund: höchstens drei kurze Sätze, und der Titel verrät nichts, was erst am Schluss kommt
    TELL[lang].forEach(x => assert.ok(x.h && x.h.length <= 190, `${x.id} ${x.h && x.h.length}`));
    for (const x of TELL[lang]) {
      const text = x.s.join(' '), n = run(`wTokens(${JSON.stringify(text)}).length`); let at = -1;
      assert.ok(x.s.length >= 6 && x.s.length <= 7 && n >= 50 && n <= 100, `${x.id} ${n}`);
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
  let c = cmp('sv', 'kamera', 'En astronaut köpte en svensk kamera i en fotoaffär i Houston. Det var varmt ute den dagen. Han ville ta bättre bilder. Nasa beställde sedan flera kameror från Göteborg. De var med på månen. Man lämnade kamerorna och tog bara filmen. Ett dussin ligger kvar.');
  assert.deepEqual(c.blocks.map(b => b.u), [[0], [2], [3], [4], [], [5], [6]]); assert.deepEqual(c.extra, [1]); assert.equal(c.told, 6);
  // Ein Satz für zwei des Textes
  c = cmp('es', 'baler', 'Unos soldados españoles se encerraron en una iglesia de Filipinas. España perdió la guerra pero no se enteraron. Pensaron que era una trampa y que los periódicos eran falsos. Aguantaron un año. El teniente leyó una noticia sobre un amigo. Entonces salieron.');
  assert.deepEqual(c.blocks[2], { o:[2, 3], gap:[], u:[2] }); assert.equal(c.told, 7);
  // Ohne gemeinsame Wörter, aber an der einzigen freien Stelle
  c = cmp('es', 'lijar', 'El rey de España pasó por París y la gente lo insultó. La noticia llegó a un pueblo de Almería. El alcalde declaró la guerra a Francia. Eran muy pocos contra muchos. No hubo ni un disparo en cien años. En 1983 firmaron la paz con el cónsul.');
  assert.deepEqual(c.blocks[3].u, [3]); assert.deepEqual(c.extra, []);
  // Ein einziger langer Satz ohne Punkte: was dazwischen fehlt, steht an seiner Stelle
  c = cmp('sv', 'ran', 'en man krävde pengar på en bank i Stockholm men kontoret hade slutat med kontanter så mannen fick gå därifrån lika fattig');
  assert.deepEqual(c.blocks[0], { o:[0, 1, 2, 3], gap:[1], u:[0] }); assert.equal(c.told, 3);
});
test('Kräftig: nur was in einer Fassung steht; frei erzählt bleibt ruhig', () => {
  const m = (a, b) => J(`tellMarks(${JSON.stringify(a)}, ${JSON.stringify(b)}).map(s => [...s])`);
  assert.deepEqual(m('Tocaba siempre la misma canción.', 'Tocó siempre la misma canción.'), [['tocaba'], ['tocó']]);
  assert.deepEqual(m('Cuando volvió la luz, nadie quiso subir a casa.', 'Todos querían quedarse fuera.'), [[], []]);
});
test('Reihenfolge: erst die nicht erzählten, dann die am längsten vergangene; „Andere“ bringt nie dieselbe', () => {
  run('DB = freshDB()'); const ids = TELL.sv.map(x => x.id), one = run(`tellNext('sv')`), two = run(`tellNext('sv', '${one}')`);
  assert.notEqual(one, two); run(`DB.tell = { sv:{ at:{ ${one}:'2026-12-01' } } }`); assert.equal(run(`tellNext('sv')`), two, 'erzählt heißt hinten');
  run(`DB.tell = { sv:{ at:{ ${ids.map((id, i) => `${id}:'2026-12-${String(28 - i).padStart(2, '0')}'`).join(', ')} } } }`);
  assert.equal(run(`tellNext('sv')`), ids.at(-1)); assert.equal(run(`tellNext('sv', '${ids.at(-1)}')`), ids.at(-2));
});
test('Ablauf: Entwurf bleibt beim Verlassen, nach dem Vergleichen nur der Tag; zu kurz wird nicht verglichen', () => {
  run(`DB = freshDB(); DB.tell = { sv:{ at:{ ${TELL.sv.slice(1).map(x => `${x.id}:'2026-01-01'`).join(', ')} } } }; S.lang = 'sv'; document.querySelector = () => null; tellCmd('tell'); DB.tell.sv.at = {}`);
  assert.deepEqual(J('[S.view, S.tell.step, S.tell.id]'), ['tell', 'hear', TELL.sv[0].id]);
  assert.ok(!/gammal kvinna|Hebel/.test(run('viewTell()')), 'der Text bleibt verborgen');
  run(`tellCmd('tellwrite'); S.tell.text = 'De hittade en död man.'; tellCmd('tellcmp')`);
  assert.deepEqual(J('[S.tell.step, S.tell.short]'), ['write', true]);
  run(`tellKeep(); tellCmd('tell')`); assert.deepEqual(J('[S.tell.step, S.tell.text, S.tell.old]'), ['write', 'De hittade en död man.', true]);
  run(`S.tell.text = ${JSON.stringify(TELL.sv[0].s.slice(0, 4).join(' '))}; tellCmd('tellcmp')`);
  assert.equal(run('S.tell.step'), 'done'); assert.match(run('viewTell()'), /4 von 6 Sätzen erzählt/); assert.match(run('viewTell()'), /Nicht erzählt/); assert.match(run('viewTell()'), /Hintergrund/);
  assert.deepEqual(J('DB.tell.sv'), { at:{ [TELL.sv[0].id]:run('today()') } }); assert.equal(run(`dayLog(today(), 'sv').n`), 1);
  // Weiterschreiben und noch einmal vergleichen zählt nicht doppelt
  run(`tellCmd('tellback'); tellCmd('tellcmp')`); assert.equal(run(`dayLog(today(), 'sv').n`), 1);
  run(`tellCmd('tellnext')`); assert.notEqual(run('S.tell.id'), TELL.sv[0].id);
});
