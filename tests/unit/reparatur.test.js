// Reparatur nach falscher Wertung (seit 24.134.0): Falsche Antworten der letzten 30 Tage mit Eingabe und die Wertungen danach je
// Satz; nach einem Update gilt eine Eingabe vielleicht, dann rechnet die App den Satz neu. Verlauf und Statistik bleiben.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp({ voices:true });
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const BANK = app.get('BANK');
const WITWE = BANK.es.find(i => i.de === 'Sie wurde mit dreißig Witwe.');
const ENV = 'Enviudó a los treinta años.';
const T = run('today()'), day = k => run(`addDays(today(), ${k})`);
// „Stand vor dem Update“: eine Alternative fehlt (alts ist eine feste Liste; darin ändern, danach zurück)
const without = (it, alt, fn) => { const a = it.alts, saved = a.slice(); a.splice(0, a.length, ...saved.filter(x => x !== alt)); try { return fn(); } finally { a.splice(0, a.length, ...saved); } };
// Eine Aufgabe zu einem Satz an einem Tag beantworten (Datum über einen festen Tag in today())
function answer(it, type, input, k = 0){
  return run(`(() => { const D = Date, t0 = D.now() + ${k} * 86400000; Date = class extends D { constructor(...a){ super(...(a.length ? a : [t0])); } static now(){ return t0; } };
    try { const ex = { type:${JSON.stringify(type)}, id:${JSON.stringify(it.id)} };
      S.run = { kind:'daily', lang:${JSON.stringify(it.lang)}, queue:[ex, { type:'gen', gen:'genus_es' }], idx:0, ok:0, bad:0, res:[], combo:0, best:0 }; S.view = 'run';
      prepCur(); S.run.cur.input = ${JSON.stringify(input)}; S.run.cur.state = 'answer'; check(); const result = S.run.cur.result; next();
      return { result, st:DB.st[${JSON.stringify(it.id)}] }; } finally { Date = D; } })()`);
}
const reset = st => run(`(() => { DB = freshDB(); DB.settings.niveau = 'fort'; ${st ? `DB.st[${JSON.stringify(WITWE.id)}] = ${JSON.stringify(st)};` : ''} return true; })()`);
// Satz, der schon frei kommt: zwei richtige Lücken, erster freier Versuch heute
const FREE = { ok:2, bad:0, alts:[], s:11, d:2.11, ivl:1, last:day(-1), due:T, reps:2 };

test('Eine falsche Antwort wird mit Eingabe und Lernstand davor gespeichert, die folgenden Wertungen dazu', () => {
  reset(FREE);
  const a = without(WITWE, ENV, () => answer(WITWE, 'free', ENV));
  assert.equal(a.result, 'bad');
  assert.deepEqual(a.st.h0, { s:11, d:2.11, last:day(-1), ivl:1, due:T, reps:2, ok:2, bad:0 });
  assert.deepEqual(a.st.h, [{ d:T, g:1, t:'f', i:ENV, l:1 }]);
  // Am nächsten Tag richtig: angehängt, ohne Eingabe
  run(`DB.st['${WITWE.id}'].due = addDays(today(), 1)`);
  const b = answer(WITWE, 'free', 'Se quedó viuda a los treinta años.', 1);
  assert.equal(b.result, 'ok');
  assert.deepEqual(b.st.h, [{ d:T, g:1, t:'f', i:ENV, l:1 }, { d:day(1), g:3, t:'f' }]);
  // Ohne Fehler wird nichts gespeichert
  reset(FREE);
  assert.equal(answer(WITWE, 'free', 'Se quedó viuda a los treinta años.').st.h, undefined);
});

test('Nach dem Update gilt die Antwort: Plan und Zähler am Satz wie bei einer richtigen Antwort, auch beim Behalten; Fehlerprotokoll unverändert', () => {
  reset(FREE);
  without(WITWE, ENV, () => answer(WITWE, 'free', ENV));
  const before = run(`({ st:DB.st['${WITWE.id}'], log:DB.log, tlog:DB.tlog, ff:DB.ff })`);
  assert.ok(before.st.d > 7, 'falsch gewertet: Schwierigkeit hochgesprungen');
  assert.equal(before.st.lapses, 1);
  // Zum Vergleich: dieselbe Antwort, mit der Alternative von Anfang an
  reset(FREE);
  const right = answer(WITWE, 'free', ENV).st, rightLog = run('DB.log');
  // Zurück zum falsch gewerteten Stand, dann das „Update“
  run(`(() => { DB = freshDB(); DB.settings.niveau = 'fort'; Object.assign(DB, ${JSON.stringify({ st:{ [WITWE.id]:before.st }, log:before.log, tlog:before.tlog, ff:before.ff })}); })()`);
  assert.equal(run('rejudgeStored(true)'), 1);
  const st = run(`DB.st['${WITWE.id}']`);
  // Abstand ohne Zufallsstreuung (beim Üben streut FSRS um einen bis zwei Tage)
  assert.equal(st.ivl, run(`FSRS.interval(${st.s})`));
  assert.ok(Math.abs(st.ivl - right.ivl) <= 2, `ivl ${st.ivl} gegen ${right.ivl}`);
  for (const k of ['s', 'd', 'last', 'reps', 'ok', 'bad', 'lapses']) assert.ok(Math.abs((st[k] || 0) - (right[k] || 0)) < 1e-9 || st[k] === right[k], `${k}: ${st[k]} gegen ${right[k]}`);
  assert.equal(st.lapses, 0);
  assert.equal(st.h, undefined, 'kein offener Fehler mehr: Verlauf am Satz entfällt');
  assert.equal(st.h0, undefined);
  // Seit 26.12.9 zählt der Tag sie auch beim Behalten als gewusst; Aufgaben, Zeit, Fehlerprotokoll und Etappen bleiben
  const d = Object.keys(before.log)[0], RET = ['rev', 'revOk', 'revR', 'revF', 'revFOk', 'revFR', 'lg'], part = (L, on) => Object.fromEntries(Object.entries(L[d].es).filter(([k]) => RET.includes(k) === on && k !== 'secs'));
  assert.deepEqual(part(run('DB.log'), true), part(rightLog, true));
  assert.deepEqual(part(run('DB.log'), false), part(before.log, false));
  assert.deepEqual(run('DB.tlog'), before.tlog);
  assert.deepEqual(run('DB.ff'), before.ff);
  assert.deepEqual(run('DB.rj'), { es:{ [T.slice(0, 7)]:1 } });
  // Ein zweites Mal ändert nichts
  assert.equal(run('rejudgeStored(true)'), 0);
});

test('Kette: falsch, am Tag darauf richtig; nach dem Update wie zweimal richtig', () => {
  reset(FREE);
  without(WITWE, ENV, () => answer(WITWE, 'free', ENV));
  run(`DB.st['${WITWE.id}'].due = addDays(today(), 1)`);
  answer(WITWE, 'free', 'Se quedó viuda a los treinta años.', 1);
  assert.equal(run('rejudgeStored(true)'), 1);
  const st = run(`DB.st['${WITWE.id}']`);
  // Erwartet: von FREE aus zweimal „gewusst“ (heute und morgen)
  const want = run(`(() => { let c = FSRS.review(${JSON.stringify(FREE)}, 3, today(), true); c = FSRS.review(c, 3, addDays(today(), 1), true); return c; })()`);
  assert.ok(Math.abs(st.s - want.s) < 1e-9 && Math.abs(st.d - want.d) < 1e-9, `${st.s}/${st.d} gegen ${want.s}/${want.d}`);
  assert.equal(st.due, want.due);
  assert.equal(st.reps, 4); assert.equal(st.ok, 4); assert.equal(st.bad, 0); assert.equal(st.lapses, 0);
});

test('Was weiter falsch ist, bleibt falsch; ohne Eingabe („Weiß ich nicht“) gibt es nichts zu prüfen', () => {
  reset(FREE);
  answer(WITWE, 'free', 'Se volvió viuda a los treinta años.');
  assert.equal(run('rejudgeStored(true)'), 0);
  assert.equal(run(`DB.st['${WITWE.id}'].lapses`), 1);
  reset(FREE);
  run(`(() => { const ex = { type:'free', id:'${WITWE.id}' }; S.run = { kind:'daily', lang:'es', queue:[ex], idx:0, ok:0, bad:0, res:[], combo:0, best:0 }; S.view = 'run'; prepCur(); giveUp(); next(); })()`);
  assert.equal(run(`DB.st['${WITWE.id}'].h`), undefined);
});

test('Lücke beim ersten Kontakt: neu gerechnet vom neuen Satz an; die zweite richtige Lücke macht ihn morgen frei', () => {
  reset(null);
  // Stand vor dem Update: „Quedó“ galt in der Lücke nicht (gapAlts ohne „Quedó“)
  const g = WITWE.gapAlts, saved = g.slice();
  g.splice(0, g.length, ...saved.filter(x => x !== 'Quedó'));
  let a; try { a = answer(WITWE, 'cloze', 'Quedó'); } finally { g.splice(0, g.length, ...saved); }
  assert.equal(a.result, 'bad');
  assert.deepEqual(a.st.h0, { ok:0, bad:0 });
  run(`DB.st['${WITWE.id}'].due = addDays(today(), 1)`);
  answer(WITWE, 'cloze', 'Se quedó', 1);
  assert.equal(run('rejudgeStored(true)'), 1);
  const st = run(`DB.st['${WITWE.id}']`);
  assert.equal(st.reps, 2);
  assert.equal(st.due, day(2), 'zweite richtige Lücke am Tag 1: erste freie Übersetzung am Tag 2');
  assert.equal(st.fp, 1);
  assert.equal(run(`stage(itemById('${WITWE.id}'))`), 'free');
});

test('Nach 30 Tagen fällt ein Fehler heraus: was davor lag, geht in den Ausgangsstand ein', () => {
  reset(FREE);
  without(WITWE, ENV, () => answer(WITWE, 'free', ENV, -40));
  run(`DB.st['${WITWE.id}'].due = addDays(today(), -10)`);
  const b = without(WITWE, ENV, () => answer(WITWE, 'free', 'Se quedó viuda con las treinta', -10));
  assert.equal(b.st.h.length, 2, 'der alte Fehler zählt noch, solange der neue Fehler im Fenster liegt');
  run(`DB.st['${WITWE.id}'].due = today()`);
  const c = answer(WITWE, 'free', 'Se quedó viuda a los treinta años.');
  // Heute: Der Fehler vor 40 Tagen liegt außerhalb, der vor 10 Tagen innerhalb
  assert.deepEqual(c.st.h.map(e => e.d), [day(-10), T]);
  assert.equal(c.st.h0.bad, 1, 'der alte Fehler steckt im Ausgangsstand');
  // In 25 Tagen ist auch der zweite draußen: kein Verlauf mehr am Satz
  run(`(() => { const st = DB.st['${WITWE.id}']; pruneHist(st, addDays(today(), 25)); })()`);
  assert.equal(run(`DB.st['${WITWE.id}'].h`), undefined);
  assert.equal(run(`DB.st['${WITWE.id}'].h0`), undefined);
});

test('Einmal je Version; ein eingespieltes Backup wird gleich geprüft', () => {
  reset(FREE);
  without(WITWE, ENV, () => answer(WITWE, 'free', ENV));
  run('DB.rjv = APP_VERSION');
  assert.equal(run('rejudgeStored()'), 0, 'dieselbe Version: nicht noch einmal');
  const back = run('parseBackup(backupText())');
  back.rjv = '24.133.0';
  run('applyBackup(' + JSON.stringify(back) + ')');
  assert.equal(run(`DB.st['${WITWE.id}'].lapses`), 0);
  assert.equal(run('DB.rjv'), run('APP_VERSION'));
});

test('Kacheln: die gespeicherte Reihenfolge gilt, wenn sie jetzt eine Alternative ist', () => {
  const it = BANK.sv.find(i => i.kind === 'order' && i.alts.length && !run(`itemById('${i.id}').norms`));
  const alt = it.alts[0], words = alt.replace(/[.!?]$/, '');
  run(`(() => { DB = freshDB(); DB.st['${it.id}'] = { ok:1, bad:0, alts:[], s:2.3, d:2.1, ivl:2, last:addDays(today(), -2), due:today(), reps:1, h0:{ s:2.3, d:2.1, last:addDays(today(), -3), reps:1, ok:1, bad:0 }, h:[{ d:addDays(today(), -2), g:1, t:'t', i:${JSON.stringify(words)}, l:1 }] }; })()`);
  assert.equal(run('rejudgeStored(true)'), 1);
  assert.equal(run(`DB.st['${it.id}'].lapses`), 0);
});
