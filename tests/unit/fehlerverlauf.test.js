// Fehlerquote über Monate (seit 24.107.0): dein Schnitt an jeder Stützstelle mit 50-%-Bereich, Wochensummen hinter dem
// Fehlerprotokoll. Dazu die Rückmeldung ohne Planung und ohne Thema bei richtigen Antworten, die Lösung in der gefragten Norm.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp, ruleOf } = require('../helpers/load.js');
const app = loadApp();
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const text = html => html.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/[ \t\n]+/g, ' ').trim();

// days Tage Protokoll, vier Themen, Fehlerquote sinkt von etwa 40 auf 20 %
function setup(days, scale = 1){
  app.run(`(() => {
    DB = freshDB(); DB.tlog = {}; DB.tweek = {}; S.lang = 'sv';
    for (let k = ${days}; k >= 0; k--) {
      const d = addDays(today(), -k), f = k / ${days}, L = {};
      ['inversion', 'bisats', 'species', 'tempus'].forEach((id, j) => { const n = (4 + j) * ${scale}; L['p:' + id] = [n, Math.round(n * (0.2 + 0.2 * f) + (j === 2 ? 1 : 0))]; });
      L['t:free'] = [6, 2];
      DB.tlog[d] = { sv:L };
    }
  })()`);
}

test('Fehlerquote über Monate: letzter Wert ist dein Schnitt, Bereich enthält ihn, Stützstellen ab heute rückwärts', () => {
  setup(40);
  const H = run(`errHistory('sv')`), last = H.pts[H.pts.length - 1];
  assert.equal(H.step, 2, '40 Tage: alle zwei Tage, höchstens 20 Stellen');
  assert.equal(last.end, run('today()'));
  assert.ok(Math.abs(last.mu - run(`topicModel('sv').mu`)) < 1e-9);
  for (const p of H.pts.filter(x => x.mu != null)) assert.ok(p.lo <= p.mu && p.mu <= p.hi, `${p.end}: ${p.lo} ≤ ${p.mu} ≤ ${p.hi}`);
  assert.ok(H.pts[1].mu > last.mu + 0.05, 'die Quote sinkt');
  assert.equal(run(`errHistory('sv').step`), 2);
  setup(10);
  assert.equal(run(`errHistory('sv').step`), 1);
  setup(300);
  assert.equal(run(`errHistory('sv').step`), 28);
});

test('Fehlerprotokoll älter als 120 Tage: Zahlen wandern in Wochensummen, der Verlauf behält sie', () => {
  setup(160);
  const before = run(`errHistory('sv').pts.map(p => p.mu)`);
  const sum = code => run(`(() => { let n = 0, k = 0; ${code}; return [n, k]; })()`);
  const all = sum(`Object.values(DB.tlog).forEach(d => Object.keys(d.sv).filter(x => x.startsWith('p:')).forEach(x => { n += d.sv[x][0]; k += d.sv[x][1]; }))`);
  app.run('pruneTlog()');
  assert.ok(run('Object.keys(DB.tlog).every(d => dayDiff(today(), d) <= 120)'));
  const kept = sum(`Object.values(DB.tlog).forEach(d => Object.keys(d.sv).filter(x => x.startsWith('p:')).forEach(x => { n += d.sv[x][0]; k += d.sv[x][1]; }))`);
  const rolled = sum(`Object.values(DB.tweek).forEach(w => Object.keys(w.sv).filter(x => x.startsWith('p:')).forEach(x => { n += w.sv[x][0]; k += w.sv[x][1]; }))`);
  assert.deepEqual([kept[0] + rolled[0], kept[1] + rolled[1]], all, 'nichts geht verloren');
  assert.ok(run(`Object.values(DB.tweek).every(w => w.sv['t:free'])`), 'Übungsarten wandern mit');
  const after = run(`errHistory('sv').pts.map(p => p.mu)`);
  assert.equal(after.length, before.length);
  // Neuere Stellen gleich, ältere nah dran (Wochensumme zählt als Donnerstag)
  assert.ok(Math.abs(after[after.length - 1] - before[before.length - 1]) < 1e-9);
  after.forEach((v, i) => { if (v != null && before[i] != null) assert.ok(Math.abs(v - before[i]) < 0.03, `Stelle ${i}`); });
});

test('Fehlerquote: eigene Karte über den Themen, Vergleich mit vor 4 Wochen; ohne drei Schätzungen keine Karte', () => {
  setup(40);
  const h = run(`errTrendHtml('sv')`);
  assert.match(h, /^<h3 class="grp">Fehlerquote<\/h3><div class="chart erchart">/);
  assert.match(run(`topicListHtml('sv')`), /^<h3 class="grp" id="themen">Themen<\/h3><div class="chart"><div class="erows">/);
  assert.match(text(h), /^Fehlerquote \d+\s% im Schnitt ?, vor 4 Wochen (\d+–)?\d+\s% (Heute|\S+) \d+\s% Schnitt \d+–\d+\s% 50-%-Bereich$/);
  assert.match(h, /data-k="schaetzung">im Schnitt<\/button>/);
  assert.match(h, /id="ercsvg"/);
  const mu = run(`topicModel('sv').mu`);
  assert.match(text(h), new RegExp(`^Fehlerquote ${Math.round(mu * 100)}\\s% im Schnitt`));
  setup(1);
  assert.equal(run(`errTrendHtml('sv')`), '', 'zwei Tage, zwei Schätzungen');
});

// Vergleich mit vor 4 Wochen (seit 24.161.0): unsicherer Schnitt damals (50-%-Bereich über 3,5 Punkte) als Bereich, sonst als Zahl
test('Themen: vor 4 Wochen als Bereich, solange der Schnitt damals unsicher war', () => {
  const head = () => text(run(`errTrendHtml('sv')`)).match(/vor 4 Wochen ([^%]+%)/)[1];
  const back = () => run(`(() => { const H = errHistory('sv'), z = H.pts[H.pts.length - 1]; return H.pts.find(p => dayDiff(z.end, p.end) <= 28 && p.mu != null); })()`);
  setup(32);
  let a = back();
  assert.ok(a.hi - a.lo > 0.035, `wenige Tage Daten: ${a.lo}–${a.hi}`);
  assert.match(head(), /^\d+–\d+\s%$/);
  setup(80, 20);
  a = back();
  assert.ok(a.hi - a.lo <= 0.035, `viele Aufgaben: ${a.lo}–${a.hi}`);
  assert.match(head(), /^\d+\s%$/);
});
// Bereich des Schnitts auf feinem Gitter (seit 24.161.0): die Ränder bewegen sich stetig, nicht in Stufen von 0,59 Punkten
test('Bereich des Schnitts: feine Ränder, Quantile passen zur Posterior', () => {
  const band = (k, n) => run(`muBand(${JSON.stringify([0, 1, 2, 3].map(j => ({ n, k:k + j })))}, 40)`);
  const [lo, hi] = band(10, 80), [lo2, hi2] = band(10.2, 80);
  assert.ok(lo < hi && hi - lo < 0.06);
  assert.ok(lo2 > lo && lo2 - lo < 0.005, `etwas mehr Fehler, Rand etwas höher: ${lo} → ${lo2}`);
  assert.ok(hi2 > hi && hi2 - hi < 0.005);
});
test('Rückmeldung: kein „wann wieder“; Thema klein nach einer richtigen Antwort, als Zeile „Regel“ nach einer falschen; Lösung in der gefragten Norm; „tiene lugar“ und „gran sala“ gelten', () => {
  const answer = (target, input, extra = '') => run(`(() => { DB = freshDB(); const it = BANK.es.find(i => i.target === ${JSON.stringify(target)}); const ex = Object.assign({ type:'free', id:it.id }, ${extra || '{}'});
    S.run = { kind:'daily', lang:'es', queue:[ex], idx:0, ok:0, bad:0, res:[], combo:0, best:0 }; S.run.cur = { input:${JSON.stringify(input)}, state:'answer' }; check();
    return { result:S.run.cur.result, fb:feedbackHtml(S.run, ex, S.run.cur), sol:solShown('es', ex, S.run.cur) }; })()`);
  const ok = answer('Hoy he trabajado mucho.', 'Hoy he trabajado mucho', `{ norm:'es' }`);
  assert.equal(ok.result, 'ok');
  assert.doesNotMatch(ok.fb, /wieder/); assert.deepEqual(ruleOf(ok.fb), ['klein', 'perfecto']);
  const la = answer('Hoy he trabajado mucho.', 'Hoy trabajé mucho', `{ norm:'la' }`);
  assert.equal(la.result, 'ok');
  assert.equal(la.sol, 'Hoy trabajé mucho.', 'wie in Lateinamerika: die Lösung im Indefinido');
  const bad = answer('Hoy he trabajado mucho.', 'Hoy he comido mucho', `{ norm:'es' }`);
  assert.equal(bad.result, 'bad');
  assert.deepEqual(ruleOf(bad.fb), ['Regel', 'perfecto']); assert.equal((bad.fb.match(/data-a="topic"/g) || []).length, 1, 'ein Weg zur Regel');
  assert.doesNotMatch(bad.fb, /wieder/);
  const R = 'La reunión será en la sala grande, que ya está reservada.';
  for (const inp of ['La reunión tiene lugar en la gran sala que ya está reservada', 'La reunión se celebra en la sala grande, que ya está reservada.', 'La reunión es en la gran sala que ya está reservada'])
    assert.equal(answer(R, inp).result, 'ok', inp);
  assert.equal(answer(R, 'La reunión está en la sala grande, que ya está reservada.').result, 'bad', 'estar für den Ort eines Ereignisses bleibt falsch');
});

test('Norm bis zum Rundenende: Liste der Aufgaben zeigt bei „wie in Lateinamerika“ den Satz dieser Norm, beim Übersetzen und bei der Lücke', () => {
  for (const [type, input] of [['free', 'Hoy trabajé mucho'], ['cloze', 'trabajé']]) {
    const res = run(`(() => { DB = freshDB(); const it = BANK.es.find(i => i.target === 'Hoy he trabajado mucho.'); const ex = { type:'${type}', id:it.id, norm:'la' };
      S.run = { kind:'daily', lang:'es', queue:[ex], idx:0, ok:0, bad:0, res:[], combo:0, best:0 }; S.run.cur = { input:'${input}', state:'answer' }; check(); next();
      return S.run.res.map(x => ({ target:x.target, good:x.good })); })()`);
    assert.deepEqual(res, [{ target:'Hoy trabajé mucho.', good:true }], type);
  }
  assert.equal(run(`(() => { const ex = { type:'free', id:BANK.es.find(i => i.target === 'Hoy he trabajado mucho.').id, norm:'es' }; return taskTarget(ex); })()`), 'Hoy he trabajado mucho.');
});

test('Länge des Tagwerks: Obergrenze aller Aufgaben und woraus sie besteht', () => {
  run(`(() => { DB = freshDB(); DB.settings.size = 'normal'; S.view = 'settings'; })()`);
  const h = text(run('viewSettings()'));
  assert.match(h, /Kurz bis 17 Aufgaben Normal bis 32 Aufgaben Lang bis 53 Aufgaben Bis zu 6 neue Sätze, bis zu 20 Wiederholungen und bis zu 6 Übungen zu Grammatik und Hören\. Was falsch war, kommt in der Runde noch einmal\./);
});

test('Rundenende: „x von y auf Anhieb richtig“ zählt nur erste Versuche; der zweite Versuch eines falschen Satzes zählt nicht mit', () => {
  const h = run(`(() => { DB = freshDB(); const [a, b] = BANK.es.filter(i => i.trap === 'serestar').slice(0, 2);
    S.run = { kind:'quick', lang:'es', queue:[{ type:'free', id:a.id }, { type:'free', id:b.id }], idx:0, ok:0, bad:0, res:[], combo:0, best:0 };
    const answer = inp => { S.run.cur = { input:inp, state:'answer' }; check(); next(); };
    answer('xx yy zz');                       // falsch: kommt in der Runde noch einmal
    answer(b.target);                          // richtig
    const re = S.run.queue[S.run.idx]; answer(re.type === 'cloze' ? clozeOf(re).gap : a.target); // zweiter Versuch, richtig
    S.view = 'runDone'; return { lead:viewRunDone(), queue:S.run.queue.length, ok:S.run.ok, bad:S.run.bad }; })()`);
  assert.equal(h.queue, 3, 'die Leiste oben zählt den zweiten Versuch mit');
  assert.deepEqual([h.ok, h.bad], [1, 1]);
  assert.match(h.lead, /1 von 2 auf Anhieb richtig\./);
});

// 24.140.0: Verlauf je Thema über die ganze Zeit, auch über Jahre (Wochensummen), mit den Aufgaben je Abschnitt
test('Verlauf über Jahre: Stützstellen bis zum Quartal, höchstens 20; je Thema ab dem ersten Tag, jede Aufgabe in genau einem Abschnitt', () => {
  setup(900);
  assert.equal(run(`errHistory('sv').step`), 56, '900 Tage: alle acht Wochen');
  setup(1500);
  assert.equal(run(`errHistory('sv').step`), 91, 'vier Jahre: jedes Quartal');
  assert.ok(run(`errHistory('sv').pts.length`) <= 20);
  // Wochensummen nach 120 Tagen: der Verlauf je Thema behält alle Aufgaben, der erste Tag ist der Montag der ersten Woche
  setup(400);
  const sum = id => run(`(() => { let n = 0, k = 0; Object.values(DB.tlog).forEach(d => { const v = d.sv['p:${id}']; if (v) { n += v[0]; k += v[1]; } }); return [n, k]; })()`);
  const all = sum('species');
  app.run('pruneTlog()');
  const T = run(`topicTotals('sv', 'species')`);
  assert.deepEqual([T.n, T.k], all, 'nichts geht verloren');
  assert.equal(T.first, run(`mondayOf(addDays(today(), -400))`));
  const R = run(`topicTrend('sv', 'species')`);
  assert.equal(R.step, 28);
  assert.deepEqual([R.pts.reduce((a, p) => a + p.n, 0), R.pts.reduce((a, p) => a + p.k, 0)], all, 'jede Aufgabe in genau einem Abschnitt');
  // Letzte Stelle = Schätzung von heute; jede Stelle mit Schätzung liegt in ihrem 50-%-Bereich
  const M = run(`topicModel('sv')`), x = M.topics.find(y => y.id === 'species'), z = R.pts[R.pts.length - 1];
  assert.ok(Math.abs(z.mean - x.mean) < 1e-12 && Math.abs(z.mu - M.mu) < 1e-12);
  for (const p of R.pts.filter(q => q.mean != null)) assert.ok(p.lo50 <= p.mean && p.mean <= p.hi50, p.ds);
  assert.ok(R.pts[1].mean > z.mean + 0.05, 'die Quote sinkt auch im Thema');
  // Im Themenblatt: „seit“ mit Monat, wenn nur noch Wochensummen da sind
  run(`S.view = 'progress'; S.lang = 'sv'; openTopic('sv', 'species', 'num')`);
  const h = text(run('topicSheetHtml(S.pop)')), mon = run(`(() => { const x = dateOf(mondayOf(addDays(today(), -400))); return MONTHS_FULL[x.getMonth()] + ' ' + x.getFullYear(); })()`);
  assert.match(h, new RegExp(`Seit ${mon} \\d+ von \\d+ falsch .*Verlauf seit ${mon}`));
});

test('Themenblatt: Der Schnitt liegt über der Schätzung, im Verlauf und im Balken, auch wenn beide gleich sind', () => {
  setup(40);
  const h = app.run(`topicNumbersHtml('sv', 'inversion')`);
  assert.ok(h.indexOf('pcl l-mu') > h.indexOf('pcl l-bad"') && h.indexOf('pcl l-bad"') >= 0, 'Verlauf: gestrichelter Schnitt nach Band und Linie gezeichnet');
  const s = app.run(`modelStripHtml({ lo:0.1, hi:0.4, lo50:0.15, hi50:0.25, mean:0.2 }, 0.2, 0.5)`);
  assert.ok(s.indexOf('class="mmu"') > s.indexOf('class="mdot"'), 'Balken: Strich des Schnitts nach dem Punkt gezeichnet');
});
