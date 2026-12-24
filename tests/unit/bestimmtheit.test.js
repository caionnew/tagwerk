// Schwedisch „Adjektivendungen & bestimmte Form“ (seit 26.12.14 mit Sätzen): bis dahin nur Wortgruppen aus dem Generator,
// bei der höchsten Fehlerquote aller schwedischen Themen (Backup vom 23.12.: 9 von 44 Aufgaben falsch). Was allgemein für die
// Satzbank gilt (Lücke, Erklärung, Wörterbuch, typische Fehler, Kombinationen), prüfen die Tests dazu; hier, was dieses Thema ausmacht.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const FIX = require('../fixtures/bestimmtheit.json');
const items = run(`BANK.sv.filter(i => i.trap === 'species').map(i => ({ id:i.id, de:i.de, target:i.target, gap:i.gap, hint:i.hint, lvl:i.lvl, note:i.note, wrong:i.wrong, gapAlts:i.gapAlts }))`);
const find = start => { const x = items.filter(i => i.target.startsWith(start)); assert.equal(x.length, 1, `ein Satz beginnt mit „${start}“`); return x[0]; };
const judge = (it, v) => app.run(`rejudgeEntry(itemById(${JSON.stringify(it.id)}), { t:'f', i:${JSON.stringify(v)} })`);

test('Das Thema hat Sätze auf drei Stufen und behält seinen Generator', () => {
  const n = { 1:0, 2:0, 3:0 }; items.forEach(i => { n[i.lvl]++; });
  assert.deepEqual(n, { 1:12, 2:16, 3:25 });
  assert.deepEqual(run(`(() => { const t = trapMeta('sv', 'species'); return [t.kind, t.gen, GENS.np.trap]; })()`), ['form', 'np', 'species']);
  // Der Schwerpunkt der Woche und die gemessene Stufe zählen nur Themen mit Sätzen: jetzt gehört es dazu
  assert.ok(run(`(() => { DB = freshDB(); S.lang = 'sv'; return focusCandidates('sv').includes('species'); })()`));
});

test('Lücke: das geprüfte Wort, als Hinweis höchstens die Grundform, nie die Lösung selbst', () => {
  for (const i of items) {
    assert.ok(i.gap && i.target.toLowerCase().includes(i.gap.toLowerCase()), i.target);
    const fills = [i.gap].concat(i.gapAlts || []).map(x => x.toLowerCase()), hint = i.hint.replace(/[()]/g, '').toLowerCase();
    assert.ok(!hint || !fills.includes(hint), `Hinweis verrät die Lösung: ${i.target}`);
    assert.ok(i.note.length <= 175, `${i.note.length} Zeichen: ${i.note}`);
  }
  // Wo die Lösung die Grundform selbst ist (nästa vecka), steht kein Hinweis
  assert.equal(find('Nästa vecka').hint, '');
});

test('Thema üben: Sätze und drei Aufgaben aus dem Generator; Fehler finden mischt echte Sätze dazu', () => {
  const q = run(`(() => { DB = freshDB(); S.lang = 'sv'; startRun('trap', { trap:'species' }); return S.run.queue.map(x => x.type + (x.gen ? ':' + x.gen : '')); })()`);
  assert.equal(q.length, 10);
  assert.equal(q.filter(x => x === 'gen:np').length, 3);
  assert.equal(q.filter(x => x === 'cloze' || x === 'free' || x === 'tiles').length, 7);
  const spots = run(`bankSpots('sv').filter(f => f.trap === 'species').length`);
  assert.ok(spots >= 50, `${spots} Aufgaben „Fehler finden“ aus den Sätzen`);
  const kinds = run(`(() => { let a = 7; const orig = Math.random; Math.random = () => (a = (a * 1664525 + 1013904223) % 4294967296) / 4294967296;
    try { const n = { bank:0, gen:0 }; for (let k = 0; k < 400; k++) { const d = SPOT_CATS.sv.species(); n[/^Där är /.test(d.full || d.answers[0]) ? 'gen' : 'bank']++; } return n; } finally { Math.random = orig; } })()`);
  assert.ok(kinds.bank > 120 && kinds.gen > 120, JSON.stringify(kinds));
});

test('Vorab-Prüfung: natürliche Fassungen gelten, typische Fehler nicht (tests/fixtures/bestimmtheit.json)', () => {
  let n = 0, m = 0;
  for (const [start, vs] of Object.entries(FIX.gilt)) { const it = find(start); for (const v of vs) { n++; assert.equal(judge(it, v), 'ok', v); } }
  for (const [start, vs] of Object.entries(FIX.falsch)) { const it = find(start); for (const v of vs) { m++; assert.equal(judge(it, v), 'bad', v); } }
  assert.ok(n >= 140 && m >= 150, `${n} ${m}`);
  // Jeder Satz hat beides
  assert.equal(Object.keys(FIX.falsch).length, items.length);
});

test('Ein Stand von vorher (Thema nur mit Generator geübt) lädt; neue Sätze kommen ins Tagwerk, das Thema zählt weiter', () => {
  const before = { v:3, settings:{ lang:'sv', niveau:'fort' }, st:{}, log:{}, done:{}, gen:{ np:{ ok:23, bad:8, recent:[1, 1, 0, 1, 1, 1, 0, 1] } },
    tlog:{ [run('addDays(today(), -4)')]:{ sv:{ 'p:species':[6, 2], 't:gen':[6, 2], 'x:gen|species':[6, 2] } } }, tblk:{ sv:{ species:{ b:[], cn:31, cb:8 } } }, stairBase:{ sv:2, es:2 },
    run:{ date:run('today()'), lang:'sv', queue:[{ type:'gen', gen:'np' }, { type:'gen', gen:'np', data:{ prompt:'das große Haus', answers:['det stora huset'], full:'det stora huset', note:'', label:'Übersetze' } }], idx:0, ok:0, bad:0, res:[], secs:0 } };
  const out = run(`(() => { applyBackup(parseBackup(${JSON.stringify(JSON.stringify(before))})); S.lang = 'sv';
    const fresh = pickNew('sv', 400).filter(i => i.trap === 'species').length, row = topicRows('sv').find(r => r.id === 'species');
    return { fresh, gen:!!row.gen, np:DB.gen.np.ok, queue:DB.run.queue.length, tblk:DB.tblk.sv.species.cn }; })()`);
  assert.equal(out.fresh, 53, 'alle Sätze des Themas sind neu und wählbar');
  assert.equal(out.gen, false, 'in der Themenliste jetzt ein Thema mit Sätzen');
  assert.deepEqual([out.np, out.queue, out.tblk], [23, 2, 31], 'Generatorstand, offenes Tagwerk und Themenzähler bleiben');
});
