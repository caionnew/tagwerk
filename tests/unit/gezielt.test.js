// 26.12.42, deine Frage vom 26.12.: Wer immer porque schreibt, bekommt es immer richtig und schreibt ya que nie. Die Planung merkt sich
// je Wort, ob du es selbst geschrieben hast, und bringt wieder, was fehlt.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
app.run('buildBank()');
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const text = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replace(/ ([.,:])/g, '$1').trim();
const fresh = () => run("DB = freshDB(); DB.settings.niveau = 'mittel'; S.lang = 'es'; S.run = null");
// Eine Aufgabe zu einem Wort stellen und beantworten; Eingaben der Reihe nach, null = „Weiß ich nicht“
const play = (g, re, inputs, { tip = false } = {}) => run(`(() => { S.lang = GENS['${g}'].lang; const row = GENS['${g}'].rows.find(r => ${re}.test(r[0])), k = wordKey('${g}', row), w = wordsOf(S.lang)[k];
  const d = verbindTask(row, w && !w.c && w.o ? wordCue(row, w.o, S.lang) : ''); d.unit = k;
  S.run = { kind:'quick', lang:S.lang, queue:[{ type:'gen', gen:'${g}', data:d }], idx:0, ok:0, bad:0, res:[], missed:[], combo:0, best:0 }; S.view = 'run'; S.run.cur = { input:'', state:'answer', tip:${tip} };
  const view = viewRun(), asked = []; for (const x of ${JSON.stringify(inputs)}) { const c = S.run.cur; if (x == null) giveUp(); else { c.input = x; check(); } if (S.run.cur.hesit) asked.push(hesitHtml(S.run.cur, S.lang)); }
  const c = S.run.cur, ex = S.run.queue[0], fb = feedbackHtml(S.run, ex, c), done = viewRun(); next();
  return { ph:(view.match(/placeholder="([^"]*)"/) || [])[1] || '', asked, res:c.result, fb, done, word:DB.words[S.lang][k], words:DB.words[S.lang], why:(S.run.res || [])[0] && S.run.res[0].why, recent:DB.gen['${g}'].recent }; })()`);
const back = n => run(`Object.values(DB.words).forEach(W => Object.values(W).forEach(w => { w.d = addDays(w.d, -${n}); }))`);
const T = run('today()');

test('Selbst geschrieben: gekonnt, wieder nach 14, 45 und 120 Tagen', () => {
  fresh();
  assert.deepEqual(play('verbind_es', /estaba enfermo/, ['porque']).word, { c:1, d:T });
  const due = () => run("wordDue(DB.words.es.porque)");
  back(13); assert.equal(due(), false); back(1); assert.equal(due(), true);
  assert.deepEqual(play('verbind_es', /estaba enfermo/, ['porque']).word, { c:2, d:T }); back(44); assert.equal(due(), false); back(1); assert.equal(due(), true);
  play('verbind_es', /estaba enfermo/, ['porque']); back(119); assert.equal(due(), false); back(1); assert.equal(due(), true);
  // Zweimal am selben Tag zählt einmal
  fresh(); play('verbind_es', /estaba enfermo/, ['porque']); assert.equal(play('verbind_es', /estaba enfermo/, ['porque']).word.c, 1);
});
// Der Satz mit ya que als gesuchtem Wort
const YA = run("GENS.verbind_es.rows.find(r => r[1].toLowerCase() === 'ya que')");
const reYa = new RegExp(YA[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\//g, '\\/'));
test('Mit einem anderen richtigen Wort gelöst: richtig, dieses zählt, das gesuchte kommt nach drei Tagen mit seinem Anfang', () => {
  assert.ok(YA[5].includes('porque') || YA[5].includes('como') || YA[5].length, 'ya que hat Alternativen');
  const other = YA[5].find(x => x[0] !== '~').toLowerCase();
  fresh(); const r = play('verbind_es', reYa, [other]);
  assert.equal(r.res, 'ok'); assert.deepEqual(r.recent, [1]); assert.deepEqual(r.word, { c:0, d:T, o:1 }); assert.deepEqual(r.asked, [], 'ohne Rückfrage: Es stand nichts da');
  assert.match(text(r.done), new RegExp(other[0].toUpperCase() + other.slice(1) + ' estás'), 'am Satzanfang groß');
  const own = run(`GENS.verbind_es.rows.some(r => r[1].toLowerCase() === ${JSON.stringify(other)})`);
  assert.equal(!!r.words[other], own);
  assert.equal(run("wordGen('es')"), null, 'nicht am selben Tag'); back(2); assert.equal(run("wordGen('es')"), null); back(1); assert.equal(run("wordGen('es')"), 'verbind_es');
  const d = run("makeFresh('verbind_es')"); assert.equal(d.unit, 'ya que'); assert.match(d.cue, /^[Yy]…$/);
  // Mit Vorgabe: Ein anderes richtiges fragt einmal nach, dann fast richtig und beim nächsten Mal ein Buchstabe mehr
  const s = play('verbind_es', reYa, [other, other]);
  assert.match(s.ph, /^[Yy]…$/); assert.equal(s.asked.length, 1); assert.match(text(s.asked[0]), new RegExp(`^${other} ist auch richtig\\. Gesucht ist hier ein Wort mit [Yy]…$`));
  assert.equal(s.res, 'near'); assert.match(text(s.fb), new RegExp(`${other} ist auch richtig\\. Gesucht war hier ya que\\.`)); assert.doesNotMatch(s.done, /<s class="gapdone/, 'Richtiges nicht durchstreichen');
  assert.deepEqual(s.word, { c:0, d:T, o:2 }); assert.deepEqual(s.recent, [1, 0]); assert.match(s.why, /ist auch richtig, gesucht war ‹ya que›/);
  back(3); const t = play('verbind_es', reYa, [other, 'ya que']);
  assert.match(t.ph, /^[Yy]a…$/); assert.equal(t.res, 'ok', 'nach der Nachfrage richtig'); assert.deepEqual(t.word, { c:1, d:T }); assert.equal(run("wordGen('es')"), null);
});
test('Nicht gewusst, falsch oder mit offener Auswahl: kommt nach drei Tagen wieder, ohne Vorgabe', () => {
  for (const [inputs, opt] of [[[null], {}], [['aunque'], {}], [['porque'], { tip:true }]]) {
    fresh(); const r = play('verbind_es', /estaba enfermo/, inputs, opt); assert.deepEqual(r.word, { c:0, d:T });
    back(3); const d = run("makeFresh('verbind_es')"); assert.equal(d.unit, 'porque'); assert.equal(d.cue, undefined);
  }
  // Passt, heißt aber etwas anderes: mit Vorgabe
  fresh(); assert.deepEqual(play('verbind_sv', /du vet något/, ['när']).word, { c:0, d:T, o:1 });
});
test('Präpositionen: gelernt wird die Verbindung, jede richtige Präposition zählt dafür', () => {
  fresh(); const r = play('prep_sv', /provet/, ['över']);
  assert.equal(r.res, 'ok'); assert.deepEqual(r.word, { c:1, d:T }); assert.ok(Object.keys(r.words).every(k => /^p:/.test(k)));
});
test('Anfang des gesuchten Worts: kein anderes richtiges fängt so an, sonst gilt es auch; er verrät nie alles', () => {
  const both = [];
  for (const g of ['verbind_sv', 'verbind_es']) for (const row of run(`GENS.${g}.rows`)) for (const n of [1, 2, 3, 9]) {
    const cue = run(`wordCue(${JSON.stringify(row)}, ${n}, GENS.${g}.lang)`).replace('…', ''), low = cue.toLowerCase(), a = row[1].toLowerCase();
    assert.ok(cue && a.startsWith(low), `${row[1]}: ${cue}`);
    (row[5] || []).filter(x => x[0] !== '~').forEach(x => { if (n > 1 || !x.toLowerCase().startsWith(low) || run(`oneWord(${JSON.stringify(x)}, ${JSON.stringify(row[1])}, GENS.${g}.lang)`)) return; both.push(row[1]);
      assert.ok(run(`cueMet(Object.assign(verbindTask(${JSON.stringify(row)}, ${JSON.stringify(cue + '…')})), ${JSON.stringify(x)}, GENS.${g}.lang)`), `${row[1]} (${cue}…) und ${x}`); });
    assert.ok(low.length < a.length || a.length < 2, `${row[1]}: „${cue}…“ verrät alles`);
  }
  // Nur wo der ganze Anfang gleich ist (por eso und por esa razón, tills und till dess att)
  assert.deepEqual([...new Set(both)].sort(), ['por eso', 'tills']);
});
test('Tagwerk: ein Platz am Tag für ein offenes Wort, nicht mehr Aufgaben, und die Übung des Tages behält ihren Rhythmus', () => {
  fresh(); const before = run("planDrills('es')");
  play('verbind_es', /estaba enfermo/, [null]); play('prep_es', /./, [null]); back(3);
  run("['verbind_es', 'prep_es'].forEach(g => { DB.gen[g].d = today(); })");
  const after = run("planDrills('es')"), w = after.drills.filter(x => x.word);
  assert.equal(w.length, 1); assert.equal(after.drills.length, before.drills.length); assert.equal(after.free, before.free);
  assert.ok(['verbind_es', 'prep_es'].includes(w[0].gen));
  // Die einzelne Aufgabe verschiebt den Tag der Übung nicht
  run("DB.gen.verbind_es.d = addDays(today(), -5)");
  run(`(() => { S.run = { kind:'daily', lang:'es', queue:[{ type:'gen', gen:'verbind_es', word:true }, { type:'gen', gen:'verbind_es' }], idx:0, ok:0, bad:0, res:[], missed:[], combo:0, best:0 }; S.view = 'run'; prepCur(); S.run.cur.input = 'porque'; check(); if (S.run.cur.state === 'answer') check(); next(); })()`);
  assert.equal(run('DB.gen.verbind_es.d'), run('addDays(today(), -5)'));
});
test('Übung ohne Ende: Offenes zuerst, dann alle neuen Wörter, keins doppelt, bis alle dran waren', () => {
  fresh(); play('verbind_es', /estaba enfermo/, [null]); back(3);
  const units = run(`(() => { const out = []; for (let i = 0; i < new Set(GENS.verbind_es.rows.map(r => r[1].toLowerCase())).size; i++) { const d = makeFresh('verbind_es'); out.push(d.unit); wordNote('es', { gen:'verbind_es', data:d }, { input:d.answers[0] }, true); } return out; })()`);
  assert.equal(units[0], 'porque'); assert.equal(new Set(units).size, units.length);
  // Danach das am längsten Vergangene; und alles zusammen bleibt klein
  assert.ok(run("makeFresh('verbind_es').prompt"));
  const size = run(`(() => { for (const g of ['verbind_sv', 'verbind_es', 'prep_sv', 'prep_es']) GENS[g].rows.forEach(r => { wordsOf(GENS[g].lang)[wordKey(g, r)] = { c:0, d:today(), o:9 }; }); return JSON.stringify(DB.words).length; })()`);
  assert.ok(size < 9000, `${size} Zeichen`);
});
