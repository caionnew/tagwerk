// Derselbe Fehler (part_again.js): zweimal an derselben Stelle falsch, dann einmal genau diese Stelle als Lücke
const test = require('node:test'), assert = require('node:assert/strict'), { loadApp } = require('../helpers/load.js');
const app = loadApp(), run = app.run, J = c => JSON.parse(run(`JSON.stringify(${c})`) || 'null');
const find = (l, t) => run(`BANK.${l}.find(x => x.target.startsWith(${JSON.stringify(t)})).id`);
// Satz mit den Fehlern der letzten Tage (jüngster gestern), fällig heute
const seed = (id, answers) => run(`(() => { DB = freshDB(); AGAIN.clear(); const n = ${answers.length}; DB.st['${id}'] = { ok:3, bad:n, alts:[], s:.8, d:8, ivl:1, reps:3, lapses:n, w:1, last:addDays(today(), -1), due:today(), h0:{ s:4, d:6, reps:3, ok:3, bad:0, lapses:0, last:addDays(today(), -2 * n - 3), ivl:4, due:addDays(today(), -2 * n) },
  h:${JSON.stringify(answers)}.map((i, k) => Object.assign({ d:addDays(today(), -1 - 2 * (n - 1 - k)), g:i ? 1 : 3, t:'f' }, i ? { i, l:1 } : {})) }; })()`);
const ex = id => J(`exFor(itemById('${id}'))`), laget = find('sv', 'Mot alla förväntningar');
const answer = (id, e, text) => run(`(() => { document.getElementById = () => null; S.lang = itemById('${id}').lang; S.run = { kind:'daily', lang:S.lang, idx:0, ok:0, bad:0, res:[], missed:[], queue:[${JSON.stringify(e)}], cur:{ state:'answer', result:null, input:${JSON.stringify(text)} } }; ${text ? 'check()' : 'giveUp()'}; const r = S.run.cur.result; globalThis.__html = feedbackHtml(S.run, S.run.queue[0], S.run.cur); next(); return r; })()`);
test('Stelle: dasselbe falsche oder dasselbe fehlende Wort, in der Fassung, die deiner Antwort am nächsten ist', () => {
  for (const [l, t, a, q, g] of [
    ['sv', 'Mot alla förväntningar', ['Mot alla förväntningar van lagen till slut matchen', 'Mot alla förväntningar vann lagen matchen till slut'], 'Mot alla förväntningar vann ___ matchen till slut.', 'laget'],
    ['sv', 'Som tur var', ['Som tur var hade ingen märkt något', 'Som tur var hade ingen märkt någonting'], 'Som tur var ___ ingen märkt någonting.', 'har'],
    ['sv', 'Han frågar om jag', ['Han frågar om jag också vill kommer', 'Han frågar om jag också vill kommer'], 'Han frågar om jag också vill ___.', 'komma'],
    ['es', 'Me di cuenta demasiado', ['Me di cuenta demasiado tarde que me había equivocado de tren', 'Me di cuenta demasiado tarde que estaba en el tren equivocado'], 'Me di cuenta demasiado tarde ___ que estaba en el tren equivocado.', 'de']
  ]) { const id = find(l, t); seed(id, a); const e = ex(id); assert.equal(e.type, 'cloze', t); assert.deepEqual([e.sp.q, e.sp.g], [q, g]); }
});
test('Nicht: beim ersten Fehler, bei zwei verschiedenen, nach einer richtigen Antwort, ohne Eingabe', () => {
  const same = 'Mot alla förväntningar vann lagen matchen till slut';
  for (const a of [[same], ['Mot alla förväntningar vann laget matcher till slut', same], [same, same, '']]) { seed(laget, a); assert.deepEqual(ex(laget), { type:'free', id:laget }, a.join(' / ')); }
  seed(laget, [same, same]); run(`{ const h = DB.st['${laget}'].h; delete h[1].i; AGAIN.clear(); }`); assert.equal(ex(laget).type, 'free');
});
test('Gewusst: danach wieder der ganze Satz, und der zählt weiter als „nach einem Fehler“; daneben: noch einmal dieselbe Lücke', () => {
  const same = 'Mot alla förväntningar vann lagen matchen till slut'; seed(laget, [same, same]); let e = ex(laget);
  assert.equal(answer(laget, e, 'laget'), 'ok'); let st = J(`DB.st['${laget}']`); assert.equal(st.h.at(-1).s, 1); assert.equal(st.h.at(-1).t, 'c'); assert.equal(st.w, 1); assert.equal(run(`lageOf(DB.st['${laget}'], true)`), 'e'); assert.equal(ex(laget).type, 'free'); assert.equal(st.reps, 4); assert.equal(J('S.run.queue').length, 1);
  // Nichts zum Thema Wortstellung: Die Lücke hat es nicht geprüft
  assert.equal(J('DB.tlog[today()].sv')['p:inversion'], undefined); assert.deepEqual(J('DB.tlog[today()].sv')['t:gap'], [1, 0]);
  seed(laget, [same, same]); e = ex(laget); assert.equal(answer(laget, e, 'lagen'), 'bad'); assert.match(run('__html'), /Mannschaft/); st = J(`DB.st['${laget}']`); assert.equal(st.h.at(-1).s, e.sp.q); assert.deepEqual(ex(laget).sp, e.sp);
  // Zweiter Versuch in derselben Runde: dieselbe Lücke
  const q = J('S.run.queue'); assert.equal(q.length, 2); assert.deepEqual([q[1].type, q[1].requeue, q[1].sp], ['cloze', true, e.sp]);
  seed(laget, [same, same]); assert.equal(answer(laget, e, ''), 'bad'); assert.deepEqual(ex(laget).sp, e.sp);
  // Reparatur nach einem Update: die gespeicherte Füllung wird im selben Satz geprüft
  assert.equal(run(`rejudgeEntry(itemById('${laget}'), { t:'c', g:1, i:'laget', s:${JSON.stringify(e.sp.q)} })`), 'ok'); assert.equal(run(`rejudgeEntry(itemById('${laget}'), { t:'c', g:1, i:'lagen', s:${JSON.stringify(e.sp.q)} })`), 'bad');
});
test('Alles, was den Satz richtig macht, gilt in der Lücke', () => {
  const id = find('sv', 'Han tog körkort först'), a = 'Han tog körkort endast med trettio efter fyra misslyckade uppkörningar'; seed(id, [a, a]); const e = ex(id);
  assert.ok(J(`clozeOf(${JSON.stringify(e)}).ok`).includes('först när han var')); for (const x of ['först vid', 'först när han var']) { seed(id, [a, a]); assert.equal(answer(id, e, x), 'ok', x); }
});
test('Rechnen: der Stand folgt auch mit diesen Lücken genau aus dem Verlauf', () => {
  const same = 'Mot alla förväntningar vann lagen matchen till slut'; seed(laget, [same, same]); answer(laget, ex(laget), 'laget');
  const [st, z] = J(`[DB.st['${laget}'], replayHist(DB.st['${laget}'], DB.st['${laget}'].h)]`); assert.equal(z.w, 1); assert.equal(z.reps, st.reps);
});
