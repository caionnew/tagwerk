// Nach Jahren: Etappen gehen nicht aus, Jahre werden zusammengefasst, Tagesstände bleiben klein.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const J = code => JSON.parse(JSON.stringify(app.run(code)));
// 5 Jahre jeden Tag ein Tagwerk: 40 Aufgaben, 15 Minuten, Schwedisch und Spanisch im Wechsel, Tagesstand mit Themen
const DAYS = 5 * 365 + 10;
app.run(`(() => {
  DB.log = {}; DB.done = {}; DB.snap = {}; DB.own = { sv:[], es:[] }; DB.texts = [];
  const topics = {}; TRAPS.sv.forEach(t => { topics[t.id] = 3; });
  for (let k = ${DAYS}; k >= 1; k--) {
    const d = addDays(today(), -k), l = k % 2 ? 'sv' : 'es';
    DB.log[d] = { [l]:{ n:40, secs:900, fresh:2, mat:1 } }; DB.done[d] = true;
    DB.snap[d] = { sv:{ n:400, m:150, k:300, w:900, t:topics }, es:{ n:300, m:120, k:250, w:700, t:topics } };
  }
})()`);
test('Etappen gehen nach Jahren weiter: Serien in Jahren, über 50.000 Aufgaben, Jahrestage, Übungstage', () => {
  const w = J('wayEvents()'), t = w.done.map(e => e.t);
  for (const want of ['1 Jahr in Folge', '2 Jahre in Folge', '1.000 Tage in Folge', '3 Jahre in Folge', '4 Jahre in Folge', '5 Jahre in Folge', '50.000 Aufgaben', '5 Jahre mit Tagwerk', '1.500 Übungstage'])
    assert.ok(t.includes(want), `fehlt: ${want}`);
  assert.ok(w.next.length >= 1, 'es gibt immer ein nächstes Ziel');
  const lad = Array.from(app.run('ladder(WAY_TASKS, x => x + 25000, 80000)'));
  assert.ok(lad.includes(75000) && lad.includes(100000), 'Aufgaben-Schwellen über die Liste hinaus');
  assert.equal(new Set(w.done.map(e => e.d + e.t)).size, w.done.length, 'keine doppelten Etappen');
});
// 24.143.0: Der Kalender zeigt alle Wochen seit Beginn (vorher höchstens drei Jahre); die Zahl darunter passt zu „Übungstage“ oben
test('Kalender nach fünf Jahren: seit dem ersten Tag, so viele Übungstage wie oben', () => {
  const cal = J('calendarSvg()'), tot = J('lifeTotals()');
  assert.equal(cal.active, tot.dayCount);
  assert.ok((cal.svg.match(/data-a="calday"/g) || []).length > 5 * 365);
});
test('Jahr für Jahr: Übungstage, längste Serie, je Sprache Aufgaben', () => {
  const ys = J('yearList()'), cy = J('today().slice(0, 4)');
  assert.ok(ys.length >= 5);
  const full = ys.find(y => y.y !== cy && y.days >= 365);
  assert.ok(full, 'ein volles Jahr');
  // Die Serie läuft über Neujahr weiter: Am Jahresende steht der Stand vom 31.12., nicht nur die Tage dieses Jahres
  assert.equal(app.run(`longestRun('${full.y}-01-01', '${full.y}-12-31')`), app.run(`dayDiff('${full.y}-12-31', addDays(today(), -${DAYS})) + 1`));
  const s = J(`spanSum('${full.y}-01-01', '${full.y}-12-31')`);
  assert.equal(s.sv.n + s.es.n, full.n); assert.equal(s.n, full.n); assert.equal(s.days, full.days);
  assert.ok(app.run('yearsHtml()').includes('Jahr für Jahr'));
});
test('Tagesstände: die letzten 120 Tage täglich, ältere nur Sonntage und Monatsenden; Speicher bleibt klein', () => {
  const before = Object.keys(J('DB.snap')).length;
  app.run('compactSnaps()');
  const keys = Object.keys(J('DB.snap')), recent = keys.filter(d => app.run(`dayDiff(today(), '${d}')`) <= 120);
  assert.equal(recent.length, 120);
  assert.ok(keys.length < before / 4, `${keys.length} von ${before}`);
  const size = app.run('JSON.stringify(DB).length');
  assert.ok(size < 1.5 * 1024 * 1024, `nach 5 Jahren ${Math.round(size / 1024)} KB`);
  // Verlauf und Etappen funktionieren mit den zusammengefassten Ständen weiter
  assert.ok(app.run("progressChart('sv')").includes('Verlauf'));
});
// 24.143.0: Nach drei Jahren stand im Kalender „400 von 1091 Tagen geübt“, Tage nur mit etwas Übung waren grau. Das Protokoll fasst
// Tage über 400 zu Monatssummen; jetzt bleibt je Tag die Sprache (logArch.m[monat].p), für früher gefasste Monate hilft das Tagwerk.
test('Kalender und Übungstage nach mehr als 400 Tagen: jeder Tag behält seine Sprache', () => {
  app.run(`(() => { DB.log = {}; DB.done = {}; DB.doneLang = {}; DB.logArch = null; DB.snap = {};
    for (let k = 600; k >= 1; k--) { const d = addDays(today(), -k); if (k % 10 === 0) continue;
      const both = k % 3 === 0, l = k % 2 ? 'sv' : 'es', x = { n:30, secs:600 };
      DB.log[d] = both ? { sv:x, es:x } : { [l]:x };
      if (k % 7) { DB.done[d] = true; DB.doneLang[d] = both ? { sv:true, es:true } : { [l]:true }; } }
    pruneLog(); })()`);
  assert.equal(Object.keys(J('DB.log')).length, 400);
  const d = k => app.run(`addDays(today(), -${k})`), P = (k, l) => app.run(`dayPracticed('${d(k)}', '${l}')`);
  // 597: beide Sprachen; 599: nur Schwedisch; 595: nur Schwedisch, ohne Tagwerk; 590: Pause
  assert.deepEqual([P(597, 'sv'), P(597, 'es'), P(599, 'sv'), P(599, 'es'), P(590, 'sv'), P(590, 'es')], [true, true, true, false, false, false]);
  const p = J(`DB.logArch.m['${d(599).slice(0, 7)}'].p`);
  assert.equal(p.length, 31); assert.match(p, /^[0seb]+$/);
  // Kalender: über 86 Wochen alles gezählt, was geübt wurde (jeder zehnte Tag Pause)
  const cal = J('calendarSvg()'), days = 600 - 60;
  assert.equal(cal.active, days);
  assert.equal(cal.total, 600 - (app.run(`lifeTotals().first`) === d(600) ? 0 : 1));
  // Ein alter Tag im Kalender: Sprache, Minuten (seit 27.1.6) und Tagwerk, keine weiteren Zahlen
  assert.match(J(`dayCard('${d(597)}')`), /Geübt: Schwedisch\u00a010\u00a0Min\. mit Tagwerk, Spanisch\u00a010\u00a0Min\. mit Tagwerk\./);
  assert.match(J(`dayCard('${d(599)}')`), /Geübt: Schwedisch\u00a010\u00a0Min\. mit Tagwerk\./);
  assert.match(J(`dayCard('${d(595)}')`), /Geübt: Schwedisch\u00a010\u00a0Min\.</);
  // Vor 27.1.6 gefasst, ohne Minuten je Tag: nur Sprache und Tagwerk
  app.run(`Object.values(DB.logArch.m).forEach(M => { ['sv', 'es'].forEach(l => { if (M[l]) delete M[l].q; }); })`);
  assert.match(J(`dayCard('${d(597)}')`), /Geübt: Schwedisch mit Tagwerk, Spanisch mit Tagwerk\./); assert.match(J(`dayCard('${d(595)}')`), /Geübt: Schwedisch\./);
  // Monate, die vor 24.143.0 gefasst wurden (ohne Zeichen je Tag): Tage mit Tagwerk gelten als geübt, in der Sprache des Tagwerks
  app.run(`Object.values(DB.logArch.m).forEach(M => { delete M.p; })`);
  assert.deepEqual([P(597, 'sv'), P(597, 'es'), P(595, 'sv'), P(596, 'es')], [true, true, false, true]);
});
// 24.143.0: An Tagen ohne Tagesstand (Pausetag) brachen die Flächen im Verlauf ab
test('Verlauf: Bestand läuft über Tage ohne Tagesstand weiter, abrufbar dazwischen gerade', () => {
  app.run(`(() => { DB.log = {}; DB.done = {}; DB.logArch = null; DB.snap = {}; S.pcAll = false;
    [10, 9, 8, 6, 5, 3, 2, 1].forEach((k, i) => { const d = addDays(today(), -k); DB.log[d] = { sv:{ n:20, fresh:2, mc:10 + i } }; DB.snap[d] = { sv:{ n:20 + 2 * i, m:10 + i, k:30 + 2 * i, w:100 + i, wf:50 + i, sp:[1, 2, 3] } }; }); })()`);
  const v = J(`verlaufData('sv')`), at = k => v.pts.find(p => p.ds === app.run(`addDays(today(), -${k})`));
  assert.deepEqual([at(7).m, at(7).w, at(7).wf, at(7).sp], [at(8).m, at(8).w, at(8).wf, at(8).sp], 'Tag 7 ohne Stand: wie Tag 8');
  assert.equal(at(7).k, Math.round((at(8).k + at(6).k) / 2));
  assert.deepEqual([at(4).m, at(4).k], [at(5).m, Math.round((at(5).k + at(3).k) / 2)]);
  assert.ok(v.pts.every(p => p.m != null && p.k != null), 'keine Lücke');
  // Vor dem ersten Stand bleibt es leer
  app.run(`DB.log[addDays(today(), -12)] = { sv:{ n:5, fresh:5 } }`);
  const w = J(`verlaufData('sv')`);
  assert.equal(w.pts[0].m, null);
});
