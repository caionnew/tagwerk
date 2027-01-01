// Statistiken über Monate und Jahre (24.144.0, neu geordnet in 27.1.4, part_rueck.js): Lernzeit je Monat, Jahr für Jahr, Rückblick-Blatt,
// Kalender am Jahreswechsel.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const text = html => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
// Uhr auf einen festen Tag stellen: Hier geht es um Jahreswechsel
const clock = ds => { const [y, m, d] = ds.split('-').map(Number); app.run(`globalThis.__RD = globalThis.__RD || Date; globalThis.Date = class extends __RD { constructor(...a){ if (a.length) super(...a); else super(${y}, ${m - 1}, ${d}, 12); } static now(){ return new __RD(${y}, ${m - 1}, ${d}, 12).getTime(); } };`); };
// days Tage bis gestern: Schwedisch täglich 30 Min., Spanisch jeden zweiten Tag 15 Min., jeder zehnte Tag Pause; RAW hält alle Tage, DB ist
// danach wie in der App gefasst
function setup(days, day = '2026-12-29'){
  clock(day);
  app.run(`(() => { DB = freshDB(); DB.doneLang = {}; S.minMode = null; S.yrTab = null;
    for (let k = ${days}; k >= 1; k--) { if (k % 10 === 0) continue; const d = addDays(today(), -k), L = { sv:{ n:20, secs:1800, fresh:2, mat:1 } };
      if (k % 2) L.es = { n:10, secs:900, fresh:1 }; DB.log[d] = L; DB.done[d] = true; DB.doneLang[d] = { sv:true }; }
    globalThis.RAW = JSON.parse(JSON.stringify(DB.log)); pruneLog(); })()`);
}
const raw = (a, b, f) => run(`Object.keys(RAW).filter(d => d >= '${a}' && d <= '${b}').reduce((s, d) => s + (${f})(RAW[d]), 0)`);

test('Je Monat: Protokoll und Monatssummen zusammen, lückenlos vom ersten Monat bis jetzt', () => {
  setup(500);
  const mo = run('monthStats()'), first = run('lifeTotals().first');
  assert.equal(mo[0].ym, first.slice(0, 7)); assert.equal(mo[mo.length - 1].ym, '2026-12');
  for (let i = 1; i < mo.length; i++) assert.equal(mo[i].ym, run(`nextYm('${mo[i - 1].ym}')`));
  assert.equal(mo.reduce((a, o) => a + o.days, 0), 450);
  assert.equal(mo.reduce((a, o) => a + o.sv.secs, 0), 450 * 1800); assert.equal(mo.reduce((a, o) => a + o.es.secs, 0), 250 * 900);
});

test('Zeitraum: genau auch über gefasste Monate, bis zum selben Tag im Vorjahr', () => {
  setup(900, '2027-08-14');
  assert.ok(run('Object.keys(DB.logArch.m).length') > 10);
  // Der älteste Tag im Protokoll liegt vor dem 14.8.2026, der Monat davor ist teils gefasst
  for (const [a, b] of [['2026-01-01', '2026-08-14'], ['2027-01-01', '2027-08-14'], ['2026-01-01', '2026-12-31'], ['2026-07-01', '2026-07-31'], ['2025-11-01', '2025-11-30']]) {
    const s = run(`spanSum('${a}', '${b}')`);
    assert.deepEqual([s.days, s.secs, s.n, s.sv.days, s.es.days, s.sv.tw, s.mat], [raw(a, b, '() => 1'), raw(a, b, 'L => L.sv.secs + (L.es ? 900 : 0)'), raw(a, b, 'L => 20 + (L.es ? 10 : 0)'), raw(a, b, '() => 1'), raw(a, b, 'L => (L.es ? 1 : 0)'), raw(a, b, '() => 1'), raw(a, b, '() => 1')], `${a} bis ${b}`);
  }
});

test('Lernzeit je Monat: nach acht Wochen; höchstens zwölf Monate, darüber ein Strich für das Jahr davor; der laufende gegen den letzten', () => {
  setup(50);
  assert.doesNotMatch(run('minutesHtml()'), /data-a="minmode"/, 'unter acht Wochen nur die 14 Tage');
  assert.match(text(run('minutesHtml()')), /^Lernzeit, letzte 14 Tage/);
  // Drei Monate: sechs Plätze, der Januar mit der Jahreszahl, kein „– Stunden pro Monat“, solange es keinen Schnitt gibt
  setup(66, '2027-01-20'); run(`S.minMode = 'm'`);
  let h = run('minutesHtml()');
  assert.equal((h.match(/class="mc pre"/g) || []).length, 3); assert.match(h, /data-k="2027-01"[^>]*>.*?<span class="mcl">2027<\/span>/); assert.doesNotMatch(h, /rexp|Stunden pro Monat/);
  assert.match(text(h), /Januar bisher [\d\sA-Za-z.]+, im Dezember bis zum 20\. [\d\sA-Za-z.]+\./); assert.doesNotMatch(h, /\.\.</);
  // 17 Monate: zwölf Säulen, kein Wischen, Striche, Jahreswechsel
  setup(500); run(`S.minMode = 'm'`); h = run('minutesHtml()');
  assert.match(h, /aria-checked="true" data-a="minmode" data-v="m">Je Monat</);
  const ks = [...h.matchAll(/data-a="span" data-k="(\d{4}-\d\d)"/g)].map(m => m[1]);
  assert.equal(ks.length, 12); assert.deepEqual([ks[0], ks[11]], ['2026-01', '2026-12']); assert.doesNotMatch(h, /rtscroll|mavg"/);
  // Ab August 2025 geübt: fünf der zwölf Monate haben einen Strich (August bis Dezember)
  assert.equal((h.match(/class="rexp"/g) || []).length, 5); assert.match(text(h), /ein Jahr davor/);
  const win = raw('2026-01-01', '2026-12-31', 'L => L.sv.secs + (L.es ? 900 : 0)'), all = raw('2000-01-01', '2099-01-01', 'L => L.sv.secs + (L.es ? 900 : 0)');
  assert.match(text(h), new RegExp(`${run(`hrsTxt(${win})`)} Stunden in zwölf Monaten [\\d,]+ Stunden pro Monat ${run(`hrsTxt(${all})`)} Stunden seit Aug 2025`));
  assert.equal(run('hrsTxt(3600 * 52.4)'), '52'); assert.equal(run('hrsTxt(3600 * 3.26)'), '3,3'); assert.deepEqual(run('timeParts(600)'), ['10', 'Min.']);
});

test('Jahr für Jahr: eine Zeile je Jahr, zwölf Plätze auf gemeinsamer Skala, fairer Vergleich bis zum selben Tag', () => {
  setup(900, '2027-08-14');
  const h = run('yearsHtml()'), rows = [...h.matchAll(/class="yr" data-a="span" data-k="(\d{4})".*?<\/button>/g)];
  assert.deepEqual(rows.map(r => r[1]), ['2027', '2026', '2025']);
  rows.forEach(r => assert.equal((r[0].match(/<span class="yb".*?<\/span><span class="yr-t">/)[0].match(/<span class="no">|<span><i|<span><\/span>/g) || []).length, 12));
  assert.equal((rows[0][0].match(/class="no"/g) || []).length, 4, 'September bis Dezember noch leer');
  const T = v => run(`fmtMin(${v})`).replace(/\./g, '\\.'), f = 'L => L.sv.secs + (L.es ? 900 : 0)';
  assert.match(text(h), new RegExp(`Bis 14\\. August: ${T(raw('2027-01-01', '2027-08-14', f))} in 2027, ${T(raw('2026-01-01', '2026-08-14', f))} in 2026\\.`));
  // Andere Zahl: Aufgaben und gefestigte Sätze
  run(`S.yrTab = 'n'`); assert.match(text(run('yearsHtml()')), /2026 \d+ Tage [\d.]+ Aufgaben/);
  run(`S.yrTab = 'mat'`); assert.match(text(run('yearsHtml()')), /2026 \d+ Tage \d+ Sätze/);
});

test('Jahreswechsel: Am 1. Januar steht das alte Jahr da, auch vor dem ersten Üben; im ersten Jahr nichts', () => {
  setup(40, '2026-12-29'); assert.equal(run('yearsHtml()'), '');
  setup(47, '2027-01-01');
  assert.match(text(run('yearsHtml()')), /^Jahr für Jahr .* 2026 43 Tage/); assert.doesNotMatch(run('yearsHtml()'), /data-k="2027"/);
  assert.match(run('monthRecap()'), /data-k="2026"[\s\S]*data-k="2026-12"/);
  // Kalender: „Jan 27“ in der ersten vollen Januarwoche am Rand, nicht abgeschnitten
  clock('2027-01-05'); let svg = run('calendarSvg().svg');
  assert.match(svg, /<text x="\d+" text-anchor="end" y="9">Jan 27<\/text>/);
  // Die Stufe zwischen den Jahren erst, wenn sie ganz zwischen Tagen liegt (am 1.1.2027 hing sie als graues L am Kästchen von heute)
  const line = d => { clock(d); return [...run('calendarSvg().svg').matchAll(/class="cy" d="([^"]+)"/g)].map(m => m[1].replace(/[^A-Z]/g, '')); };
  for (const d of ['2026-12-31', '2027-01-01', '2027-01-06']) assert.deepEqual(line(d), [], d);
  for (const d of ['2027-01-07', '2027-03-01', '2028-01-01']) assert.deepEqual(line(d), ['MVHV'], d);
  // Neujahr 2029 ist ein Montag: gerade Linie, kein Strich über dem Kästchen
  assert.deepEqual(line('2029-01-06'), ['MVHV', 'MVHV']); assert.deepEqual(line('2029-01-07'), ['MVHV', 'MVHV', 'MV']);
});

test('Rückblick-Blatt: Jahr und Monat mit Vergleich, Stand vorher und danach, Blättern nur, wo es etwas gibt', () => {
  setup(900, '2027-08-14');
  run(`DB.snap = { '2026-12-31':{ sv:{ n:400, m:200, a:0, w:700 } }, '2026-06-30':{ sv:{ n:300, m:120, w:500 } }, '2025-12-31':{ sv:{ n:90, m:40, w:210 } } }`);
  const sheet = k => run(`spanSheetHtml({ type:'span', k:'${k}' })`), D = (a, b) => raw(a, b, '() => 1');
  let h = sheet('2026');
  assert.match(text(h), new RegExp(`^2026 .* ${D('2026-01-01', '2026-12-31')} von 365 Tagen geübt 2025: ${D('2025-01-01', '2025-12-31')}`));
  assert.match(text(h), /Vorher → danach Schwedisch Spanisch Gefestigt 40 → 200/); assert.match(text(h), /Wörter 210 → 700/); assert.doesNotMatch(text(h), /Verankert/, 'leere Zeile fehlt');
  // Können vor Fleiß: der Stand steht vor den Säulen und vor Übungstagen und Aufgaben
  const at = t => { const i = text(h).indexOf(t); assert.ok(i >= 0, t); return i; }; assert.ok(at('Vorher → danach') < at('Stunden je Monat') && at('Stunden je Monat') < at('Geübt Schwedisch'));
  assert.equal((h.match(/data-a="span" data-k="2026-\d\d"/g) || []).length, 12);
  // Zwei Halbjahre untereinander, 365 Tage
  assert.equal((h.match(/<svg class="cal ycal"[\s\S]*?<\/svg>/)[0].match(/<rect /g) || []).length, 365);
  // Laufendes Jahr: bis zum selben Tag verglichen, kein Blättern nach vorn
  h = sheet('2027');
  assert.match(text(h), /2027 bisher/); assert.match(text(h), new RegExp(`von 225 Tagen geübt 2026: ${D('2026-01-01', '2026-08-14')}`)); assert.match(text(h), /Verglichen bis zum 14\. August\./);
  assert.match(h, /data-k="2028" aria-label="2028" disabled/); assert.doesNotMatch(h, /data-k="2026" aria-label="2026" disabled/);
  // Monat: der davor und derselbe im Vorjahr; erster Monat ohne Blättern zurück
  h = sheet('2027-06');
  assert.match(text(h), new RegExp(`${D('2027-06-01', '2027-06-30')} von 30 Tagen geübt Mai: ${D('2027-05-01', '2027-05-31')} Jun 2026: ${D('2026-06-01', '2026-06-30')}`));
  assert.match(h, /data-k="2027">Ganzes Jahr 2027</); assert.match(h, /Minuten je Tag<\/p><div class="yd-max" aria-hidden="true"><span style="left:[\d.]+%">45<\/span>/, 'das Maximum steht über seiner Säule');
  assert.match(text(sheet('2027-08')), /August 2027 bisher .*Verglichen bis zum 14\. des Monats\./);
  assert.match(sheet('2025-02'), /data-k="2025-01" aria-label="Januar 2025" disabled/);
  // Ein gefasster Monat kennt seine Minuten je Tag (seit 27.1.6); früher gefasst fehlen sie, sonst steht alles da
  assert.match(sheet('2025-06'), /Minuten je Tag/); assert.match(text(sheet('2025-06')), /Übungstage 27/);
  run(`['sv', 'es'].forEach(l => { if (DB.logArch.m['2025-06'][l]) delete DB.logArch.m['2025-06'][l].q; })`);
  assert.doesNotMatch(sheet('2025-06'), /Minuten je Tag/); assert.match(text(sheet('2025-06')), /Übungstage 27/);
});

test('Erstes Jahr: wenige Wochen in großen Kacheln, Säulen erst ab Juli, kein Vergleich, „Stand am Jahresende“', () => {
  setup(47, '2027-01-01');
  run(`DB.snap = { '2026-12-31':{ sv:{ n:120, m:30, w:210 } } }`);
  const h = run(`spanSheetHtml({ type:'span', k:'2026' })`);
  assert.match(h, /class="sp-m"><svg class="cal ycal"/); assert.match(text(h), /43 von 47 Tagen geübt/); assert.doesNotMatch(h, /<small>/);
  assert.equal((h.match(/class="mc pre"/g) || []).length, 4); assert.match(text(h), /Am Jahresende Schwedisch Spanisch Gefestigt 30/);
  assert.match(text(run(`spanSheetHtml({ type:'span', k:'2027' })`)), /2027 bisher .*Noch nicht geübt\./);
});

test('Vorher und danach: Fehlendes zählt als 0, wenn es vorher schon einen Stand gab; ohne Neues die Aufgaben', () => {
  setup(80, '2027-02-02');
  run(`DB.snap = { '2026-12-31':{ sv:{ n:60, m:0 } }, '2027-01-31':{ sv:{ n:120, m:40, a:2, w:300 } } }`);
  const h = text(run(`spanSheetHtml({ type:'span', k:'2027-01' })`));
  assert.match(h, /Vorher → danach .*Gefestigt 0 → 40 .*Verankert 0 → 2 .*Wörter 300 /, 'Wörter kannte der alte Stand nicht'); assert.match(h, /\d+ neu gefestigt/);
  run(`Object.values(DB.log).forEach(x => { delete x.sv.mat; })`);
  assert.match(text(run('monthRecap()')), /^Dein Jahr 2026 .* Aufgaben Dein Januar 28 Tage [\d,]+ Stunden \d+ Aufgaben$/); assert.doesNotMatch(text(run(`spanSheetHtml({ type:'span', k:'2027-01' })`)), /neu gefestigt/);
});

test('Hart erarbeitet: je Monat der Satz mit den meisten Fehlversuchen, aus früheren Monaten nachgetragen', () => {
  setup(47, '2027-01-01');
  const ids = run(`BANK.sv.slice(0, 4).map(i => i.id)`);
  run(`(() => { const [a, b, c, d] = ${JSON.stringify(ids)}; DB.st = { [a]:{ matured:true, ivl:30, last:'2026-12-20', bad:4, ok:5 }, [b]:{ matured:true, ivl:30, last:'2026-12-22', bad:6, ok:5 }, [c]:{ matured:true, ivl:30, last:'2026-12-21', bad:2 }, [d]:{ matured:false, ivl:3, last:'2026-12-21', bad:9 } }; delete DB.hard; seedHard(); })()`);
  assert.deepEqual(run('DB.hard'), { sv:{ '2026-12':[ids[1], 6] } });
  run(`seedHard(); noteHard('sv', '${ids[2]}', 2); noteHard('sv', '${ids[2]}', 3); noteHard('sv', '${ids[3]}', 5); noteHard('sv', 'sv:own:x', 9)`);
  assert.deepEqual(run(`DB.hard.sv['2027-01']`), [ids[3], 5]);
  assert.match(text(run(`spanSheetHtml({ type:'span', k:'2026' })`)), /Hart erarbeitet .* sechsmal falsch, dann gefestigt/);
  assert.equal(run(`hardOf('sv', '2026').bad`), 6); assert.equal(run(`hardOf('es', '2026')`), null);
});

test('Klar bewegte Themen: erste gegen letzte 13 Wochen, ab einem halben Jahr, nur bei 99 % Sicherheit', () => {
  clock('2027-12-31');
  const fill = (from, n) => run(`(() => { DB = freshDB(); DB.tlog = {}; DB.tweek = {}; for (let k = 0; k < ${n}; k++) { const d = addDays('${from}', k), early = k < ${n} / 2; DB.tlog[d] = { sv:{ 'p:tempus':[2, early ? k % 2 : k % 10 ? 0 : 1], 'p:prep':[2, k % 3 ? 0 : 1], 'p:tid':[1, early ? 1 : 0].map((v, i) => (k % 14 ? 0 : v)) } }; } pruneTlog(); })()`);
  fill('2027-01-01', 365);
  const mv = run(`topicMoves('sv', '2027-01-01', '2027-12-31')`);
  assert.deepEqual(mv.map(x => x.id), ['tempus'], 'Präpositionen gleich, Zeitangaben zu wenige'); assert.ok(mv[0].a > 0.2 && mv[0].b < 0.1);
  fill('2027-08-01', 120); assert.deepEqual(run(`topicMoves('sv', '2027-01-01', '2027-12-31')`), []);
});

test('Im Sprach-Tab das Können je Jahr untereinander, das laufende erst ab Ende Januar', () => {
  setup(900, '2027-01-10');
  run(`DB.snap = { '2025-12-31':{ sv:{ n:90, m:40, w:210 } }, '2026-12-31':{ sv:{ n:400, m:1200, a:12, w:700 } } }`);
  assert.match(text(run(`yearSkillHtml('sv')`)), /gefestigt verankert Wörter 2026 1\.200 12 700 2025 40 – 210/);
  clock('2027-02-01'); assert.match(text(run(`yearSkillHtml('sv')`)), /heute /);
  assert.equal(run(`yearSkillHtml('es')`), '');
  // Behalten: nur was beim letzten Mal saß
  run(`DB = freshDB(); for (let m = 1; m <= 6; m++) DB.log['2026-0' + m + '-05'] = { sv:{ rev:50, revOk:40, lg:[10, 5, 0, 0, 0, 0] } };`);
  assert.equal(run(`retOver('sv', '2026-01-01', '2026-12-31')`), 210 / 240); assert.equal(run(`retOver('es', '2026-01-01', '2026-12-31')`), null);
});

test('Längste Serie läuft über Neujahr; Bilanz im Januar auch ohne Übung im Dezember', () => {
  setup(500);
  run(`DB.done = {}; for (let k = 40; k >= -3; k--) DB.done[addDays('2026-01-01', -k)] = true;`);
  assert.equal(run(`longestRun('2026-01-01', '2026-01-03')`), 43);
  clock('2027-01-02');
  app.run(`DB = freshDB(); DB.used = {}; DB.log = { '2026-03-04':{ sv:{ n:30, secs:3000, mat:2 } } }; DB.done = {};`);
  const m = run('monthCard()');
  assert.equal(m.year.y, 2026); assert.equal(m.days, 0);
  assert.match(text(app.run(`monthHtml(${JSON.stringify(m)})`)), /^Dein Jahr 2026 1 Tag 50 Minuten 2 Sätze gefestigt$/);
});

test('Achsen über Jahre: jeder Jahreswechsel an seiner Stelle, Anfang und Ende nur mit Abstand dazu', () => {
  const ax = (from, to, step) => { clock(to); return run(`(() => { const pts = []; for (let d = '${from}'; d <= '${to}'; d = addDays(d, ${step})) pts.push({ ds:d }); return pcSvg({ pts, span:dayDiff('${to}', '${from}'), cells:[] }, '', '', [], 'x'); })()`); };
  const lab = svg => [...svg.matchAll(/class="xl"[^>]*>([^<]+)</g)].map(m => m[1]).sort();
  let s = ax('2026-11-15', '2031-08-14', 7);
  assert.equal((s.match(/class="yr0"/g) || []).length, 5); assert.deepEqual(lab(s), ['2027', '2028', '2029', '2030', '2031']);
  s = ax('2026-08-01', '2027-08-01', 7); assert.deepEqual(lab(s), ['2027', 'Aug 2026', 'Jul 2027']);
  s = ax('2026-11-15', '2037-02-01', 28); assert.ok(lab(s).length <= 7, lab(s).join());
  s = ax('2026-11-15', '2027-01-20', 3); assert.doesNotMatch(s, /yr0/); assert.equal(lab(s).length, 3);
});

test('Kalender: vor dem ersten Übungstag blass und nicht antippbar', () => {
  setup(30);
  const svg = run('calendarSvg().svg'), first = run('lifeTotals().first');
  const pre = svg.match(/<rect x="[\d.]+" y="[\d.]+" width="13" height="13" rx="3" class="c0 pre"\/>/g) || [];
  assert.ok(pre.length > 50, String(pre.length));
  assert.ok(!svg.includes(`data-d="${run(`addDays('${first}', -1)`)}"`));
  assert.ok(svg.includes(`data-d="${first}"`));
});

test('Kalender: kein Monatsname in der ersten Spalte, wenn eine Woche später der nächste beginnt', () => {
  // Erster Tag an jedem Tag eines Monats: Der Kalender beginnt mit seiner Woche, einmal davon mitten im Monatswechsel
  for (let n = 125; n <= 160; n++) {
    setup(n);
    const svg = run('calendarSvg().svg'), xs = [...svg.matchAll(/<text x="(\d+)" y="9">/g)].map(m => Number(m[1]));
    for (let i = 1; i < xs.length; i++) assert.ok(xs[i] - xs[i - 1] >= 32, `${n}: ${JSON.stringify(xs)}`);
  }
});

test('Minuten je Tag bleiben, wenn Tage aus dem Protokoll fallen; ein nur halb bekannter Monat zeigt keine Säulen', () => {
  setup(900, '2027-08-14');
  const was = raw('2025-06-01', '2025-06-30', "d => Math.round((d.sv ? d.sv.secs : 0) / 60) + Math.round((d.es ? d.es.secs : 0) / 60)"), got = run("monthDays('2025-06')").reduce((a, x) => a + (x.sv + x.es) / 60, 0);
  assert.equal(got, was); assert.ok(was > 500);
  // Zwei Zeichen je Tag, höchstens 1295 Minuten; rund 1,5 KB im Jahr
  assert.deepEqual(run("[qGet(qPut('', 30, 5000), 30), qGet(qPut(qPut('', 0, 36), 1, 7), 0), qGet(qPut(qPut('', 0, 36), 1, 7), 1), qGet(undefined, 3), qPut('', 4, 9).length, qSum(qPut(qPut('', 0, 36), 1, 7))]"), [1295, 36, 7, 0, 62, 43]);
  // Der Monat, in dem 27.1.6 kam: die erste Hälfte ohne Minuten je Tag
  run("(() => { const M = DB.logArch.m['2025-06']; ['sv', 'es'].forEach(l => { M[l].q = '0'.repeat(30) + M[l].q.slice(30); }); })()");
  assert.equal(run("monthDays('2025-06')"), null);
  // Der laufende Übergang (ein Teil im Protokoll, ein Teil in der Summe) stimmt auf die Minute
  const ym = run('Object.keys(DB.log).sort()[0]').slice(0, 7), all = raw(`${ym}-01`, `${ym}-31`, 'd => (d.sv ? d.sv.secs : 0) + (d.es ? d.es.secs : 0)');
  assert.ok(run(`!!DB.logArch.m['${ym}']`)); assert.equal(run(`monthDays('${ym}')`).reduce((a, x) => a + x.sv + x.es, 0), all);
});

test('Übungszeiten: nach 120 Tagen als Summe je Monat; der Rückblick nennt die zwei häufigsten Stunden', () => {
  setup(300, '2027-08-14');
  run("DB.tlog = {}; for (let k = 300; k >= 1; k--) DB.tlog[addDays(today(), -k)] = { sv:{}, h:k > 200 ? { 21:12 } : { 7:10, 8:4 } }; globalThis.H0 = 0; Object.values(DB.tlog).forEach(d => Object.values(d.h).forEach(n => { H0 += n; }))");
  assert.deepEqual(run("[spanHours('2026-11-01', '2026-11-30'), spanHours('2027-07-01', '2027-07-31')]"), [21, 7]);
  run('pruneTlog()');
  assert.ok(run('Object.keys(DB.tlog).length') <= 121);
  assert.equal(run('Object.values(DB.hrs).concat(Object.values(DB.tlog).map(d => d.h)).reduce((a, h) => a + Object.values(h).reduce((x, y) => x + y, 0), 0)'), run('H0'), 'keine Aufgabe geht verloren');
  assert.equal(run("spanHours('2026-11-01', '2026-11-30')"), 21); assert.equal(run("spanHours('2027-07-01', '2027-07-31')"), 7);
  assert.match(text(run("spanSheetHtml({ type:'span', k:'2026-11' })")), /Am häufigsten zwischen 21 und 23 Uhr\./);
  // Zu wenig für eine Aussage; alte Stände ohne DB.hrs
  run('DB.hrs = { \'2026-11\':{ 7:20 } }'); assert.equal(run("spanHours('2026-11-01', '2026-11-30')"), null); run('delete DB.hrs'); assert.equal(run("spanHours('2026-11-01', '2026-11-30')"), null);
});

test('Hörstufe: ab zwölf Antworten im Tagesstand, im Rückblick als Stufe vorher und danach', () => {
  setup(200, '2027-08-14');
  run("DB.ear = { sv:{ h:3.6, n:80, s:{} }, es:{ h:3.1, n:5, s:{} } }; DB.snap = { '2027-06-30':{ sv:{ n:300, m:120, w:500, hl:3.1 }, es:{ n:90, m:30, w:200 } }, '2027-07-31':{ sv:{ n:320, m:150, w:540, hl:3.55 }, es:{ n:99, m:40, w:220 } } }");
  const snap = run('(() => { const s = { sv:{ n:1 }, es:{ n:1 } }; snapshotExtra(s); return s; })()'); assert.equal(snap.sv.hl, 3.6); assert.ok(!('hl' in snap.es), 'zu wenige Antworten');
  assert.match(text(run("spanSheetHtml({ type:'span', k:'2027-07' })")), /Hören B1 → B1\+ –/);
  run("DB.snap['2027-07-31'].sv.hl = 3.2"); assert.match(text(run("spanSheetHtml({ type:'span', k:'2027-07' })")), /Hören B1 –/);
  run("Object.values(DB.snap).forEach(s => { delete s.sv.hl; })"); assert.doesNotMatch(text(run("spanSheetHtml({ type:'span', k:'2027-07' })")), /Hören/, 'vor 27.1.6 nichts bekannt: keine Zeile');
});

test('Hörstufe beim ersten Start mit 27.1.6: einmal für den letzten Tagesstand vor heute, danach nie wieder', () => {
  setup(60, '2027-01-02');
  run("DB.ear = { sv:{ h:3.214, n:80, s:{} }, es:{ h:3.1, n:5, s:{} } }; DB.snap = { '2026-12-30':{ sv:{ n:300 }, es:{ n:90 } }, '2026-12-31':{ sv:{ n:301 } }, '2027-01-02':{ sv:{ n:302 } } }; seedHear()");
  const hl = () => run("Object.fromEntries(Object.entries(DB.snap).map(([d, s]) => [d, [s.sv && s.sv.hl, s.es && s.es.hl].map(x => x || 0)]))");
  assert.deepEqual(hl(), { '2026-12-30':[0, 0], '2026-12-31':[3.21, 0], '2027-01-02':[0, 0] });
  run('DB.ear.sv.h = 4; seedHear()'); assert.deepEqual(hl()['2026-12-31'], [3.21, 0]); assert.deepEqual(hl()['2026-12-30'], [0, 0]);
  run('DB.snap = {}; seedHear(); delete DB.snap; delete DB.ear; seedHear()');
});

test('Am 1. Januar vor dem ersten Üben: nach vorn geht es noch nicht, danach schon', () => {
  setup(60, '2027-01-01');
  const h = k => run(`spanSheetHtml({ type:'span', k:'${k}' })`);
  assert.match(h('2026'), /aria-label="2027" disabled/); assert.match(h('2026-12'), /aria-label="Januar 2027" disabled/); assert.match(text(h('2027-01')), /Noch nicht geübt\./);
  run("DB.log['2027-01-01'] = { sv:{ n:10, secs:600 } }");
  assert.doesNotMatch(h('2026'), /aria-label="2027" disabled/); assert.doesNotMatch(h('2026-12'), /aria-label="Januar 2027" disabled/); assert.match(h('2027'), /aria-label="2028" disabled/);
});

test('Tage im Monat sind antippbar, im Jahr nicht; die Karte des gewählten Tags steht unter dem Kalender', () => {
  setup(100, '2027-08-14');
  const days = h => (h.match(/data-a="spday"/g) || []).length;
  let h = run("spanSheetHtml({ type:'span', k:'2027-07' })"); assert.equal(days(h), 31); assert.doesNotMatch(h, /class="dcard"/);
  assert.equal(days(run("spanSheetHtml({ type:'span', k:'2027-08' })")), 14, 'Kommendes nicht');
  h = run("spanSheetHtml({ type:'span', k:'2027-07', day:'2027-07-08' })"); assert.match(text(h), /Donnerstag, 8\. Juli Sprache Min\./); assert.doesNotMatch(h, /Ganzer Juli/); assert.ok(h.indexOf('dcard') < h.indexOf('Minuten je Tag'));
  assert.doesNotMatch(run("spanSheetHtml({ type:'span', k:'2027-06', day:'2027-07-08' })"), /dcard/, 'ein anderer Monat'); assert.equal(days(run("spanSheetHtml({ type:'span', k:'2027' })")), 0);
  assert.equal(days(run("spanCal('2027-07')")), 0, 'am Rundenende nur ein Bild');
});
