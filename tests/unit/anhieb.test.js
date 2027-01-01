// Neue Sätze auf Anhieb (27.1.7, part_anhieb.js): Modell je Monat, Karte im Sprach-Tab, Zeile im Rückblick
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp(), run = c => { const v = app.run(c); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const text = html => html.replace(/<[^>]+>/g, ' ').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
const clock = ds => { const [y, m, d] = ds.split('-').map(Number); app.run(`globalThis.__RD = globalThis.__RD || Date; globalThis.Date = class extends __RD { constructor(...a){ if (a.length) super(...a); else super(${y}, ${m - 1}, ${d}, 12); } static now(){ return new __RD(${y}, ${m - 1}, ${d}, 12).getTime(); } };`); };
const set = (first, day = '2027-06-15') => { clock(day); app.run(`DB = freshDB(); DB.first = ${JSON.stringify({ sv:first })}`); };
const fit = () => run("anhiebFit('sv')"), card = () => text(run("anhiebHtml('sv')"));
// Vier Themen, dieselben Anteile je Stufe; nur die Mischung der Stufen wandert von leicht nach schwer
const TP = ['tempus', 'prep', 'bisats', 'tid'], SHARE = { 1:0.9, 2:0.8, 3:0.65 };
const month = mix => Object.fromEntries(TP.flatMap(t => Object.entries(mix).filter(([, n]) => n).map(([l, n]) => [`${t}:${l}`, [n, Math.round(n * (1 - SHARE[l]))]])));

test('Werden nur die Sätze schwerer, bleibt die Schätzung stehen, der gezählte Anteil fällt', () => {
  set({ '2027-01':month({ 1:20, 2:10 }), '2027-02':month({ 1:10, 2:20, 3:0 }), '2027-03':month({ 2:20, 3:20 }), '2027-04':month({ 3:40 }) });
  const P = fit(), raw = P.map(o => o.k / o.n); assert.equal(P.length, 4);
  assert.ok(raw[0] - raw[3] > 0.2, `gezählt ${raw.map(x => x.toFixed(2))}`);
  assert.ok(Math.max(...P.map(o => o.p)) - Math.min(...P.map(o => o.p)) < 0.05, `geschätzt ${P.map(o => o.p.toFixed(2))}`);
  P.forEach(o => assert.ok(Math.abs(o.p - 0.65) < 0.06 && o.lo < o.p && o.p < o.hi, `${o.ym} ${o.p}`));
});
test('Gleiche Sätze, mehr richtig: Die Schätzung steigt; wenige Sätze geben einen breiteren Bereich', () => {
  const m = (n, bad) => Object.fromEntries(TP.map(t => [`${t}:3`, [n, bad]]));
  set({ '2027-01':m(20, 10), '2027-02':m(20, 8), '2027-03':m(20, 6), '2027-04':m(20, 4) }); let P = fit();
  assert.ok(P.every((o, i) => !i || o.p > P[i - 1].p)); assert.ok(P[3].p - P[0].p > 0.15); const w = P[3].hi - P[3].lo;
  set({ '2027-01':m(2, 1), '2027-02':m(2, 1) }); P = fit(); assert.ok(P[1].hi - P[1].lo > 2 * w);
});
test('Monate ohne neue Sätze zählen als Lücke mit; Tatoeba (ohne Stufe) und leere Stände zählen nicht', () => {
  set({ '2026-11':{ 'prep:3':[10, 3] }, '2027-02':{ 'prep:3':[12, 3], 'tid:t':[9, 9] } });
  assert.deepEqual(fit().map(o => [o.ym, o.n, o.k]), [['2026-11', 10, 7], ['2026-12', 0, 0], ['2027-01', 0, 0], ['2027-02', 12, 9]]);
  set({ '2027-02':{ 'tid:t':[30, 9] } }); assert.deepEqual(fit(), []); assert.equal(card(), '');
  run('DB = freshDB()'); assert.deepEqual(fit(), []); assert.equal(card(), ''); assert.equal(run("anhiebSpan('sv', '2027-01-01', '2027-01-31')"), null);
});
test('Karte: unter 20 Sätzen nichts, zwei Monate eine Zahl, ab dem dritten die Kurve; drei Monate nach dem letzten neuen Satz fehlt sie', () => {
  set({ '2027-06':{ 'prep:3':[19, 3] } }); assert.equal(card(), '');
  set({ '2027-05':{ 'prep:3':[15, 6] }, '2027-06':{ 'prep:3':[12, 3] } });
  assert.match(card(), /^Neue Sätze auf Anhieb \d+ % richtig auf B2 , im Mai \d+–\d+ % Im Juni bisher 9 von 12 richtig, alle Stufen\.$/); assert.doesNotMatch(run("anhiebHtml('sv')"), /<svg/);
  const six = Object.fromEntries(['01', '02', '03', '04', '05', '06'].map((m, i) => [`2027-${m}`, { 'prep:3':[15, 7 - i] }]));
  set(six); const h = run("anhiebHtml('sv')"); assert.match(h, /id="anhsvg"/); assert.match(text(h), /im März \d+–\d+ %/, 'drei Monate zurück'); assert.match(text(h), /Juni 2027 bisher \d+ % Schätzung \d+–\d+ % 50-%-Bereich 13 von 15 richtig gezählt$/);
  set(six, '2027-09-10'); assert.match(card(), /Juni 2027 \d+ %/); set(six, '2027-10-01'); assert.equal(card(), '');
});
test('Rückblick: im Monat der Stand, im Jahr vorher und danach, ohne genug neue Sätze keine Zeile', () => {
  const F = { '2026-11':{ 'prep:3':[30, 16] }, '2026-12':{ 'prep:3':[30, 15] }, '2027-01':{ 'prep:3':[30, 13] }, '2027-02':{ 'prep:3':[30, 10] }, '2027-03':{ 'prep:3':[30, 7] }, '2027-04':{ 'prep:3':[30, 4] }, '2027-05':{ 'prep:3':[4, 1] } };
  set(F); const P = Object.fromEntries(fit().map(o => [o.ym, o.p])), sp = (a, b) => run(`anhiebSpan('sv', '${a}', '${b}')`);
  assert.deepEqual(sp('2027-02-01', '2027-02-28'), { x:null, y:P['2027-02'] });
  assert.deepEqual(sp('2027-01-01', '2027-12-31'), { x:P['2026-12'], y:P['2027-05'] });
  assert.deepEqual(sp('2026-01-01', '2026-12-31'), { x:null, y:P['2026-12'] }, 'nur zwei Monate: kein Vergleich');
  assert.equal(sp('2027-05-01', '2027-05-31'), null, 'vier Sätze'); assert.equal(sp('2028-01-01', '2028-12-31'), null);
  run("Array.from({ length:100 }, (_, i) => addDays('2027-06-15', -1 - i)).forEach(d => { DB.log[d] = { sv:{ n:20, secs:600, fresh:1 } }; DB.done[d] = true; })");
  assert.match(text(run("spanSheetHtml({ type:'span', k:'2027-04' })")), new RegExp(`Neu auf Anhieb ${Math.round(P['2027-04'] * 100)} %`));
});
test('Jahre mit allen Themen rechnen schnell genug und bleiben zwischen 0 und 100 %', () => {
  const F = {}; for (let y = 2026; y < 2031; y++) for (let m = 1; m <= 12; m++) F[`${y}-${String(m).padStart(2, '0')}`] = Object.fromEntries(run("TRAPS.sv.map(t => t.id)").flatMap((t, i) => [1, 2, 3].map(l => [`${t}:${l}`, [1 + (i + m + l) % 3, (i * m + l) % 2]])));
  set(F, '2030-12-20'); const t0 = process.hrtime.bigint(), P = fit(), ms = Number(process.hrtime.bigint() - t0) / 1e6;
  assert.equal(P.length, 60); assert.ok(P.every(o => o.lo > 0 && o.hi < 1)); assert.ok(ms < 1500, `${ms} ms`);
  const all = { '2027-01':{ 'prep:3':[40, 0] }, '2027-02':{ 'prep:3':[40, 40] } }; set(all); assert.ok(fit().every(o => o.p > 0.05 && o.p < 0.99 && Number.isFinite(o.lo)));
});
