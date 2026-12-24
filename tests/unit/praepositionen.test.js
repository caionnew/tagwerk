// „Verben mit Präposition“ in beiden Sprachen (seit 26.12.17 mit Sätzen): bis dahin nur Auswahlaufgaben aus 57 und 58 festen
// Sätzen. Was allgemein für die Satzbank gilt (Lücke, Erklärung, Wörterbuch, typische Fehler, Kombinationen), prüfen die Tests dazu;
// hier, was dieses Thema ausmacht.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const FIX = require('../fixtures/praepositionen.json');
const LANGS = ['sv', 'es'];
const items = Object.fromEntries(LANGS.map(l => [l, run(`BANK.${l}.filter(i => i.trap === 'prep').map(i => ({ id:i.id, de:i.de, target:i.target, gap:i.gap, hint:i.hint, lvl:i.lvl, note:i.note, wrong:i.wrong, gapAlts:i.gapAlts }))`)]));
const PREP = { sv:'på av för om till med i från åt över efter mot vid emot inför'.split(' '), es:'a de en con por para sobre al del'.split(' ') };
const find = (l, target) => { const x = items[l].find(i => i.target === target); assert.ok(x, `Satz fehlt: ${target}`); return x; };
// Eine Antwort durch die ganze Prüfung: Ergebnis und was die Rückmeldung sagt
const answer = (lang, type, target, input) => run(`(() => { DB = freshDB(); S.lang = '${lang}'; const ex = { type:'${type}', id:${JSON.stringify(find(lang, target).id)} };
  S.run = { kind:'quick', lang:'${lang}', queue:[ex], idx:0, ok:0, bad:0, res:[], missed:[], combo:0, best:0 }; S.view = 'run'; S.run.cur = { input:${JSON.stringify(input)}, state:'answer', result:null, hesitDone:true };
  check(); const F = fixInfo('${lang}', ex, S.run.cur); return { res:S.run.cur.result, rows:F.rows, why:F.why, topic:F.topic }; })()`);

test('Je Sprache 50 Sätze auf drei Stufen; das Thema behält seinen Generator und kann Schwerpunkt werden', () => {
  const by = l => items[l].reduce((n, i) => { n[i.lvl]++; return n; }, { 1:0, 2:0, 3:0 });
  assert.deepEqual([by('sv'), by('es')], [{ 1:12, 2:14, 3:24 }, { 1:11, 2:14, 3:25 }]);
  for (const l of LANGS) {
    assert.deepEqual(run(`(() => { const t = trapMeta('${l}', 'prep'); return [t.kind, t.gen, GENS['prep_${l}'].trap]; })()`), ['form', `prep_${l}`, 'prep']);
    assert.ok(run(`(() => { DB = freshDB(); S.lang = '${l}'; return focusCandidates('${l}').includes('prep'); })()`), l);
  }
});

test('Lücke: genau eine Präposition, einmal im Satz, ohne Hinweis; keine Präposition beherrscht das Thema', () => {
  for (const l of LANGS) {
    const n = {};
    for (const i of items[l]) {
      const g = i.gap.toLowerCase(), words = i.target.toLowerCase().split(/[^\p{L}]+/u);
      assert.ok(PREP[l].includes(g), `${i.gap}: ${i.target}`);
      assert.equal(words.filter(w => w === g).length, 1, `„${g}“ steht mehrmals: ${i.target}`);
      assert.equal(i.hint, '', i.target);
      assert.ok(i.note.length <= 175, `${i.note.length} Zeichen: ${i.note}`);
      n[g] = (n[g] || 0) + 1;
    }
    // Wer immer dieselbe Präposition einsetzt, soll damit nicht weit kommen
    assert.ok(Math.max(...Object.values(n)) <= items[l].length * 0.4, JSON.stringify(n));
    assert.ok(Object.keys(n).length >= (l === 'sv' ? 12 : 5), JSON.stringify(n));
  }
});

test('Eine andere Präposition in der Lücke ist falsch, nie „fast richtig“; zwei gelten nur, wo die Erklärung beide nennt', () => {
  for (const l of LANGS) {
    const r = run(`(() => { const out = []; for (const i of BANK.${l}.filter(x => x.trap === 'prep')) { const cz = clozeOf({ type:'cloze', id:i.id }), ok = cz.ok.map(x => x.toLowerCase());
      for (const p of ${JSON.stringify(PREP[l])}) { if (ok.includes(p)) continue; const j = judgeX(p, cz.ok, '${l}', judgeOpts({ type:'cloze', id:i.id })); if (j && j.res !== 'bad') out.push([i.target, p, j.res]); } } return out; })()`);
    assert.deepEqual(r, []);
    for (const i of items[l].filter(x => (x.gapAlts || []).length > 1)) for (const g of i.gapAlts.filter(x => PREP[l].includes(x.toLowerCase()))) assert.match(i.note, new RegExp(`(^|[^\\p{L}])${g.replace(/^(a|de)l$/, '$1')}([^\\p{L}]|$)`, 'u'), `${g} fehlt in: ${i.note}`);
  }
});

test('Thema üben: sieben Sätze und drei Auswahlaufgaben; Fehler finden mischt echte Sätze dazu', () => {
  for (const l of LANGS) {
    const q = run(`(() => { DB = freshDB(); S.lang = '${l}'; startRun('trap', { trap:'prep' }); return S.run.queue.map(x => x.type + (x.gen ? ':' + x.gen : '')); })()`);
    assert.equal(q.length, 10);
    assert.equal(q.filter(x => x === `gen:prep_${l}`).length, 3);
    assert.equal(q.filter(x => x === 'cloze' || x === 'free').length, 7);
    const spots = run(`bankSpots('${l}').filter(f => f.trap === 'prep').length`);
    assert.ok(spots >= 45, `${l}: ${spots} Aufgaben „Fehler finden“ aus den Sätzen`);
    const kinds = run(`(() => { let a = 7; const orig = Math.random; Math.random = () => (a = (a * 1664525 + 1013904223) % 4294967296) / 4294967296; const bank = new Set(BANK.${l}.filter(i => i.trap === 'prep').flatMap(i => [i.target].concat(i.alts || [])));
      try { const n = { bank:0, gen:0 }; for (let k = 0; k < 400; k++) { const d = SPOT_CATS.${l}.prep(); n[bank.has(d.full || d.answers[0]) ? 'bank' : 'gen']++; } return n; } finally { Math.random = orig; } })()`);
    assert.ok(kinds.bank > 120 && kinds.gen > 120, JSON.stringify(kinds));
  }
});

test('Vorab-Prüfung: natürliche Fassungen gelten, typische Fehler nicht (tests/fixtures/praepositionen.json)', () => {
  let n = 0, m = 0;
  const judge = (it, v) => app.run(`rejudgeEntry(itemById(${JSON.stringify(it.id)}), { t:'f', i:${JSON.stringify(v)} })`);
  for (const l of LANGS) {
    for (const [t, vs] of Object.entries(FIX[l].gilt)) { const it = find(l, t); for (const v of vs) { n++; assert.equal(judge(it, v), 'ok', v); } }
    for (const [t, vs] of Object.entries(FIX[l].falsch)) { const it = find(l, t); for (const v of vs) { m++; assert.equal(judge(it, v), 'bad', v); } }
    // Jeder Satz hat mindestens einen typischen Fehler
    assert.equal(Object.keys(FIX[l].falsch).length, items[l].length);
  }
  assert.ok(n >= 225 && m >= 170, `${n} ${m}`);
});

test('Falsche Präposition neben der Lücke: Die Rückmeldung nennt die feste Verbindung aus dem Wörterbuch', () => {
  const VINO = 'Nadie consiguió convencer a los viticultores de que renunciaran a los pesticidas.', NOVIOS = 'El padrino brindó por los novios y se olvidó del discurso.';
  assert.equal(answer('es', 'free', VINO, VINO.replace('renunciaran a los', 'renunciaran de los')).why, 'verzichten auf = ‹renunciar a›.');
  // Mit se davor zählt das Verb mit se; del und al wie de und a
  assert.equal(answer('es', 'free', NOVIOS, NOVIOS.replace('del discurso', 'al discurso')).why, 'vergessen = ‹olvidarse de›.');
  const KORT = 'Spelet går ut på att bli av med alla kort.';
  assert.equal(answer('sv', 'free', KORT, KORT.replace('av med', 'av från')).why, 'loswerden = ‹bli av med›.');
  // „resistir a = mit se: …“ im Wörterbuch heißt hier resistirse a
  assert.equal(run(`prepPhrase('es', [{ m:'de', w:'a', at:4, B:diffWords('El burro se resistía a cruzar el puente.') }])`), 'sich sträuben zu = resistirse a.');
  // Liegt der Fehler in der Lücke, bleibt es bei der Erklärung des Satzes; kein Verb mit fester Präposition: nichts
  assert.match(answer('sv', 'cloze', 'Får jag be dig om en tjänst?', 'för').why, /^bitten um = ‹be om›\. Die Person steht dazwischen/);
  assert.equal(run(`prepPhrase('sv', [{ m:'i', w:'på', at:2, B:diffWords('Boken ligger på bordet.') }])`), '');
});

test('Ein Stand von vorher (Thema nur mit Generator geübt) lädt; neue Sätze sind wählbar, das Thema zählt weiter', () => {
  const before = { v:3, settings:{ lang:'es', niveau:'fort' }, st:{}, log:{}, done:{}, gen:{ prep_es:{ ok:20, bad:5, recent:[1, 0, 1, 1] } },
    tlog:{ [run('addDays(today(), -4)')]:{ es:{ 'p:prep':[6, 2], 't:gen':[6, 2], 'x:gen|prep':[6, 2] } } }, tblk:{ es:{ prep:{ b:[], cn:33, cb:7 } } }, stairBase:{ sv:2, es:2 },
    run:{ date:run('today()'), lang:'es', queue:[{ type:'gen', gen:'prep_es', data:{ prompt:'Volví ___ casa tarde.', answers:['a'], full:'Volví a casa tarde.', note:'', label:'Welche Präposition?', gap:true, hint:'a / en / de' } }], idx:0, ok:0, bad:0, res:[], secs:0 } };
  const out = run(`(() => { applyBackup(parseBackup(${JSON.stringify(JSON.stringify(before))})); S.lang = 'es';
    return { fresh:pickNew('es', 900).filter(i => i.trap === 'prep').length, gen:!!topicRows('es').find(r => r.id === 'prep').gen, ok:DB.gen.prep_es.ok, queue:DB.run.queue.length, cn:DB.tblk.es.prep.cn }; })()`);
  assert.deepEqual(out, { fresh:50, gen:false, ok:20, queue:1, cn:33 });
});
