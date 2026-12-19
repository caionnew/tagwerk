// „werden“ (24.168.0): ponerse, quedarse, hacerse, volverse, convertirse en, llegar a ser. Je Satz alle Verben, die dort richtig sind.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const C = app.get('CAMBIO'), chunk = (l, t, p) => run(`cambioChunk('${l}', '${t}', ${p})`);
const play = (d, input) => run(`(() => { DB = freshDB();
  S.run = { kind:'form', lang:'es', queue:[{ type:'gen', gen:'cambio_es', data:${JSON.stringify(d)} }], idx:0, ok:0, bad:0, res:[], missed:[], cur:{ input:${JSON.stringify(input)}, state:'answer', result:null } };
  check(); return S.run.cur.result; })()`);
const find = re => run(`(() => { for (let i = 0; i < 3000; i++) { const d = genCambio(); if (${re}.test(d.prompt)) return d; } return null; })()`);

test('werden: jeder Satz mit einer Lücke, deutschem Satz und bekannten Verben; jedes Verb kommt als erste Lösung vor', () => {
  const V = Object.keys(app.get('CAMBIO_V'));
  for (const [es, de, p, tenses, lemmas] of C) {
    assert.equal(es.split('___').length, 2, es);
    assert.ok(de && p >= 0 && p <= 4 && tenses.length && lemmas.every(l => V.includes(l)), es);
  }
  assert.deepEqual([...new Set(C.map(x => x[4][0]))].sort(), ['convertirse', 'hacerse', 'llegar', 'ponerse', 'quedarse', 'volverse']);
  assert.ok(C.length >= 40, String(C.length));
  assert.equal(run(`trapMeta('es', 'cambio').gen`), 'cambio_es');
});

test('werden: Formen mit Pronomen und Ergänzung; Perfecto und Indefinido, wo „ist … geworden“ steht', () => {
  assert.equal(chunk('ponerse', 'indef', 2), 'se puso');
  assert.equal(chunk('quedarse', 'indef', 3), 'nos quedamos');
  assert.equal(chunk('hacerse', 'perf', 2), 'se ha hecho');
  assert.equal(chunk('volverse', 'perf', 0), 'me he vuelto');
  assert.equal(chunk('convertirse', 'indef', 4), 'se convirtieron en');
  assert.equal(chunk('llegar', 'indef', 2), 'llegó a ser');
  for (const [es, de, , tenses] of C) if (/ist .* geworden|sind .* geworden|bin .* geworden|bist .* geworden/.test(de) && !/letztes Jahr/.test(de)) assert.ok(tenses.includes('perf') && tenses.includes('indef'), es);
});

test('werden: Prüfung nimmt jedes richtige Verb an, ein anderes nicht', () => {
  const rico = find('/rico en pocos años/');
  assert.equal(play(rico, 'se hizo'), 'ok'); assert.equal(play(rico, 'se volvió'), 'ok'); assert.equal(play(rico, 'se puso'), 'bad');
  const ciego = find('/ciego de un ojo/');
  assert.equal(play(ciego, 'se quedó'), 'ok'); assert.equal(play(ciego, 'se volvió'), 'bad');
  const tarde = find('/Ya ___ tarde/');
  assert.equal(play(tarde, 'se ha hecho'), 'ok'); assert.equal(play(tarde, 'se hizo'), 'ok');
  // Am Satzanfang groß in der Lösung
  const sorpr = find('/^___ muy sorprendidos/');
  assert.equal(sorpr.full, 'Nos quedamos muy sorprendidos con su respuesta.');
  assert.match(rico.note, /hacerse/); assert.match(rico.note, /Hier geht auch: se volvió/);
});
