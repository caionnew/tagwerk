// Erste freie Übersetzung am nächsten Tag (seit 24.132.0): Nach der zweiten richtigen Lücke kommt ein Satz morgen frei, nicht nach
// dem FSRS-Abstand aus den Lücken (rund zwei Wochen). Der erste freie Versuch wird je Monat und Abstand gezählt (DB.ff).
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp({ voices:true });
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const item = (lang, de) => app.get('BANK')[lang].find(i => i.de === de);
const WITWE = item('es', 'Sie wurde mit dreißig Witwe.');
const T = run('today()'), MONTH = T.slice(0, 7), ago = k => run(`addDays(today(), ${-k})`);
// Eine Aufgabe im Tagwerk beantworten und mit „Weiter“ abschließen; danach der Lernstand des Satzes
const answer = (it, type, input) => run(`(() => { const ex = { type:${JSON.stringify(type)}, id:${JSON.stringify(it.id)} };
  S.run = { kind:'daily', lang:${JSON.stringify(it.lang)}, queue:[ex, { type:'gen', gen:'genus_es' }], idx:0, ok:0, bad:0, res:[], combo:0, best:0 }; S.view = 'run';
  prepCur(); S.run.cur.input = ${JSON.stringify(input)}; S.run.cur.state = 'answer'; check(); const result = S.run.cur.result; next();
  return { result, st:DB.st[${JSON.stringify(it.id)}] || null, ff:DB.ff || null, stage:stage(itemById(${JSON.stringify(it.id)})) }; })()`);
const fresh = st => run(`(() => { DB = freshDB(); ${st ? `DB.st[${JSON.stringify(WITWE.id)}] = ${JSON.stringify(st)};` : ''} return true; })()`);

test('Nach der zweiten richtigen Lücke kommt der Satz morgen frei, nicht nach dem FSRS-Abstand', () => {
  fresh(null);
  const a = answer(WITWE, 'cloze', 'Se quedó');
  assert.equal(a.result, 'ok');
  assert.equal(a.stage, 'cloze', 'nach einer richtigen Lücke noch Lücke');
  assert.ok(a.st.ivl >= 2, 'erste Lücke: Abstand aus FSRS');
  // Zwei Tage später die zweite Lücke
  run(`DB.st[${JSON.stringify(WITWE.id)}].last = addDays(today(), -2); DB.st[${JSON.stringify(WITWE.id)}].due = today();`);
  const b = answer(WITWE, 'cloze', 'Se quedó');
  assert.equal(b.result, 'ok');
  assert.equal(b.st.reps, 2);
  assert.equal(b.stage, 'free');
  assert.equal(b.st.ivl, 1);
  assert.equal(b.st.due, run('addDays(today(), 1)'));
  assert.equal(b.st.fp, 1, 'als erster freier Versuch vorgemerkt');
  // Ohne die Regel hätte FSRS deutlich länger gewartet: Stabilität nach zwei richtigen Lücken über eine Woche
  assert.ok(b.st.s > 7, `s = ${b.st.s}`);
  assert.equal(b.ff, null, 'Lücken zählen nicht als freier Versuch');
});

test('Eine falsche zweite Lücke macht den Satz nicht frei', () => {
  fresh({ ok:1, bad:0, alts:[], s:2.3065, d:2.118, ivl:2, last:ago(2), due:T, reps:1 });
  const a = answer(WITWE, 'cloze', 'Se puso');
  assert.equal(a.result, 'bad');
  assert.equal(a.st.reps, 1);
  assert.equal(a.stage, 'cloze');
  assert.equal(a.st.fp, undefined);
});

test('Erster freier Versuch: gezählt je Monat und Abstand, einmal; die Markierung verschwindet', () => {
  fresh({ ok:2, bad:0, alts:[], s:11, d:2.11, ivl:1, last:ago(1), due:T, reps:2, fp:1 });
  const a = answer(WITWE, 'free', 'Se quedó viuda a los treinta años.');
  assert.equal(a.result, 'ok');
  assert.deepEqual(a.ff, { es:{ [MONTH]:{ 1:[1, 0] } } });
  assert.equal(a.st.fp, undefined);
  // Der nächste freie Versuch zählt nicht mehr
  run(`DB.st[${JSON.stringify(WITWE.id)}].due = today();`);
  const b = answer(WITWE, 'free', 'Se quedó viuda a los treinta años.');
  assert.deepEqual(b.ff, { es:{ [MONTH]:{ 1:[1, 0] } } });
});

test('Erster freier Versuch falsch: als Fehler gezählt, der zweite Versuch derselben Runde nicht', () => {
  fresh({ ok:2, bad:0, alts:[], s:11, d:2.11, ivl:1, last:ago(1), due:T, reps:2, fp:1 });
  const a = answer(WITWE, 'free', 'Se volvió viuda a los treinta años.');
  assert.equal(a.result, 'bad');
  assert.deepEqual(a.ff, { es:{ [MONTH]:{ 1:[1, 1] } } });
  assert.equal(a.st.fp, undefined, 'der nächste freie Versuch ist nicht mehr der erste');
  // Der zweite Versuch in derselben Runde (hinten angehängt) zählt nicht
  const q = run(`S.run.queue.map(x => !!x.requeue)`), i = q.indexOf(true);
  assert.ok(i > 0, 'zweiter Versuch angehängt');
  const ff = run(`(() => { S.run.idx = ${i}; prepCur(); S.run.cur.input = S.run.cur.input || 'Se quedó viuda a los treinta años.'; S.run.cur.state = 'answer'; check(); next(); return DB.ff; })()`);
  assert.deepEqual(ff, { es:{ [MONTH]:{ 1:[1, 1] } } });
});

test('Ältere Stände: zwei richtige Lücken ohne Fehler zählen als erster freier Versuch (nach altem Abstand), unklare nicht', () => {
  // Zweite Lücke vor 24.132.0, Abstand von FSRS: 13 Tage
  fresh({ ok:2, bad:0, alts:[], s:11, d:2.11, ivl:13, last:ago(13), due:T, reps:2 });
  assert.deepEqual(answer(WITWE, 'free', 'Se quedó viuda a los treinta años.').ff, { es:{ [MONTH]:{ '7+':[1, 0] } } });
  // Mit einem Fehler vorher ist unklar, ob es schon einen freien Versuch gab: nicht gezählt
  fresh({ ok:2, bad:1, alts:[], s:3, d:7.4, ivl:3, last:ago(3), due:T, reps:2, lapses:1 });
  assert.equal(answer(WITWE, 'free', 'Se quedó viuda a los treinta años.').ff, null);
  // Schon frei richtig (reps 3): nicht der erste
  fresh({ ok:3, bad:0, alts:[], s:40, d:2.1, ivl:40, last:ago(40), due:T, reps:3 });
  assert.equal(answer(WITWE, 'free', 'Se quedó viuda a los treinta años.').ff, null);
});

test('Vorschau der Wiederholungen rechnet mit der Regel: der Satz nach der zweiten Lücke ist morgen wieder da', () => {
  // Ein Satz mit einer richtigen Lücke, heute fällig: heute Lücke, morgen frei (vorher erst nach rund elf Tagen)
  fresh({ ok:1, bad:0, alts:[], s:2.3065, d:2.118, ivl:2, last:ago(2), due:T, reps:1 });
  // Alle übrigen Sätze warten: Sonst spielt die Vorschau neue Sätze durch, und ein heute falsch beantworteter wäre morgen
  // wieder da. Im Mittel der Läufe liegt morgen dann um 1,5, und der Startwert (je Datum) entschied über 1 oder 2.
  run(`DB.settings.size = 'kurz'; BANK.es.forEach(i => { if (!DB.st[i.id]) DB.st[i.id] = { rest:today() }; }); planMemo.es = null;`);
  const P = run(`reviewPlan('es', today(), 4)`);
  assert.ok(P.every(p => p.fresh === 0), 'keine neuen Sätze in der Vorschau');
  assert.equal(P[0].n, 1);
  assert.equal(P[1].n, 1, 'morgen die erste freie Übersetzung');
});

test('Backup: die Zählung kommt mit, ältere Stände ohne sie laden', () => {
  fresh(null);
  run(`DB.ff = { es:{ '2026-12':{ 1:[3, 1] } }, sv:{ '2026-12':{ '7+':[2, 1] } } }`);
  const back = run('parseBackup(backupText())');
  run('applyBackup(' + JSON.stringify(back) + ')');
  assert.deepEqual(run('DB.ff'), { es:{ '2026-12':{ 1:[3, 1] } }, sv:{ '2026-12':{ '7+':[2, 1] } } });
  // Ältere Stände ohne ff laden
  const old = JSON.parse(JSON.stringify(back)); delete old.ff;
  run('applyBackup(' + JSON.stringify(old) + ')');
  assert.equal(run('DB.ff'), undefined);
});
