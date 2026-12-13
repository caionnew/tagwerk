// Tagwerk (24.54.0): Zeitschätzung aus dem eigenen Tempo, Themen gemischt statt in Blöcken, vorgelesen wird die angezeigte
// Lösung, Verbformen als ganze Sätze. Ohne Zufallsabhängigkeit: Geprüft werden Eigenschaften, die bei jedem Zufall gelten,
// oder der Zufall wird für den Test festgelegt.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
// Mit Stimmen, damit der Vorlese-Knopf im Rückmeldefeld erscheint
const app = loadApp({ voices:true });
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const T = run('today()'), ds = k => run(`addDays(today(), ${-k})`);
const blank = extra => Object.assign({ v:3, settings:{ size:'normal', lang:'es', niveau:'fort', langMode:'es' }, used:{}, st:{}, own:{ sv:[], es:[] }, tat:{ sv:[], es:[] }, log:{}, done:{}, gen:{}, run:null, focus:{} }, extra || {});
const setup = d => { app.setDB(d); run('buildBank(); S.lang = "es"; S.run = null; S.dailyRun = null;'); };

/* ---------- Zeitschätzung ---------- */
// Ein Tagwerk wie im Alltag: 14 Übersetzungen, 12 Lücken, 6 Grammatik-Aufgaben
const Q = JSON.stringify([...Array(14)].map(() => ({ type:'free' })).concat([...Array(12)].map(() => ({ type:'cloze' })), [...Array(6)].map(() => ({ type:'gen' }))));
const histLog = (n, secs, days) => Object.fromEntries([...Array(days)].map((_, k) => [ds(k + 1), { es:{ n, secs } }]));
test('Zeitschätzung ohne Daten: Richtwerte je Übungsart', () => {
  setup(blank());
  assert.equal(run(`minutes(${Q}, 'es')`), Math.round((14 * 45 + 12 * 25 + 6 * 20) * 1.1 / 60));
});
test('Zeitschätzung aus den letzten Übungstagen: 9 s je Aufgabe ergeben etwa 5 statt 19 Minuten', () => {
  setup(blank({ log:histLog(36, 330, 10) }));
  assert.equal(run(`minutes(${Q}, 'es')`), 5);
  // Lesen ohne Aufgaben, wenige Aufgaben und die andere Sprache zählen nicht; unter drei Tagen gelten die Richtwerte
  setup(blank({ log:Object.assign(histLog(36, 330, 2), { [ds(5)]:{ es:{ secs:900 } }, [ds(6)]:{ es:{ n:4, secs:400 } }, [ds(7)]:{ sv:{ n:30, secs:300 } } }) }));
  assert.equal(run(`minutes(${Q}, 'es')`), 19);
  // Heute zählt noch nicht (das Tagwerk läuft vielleicht gerade)
  setup(blank({ log:Object.assign(histLog(36, 330, 2), { [T]:{ es:{ n:36, secs:330 } } }) }));
  assert.equal(run(`minutes(${Q}, 'es')`), 19);
});
test('Eigenes Tempo je Übungsart: gemessene Werte zählen, fehlende Arten im selben Verhältnis', () => {
  setup(blank());
  run(`for (let i = 0; i < 12; i++) { notePace('es', 'gen', 6); notePace('es', 'cloze', 8); }`);
  // free ohne eigene Werte: 45 s × (6/20 + 8/25)/2 ≈ 14 s
  assert.equal(run(`minutes(${Q}, 'es')`), Math.round((14 * 45 * 0.31 + 12 * 8 + 6 * 6) * 1.1 / 60));
  assert.equal(run('minutes([{ type:"gen" }], "sv")'), 1, 'Schwedisch hat eigene Werte (hier keine)');
  // Pausen über zwei Minuten und 0 s zählen nicht; es bleiben die letzten 20
  run(`notePace('es', 'gen', 120); notePace('es', 'gen', 0); notePace('es', 'nix', 9); for (let i = 0; i < 25; i++) notePace('es', 'tiles', 10 + i);`);
  assert.equal(run('DB.pace.es.gen.length'), 12);
  assert.deepEqual(run('DB.pace.es.tiles'), [...Array(20)].map((_, i) => 15 + i));
  assert.equal(run('DB.pace.es.nix'), undefined);
});
test('Zeitschätzung übersteht kaputte Tempo-Daten', () => {
  setup(blank({ pace:{ es:{ gen:'x', cloze:[null, 'a', 5, 500], free:{} }, sv:7 } }));
  assert.equal(typeof run(`minutes(${Q}, 'es')`), 'number');
  run(`notePace('sv', 'gen', 9); notePace('es', 'gen', 9)`);
  assert.deepEqual(run('DB.pace.sv'), { gen:[9] });
  assert.deepEqual(run('DB.pace.es.gen'), [9]);
});
test('Tempo wird beim Weiter gemessen: erste Versuche ja, zweite Versuche nicht', () => {
  setup(blank());
  const data = { prompt:'Ayer él ___ ayuda.', answers:['pidió', 'él pidió'], gap:true, full:'Ayer él pidió ayuda.', label:'', hint:'', note:'' };
  run(`S.run = { kind:'form', lang:'es', queue:[{ type:'gen', gen:'conj', data:${JSON.stringify(data)} }, { type:'gen', gen:'conj', data:${JSON.stringify(data)}, requeue:true }], idx:0, ok:0, bad:0, res:[], missed:[], secs:0 };`);
  run(`S.run.cur = { state:'answer', input:'pidió' }; check(); S.run.shownAt = Date.now() - 7000; next();`);
  assert.deepEqual(run('DB.pace.es.gen'), [7]);
  run(`S.run.cur = { state:'answer', input:'pidió' }; check(); S.run.shownAt = Date.now() - 4000; next();`);
  assert.deepEqual(run('DB.pace.es.gen'), [7], 'zweiter Versuch zählt nicht');
});
test('Backup: das Tempo kommt mit zurück, die Schätzung bleibt gleich; alte Backups ohne Tempo laufen', () => {
  setup(blank({ log:histLog(36, 330, 10) }));
  run(`for (let i = 0; i < 12; i++) { notePace('es', 'free', 15); notePace('es', 'gen', 6); }`);
  const before = run(`minutes(${Q}, 'es')`), text = app.run('backupText()');
  run('DB = freshDB(); S.run = null; S.dailyRun = null;');
  assert.notEqual(run(`minutes(${Q}, 'es')`), before);
  run(`applyBackup(parseBackup(${JSON.stringify(text)}))`);
  assert.deepEqual(run('DB.pace'), JSON.parse(text).pace);
  assert.equal(run(`minutes(${Q}, 'es')`), before);
  // Vor 24.54.0: kein DB.pace. Schätzung aus dem Verlauf, danach wird gemessen
  run(`applyBackup(parseBackup(${JSON.stringify(JSON.stringify(blank({ log:histLog(36, 330, 10) })))}))`);
  assert.equal(run('DB.pace'), undefined);
  assert.equal(run(`minutes(${Q}, 'es')`), 5);
  run(`notePace('es', 'gen', 6)`);
  assert.deepEqual(run('DB.pace'), { es:{ gen:[6] } });
});

/* ---------- Reihenfolge und Themenmix ---------- */
const BANK = app.get('BANK');
// 16 fällige Sätze eines Themas (Konditional, im Schwedischen Tempus), 10 aus anderen Themen, weitere gefestigt.
// Die Regeln gelten für beide Sprachen; die Tests laufen darum für beide. Die übrigen 80 Sätze reihum aus den anderen Themen,
// damit sich die 10 Fälligen über die Themen verteilen, egal wie viele Sätze ein Thema in der Satzbank hat.
const BIG = { es:'condicional', sv:'tempus' };
function mixDB(condDue, lang = 'es'){
  const d = blank({ settings:{ size:'normal', lang, niveau:'fort', langMode:lang } }), big = BIG[lang];
  BANK[lang].filter(i => i.trap === big).slice(0, 16).forEach(i => { d.st[i.id] = { s:3, d:5, ivl:3, last:ds(3), due:condDue, reps:2, ok:2, bad:0, alts:[] }; });
  const by = {}; BANK[lang].filter(i => i.trap !== big).forEach(i => (by[i.trap] = by[i.trap] || []).push(i));
  const rr = []; for (let r = 0; rr.length < 80 && Object.values(by).some(l => l[r]); r++) Object.values(by).forEach(l => { if (l[r] && rr.length < 80) rr.push(l[r]); });
  // Heute fällig: je ein Satz aus zehn verschiedenen Themen. Bis 24.123 jeder achte der Reihe; mit 16 Themen fielen die dann
  // auf nur zwei Themen, und die Obergrenze je Thema griff.
  const dueIds = new Set(Object.values(by).slice(0, 10).map(l => l[0].id));
  rr.forEach(i => { d.st[i.id] = { s:10, d:5, ivl:10, last:ds(10), due:dueIds.has(i.id) ? T : ds(-5), reps:3, ok:3, bad:0, alts:[] }; });
  return d;
}
const setupL = (d, lang) => { app.setDB(d); run(`buildBank(); S.lang = "${lang}"; S.run = null; S.dailyRun = null;`); };
const plan = (lang = 'es') => run(`(() => { const p = dailyPlan('${lang}'); return { due:p.due, fresh:p.fresh, q:p.queue.map(ex => ({ k:taskTopic(ex), rev:!!(ex.id && stOf(ex.id)), id:ex.id || null, gen:ex.gen || null })) }; })()`);
for (const lang of ['es', 'sv']) test(`Tagwerk (${lang}): höchstens 5 Wiederholungen und 2 neue Sätze je Thema, Einstieg mit einer Wiederholung`, () => {
  setupL(mixDB(T, lang), lang);
  for (let k = 0; k < 150; k++) {
    const p = plan(lang), n = {}, nNew = {};
    p.q.forEach(x => { if (x.rev) n[x.k] = (n[x.k] || 0) + 1; else if (x.id) nNew[x.k] = (nNew[x.k] || 0) + 1; });
    assert.equal(n[BIG[lang]], 5, JSON.stringify(n));
    assert.ok(Object.values(n).every(v => v <= 5));
    assert.ok(p.q[0].rev, 'zuerst eine Wiederholung');
    // 11 Wiederholungen warten: nur noch der eine neue Satz, der immer bleibt (je 2 wartende einer weniger, seit 24.135.0 mindestens einer)
    assert.equal(p.due, 15); assert.equal(p.fresh, 1);
  }
  // Ohne Rückstand: sechs neue, höchstens zwei je Thema
  setupL(mixDB(ds(-3), lang), lang);
  for (let k = 0; k < 150; k++) {
    const p = plan(lang), nNew = {};
    p.q.forEach(x => { if (!x.rev && x.id) nNew[x.k] = (nNew[x.k] || 0) + 1; });
    assert.equal(p.fresh, 6);
    assert.ok(Object.values(nNew).every(v => v <= 2), 'höchstens zwei neue Sätze je Thema: ' + JSON.stringify(nNew));
  }
});
test('Neue Sätze nach dem Rückstand: je zwei Wiederholungen, die nicht ins Tagwerk passen, ein neuer weniger, mindestens einer', () => {
  const withWait = w => { const d = mixDB(T); Object.keys(d.st).filter(id => BANK.es.find(i => i.id === id).trap === BIG.es).slice(5 + w).forEach(id => { d.st[id].due = ds(-3); }); return d; };
  // Bis 24.134 bei 11 wartenden keiner mehr: Dann stand die Leiter je Thema still (sie misst am ersten Kontakt)
  for (const [w, n] of [[0, 6], [1, 5], [3, 4], [4, 4], [10, 1], [11, 1]]) {
    setup(withWait(w));
    assert.equal(run(`dueItems('es').length - pickDue('es', 20).length`), w);
    assert.equal(plan().fresh, n, `${w} wartend`);
  }
  // Ohne Rückstand bei Kurz 3, bei Lang 10
  setup(mixDB(ds(-3))); run(`DB.settings.size = 'kurz'`);
  assert.equal(run(`dueItems('es').length - pickDue('es', 10).length`), 0); assert.equal(plan().fresh, 3);
  run(`DB.settings.size = 'lang'`); assert.equal(plan().fresh, 10);
  // Bremst der Rückstand, steht auf „Heute“ kein Hinweis auf fehlende Sätze (bis 24.126.0: „… sobald du online bist“)
  const note = /sobald du online bist|Alle Sätze sind eingeführt/;
  for (const refill of [true, false]) { setup(withWait(11)); run(`DB.settings.refill = ${refill}`); assert.doesNotMatch(run('viewHome()'), note); }
  // Erst wenn kein Satz mehr offen ist: mit Nachschub der Hinweis auf online, ohne „Alle Sätze sind eingeführt“
  setup(mixDB(ds(-3))); run(`BANK.es.forEach(i => { if (!DB.st[i.id]) DB.st[i.id] = { due:addDays(today(), 30), last:today(), s:30, d:5, reps:1, lapses:0 }; })`);
  assert.equal(plan().fresh, 0);
  run('DB.settings.refill = true'); assert.match(run('viewHome()'), /Gerade keine neuen Sätze, neue kommen, sobald du online bist\./);
  run('DB.settings.refill = false'); assert.match(run('viewHome()'), /Alle Sätze sind eingeführt\./);
  // „Neue Sätze extra“ bleibt, wie gewählt
  setup(withWait(11)); run(`startRun('extraNew', { n:5 })`);
  assert.equal(run('S.run.queue.length'), 5);
  run('S.run = null');
});
// Zufall von außen festlegen: feste Zahl (Math.random = () => x) oder feste Folge (LCG), danach wieder der echte
const withRandom = (rnd, code) => run(`(() => { const orig = Math.random; Math.random = ${rnd}; try { return ${code}; } finally { Math.random = orig; } })()`);
const LCG = '(() => { let s = 12345; return () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648; })()';
test('Reihenfolge: dasselbe Thema direkt danach nur mit halbem Gewicht, aber nie ausgeschlossen (wie die Fehlerarten bei „Fehler finden“)', () => {
  setup(blank());
  const cond = BANK.es.filter(i => i.trap === 'condicional').slice(0, 2).map(i => i.id), other = BANK.es.find(i => i.trap === 'pasado').id;
  run(`DB.st[${JSON.stringify(cond[0])}] = { s:3, d:5, ivl:3, last:'${ds(3)}', due:'${T}', reps:2, ok:2, bad:0, alts:[] }`);
  const tasks = JSON.stringify([{ type:'free', id:cond[0] }, { type:'cloze', id:cond[1] }, { type:'cloze', id:other }]);
  const order = x => withRandom(`() => ${x}`, `spreadTopics(${tasks}).map(ex => ex.id)`);
  // Nach der Wiederholung (Konditional) stehen Konditional (Gewicht ½) und Indefinido (Gewicht 1) zur Wahl: ½ von 1,5 = ein Drittel
  assert.deepEqual(order(0.33), [cond[0], cond[1], other], 'gleiches Thema bleibt möglich');
  assert.deepEqual(order(0.34), [cond[0], other, cond[1]]);
  assert.equal(app.get('REPEAT_DAMP'), 0.5);
});
for (const lang of ['es', 'sv']) test(`Reihenfolge über viele Tagwerke (${lang}): deutlich weniger direkte Wiederholungen als reiner Zufall, aber nicht keine`, () => {
  // Ohne Rückstand (nur 5 des großen Themas fällig), damit sechs neue Sätze dabei sind wie vor 24.110.0: Mit 11 wartenden kamen
  // keine neuen, das Tagwerk war kürzer und das Verhältnis hing am Tag (Grammatik-Aufgabe des Tages); am 29.11. lag es bei 0,77
  const d = mixDB(T, lang); Object.keys(d.st).filter(id => BANK[lang].find(i => i.id === id).trap === BIG[lang]).slice(5).forEach(id => { d.st[id].due = ds(-3); });
  setupL(d, lang);
  assert.equal(run(`dailyPlan('${lang}').fresh`), 6);
  const res = withRandom(LCG, `(() => { let adj = 0, exp = 0; const N = 400; for (let k = 0; k < N; k++) {
    const keys = dailyPlan('${lang}').queue.map(taskTopic), c = {};
    keys.forEach((x, i) => { c[x] = (c[x] || 0) + 1; if (i && x === keys[i - 1]) adj++; });
    exp += Object.values(c).reduce((a, n) => a + n * (n - 1), 0) / keys.length;
  } return { adj:adj / N, exp:exp / N }; })()`);
  // Reiner Zufall ergäbe im Mittel Σ n·(n−1)/Länge direkte Wiederholungen je Tagwerk (hier gut 2); mit halbem Gewicht gut die Hälfte
  assert.ok(res.adj > 0.3 * res.exp && res.adj < 0.75 * res.exp, JSON.stringify(res));
});
test('Zurückgestellte Wiederholungen bleiben fällig; zwei Tage überfällig kommen sie auch über die Grenze, solange Platz ist', () => {
  setup(mixDB(T));
  assert.equal(run('dueItems("es").length'), 26, 'nichts verschwindet, die übrigen elf kommen morgen zuerst');
  setup(mixDB(ds(2)));
  const p = plan(), cond = p.q.filter(x => x.rev && x.k === 'condicional').length;
  assert.equal(p.due, 20); assert.equal(cond, 10, 'fünf über die Grenze, bis die 20 Plätze voll sind');
  // Wenige fällige: alle kommen
  const d = mixDB(ds(-3)); Object.keys(d.st).filter(id => BANK.es.find(i => i.id === id).trap === 'condicional').slice(0, 4).forEach(id => { d.st[id].due = T; });
  setup(d);
  assert.equal(plan().q.filter(x => x.rev && x.k === 'condicional').length, 4);
});
/* ---------- Vorlesen = angezeigte Lösung ---------- */
app.run('speak = (t) => { globalThis.__said.push(t); }');
app.run('globalThis.__said = []');
const lastSaid = () => { const a = app.run('globalThis.__said'); return a[a.length - 1]; };
function answer(lang, ex, input){
  run(`(() => { DB.settings.autoplay = true; S.run = { kind:'form', lang:'${lang}', queue:[${JSON.stringify(ex)}], idx:0, ok:0, bad:0, res:[], missed:[], secs:0 }; S.run.cur = { state:'answer', input:${JSON.stringify(input)} }; check(); })()`);
  return { c:run('S.run.cur'), fb:app.run('feedbackHtml(S.run, S.run.queue[0], S.run.cur)') };
}
const btnText = fb => [...fb.matchAll(/data-a="speak" data-lang="\w+" data-text="([^"]*)"/g)].map(m => m[1]);
test('Lücke fast richtig (Akzent fehlt): vorgelesen wird der ganze Satz, nicht nur die Lücke', () => {
  setup(blank());
  const ex = { type:'gen', gen:'conj', data:{ prompt:'Ayer él ___ ayuda.', answers:['pidió', 'él pidió'], gap:true, full:'Ayer él pidió ayuda.', label:'', hint:'', note:'' } };
  for (const input of ['pidio', 'él pidio']) {
    const { c, fb } = answer('es', ex, input);
    assert.equal(c.result, 'near', input);
    assert.equal(lastSaid(), 'Ayer él pidió ayuda.', input);
    assert.deepEqual(btnText(fb), ['Ayer él pidió ayuda.']);
  }
  answer('es', ex, 'pedía');
  assert.equal(lastSaid(), 'Ayer él pidió ayuda.', 'falsch: ebenfalls der ganze Satz');
});
test('Zahl oder Uhrzeit in Worten: Lösung als ganzer Satz mit dem Gesuchten fett, Knopf und Automatik lesen denselben Satz', () => {
  setup(blank());
  const ex = { type:'gen', gen:'time_sv', data:{ kind:'time', mode:'write', num:75, cur:'kronor', answers:['sjuttiofem', 'sjuttio fem', 'sjuttiofem kronor'], full:'Det kostar sjuttiofem kronor.', note:'', label:'', trap:'zahl' } };
  const { fb } = answer('sv', ex, 'sjutiofem');
  assert.match(fb, /75 kr = Det kostar <b>sjuttiofem<\/b> kronor\./);
  assert.deepEqual(btnText(fb), ['Det kostar sjuttiofem kronor.'], 'vorher las der Knopf nichts vor');
  assert.equal(lastSaid(), 'Det kostar sjuttiofem kronor.');
  const clock = { type:'gen', gen:'time_es', data:{ kind:'time', mode:'read', say:'Son las tres y media.', clock:'3:30', h:3, m:30, answers:['3:30'], full:'Son las tres y media.', note:'', label:'', trap:'zeit' } };
  const r = answer('es', clock, '3.30');
  assert.match(r.fb, /Son las tres y media = 3:30/);
  assert.equal(lastSaid(), 'Son las tres y media.');
});
test('Satzbank: Steht deine nächstliegende Fassung da, wird sie vorgelesen; sonst der Satz (mit Aufnahme, wenn es eine gibt)', () => {
  setup(blank());
  // Ein Satz, dessen Alternative mit einem fehlenden Akzent deiner Antwort am nächsten liegt
  const typoOf = a => a.replace(/[áéíóú]/, ch => ch.normalize('NFD')[0]);
  const item = BANK.es.find(i => (i.alts || []).some(a => /[áéíóú]/.test(a) && a !== i.target && run(`closest(${JSON.stringify(typoOf(a))}, answersFor({ type:'free', id:${JSON.stringify(i.id)} }), 'es')`) === a));
  const alt = item.alts.find(a => /[áéíóú]/.test(a)), typo = typoOf(alt);
  run(`DB.st[${JSON.stringify(item.id)}] = { s:5, d:5, ivl:5, last:'${ds(5)}', due:'${T}', reps:3, ok:3, bad:0, alts:[] }`);
  const r = answer('es', { type:'free', id:item.id }, typo);
  assert.equal(r.c.result, 'near');
  assert.equal(lastSaid(), alt);
  assert.deepEqual(btnText(r.fb), [alt]);
  answer('es', { type:'free', id:item.id }, item.target);
  assert.equal(lastSaid(), item.target);
});

/* ---------- Verbformen als ganze Sätze ---------- */
test('Verbformen: jede Verbform steht in einem ganzen Satz mit Ergänzung, groß geschrieben, mit Punkt, jedes Wort nachschlagbar', () => {
  const sents = run(`(() => { const out = []; Object.keys(IRR_ES).concat(REG_ES.map(r => r[0])).forEach(inf => TENSES_ES.forEach(t => PERS.forEach(p => {
    const c = conjComp(inf, p[1], t.id); out.push({ inf, t:t.id, c:c || '', s:(t.frame(p[0]) + ' ' + c + '.').replace('___', conjugate(inf, t.id, p[1])) }); }))); return out; })()`);
  assert.equal(sents.length, (Object.keys(app.get('IRR_ES')).length + app.get('REG_ES').length) * 4 * 8);
  for (const x of sents) {
    assert.ok(x.c, `${x.inf}: keine Ergänzung`);
    assert.match(x.s, /^[A-Z][^_]+ \S+\.$/, x.s);
  }
  const lookupWord = app.get('lookupWord'), tokens = app.get('tokens');
  const miss = new Set(); sents.forEach(x => tokens(x.s).forEach(w => { if (/[a-zá-ú]/i.test(w) && !lookupWord('es', w)) miss.add(w); }));
  assert.deepEqual([...miss], []);
  assert.equal(sents.find(x => x.inf === 'ser' && x.t === 'indef' && x.s.startsWith('Ayer ellas')).s, 'Ayer ellas fueron puntuales.');
  assert.equal(sents.find(x => x.inf === 'estar' && x.t === 'indef' && x.s.startsWith('Ayer ellas')).s, 'Ayer ellas estuvieron en casa.');
  assert.equal(sents.find(x => x.inf === 'pedir' && x.t === 'subj' && x.s.includes(' él ')).s, 'Es importante que él pida ayuda.');
});
test('Verbformen: Der Generator baut ganze Sätze, vivir nie mit „ayer“; ser oder estar am Satzanfang groß', () => {
  for (let k = 0; k < 400; k++) {
    const d = run('GENS.conj.make()');
    assert.match(d.full, /^[A-Z].+\.$/, d.full);
    assert.equal(d.full, d.prompt.replace('___', d.answers[0]));
    assert.ok(!/^Ayer \S+ viv/.test(d.full), d.full);
    const s = run('GENS.serestar.make()');
    assert.match(s.full, /^[A-ZÁÉÍÓÚ¿¡]/, s.full);
  }
});
/* ---------- Vorschau der nächsten Tagwerke (24.109.0) ---------- */
// Erwartungswert über viele Läufe: Tag für Tag die Auswahl des Tagwerks; was nicht drankommt, wartet. Wer drankommt, kommt
// nach FSRS wieder (vergessen meist am nächsten Tag), neue Sätze kommen nach ein bis zwei Tagen zum ersten Mal wieder.
const fresh = () => run('planMemo.es = null; planMemo.sv = null');
test('Vorschau: erster Tag genau wie das Tagwerk, danach mit Wiederkehrern; fester Zufall, also bei jedem Aufruf gleich', () => {
  setup(mixDB(T)); fresh();
  const P = run(`reviewPlan('es', today(), 7)`);
  assert.deepEqual([P[0].n, P[0].wait], [15, 11], '16 eines Themas: 5 kommen, 11 warten');
  assert.equal(P[0].n, run(`pickDue('es', size().maxRev).length`));
  // Morgen: die 11 wartenden und die heute vergessenen; nie mehr als die Obergrenze
  assert.ok(P[1].n + P[1].wait >= 11 && P.every(p => p.n <= 20 && p.max === 20), JSON.stringify(P));
  // Mindestens alles, was schon geplant ist: jeder in der Woche fällige Satz kommt dran oder wartet am Ende noch (± Rundung)
  const due = run(`BANK.es.filter(i => { const s = stOf(i.id); return s && s.due <= addDays(today(), 6); }).length`);
  assert.ok(P.reduce((a, p) => a + p.n, 0) + P[6].wait >= due - 4, JSON.stringify(P));
  fresh();
  assert.deepEqual(run(`reviewPlan('es', today(), 7)`), P, 'gleich beim zweiten Mal');
  run(`DB.settings.size = 'kurz'`); fresh();
  assert.ok(run(`reviewPlan('es', today(), 7)`).every(p => p.n <= 10 && p.max === 10));
});
test('Vorschau: neue Sätze kommen wieder, auch wenn heute nichts fällig ist; falsch beim ersten Mal schon morgen', () => {
  setup(blank()); fresh();
  const P = run(`reviewPlan('es', today(), 7)`), mu = run(`topicModel('es').mu`);
  assert.equal(P[0].n + P[0].wait, 0, 'heute keine Wiederholung');
  // Morgen die beim ersten Mal falschen (Anteil: dein Schnitt) von sechs neuen; übermorgen die richtigen und mehr
  assert.ok(Math.abs(P[1].n - 6 * mu) <= 1, `${P[1].n} vs ${6 * mu}`);
  assert.ok(P[2].n >= 5 && P.slice(1).every(p => p.n > 0), JSON.stringify(P));
  // Alle Sätze gesehen und nichts fällig: nichts kommt
  const d = blank(); BANK.es.forEach(i => { d.st[i.id] = { s:60, d:5, ivl:60, last:ds(10), due:ds(-50), reps:4, ok:4, bad:0, alts:[] }; });
  setup(d); fresh();
  assert.ok(run(`reviewPlan('es', today(), 7)`).every(p => !p.n && !p.wait));
});
// 24.127.0: eine Säulenreihe, links die letzten sieben Tage aus dem Tageslog, rechts die Vorschau; neue Sätze in beiden Hälften.
// 24.128.0: Gestalt wie die Lernminuten, voll = ein volles Tagwerk, Wartende nicht in der Säule, Obergrenze als Linie über alle Säulen.
test('Wiederholungen und neue Sätze: links geübt (wiederholt, vergessen, neu), rechts geplant (wiederholt, neu); Skala, Obergrenze, Rückstand, Tageskarte', () => {
  setup(mixDB(T)); fresh();
  const y = ds(1), y2 = ds(2);
  run(`DB.log['${y}'] = { es:{ n:30, ok:24, fresh:4, rev:18, revOk:15 } }; DB.log['${y2}'] = { es:{ n:6, ok:6, fresh:2, rev:0, revOk:0 } }; S.fcDay = null`);
  let fc = run(`forecast('es')`);
  assert.equal(fc[0].label, 'heute'); assert.equal(fc[1].label, 'morgen');
  assert.deepEqual(fc.map(f => [f.n, f.wait, f.fresh]), run(`reviewPlan('es', today(), 7).map(p => [p.n, p.wait, p.fresh])`));
  const past = run(`pastDays('es', today())`);
  assert.deepEqual(past.map(p => p.ds), [7, 6, 5, 4, 3, 2, 1].map(ds));
  assert.deepEqual(past[6], { ds:y, past:true, rev:18, bad:3, fresh:4 });
  let h = run(`forecastHtml(forecast('es'), pastDays('es', today()))`);
  // 14 Säulen, die Trennlinie vor der ersten geplanten (heute, noch nicht geübt)
  assert.equal((h.match(/data-a="fcpick"/g) || []).length, 14);
  assert.match(h, new RegExp(`class="mc now f0" data-a="fcpick" data-k="${T}"`));
  // Skala: voll ist ein volles Tagwerk (20 + 6 bei „Normal“), sonst der höchste Tag; Wartende zählen nicht
  const full = Math.max(26, ...fc.map(f => f.n + f.fresh), 22), px = v => Math.max(3, v / full * 96).toFixed(1);
  // Gestern: oben neu, dann vergessen, unten gewusst (das oberste Segment ist gerundet); die Zahl zählt wiederholt und neu
  assert.ok(h.includes(`aria-label="Gestern: 18 Wiederholungen, davon 3 vergessen; 4 neue Sätze"><span class="mcv">22</span><span class="mcb"><i class="k-new" style="height:${px(4)}px"></i><i class="k-bad" style="height:${px(3)}px"></i><i class="k-rev" style="height:${px(15)}px"></i></span>`), h);
  assert.match(h, /aria-label="[^"]*: 2 neue Sätze"/, 'nur neue: keine „0 Wiederholungen“');
  assert.match(h, /aria-label="[^"]*: nicht geübt"/);
  // Heute genau (ohne „etwa“): 15 kommen, 11 warten, dazu der eine neue Satz, der seit 24.135.0 immer bleibt; in der Säule die 16
  assert.ok(h.includes(`aria-label="Heute: 15 Wiederholungen, 11 warten; 1 neuer Satz"><span class="mcv">16</span><span class="mcb"><i class="k-new" style="height:${px(1)}px"></i><i class="k-rev" style="height:${px(15)}px"></i></span>`), (h.match(/aria-label="Heute[^"]*"[^]{0,300}/) || [])[0]);
  assert.doesNotMatch(h, /mccap|k-wait|class="mcx"|height:[\d.]+%/);
  assert.ok(fc.slice(1).every(f => !f.n || h.includes(`aria-label="${run(`fcDayText(${JSON.stringify(f)}, false)`)}"`)));
  // Obergrenze als Linie über alle Säulen (wie der Schnitt bei den Lernminuten), wenn ein Tag sie erreicht
  if (fc.some(f => f.n >= 20)) assert.ok(h.includes(`<span class="mavg" style="top:${(17 + (1 - 20 / full) * 96).toFixed(1)}px" aria-hidden="true"></span>`));
  // Legende nennt, was vorkommt; der Rückstand steht als Zeile darunter
  assert.match(h, /<i class="sq k-rev"><\/i>wiederholt<\/span><span><i class="sq k-bad"><\/i>davon vergessen<\/span>/);
  assert.match(h, /<i class="mavgk"><\/i><span class="kt"><button type="button" class="term" data-a="term" data-k="obergrenze">Obergrenze<\/button> 20 Wiederholungen<\/span><\/span>/);
  assert.match(h, /<p class="legend">Fällig, aber noch nicht dran: heute 11 Sätze, (am \S+ etwa \d+, )?am \S+ (noch etwa \d+|etwa \d+|keine mehr)\.<\/p>/, h);
  // Antippen zeigt den Tag als Karte wie bei den Lernminuten, ein zweiter Tipp schließt
  run(`S.fcDay = '${y}'`);
  h = run(`forecastHtml(forecast('es'), pastDays('es', today()))`);
  assert.match(h, /<div class="dcard" aria-live="polite"><p class="dc-h">Gestern<\/p><p class="dc-s">[^<]+ · geübt<\/p><table class="dt">/);
  assert.match(h, /<th scope="col">wiederholt<\/th><th scope="col">davon vergessen<\/th><th scope="col">neu<\/th><\/tr><\/thead><tbody><tr><th scope="row">Sätze<\/th><td>18<\/td><td>3<\/td><td>4<\/td>/);
  assert.match(h, new RegExp(`class="mc sel" data-a="fcpick" data-k="${y}" aria-pressed="true"`));
  run(`S.fcDay = '${ds(-2)}'`);
  assert.match(run(`forecastHtml(forecast('es'), pastDays('es', today()))`), /<p class="dc-h">\S+<\/p><p class="dc-s">\d+\. \S+ · geplant, geschätzt<\/p>.*<th scope="col">wiederholt<\/th><th scope="col">neu<\/th><th scope="col">warten<\/th>/);
  run(`S.fcDay = null`);
  // Heute erledigt: geplant ab morgen, heute gehört zu den geübten
  run(`DB.doneLang = { [today()]: { es:true } }`); fresh();
  fc = run(`forecast('es')`);
  assert.equal(fc[0].label, 'morgen'); assert.equal(fc[0].ds, run(`addDays(today(), 1)`));
  assert.equal(run(`pastDays('es', forecast('es')[0].ds)`)[6].ds, T);
  // Rückstand: der Tag mit den meisten Wartenden steht dabei, wenn er zwischen dem ersten und dem letzten liegt
  const wf = (w, last) => [0, 1, 2, 3, 4, 5, 6].map(i => ({ ds: run(`addDays(today(), ${i})`), n: 20, fresh: 0, wait: w[i], max: 20, label: '' }));
  const fcw = w => run(`forecastHtml(${JSON.stringify(wf(w))}, [])`).match(/<p class="legend">Fällig[^<]*<\/p>/)[0];
  const wd = i => run(`WDAYS_FULL[dateOf(addDays(today(), ${i})).getDay()]`);
  assert.equal(fcw([0, 0, 80, 70, 53, 40, 35]), `<p class="legend">Fällig, aber noch nicht dran: heute keine Sätze, am ${wd(2)} etwa 80, am ${wd(6)} noch etwa 35.</p>`);
  assert.equal(fcw([1, 3, 5, 7, 9, 11, 13]), `<p class="legend">Fällig, aber noch nicht dran: heute 1 Satz, am ${wd(6)} etwa 13.</p>`);
  assert.equal(fcw([5, 2, 0, 0, 0, 0, 0]), `<p class="legend">Fällig, aber noch nicht dran: heute 5 Sätze, am ${wd(6)} keine mehr.</p>`);
  // Nichts wartet und keiner erreicht die Obergrenze: weder Linie noch Rückstand
  const d = mixDB(ds(-3));
  Object.keys(d.st).slice(0, 4).forEach(id => { d.st[id].due = T; });
  Object.keys(d.st).slice(4).forEach(id => { d.st[id].due = ds(-30); });
  setup(d); fresh();
  h = run(`forecastHtml(forecast('es'), pastDays('es', today()))`);
  assert.doesNotMatch(h, /mavg|Obergrenze/);
  assert.match(h, /aria-label="Heute: 4 Wiederholungen(; \d+ neue Sätze?)?"/);
  // Nichts geübt und nichts fällig: ein Satz statt Säulen
  const e = blank(); BANK.es.forEach(i => { e.st[i.id] = { s:60, d:5, ivl:60, last:ds(10), due:ds(-50), reps:4, ok:4, bad:0, alts:[] }; });
  setup(e); fresh();
  assert.equal(run(`forecastHtml(forecast('es'), pastDays('es', today()))`), '<div class="chart"><p class="stat">In den nächsten sieben Tagen ist nichts fällig.</p></div>');
});
// 24.128.0: Behalten je Woche wie die Lernminuten, ab 0 % (bis dahin ab 50 %: 73 sah aus wie die Hälfte von 99). Seit 24.141.0 ab der
// ersten Woche mit Wiederholungen (davor blass wie bei den Lernminuten), antippbar, „erwartet“ als Strich, über acht Wochen zum Wischen
test('Behalten je Woche: Säulen ab 0 %, Wert darüber, grün ab 80, gelb darunter, Ziel 90 als Linie, zu wenig Daten „–“, davor blass', () => {
  const d = blank(), mo = run('mondayOf(today())');
  // vier Wochen: 99 %, 88 %, 73 %, die älteste mit nur 5 Wiederholungen
  [[0, 100, 99], [-7, 50, 44], [-14, 30, 22], [-21, 5, 5]].forEach(([off, rev, ok]) => { d.log[run(`addDays('${mo}', ${off})`)] = { es:{ rev, revOk:ok } }; });
  setup(d);
  const W = run(`retWeeks('es')`), h = run(`retChart(retWeeks('es'), null)`);
  assert.equal(W.length, 8); assert.equal(W.filter(w => w.pre).length, 4, 'vor der ersten Woche mit Wiederholungen');
  assert.equal((h.match(/class="mc pre"/g) || []).length, 4);
  assert.match(h, /<span class="mcv">99<\/span><span class="mcb"><i class="k-ok" style="height:95\.0px"><\/i><\/span>/);
  assert.match(h, /<span class="mcv">88<\/span><span class="mcb"><i class="k-ok" style="height:84\.5px"><\/i><\/span>/);
  assert.match(h, /<span class="mcv">73<\/span><span class="mcb"><i class="k-low" style="height:70\.4px"><\/i><\/span>/);
  assert.equal((h.match(/<span class="mcv">–<\/span><span class="mcb"><\/span>/g) || []).length, 1, 'die Woche mit 5');
  assert.ok(h.includes('<span class="mavg" style="top:26.6px" aria-hidden="true"></span>'));
  assert.equal((h.match(/data-a="rtpick"/g) || []).length, 4, 'jede Woche mit Wiederholungen antippbar');
  assert.doesNotMatch(h, /rtscroll|class="rexp"/, 'acht Wochen passen, ohne Felder kein „erwartet“');
  // Mit den Feldern seit 24.141.0: Strich bei der Erwartung; über acht Wochen zum Wischen, achteinhalb Säulen breit im Bild
  d.log[mo].es = Object.assign(d.log[mo].es, { revR:85000, revF:0, revFOk:0, revFR:0 });
  for (let k = 5; k <= 11; k++) d.log[run(`addDays('${mo}', ${-7 * k})`)] = { es:{ rev:20, revOk:18 } };
  setup(d);
  const h2 = run(`retChart(retWeeks('es'), null)`);
  assert.match(h2, /<b class="rexp" style="bottom:81\.6px"><\/b>/, 'erwartet 85 %');
  assert.match(h2, /^<div class="rtscroll" id="rtscroll"><div class="mchart rtchart" role="group" aria-label="Behalten je Woche" style="width:141\.18%">/, '12 Wochen');
});
test('Tagwerk erledigt: „Morgen kommen …“ nennt, was das Tagwerk morgen bringt, nicht alles, was fällig ist', () => {
  setup(mixDB(ds(-1)));
  // Morgen dran wären 26: 16 eines Themas, morgen fällig, und 10 von heute übrig. Das Tagwerk bringt davon 15 (5 + 10).
  const tom = () => run(`(() => { S.run = { kind:'daily', lang:'es', queue:[], idx:0, ok:5, bad:0, res:Array.from({ length:5 }, () => ({ good:true })), combo:0, best:0, stamped:true };
    S.view = 'runDone'; return viewRunDone().replace(/<[^>]+>/g, ' ').replace(/\\s+/g, ' '); })()`).match(/Morgen (kommt|kommen) [^.]*\./);
  assert.equal(tom()[0], 'Morgen kommen 15 Sätze zur Wiederholung.');
  assert.equal(run(`BANK.es.filter(i => { const s = stOf(i.id); return s && s.due <= addDays(today(), 1); }).length`), 26);
});
// 24.128.0: Der Begriff „Obergrenze“ erklärt, warum Sätze warten; seine Zahlen müssen zu SIZES, pickFrom und newToday passen.
test('Begriff Obergrenze: Zahlen wie in SIZES, je Thema ein Viertel (mindestens 3), je zwei wartende ein neuer Satz weniger', () => {
  const [txt, ex] = run(`TERMS.find(t => t.k === 'obergrenze').app`), S = run('SIZES');
  assert.ok(txt.includes(`Kurz ${S.kurz.maxRev}, Normal ${S.normal.maxRev}, Lang ${S.lang.maxRev}.`), txt);
  // je Thema ein Viertel, mindestens 3: aus 12 fälligen Sätzen eines Themas nimmt Normal 5, Kurz 3
  const pick = (max, n) => run(`pickFrom(Array.from({ length:${n} }, (_, i) => ({ k:'a', i })), ${max}, x => x.k, () => 0).length`);
  assert.equal(pick(20, 12), 5); assert.equal(pick(10, 12), 3); assert.equal(pick(35, 12), 9);
  // zwei Tage überfällig kommen trotzdem dran
  assert.equal(run(`pickFrom(Array.from({ length:12 }, () => ({ k:'a' })), 20, x => x.k, () => 2).length`), 12);
  // Beispiel: 10 warten, statt 6 neuer Sätze einer; 1 wartet: einer weniger (aufgerundet)
  assert.match(ex, /20 kommen dran, 10 warten, und statt 6 neuer Sätze kommt einer\./);
  assert.equal(run('newToday(6, 10)'), 1); assert.equal(run('newToday(6, 1)'), 5);
  // in der Legende antippbar und in der Liste der App-Begriffe
  assert.match(run(`(S.ref = 'terms', viewRef())`).split('Begriffe der App')[1], /data-k="obergrenze"/);
});
