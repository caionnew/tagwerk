// „Vergleichen & Steigern“ in beiden Sprachen (neu in 26.12.43, deine Frage vom 26.12. nach Lücken): Bis dahin gab es je Sprache einen
// Satz mit „mehr als“ und keine Übung. Was allgemein für die Satzbank gilt, prüfen die Tests dazu; hier, was das Thema ausmacht.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const FIX = require('../fixtures/vergleichen.json'), LANGS = ['sv', 'es'];
const items = Object.fromEntries(LANGS.map(l => [l, run(`BANK.${l}.filter(i => i.trap === 'vergleich').map(i => ({ id:i.id, de:i.de, target:i.target, gap:i.gap, lvl:i.lvl, note:i.note, wrong:i.wrong, alts:i.alts }))`)]));
const find = (l, t) => { const x = items[l].find(i => i.target === t); assert.ok(x, `Satz fehlt: ${t}`); return x; };
const answer = (lang, type, target, input) => run(`(() => { DB = freshDB(); S.lang = '${lang}'; const ex = { type:'${type}', id:${JSON.stringify(find(lang, target).id)} };
  S.run = { kind:'quick', lang:'${lang}', queue:[ex], idx:0, ok:0, bad:0, res:[], missed:[], combo:0, best:0 }; S.view = 'run'; S.run.cur = { input:${JSON.stringify(input)}, state:'answer', result:null, hesitDone:true };
  check(); const F = fixInfo('${lang}', ex, S.run.cur); return { res:S.run.cur.result, rows:F.rows, why:F.why, topic:F.topic }; })()`);

test('Je Sprache 44 Sätze auf drei Stufen; das Thema ist eingetragen, übbar und kann Schwerpunkt werden', () => {
  const by = l => items[l].reduce((n, i) => { n[i.lvl]++; return n; }, { 1:0, 2:0, 3:0 });
  assert.deepEqual([by('sv'), by('es')], [{ 1:10, 2:15, 3:19 }, { 1:10, 2:16, 3:18 }]);
  for (const l of LANGS) {
    assert.ok(run(`(() => { DB = freshDB(); S.lang = '${l}'; return focusCandidates('${l}').includes('vergleich'); })()`), l);
    assert.ok(run(`TAT_Q.${l}.vergleich.length >= 5 && TAT_ADV.${l}.vergleich.length >= 5 && BANK_CATS.${l}.includes('vergleich') && SPOT_CATS.${l}.vergleich().trap === 'vergleich'`), l);
    assert.equal(run(`(() => { DB = freshDB(); S.lang = '${l}'; startRun('trap', { trap:'vergleich' }); return S.run.queue.length; })()`), 10);
    assert.ok(run(`bankSpots('${l}').filter(f => f.trap === 'vergleich').length`) >= 38, `${l}: Fehler finden`);
  }
});
test('Alles Wichtige kommt vor: Formen, Gleichheit, je … desto, immer mehr, zählbar und Menge, Superlativ', () => {
  const has = (l, re) => items[l].some(i => re.test(i.target));
  for (const re of [/ än /, /\blika .* som\b/, /\bju .* desto\b/i, /\ballt \p{L}+are\b/u, /\bfler\b/, /\bmer\b/, /\bfärre\b/, /\bmindre\b/, /\bflest\b/, /\bmest\b/, /äldre/, /sämre/, /bättre/, /yngst/, /störst/, /dubbelt så/, /hälften så/, /så fort som möjligt/, /än någonsin/, /högst/, /minst/, /snarare/, /näst största/]) assert.ok(has('sv', re), `sv ${re}`);
  for (const re of [/más .* que/, /más de/, /de lo que/, /de los que/, /\btan .* como\b/, /\btantos .* como\b/, /\btanto como\b/, /[Cc]uanto más/, /Cuantos más/, /[Cc]ada vez menos/, /mejor/, /peor/, /menor/, /mayor/, /ísimo/, /el doble que/, /lo antes posible/, /que nunca/, /que nadie/, /como mucho/, /inferior a/, /prefieren .* a /, /igual de/, /mismo .* que/, /mucho más/]) assert.ok(has('es', re), `es ${re}`);
});
test('Vorab-Prüfung: natürliche Fassungen gelten, typische Fehler nicht (tests/fixtures/vergleichen.json)', () => {
  let n = 0, m = 0;
  const judge = (it, v) => app.run(`rejudgeEntry(itemById(${JSON.stringify(it.id)}), { t:'f', i:${JSON.stringify(v)} })`);
  for (const l of LANGS) {
    for (const [t, vs] of Object.entries(FIX[l].gilt)) { const it = find(l, t); for (const v of vs) { n++; assert.equal(judge(it, v), 'ok', v); } }
    for (const [t, vs] of Object.entries(FIX[l].falsch)) { const it = find(l, t); for (const v of vs) { m++; assert.equal(judge(it, v), 'bad', v); } }
    assert.equal(Object.keys(FIX[l].falsch).length, items[l].length);
  }
  assert.ok(n >= 195 && m >= 145, `${n} ${m}`);
});
test('Rückmeldung: kleine Wörter mit ihrer Bedeutung im Vergleich, das Thema stimmt', () => {
  const rows = a => a.rows.flat().map(([, w, de]) => `${w}: ${de}`);
  let a = answer('sv', 'free', 'Idag är det varmare än igår.', 'Idag är det varmare som igår');
  assert.deepEqual([rows(a), a.topic], [['som: wie', 'än: als'], 'vergleich']);
  a = answer('sv', 'cloze', 'Vi behöver fler stolar.', 'mer'); assert.deepEqual([rows(a), a.topic], [['mer: bei Mengen', 'fler: was man zählt'], 'vergleich']);
  a = answer('sv', 'free', 'Min bror är äldre än jag.', 'Min bror är gamlare än jag'); assert.equal(a.topic, 'vergleich'); assert.match(rows(a)[0], /^gamlare: falsche Form \(richtig: äldre\)$/);
  a = answer('es', 'free', 'Madrid es más grande que Barcelona.', 'Madrid es más grande como Barcelona'); assert.deepEqual([rows(a), a.topic], [['como: wie', 'que: als'], 'vergleich']);
  a = answer('es', 'cloze', 'En el pueblo viven más de trescientas personas.', 'que'); assert.deepEqual(rows(a), ['que: als', 'de: als, vor Zahlen']);
  a = answer('es', 'free', 'La facturación es muy inferior a la del año pasado.', 'La facturación es muy inferior que la del año pasado'); assert.deepEqual(rows(a), ['que: als, nach ‹más›', 'a: als, nach ‹inferior›']);
  // Außerhalb eines Vergleichs bleibt es bei der üblichen Bedeutung
  assert.equal(run(`comparePair('es', 'como', 'que', { at:1, B:['Dice', 'que', 'viene'] })`), null);
});
test('Umstellen (esReorder): „como este verano“ und „mientras más …“ gehören fest an ihren Platz', () => {
  const r = s => run(`esReorder(${JSON.stringify(s)}, () => false)`);
  assert.deepEqual(r('En veinte años no ha habido tantos incendios forestales como este verano.').filter(x => /como\.$/.test(x)), []);
  assert.deepEqual(r('Mientras más leo, menos entiendo.'), []);
  assert.ok(r('Vamos a Cádiz este verano.').length, 'die Zeitangabe allein wandert weiter');
});
