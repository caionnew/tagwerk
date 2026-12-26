// 26.12.41, Rückmeldung vom 26.12.: Die Zeile über der Aufgabe las niemand mehr, weil sie fast immer nichts sagte, und die offene Auswahl
// bei Konnektoren verriet die Lösung. Jetzt: Was richtig ist, zählt als richtig; was verlangt ist, steht in der Lücke.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
app.run('buildBank()');
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const text = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replace(/ ([.,:])/g, '$1').trim();
const gen = (make, re) => run(`(() => { for (let i = 0; i < 20000; i++) { const d = ${make}; if (${re}.test(d.prompt)) return d; } })()`);
// Eine Aufgabe beantworten: Ansicht davor, Urteil, Rückmeldung und was gespeichert wird
const play = (g, d, input, { tip = false, niveau = 'fort', lang = g.endsWith('_sv') ? 'sv' : 'es' } = {}) => run(`(() => { DB = freshDB(); DB.settings.niveau = '${niveau}'; S.lang = '${lang}';
  const ex = { type:'gen', gen:'${g}', data:${JSON.stringify(d)} }; S.run = { kind:'quick', lang:'${lang}', queue:[ex], idx:0, ok:0, bad:0, res:[], missed:[], combo:0, best:0 }; S.view = 'run';
  S.run.cur = { input:'', state:'answer' }; const before = viewRun(); if (${tip}) S.run.cur.tip = true; const open = viewRun();
  S.run.cur.input = ${JSON.stringify(input)}; check(); const c = S.run.cur, done = c.state === 'done', fb = done ? feedbackHtml(S.run, ex, c) : '', view = viewRun();
  if (done) next(); return { before, open, view, fb, res:c.result, saved:(S.run && S.run.res || [])[0] || null, recent:(DB.gen['${g}'] || {}).recent || null }; })()`);
const line = h => h.match(/<p class="kicker">([\s\S]*?)<\/p>/)[1], field = h => (h.match(/<input[^>]*id="answer"[^>]*>/) || [''])[0];

test('Zeile über der Aufgabe: bei Übersetzen, Lücken und Verbformen nur für Vorleseprogramme, sonst wie bisher', () => {
  const show = ex => run(`(() => { DB = freshDB(); DB.settings.niveau = 'mittel'; const ex = ${ex}; S.run = { kind:'quick', lang:'es', queue:[ex], idx:0, ok:0, bad:0, res:[], combo:0, best:0 }; S.view = 'run'; prepCur(); return viewRun(); })()`);
  const it = "BANK.es.find(i => i.gap && !i.hint && !i.own && !i.tat && !normOf(i, i.target))";
  assert.equal(line(show(`{ type:'free', id:${it}.id }`)), '<span class="sr-only">Übersetze ins Spanische</span>');
  assert.equal(line(show(`{ type:'cloze', id:${it}.id }`)), '<span class="sr-only">Ergänze die Lücke</span>');
  assert.equal(line(show("{ type:'gen', gen:'conj' }")), '<span class="sr-only">Setz die passende Verbform ein</span>');
  // Verlangt die Aufgabe etwas Besonderes, steht die Zeile da
  assert.equal(line(show("{ type:'gen', gen:'spot_es' }")), 'Tipp auf das falsche Wort. Stimmt der Satz, tipp auf „Kein Fehler“.');
  assert.match(line(show("{ type:'gen', gen:'trans_es' }")), /^(Bau den Satz um|Tausch das Nomen aus)/);
});
test('Was verlangt ist, steht grau in der Lücke: ser / estar, por / para, den / det / de, Plural; auch bei Sätzen aus der Satzbank', () => {
  assert.match(field(play('serestar', gen('genSerEstar()', '/./'), '').before), /placeholder="ser \/ estar" aria-label="Lücke: ser oder estar"/);
  assert.match(field(play('porpara', gen('genPorPara()', '/./'), '').before), /placeholder="por \/ para"/);
  const den = play('det_sv', gen('genDetSv()', '/^___ här/'), '');
  assert.match(field(den.before), /placeholder="den \/ det \/ de"/); assert.doesNotMatch(line(den.before), /hintw/, 'nicht noch einmal darüber');
  assert.match(field(play('plural_sv', gen('genPluralSv()', '/två/'), '', { niveau:'mittel' }).before), /placeholder="Plural"/);
  assert.match(field(play('plural_sv', gen('genPluralSv()', '/Var är/'), '', { niveau:'mittel' }).before), /placeholder="bestimmter Plural" style="min-width:18ch"/);
  assert.match(field(play('plural_sv', gen('genPluralSv()', '/Var är/'), '').before), /placeholder="plural, bestämd form"/, 'bei „Fortgeschritten“ schwedisch');
  const h = run(`(() => { DB = freshDB(); const it = BANK.es.find(i => i.hint.includes('ser/estar')); S.run = { kind:'quick', lang:'es', queue:[{ type:'cloze', id:it.id }], idx:0, ok:0, bad:0, res:[], combo:0, best:0 }; S.view = 'run'; prepCur(); return viewRun(); })()`);
  assert.match(field(h), /placeholder="ser \/ estar"/); assert.doesNotMatch(line(h), /ser o(der)? estar/);
  // Etwas ganz anderes: einmal nachfragen, wie bei den erzeugten Aufgaben; eine falsche Form der beiden zählt sofort
  const ask = w => run(`(() => { DB = freshDB(); S.lang = 'es'; const it = BANK.es.find(i => i.target === 'Mi hermano es médico.'); S.run = { kind:'quick', lang:'es', queue:[{ type:'cloze', id:it.id }], idx:0, ok:0, bad:0, res:[], combo:0, best:0 }; S.view = 'run'; prepCur(); const c = S.run.cur; c.input = '${w}'; check(); const first = [c.state, c.hesit ? c.hesit.among : null]; if (c.state === 'answer') check(); return [first, c.result]; })()`);
  assert.deepEqual(ask('trabaja'), [['answer', ['ser', 'estar']], 'bad']); assert.deepEqual(ask('está'), [['done', null], 'bad']);
});
const WEIL = gen('GENS.verbind_es.make()', '/estaba enfermo/');
test('Konnektoren: Auswahl erst auf Tippen, auf jeder Stufe; jedes gleichwertige Wort ist richtig, ohne Rückfrage', () => {
  for (const niveau of ['grund', 'mittel', 'fort']) {
    const r = play('verbind_es', WEIL, 'ya que', { niveau });
    assert.doesNotMatch(r.before, /aunque|para que/, 'nichts verraten'); assert.match(line(r.before), /data-a="showtip"/);
    assert.equal(r.res, 'ok');
  }
  const r = play('verbind_es', WEIL, 'ya que');
  assert.match(text(r.view), /Se quedó en casa ya que estaba enfermo\./, 'dein Wort steht im Satz');
  assert.match(text(r.fb), /Auch richtig: porque, puesto que, dado que/);
  assert.doesNotMatch(line(r.view), /aunque|para que/, 'die nicht geöffnete Auswahl bleibt weg');
  assert.equal(r.saved.target, 'Se quedó en casa ya que estaba enfermo.', 'am Rundenende steht dein Satz');
  assert.deepEqual(r.recent, [1]);
  // Falsch: gewertet, ohne die Auswahl zu nennen
  const bad = play('verbind_es', WEIL, 'aunque');
  assert.equal(bad.res, 'bad'); assert.match(text(bad.fb), /Auch richtig: ya que, puesto que, dado que/);
});
test('Mit offener Auswahl gelöst zählt als fast richtig und nicht als gekonnt', () => {
  const r = play('verbind_es', WEIL, 'porque', { tip:true });
  assert.match(line(r.open), /<span class="hintw" lang="es">[^<]*porque[^<]*<\/span>/);
  assert.equal(r.res, 'near'); assert.match(text(r.fb), /Mit der Auswahl gelöst, zählt als fast richtig\./);
  assert.match(r.view, /<span class="gapdone ok"/, 'die Antwort selbst stimmt'); assert.deepEqual(r.recent, [0]);
});
test('Passt in den Satz, heißt aber etwas anderes: fast richtig, mit der Bedeutung', () => {
  const r = play('verbind_sv', gen('GENS.verbind_sv.make()', '/du vet något/'), 'när');
  assert.equal(r.res, 'near'); assert.match(text(r.fb), /när passt in den Satz, heißt aber „wenn“\./);
  assert.match(text(r.view), /Ring mig när så fort du vet något!/, 'gesucht war så fort'); assert.deepEqual(r.recent, [0]);
});
test('Alle hinterlegten Lösungen gelten, keine falsche Vorgabe steht darunter, jede Bedeutung ist kurz', () => {
  for (const [k, g] of [['VERB_SV', 'verbind_sv'], ['VERB_ES', 'verbind_es'], ['PREP_SV', 'prep_sv'], ['PREP_ES', 'prep_es']]) for (const [p, a, opts, , , more = []] of run(k)) {
    const low = t => t.toLowerCase(), ok = more.filter(x => x[0] !== '~').map(low), loose = more.filter(x => x[0] === '~');
    assert.equal(new Set(ok.concat(low(a))).size, ok.length + 1, `doppelt: ${p}`);
    opts.filter(o => o !== a).forEach(o => assert.ok(!ok.includes(low(o)), `${p}: „${o}“ steht als falsche Vorgabe und als Lösung`));
    loose.forEach(x => assert.match(x, /^~[^:]+: .{2,24}$/, p));
    const d = run(`(() => { for (;;) { const d = GENS.${g}.make(); if (d.prompt === ${JSON.stringify(p)}) return d; } })()`);
    assert.deepEqual(d.answers, [low(a), ...ok]);
  }
});
test('Umstellung: alte Treffer mit offener Auswahl zählen nicht für „sitzt“, die Summen bleiben', () => {
  const g = run(`(() => { const d = freshDB(); d.gen = { verbind_es:{ ok:16, bad:1, recent:[1,1,1] }, serestar:{ ok:3, bad:0, recent:[1,1,1] } }; adoptDB(JSON.parse(JSON.stringify(d))); const a = JSON.parse(JSON.stringify(DB.gen)); DB.gen.verbind_es.recent = [1]; adoptDB(JSON.parse(JSON.stringify(DB))); return [a, DB.gen.verbind_es.recent]; })()`);
  assert.deepEqual(g, [{ verbind_es:{ ok:16, bad:1, o:1 }, serestar:{ ok:3, bad:0, recent:[1, 1, 1] } }, [1]]);
});
