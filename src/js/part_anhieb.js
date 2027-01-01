/* ---------- Neue Sätze auf Anhieb (seit 27.1.7) ----------
   Wie oft gelingt ein Satz, den du noch nie gesehen hast? Das ist die einzige Messung der Grammatik ohne Gedächtnis und ohne Mischung
   der Übungsformen; gezählt wird sie seit 24.61.0 (DB.first, noteFirst). Der rohe Anteil taugt nicht zum Vergleichen: Die Leiter je Thema
   (stairStep) macht Sätze schwerer, sobald du besser wirst, und die leichten sind zuerst aufgebraucht. Simuliert fällt er ohne jede
   Veränderung in sieben Monaten von 75 auf 64 % (Spanisch, Start B1). Darum ein kleines Modell, das Stufe und Thema herausrechnet und alles auf einen neuen
   Satz der Stufe B2 im Mittel der Themen bezieht:
     logit P(richtig) = a[Monat] + b[Stufe] + c[Thema],  b[B2] = 0
   a läuft als Irrfahrt von Monat zu Monat (ein einzelner Monat hat 50 bis 90 Sätze, das allein wären ±7 Punkte), b und c sind mit
   Vorwissen gebremst. Rechnung und Prüfung: tools/anhieb.js, docs/RESEARCH.md. Sätze von Tatoeba zählen nicht: ohne Stufe. */
const ANH = { A0:0.8, S0:1.5, WALK:0.25, B:{ 1:1.6, 2:0.8 }, SB:0.5, SC:0.6, MIN:20 };
const anhMemo = { k:'', v:[] };
// Je Monat, lückenlos vom ersten bis zum letzten mit neuen Sätzen: { ym, n, k (richtig), p, lo, hi } mit 50-%-Bereich
function anhiebFit(lang){
  const F = (DB.first && DB.first[lang]) || {}, yms = Object.keys(F).filter(ym => Object.keys(F[ym]).some(k => /:[123]$/.test(k))).sort();
  if (!yms.length) return [];
  const mk = `${lang}|${JSON.stringify(F)}`; if (anhMemo.k === mk) return anhMemo.v;
  const ms = []; for (let ym = yms[0]; ym <= yms[yms.length - 1]; ym = nextYm(ym)) ms.push(ym);
  const M = ms.length, tps = [...new Set(yms.flatMap(ym => Object.keys(F[ym]).map(k => k.slice(0, k.lastIndexOf(':')))))], N = M + 2 + tps.length, cells = [], out = ms.map(ym => ({ ym, n:0, k:0, p:0, lo:0, hi:0 }));
  ms.forEach((ym, m) => Object.entries(F[ym] || {}).forEach(([key, [n, bad]]) => {
    const i = key.lastIndexOf(':'), l = Number(key.slice(i + 1)); if (!(l >= 1 && l <= 3) || !n) return;
    cells.push({ n, k:n - bad, ix:[m, ...(l < 3 ? [M + l - 1] : []), M + 2 + tps.indexOf(key.slice(0, i))] }); out[m].n += n; out[m].k += n - bad;
  }));
  // Newton auf der Likelihood mit Vorwissen; drei bis sechs Schritte
  const x = new Float64Array(N).fill(0); x.fill(ANH.A0, 0, M); x[M] = ANH.B[1]; x[M + 1] = ANH.B[2];
  const w0 = 1 / ANH.S0 ** 2, ww = 1 / ANH.WALK ** 2, wb = 1 / ANH.SB ** 2, wc = 1 / ANH.SC ** 2; let H;
  for (let it = 0; it < 25; it++) {
    const g = new Float64Array(N); H = Array.from({ length:N }, () => new Float64Array(N));
    cells.forEach(c => { const q = 1 / (1 + Math.exp(-c.ix.reduce((a, i) => a + x[i], 0))), v = c.n * q * (1 - q); c.ix.forEach(i => { g[i] += c.k - c.n * q; c.ix.forEach(j => { H[i][j] += v; }); }); });
    g[0] -= (x[0] - ANH.A0) * w0; H[0][0] += w0;
    for (let m = 1; m < M; m++) { const d = (x[m] - x[m - 1]) * ww; g[m] -= d; g[m - 1] += d; H[m][m] += ww; H[m - 1][m - 1] += ww; H[m][m - 1] -= ww; H[m - 1][m] -= ww; }
    [1, 2].forEach(l => { g[M + l - 1] -= (x[M + l - 1] - ANH.B[l]) * wb; H[M + l - 1][M + l - 1] += wb; });
    for (let t = M + 2; t < N; t++) { g[t] -= x[t] * wc; H[t][t] += wc; }
    const s = solveSym(H, g); let max = 0; s.forEach((v, i) => { x[i] += v; max = Math.max(max, Math.abs(v)); }); if (max < 1e-6) break;
  }
  // Bezug: das Mittel über die Themen, die schon neue Sätze hatten
  const T = tps.length, e = new Float64Array(N); e.fill(1 / T, M + 2);
  out.forEach((o, m) => {
    const u = Float64Array.from(e); u[m] = 1; const s = solveSym(H, u), sd = Math.sqrt(u.reduce((a, v, i) => a + v * s[i], 0)), P = d => tps.reduce((a, _, t) => a + 1 / (1 + Math.exp(-(x[m] + x[M + 2 + t] + d))), 0) / T;
    o.p = P(0); o.lo = P(-0.674 * sd); o.hi = P(0.674 * sd);
  });
  anhMemo.k = mk; anhMemo.v = out;
  return out;
}
// Lösung von A·x = b für eine symmetrische, positiv definite Matrix (Cholesky)
function solveSym(A, b){
  const n = b.length, L = Array.from({ length:n }, () => new Float64Array(n)), y = new Float64Array(n);
  for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) { let s = A[i][j]; for (let k = 0; k < j; k++) s -= L[i][k] * L[j][k]; L[i][j] = i === j ? Math.sqrt(s) : s / L[j][j]; }
  for (let i = 0; i < n; i++) { let s = b[i]; for (let k = 0; k < i; k++) s -= L[i][k] * y[k]; y[i] = s / L[i][i]; }
  for (let i = n - 1; i >= 0; i--) { let s = y[i]; for (let k = i + 1; k < n; k++) s -= L[k][i] * y[k]; y[i] = s / L[i][i]; }
  return y;
}

/* ----- Im Sprach-Tab: Karte wie die Fehlerquote darunter, ein Punkt je Monat ----- */
// Ab 20 neuen Sätzen eine Zahl, ab drei Monaten die Kurve. Drei Monate nach dem letzten neuen Satz (Satzbank durch) fehlt die Karte; im
// Rückblick bleiben die Werte stehen
function anhiebHtml(lang){
  const P = anhiebFit(lang), n = P.length, cm = today().slice(0, 7); if (P.reduce((a, o) => a + o.n, 0) < ANH.MIN) return '';
  const z = P[n - 1]; if (nextYm(nextYm(nextYm(z.ym))) < cm) return '';
  const range = o => `${Math.round(o.lo * 100)}–${pct(o.hi)}`, mon = ym => MONTHS_FULL[Number(ym.slice(5)) - 1];
  // Verglichen wird mit dem Monat vor drei Monaten, am Anfang mit dem ersten; als Bereich, denn so genau ist es (wie bei der Fehlerquote)
  const a = n > 1 ? P[Math.max(0, n - 4)] : null, then = a ? `, im ${mon(a.ym)} ${range(a)}` : '';
  const pts = P.map(o => Object.assign({ ds:`${o.ym}-15`, label:`${ymName(o.ym)}${o.ym === cm ? ' bisher' : ''}` }, o)), X = i => PC.L + (n === 1 ? 0 : i / (n - 1)) * (PC.W - PC.L - PC.R), Y = v => PC.T + (1 - v) * (PC.H - PC.T - PC.B);
  const cells = [{ v:pts.map(o => pct(o.p)), key:'lk l-md', label:'Schätzung' }, { v:pts.map(range), key:'sq k-y', label:'50-%-Bereich' }, { v:pts.map(o => (o.n ? `${o.k} von ${o.n}` : '–')), key:'', label:'richtig gezählt' }];
  // Die ersten zwei Monate nur die Zahl und woraus sie kommt, die Kurve ab dem dritten
  const D = { pts, cells, span:400 }; let more = `<p class="legend">Im ${mon(z.ym)}${z.ym === cm ? ' bisher' : ''} ${z.k} von ${z.n} richtig, alle Stufen.</p>`;
  if (n >= 3) {
    const grid = [0, 0.25, 0.5, 0.75, 1].map(v => `<line x1="${PC.L}" x2="${PC.W - PC.R}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" class="gl"/><text x="${PC.L - 6}" y="${(Y(v) + 3).toFixed(1)}" class="yl">${v * 100}\u00a0%</text>`).join('');
    const idx = pts.map((_, i) => i), lv = stackLevels(pts, idx, [o => o.lo, o => o.hi - o.lo]);
    more = pcSvg(D, `<path d="${bandPath(idx, lv[1], lv[2], X, Y)}" class="pca a-y"/><path d="${linePath(idx, pts.map(o => o.p), X, Y)}" class="pcl l-md"/>`, grid, [{ y:pts.map(o => Y(o.p)), cls:'d-a' }], `Neue B2-Sätze auf Anhieb richtig je Monat, geschätzt: jetzt ${pct(z.p)}`, 'anhsvg') + pcCells(D);
  }
  return `<h3 class="grp">Neue Sätze auf Anhieb</h3><div class="chart anhc"><p class="pcstat"><b>${pct(z.p)}</b> ${termBtn('anhieb', 'richtig auf B2')}${then}</p>${more}</div>`;
}
/* ----- Im Rückblick: Wert am Ende und, im Jahr, davor ----- */
// { x, y }: x der letzte Monat davor oder der erste im Zeitraum, wenn er mindestens zwei Monate zurückliegt; unter 10 neuen Sätzen null
function anhiebSpan(lang, a, b){
  const P = anhiebFit(lang), ins = P.filter(o => o.ym >= a.slice(0, 7) && o.ym <= b.slice(0, 7)); if (ins.reduce((s, o) => s + o.n, 0) < 10 || P.reduce((s, o) => s + o.n, 0) < ANH.MIN) return null;
  const y = ins.filter(o => o.n).pop(), i0 = Math.max(0, P.indexOf(ins[0]) - 1), x = P[i0];
  return { x:P.indexOf(y) - i0 >= 2 ? x.p : null, y:y.p };
}
