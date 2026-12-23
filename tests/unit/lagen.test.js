// Behalten nach Lagen, Wörter richtig, Treffer je Stunde (26.12.9, Analyse vom 23.12.)
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp({ voices:true });
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const text = html => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const BANK = app.get('BANK'), T = run('today()'), day = k => run(`addDays(today(), ${k})`);
const WITWE = BANK.es.find(i => i.de === 'Sie wurde mit dreißig Witwe.'), ENV = 'Enviudó a los treinta años.', RIGHT = 'Se quedó viuda a los treinta años.';
const without = (it, alt, fn) => { const a = it.alts, saved = a.slice(); a.splice(0, a.length, ...saved.filter(x => x !== alt)); try { return fn(); } finally { a.splice(0, a.length, ...saved); } };
function answer(it, type, input, k = 0){
  return run(`(() => { const D = Date, t0 = D.now() + ${k} * 86400000; Date = class extends D { constructor(...a){ super(...(a.length ? a : [t0])); } static now(){ return t0; } };
    try { S.run = { kind:'daily', lang:'${it.lang}', queue:[{ type:'${type}', id:'${it.id}' }, { type:'gen', gen:'genus_es' }], idx:0, ok:0, bad:0, res:[], combo:0, best:0 }; S.view = 'run'; prepCur();
      ${input == null ? 'giveUp();' : `S.run.cur.input = ${JSON.stringify(input)}; S.run.cur.state = 'answer'; check();`} next(); return DB.st['${it.id}']; } finally { Date = D; } })()`);
}
const reset = st => run(`(() => { DB = freshDB(); DB.settings.niveau = 'fort'; ${st ? `DB.st['${WITWE.id}'] = ${JSON.stringify(st)};` : ''} return true; })()`);
const FREE = { ok:2, bad:0, alts:[], s:11, d:2.11, ivl:1, last:day(-1), due:T, reps:2, fp:1 };
const log = (k = 0) => run(`dayLog(addDays(today(), ${k}), 'es')`);

test('Lage: erstmals frei, nach einem Fehler, zuletzt gewusst; auch nach „Weiß ich nicht“', () => {
  reset(FREE);
  let st = answer(WITWE, 'free', null);
  assert.deepEqual(log().lg.filter((_, i) => i % 3 !== 2), [1, 0, 0, 0], 'erstmals frei, nicht gewusst');
  assert.equal(log().lg[2], log().revR, 'erwartet steht bei der Lage');
  assert.equal(st.w, 1); assert.equal(st.h, undefined, 'ohne Eingabe kein Verlauf, darum das Feld w');
  run(`DB.st['${WITWE.id}'].due = addDays(today(), 1)`);
  st = answer(WITWE, 'free', RIGHT, 1);
  assert.deepEqual(log(1).lg.filter((_, i) => i % 3 !== 2), [0, 0, 1, 1], 'nach einem Fehler, gewusst');
  assert.equal('w' in st, false);
  run(`DB.st['${WITWE.id}'].due = addDays(today(), 3)`);
  answer(WITWE, 'free', RIGHT, 3);
  assert.deepEqual(log(3).lg, [0, 0, 0, 0, 0, 0], 'zuletzt gewusst: der Rest der Wiederholungen');
  assert.equal(log(3).rev, 1);
  // Ältere Stände ohne w: die letzte Note im Verlauf
  assert.equal(run(`lageOf({ reps:3, h:[{ d:today(), g:1, t:'f' }] }, true)`), 'e');
  assert.equal(run(`lageOf({ reps:2 }, false)`), 'k', 'eine Lücke ist nie erstmals frei');
  assert.equal(run(`lageOf({ reps:1, c:1 }, true)`), 'n', 'oberste Sprosse: nach einer Lücke frei');
});

test('Ein Tag mit Wiederholungen von vor dem Update bekommt keine Lagen', () => {
  reset(FREE);
  run(`DB.log[today()] = { es:{ n:3, rev:2, revOk:1, revR:1700, revF:0, revFOk:0, revFR:0 } }`);
  answer(WITWE, 'free', RIGHT);
  assert.equal(log().rev, 3); assert.equal(log().lg, undefined);
});

test('Gilt eine Antwort nach einem Update doch, wandert auch die nächste Wiederholung in die richtige Lage', () => {
  reset(FREE);
  without(WITWE, ENV, () => answer(WITWE, 'free', ENV));
  run(`DB.st['${WITWE.id}'].due = addDays(today(), 1)`);
  answer(WITWE, 'free', RIGHT, 1);
  assert.deepEqual([log().lg.slice(0, 2), log(1).lg.slice(3, 5)], [[1, 0], [1, 1]]);
  const R0 = log().revR;
  assert.equal(run('rejudgeStored(true)'), 1);
  assert.deepEqual([log().revOk, log().revFOk, log().lg], [1, 1, [1, 1, R0, 0, 0, 0]]);
  assert.deepEqual([log(1).revOk, log(1).lg], [1, [0, 0, 0, 0, 0, 0]], 'nicht mehr nach einem Fehler');
  // Erwartet am zweiten Tag: mit der Stabilität nach einer richtigen Antwort, nicht nach einem Fehler
  assert.equal(log(1).revR, run(`(() => { const c = FSRS.review(${JSON.stringify(FREE)}, 3, today(), true); return Math.round(FSRS.retrievability(c, addDays(today(), 1)) * 1000); })()`));
});

test('Nachtrag: nur, wenn die Kennzahlen des Tages genau stimmen; einmal; Zeilen in sich stimmig', () => {
  const lines = run('NACHTRAG').split('\n'), [h, w] = lines.find(l => l.startsWith('12-20 es')).split(' | '), v = h.split(' ').slice(2).map(Number), f = w.split(' ').map(Number);
  const set = (rev, ok, tf) => run(`(() => { DB = freshDB(); DB.log = { '2026-12-20':{ es:{ n:40, rev:${rev}, revOk:${ok} } } }; DB.tlog = { '2026-12-20':{ es:{ 't:free':${JSON.stringify(tf)} } } }; applyNachtrag(); applyNachtrag(); return [DB.log['2026-12-20'].es, DB.tlog['2026-12-20'].es]; })()`);
  let [L, X] = set(v[0], v[1], f.slice(0, 2));
  assert.deepEqual([L.rev, L.revOk, L.revR, L.revF, L.lg], [v[0], v[2], v[3], v[4], v.slice(7)]);
  assert.deepEqual(X['n:free'], f.slice(10));
  // Eine Zahl anders: nichts davon, auch nicht im Fehlerprotokoll
  for (const a of [[v[0], v[1] - 1, f.slice(0, 2)], [v[0] + 1, v[1], f.slice(0, 2)], [v[0], v[1], [f[0], f[1] + 1]]]) {
    [L, X] = set(...a);
    assert.equal(L.lg, undefined); assert.deepEqual(Object.keys(X), ['t:free']);
  }
  lines.forEach(l => { const [a, b] = l.split(' | '), z = a.split(' ').slice(2).map(Number), y = b.split(' ').map(Number), [rev, , ok, R, F, FOk, FR, n, nOk, nR, e, eOk, eR] = z;
    assert.equal(z.length, 13, l); assert.equal(y.length, 12, l);
    assert.ok(n + e <= rev && nOk + eOk <= ok && ok <= rev && nR + eR <= R && R <= rev * 1000 && F <= rev && FOk <= F && FR <= R && n <= F && nOk <= n && eOk <= e, l);
    assert.ok(ok - nOk - eOk <= rev - n - e, 'gewusste Lage: ' + l);
    assert.equal(y[2] + y[4] + y[6] + y[8], F, 'Satzlängen ergeben die freien Wiederholungen: ' + l); });
});

test('Wörter: falsche je Satz über die längste gemeinsame Wortfolge, Aufgaben nach Satzlänge; „Weiß ich nicht“ nur bei der Länge', () => {
  const words = (inp, good, gave) => run(`(() => { const L = {}; noteWords(L, 'es', { type:'free', id:'${WITWE.id}' }, { input:${JSON.stringify(inp)}, gaveUp:${!!gave} }, ${good}); return L; })()`);
  assert.deepEqual(words(RIGHT, true), { 'l:2':[1, 0], 'n:free':[7, 0] });
  assert.deepEqual(words('Se quedó viuda a los treinta anos', false), { 'l:2':[1, 1], 'n:free':[7, 1] });
  assert.deepEqual(words('', false, true), { 'l:2':[1, 1] });
  assert.deepEqual([3, 5, 6, 7, 8, 9, 10, 20].map(n => run(`lenClass(${n})`)), [1, 1, 2, 2, 3, 3, 4, 4]);
  // Nach 120 Tagen bleiben die Wörter als Wochensumme wie Themen und Übungsarten
  run(`(() => { DB = freshDB(); DB.tlog = { [addDays(today(), -130)]:{ es:{ 'n:free':[90, 4], 'l:1':[5, 1], 't:free':[9, 3] } } }; pruneTlog(); })()`);
  assert.deepEqual(Object.values(run('DB.tweek'))[0].es, { 'n:free':[90, 4], 't:free':[9, 3] });
});

test('Freies Übersetzen: Anteil richtiger Wörter in der Zeile, aufgeklappt nach Satzlänge', () => {
  run(`(() => { DB = freshDB(); DB.st = {}; DB.tlog = { [today()]:{ sv:{ 't:free':[60, 20], 't:gap':[60, 9], 't:tiles':[50, 4], 'n:free':[400, 22], 'l:1':[20, 3], 'l:2':[15, 5], 'l:4':[25, 12] } } }; S.errTab = null; S.etOpen = 'free'; })()`);
  const h = text(run(`errorWaysHtml('sv')`));
  assert.match(h, /Freies Übersetzen \d+[\u00a0 ]% 95[\u00a0 ]% der Wörter richtig/);
  assert.match(h, /Falsch nach Satzlänge bis 5 Wörter 3 von 20 6 bis 7 Wörter 5 von 15 ab 10 Wörter 12 von 25/);
  run(`DB.tlog[today()].sv['n:free'] = [60, 3]`);
  assert.doesNotMatch(text(run(`errorWaysHtml('sv')`)), /der Wörter richtig/, 'unter 100 Wörtern keine Quote');
  run(`S.etOpen = null`);
});

test('Treffer je Stunde: gewusste Lage und übrige getrennt, neben den Aufgaben je Stunde', () => {
  reset(FREE); answer(WITWE, 'free', RIGHT);
  const d = run('DB.tlog[today()]'), h = Object.keys(d.hr);
  assert.equal(h.length, 1); assert.deepEqual(d.hr[h[0]], [0, 0, 1, 1]); assert.equal(typeof d.h[h[0]], 'number');
});

test('Behalten: Zahl, Säulen und Urteil nur für zuletzt gewusste Sätze; die beiden anderen Lagen als Zeilen', () => {
  // 30 Tage mit je 20: 5 erstmals frei (3 gewusst), 5 nach einem Fehler (3), 10 zuletzt gewusst (9)
  run(`(() => { DB = freshDB(); DB.st = {}; S.rtWeek = null; S.view = 'progress'; S.ptab = 'sv'; S.lang = 'sv'; for (let k = 0; k < 30; k++) DB.log[addDays(today(), -k)] = { sv:{ n:30, rev:20, revOk:15, revR:17500, revF:12, revFOk:8, revFR:10800, lg:[5, 3, 4600, 5, 3, 4000] } }; })()`);
  let h = text(run('viewProgress()'));
  assert.match(h, /Behalten, letzte 30 Tage 90[\u00a0 ]% im Plan, Ziel 90[\u00a0 ]% Von 300 Sätzen, die beim letzten Mal saßen, saßen 270 wieder\./);
  assert.match(h, /Letzte 30 Tage Lage fällig gewusst erwartet Zuletzt gewusst 300 90 % 89 % Nach einem Fehler 150 60 % 80 % Erstmals frei 150 60 % 92 % Zusammen 600 75 % 88 %/);
  assert.doesNotMatch(h, /davon gefestigt \d/);
  run(`Object.assign(DB.log[today()].sv, { revM:4, revMOk:3, revMR:3600 })`);
  assert.match(text(run('viewProgress()')), /Zuletzt gewusst 300 90 % 89 % davon gefestigt 4 75 % 90 % Nach einem Fehler/);
  run(`S.ptab = 'all'; BANK.sv.slice(0, 5).forEach(i => { DB.st[i.id] = { ok:1, bad:0, alts:[], s:2, d:5, ivl:2, last:today(), due:addDays(today(), 2), reps:1 }; })`);
  assert.match(text(run('viewProgress()')), /Behalten 90[\u00a0 ]%/, 'dieselbe Zahl in der Kachel');
  // Ältere Tage ohne Lagen: ab dem ersten Tag mit ihnen, sobald zehn gewusste zusammenkommen
  run(`S.ptab = 'sv'; for (let k = 3; k < 30; k++) delete DB.log[addDays(today(), -k)].sv.lg;`);
  h = text(run('viewProgress()'));
  assert.match(h, new RegExp(`Von 30 Sätzen, die beim letzten Mal saßen, saßen 27 wieder\\..*Seit ${run('fmtDM(addDays(today(), -2))')} Lage fällig`));
  // Ein Tag mittendrin ohne Lagen (Update bei offenem Tagwerk) zählt nicht mit und steht dabei; die Ansicht bleibt
  run(`for (let k = 0; k < 30; k++) DB.log[addDays(today(), -k)].sv.lg = [5, 3, 4600, 5, 3, 4000]; delete DB.log[addDays(today(), -1)].sv.lg; delete DB.log[today()].sv.revM;`);
  h = text(run('viewProgress()'));
  assert.match(h, new RegExp(`Von 290 Sätzen, die beim letzten Mal saßen, saßen 261 wieder\\..*Letzte 30 Tage, ohne ${run('fmtDM(addDays(today(), -1))')} Lage fällig gewusst erwartet Zuletzt gewusst 290`));
  assert.match(text(run(`termSheetHtml({ type:'term', k:'erstmalsfrei', lang:'sv' })`)), /noch nicht gekonnt, nicht vergessen/);
});

test('Lagen im Archiv: Reihen werden je Monat summiert', () => {
  run(`(() => { DB = freshDB(); for (let k = 0; k <= 401; k++) DB.log[addDays(today(), -k)] = { sv:{ n:20, rev:10, revOk:8, lg:[1, 0, 900, 2, 1, 1600] } }; pruneLog(); })()`);
  const M = run('DB.logArch.m'), sums = Object.values(M).map(m => m.sv), n = sums.reduce((a, s) => a + s.rev / 10, 0);
  assert.equal(n, 2); assert.deepEqual(sums.map(s => s.lg).reduce((a, b) => a.map((v, i) => v + b[i])), [2, 0, 1800, 4, 2, 3200]);
});

test('Vorschau: rechnet erstmals frei und nach einem Fehler mit deiner Quote statt mit der des Plans', () => {
  run(`(() => { DB = freshDB(); for (let k = 1; k <= 10; k++) DB.log[addDays(today(), -k)] = { sv:{ n:20, rev:10, revOk:6, lg:[3, 1, 2700, 1, 1, 800] } }; })()`);
  assert.deepEqual(run(`planLage('sv')`), { n:1 / 3, e:null, k:null }, 'unter 20 Antworten der Plan');
  const wait = lg => run(`(() => { DB = freshDB(); BANK.sv.slice(0, 120).forEach((i, k) => { DB.st[i.id] = { ok:2, bad:0, alts:[], s:14, d:2.1, ivl:1, last:addDays(today(), -1), due:addDays(today(), k % 5), reps:2, fp:1 }; });
    for (let k = 1; k <= 10; k++) DB.log[addDays(today(), -k)] = { sv:{ n:20, rev:10, revOk:5, lg:${JSON.stringify(lg)} } }; delete planMemo.sv; return reviewPlan('sv', today(), 10).reduce((a, x) => a + x.wait, 0); })()`);
  assert.ok(wait([5, 1, 4500, 5, 2, 4000]) > wait([0, 0, 0, 0, 0, 0]) * 1.2, 'mehr Fehler, mehr Rückstand');
});
