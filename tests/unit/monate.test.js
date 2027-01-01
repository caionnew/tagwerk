// Statistiken über Jahre, Teil 2 (24.144.0): Lernzeit je Monat neben den letzten 14 Tagen, „Jahr für Jahr“ als Tabelle,
// Kalender vor dem ersten Übungstag blass.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const text = html => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
// 500 Tage: Schwedisch täglich 30 Min., Spanisch jeden zweiten Tag 15 Min., jeder zehnte Tag Pause; danach wie in der App gefasst
function setup(days){
  app.run(`(() => { DB = freshDB(); DB.doneLang = {}; S.minMode = null; S.moMonth = null;
    for (let k = ${days}; k >= 1; k--) { if (k % 10 === 0) continue; const d = addDays(today(), -k), L = { sv:{ n:20, secs:1800, fresh:2 } };
      if (k % 2) L.es = { n:10, secs:900, fresh:1 }; DB.log[d] = L; DB.done[d] = true; DB.doneLang[d] = { sv:true }; }
    pruneLog(); })()`);
}

test('Lernzeit je Monat: Protokoll und Monatssummen zusammen, lückenlos vom ersten Monat bis jetzt', () => {
  setup(500);
  const mo = run('monthStats()'), first = run('lifeTotals().first');
  assert.equal(mo[0].ym, first.slice(0, 7)); assert.equal(mo[mo.length - 1].ym, run('today().slice(0, 7)'));
  for (let i = 1; i < mo.length; i++) assert.equal(mo[i].ym, run(`nextYm('${mo[i - 1].ym}')`));
  // Summen wie in den Rohdaten: 450 Übungstage, Schwedisch je 30 Min., Spanisch an den ungeraden Tagen je 15 Min.
  const days = mo.reduce((a, o) => a + o.days, 0), sv = mo.reduce((a, o) => a + o.sv.secs, 0), es = mo.reduce((a, o) => a + o.es.secs, 0);
  assert.equal(days, 450); assert.equal(sv, 450 * 1800); assert.equal(es, 250 * 900);
  // Übungstage je Sprache auch in gefassten Monaten (Zeichen je Tag), Tagwerke aus DB.done
  assert.equal(mo.reduce((a, o) => a + o.sv.days, 0), 450); assert.equal(mo.reduce((a, o) => a + o.es.days, 0), 250);
  assert.equal(mo.reduce((a, o) => a + o.sv.tw, 0), 450); assert.equal(mo.reduce((a, o) => a + o.es.tw, 0), 0);
});

test('Lernzeit je Monat: Umschalter nach acht Wochen, Säulen in Stunden, Schnitt über volle Monate, Monat antippen', () => {
  setup(50);
  assert.doesNotMatch(run('minutesHtml()'), /data-a="minmode"/, 'unter acht Wochen nur die 14 Tage');
  assert.match(text(run('minutesHtml()')), /^Lernzeit, letzte 14 Tage/);
  setup(500);
  let h = run('minutesHtml()');
  assert.match(h, /<h2 class="grp">Lernzeit<\/h2><div class="seg2 pcr" role="radiogroup" aria-label="Zeitraum"><button type="button" role="radio" aria-checked="true" data-a="minmode" data-v="d">Letzte 14 Tage<\/button><button type="button" role="radio" aria-checked="false" data-a="minmode" data-v="m">Je Monat<\/button><\/div>/);
  run(`S.minMode = 'm'`);
  h = run('minutesHtml()');
  const mo = run('monthStats()'), total = (450 * 1800 + 250 * 900) / 3600;
  assert.match(text(h), new RegExp(`^Lernzeit Letzte 14 Tage Je Monat ${Math.round(total)} Stunden seit \\S+ \\d{4} ${mo.filter(o => o.days).length} von ${mo.length} Monaten geübt [\\d,]+ Stunden pro Monat`));
  // Mehr als zwölf Monate: zum Wischen, 9,5 Säulen im Bild; Januar mit der Jahreszahl und Strich davor
  assert.match(h, new RegExp(`<div class="rtscroll" id="moscroll"><div class="mchart moc" role="group" aria-label="Lernzeit je Monat" style="width:${(mo.length / 9.5 * 100).toFixed(2)}%">`));
  assert.match(h, /class="mc mon" data-a="mopick" data-k="\d{4}-01"[^>]*>.*?<span class="mcl">\d{4}<\/span>/);
  // Schnitt über volle Monate (nicht den laufenden, nicht einen angefangenen ersten)
  const full = mo.filter((o, i) => i > 0 && i < mo.length - 1), avg = full.reduce((a, o) => a + o.sv.secs + o.es.secs, 0) / full.length / 3600;
  assert.match(text(h), new RegExp(`${run(`hrsTxt(${avg * 3600})`)} Stunden pro Monat`));
  assert.match(h, /<span><i class="mavgk"><\/i>Schnitt pro Monat<\/span>/);
  // Ein Monat angetippt: Übungstage, je Sprache Tage, Tagwerke, Stunden, neue Sätze
  const o = mo[mo.length - 2];
  run(`S.moMonth = '${o.ym}'`);
  const card = text(run('minutesHtml()')).split(run(`ymName('${o.ym}')`))[1];
  assert.match(card, new RegExp(`^ ${o.days} Übungstage Zahl Schwedisch Spanisch Übungstage ${o.sv.days} ${o.es.days} Tagwerke ${o.sv.tw} – Aufgaben ${o.sv.n} ${o.es.n} Stunden ${run(`hrsTxt(${o.sv.secs})`)} ${run(`hrsTxt(${o.es.secs})`)} Neue Sätze ${o.sv.fresh} ${o.es.fresh} Neu gefestigt – –`));
  assert.equal(run('hrsTxt(3600 * 52.4)'), '52'); assert.equal(run('hrsTxt(3600 * 3.26)'), '3,3');
});

test('Jahr für Jahr als Tabelle: Sprachen als Spalten, Nullen als Strich', () => {
  setup(500);
  const y = run('yearsHtml()');
  assert.match(y, /<table class="dt yt"><thead><tr><th scope="col"><span class="sr-only">Zahl<\/span><\/th><th scope="col"><i class="sq rl-sv-sq" aria-hidden="true"><\/i>Schwedisch<\/th><th scope="col"><i class="sq rl-es-sq" aria-hidden="true"><\/i>Spanisch<\/th><\/tr><\/thead>/);
  assert.match(text(y), /Tagwerke \d+ – Neue Sätze \d+ \d+ Neu gefestigt – – Aufgaben [\d.]+ [\d.]+ Lernzeit \d+ Std\. \d+ Std\./);
  assert.doesNotMatch(text(y), /\b0 neue Sätze|, 0 gefestigt/);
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

test('Jahr für Jahr: Serie läuft über Neujahr, Stand und Fehlerquote je Jahr', () => {
  setup(500);
  // Ohne Lücke seit 40 Tagen vor Neujahr: Das Jahr danach zählt die Tage davor mit
  run(`DB.done = {}; for (let k = 40; k >= -3; k--) DB.done[addDays('2026-01-01', -k)] = true;`);
  assert.equal(run(`longestRun('2026-01-01', '2026-01-03')`), 43);
  run(`DB.snap = { '2026-03-31':{ sv:{ n:50, m:20, a:1, w:300 } }, '2026-06-30':{ sv:{ n:80, m:1200, a:3, w:900 } } }`);
  assert.equal(run(`yearEndSnap('sv', '2026').m`), 1200);
  assert.equal(run(`yearErr('es', '2026')`), '–');
});

test('Rückblick im Januar: Dezember und Vorjahr nebeneinander; ohne Dezember bleibt das Jahr', () => {
  app.run(`DB = freshDB(); DB.used = {}; DB.log = { '2025-03-04':{ sv:{ n:30, secs:3000, mat:2 } } };`);
  const day = run('today()'), y = Number(day.slice(0, 4));
  app.run(`DB.log = { '${y - 1}-03-04':{ sv:{ n:30, secs:3000, mat:2 } } }; DB.done = {};`);
  const m = run('monthCard()');
  assert.equal(m.year.y, y - 1); assert.equal(m.days, 0);
  assert.match(text(app.run(`monthHtml(${JSON.stringify(m)})`)), /^Dein Jahr \d{4} An 1 Tag geübt/);
});

test('Jahr für Jahr, Behalten: nur was beim letzten Mal saß, die ersten gegen die letzten drei Monate', () => {
  app.run(`DB = freshDB(); for (let m = 1; m <= 6; m++) DB.log['2026-0' + m + '-05'] = { sv:{ rev:50, revOk:m < 4 ? 40 : 45, lg:[10, 5, 0, 0, 0, 0] } };`);
  assert.equal(run(`yearRet('sv', '2026')`), '88 → 100\u00a0%');
  assert.equal(run(`yearRet('es', '2026')`), '–');
});
