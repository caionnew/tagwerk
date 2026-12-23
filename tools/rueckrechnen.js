#!/usr/bin/env node
/* Aus einem Backup jede einzelne Wiederholung zurückrechnen (23.12.2026, docs/BEFUNDE.md).
   node tools/rueckrechnen.js <backup.json> [ausgabe.json]

   Das Backup speichert je Satz nur den Stand: Treffer, Fehler, Stabilität s, Schwierigkeit d, letzter Tag. Beide Werte folgen aber
   aus der ganzen Folge von Noten und Abständen, und sie stehen dort auf 15 Stellen. Darum lässt sich die Folge umkehren:
   1. d hängt nur von den Noten ab: alle Notenfolgen mit der richtigen Zahl Fehler durchrechnen, bis d stimmt (genau eine passt).
   2. s hängt dann nur von den Abständen ab. Bis sieben Wiederholungen alle durchprobieren; darüber von beiden Enden: die erste
      Hälfte vorwärts, die zweite rückwärts (jeder Schritt ist in s monoton, also umkehrbar), Treffer, wo beide sich begegnen.
   Sätze mit Verlauf (h, seit dem ersten Fehler der letzten 30 Tage) brauchen das nur für den Stand davor (h0).
   Am Backup vom 23.12.: 340 Sätze, 1 657 Antworten, je Satz genau eine Lösung, Anzahl je Tag wie im Protokoll. Mit jeder Wiederholung
   wächst der Aufwand; Sätze mit mehr als 15 Wiederholungen vor h0 lässt das Werkzeug aus. */
const fs = require('fs'), path = require('path');
const { loadApp } = require('../tests/helpers/load.js');
const [, , file, out] = process.argv;
if (!file) { console.error('Aufruf: node tools/rueckrechnen.js <backup.json> [ausgabe.json]'); process.exit(1); }
const DB = JSON.parse(fs.readFileSync(path.resolve(file), 'utf8')), app = loadApp(), FSRS = app.get('FSRS');
const DAY0 = Object.keys(DB.log).sort()[0], num = d => Math.round((Date.parse(d) - Date.parse(DAY0)) / 864e5), iso = n => new Date(Date.parse(DAY0) + n * 864e5).toISOString().slice(0, 10);
const MAX_N = 15, MAX_GAP = 30;

// Notenfolgen, die auf d führen
function grades(n, bad, d){
  const found = [], cur = [];
  (function rec(x, b, near){
    if (b > bad || bad - b > n - cur.length) return;
    if (cur.length === n) { if (Math.abs(x - d) < 1e-9) found.push(cur.slice()); return; }
    for (const g of [3, 1, 2]) {
      if (g === 2 && near >= 2) continue;
      const y = cur.length ? FSRS.step(1, x, g, 1).d : FSRS.step(null, null, g, 0).d;
      cur.push(g); rec(y, b + (g === 1 ? 1 : 0), near + (g === 2 ? 1 : 0)); cur.pop();
    }
  })(0, 0, 0);
  return found;
}
// Kleinster Abstand: der Plan (mit Streuung), bei loose auch früher (erste freie Übersetzung am nächsten Tag, freies Üben)
const gapFrom = (s, loose) => { const iv = Math.max(1, Math.round(s)); return loose || iv <= 2 ? 1 : Math.max(1, Math.floor(iv - 2 - 0.15 * iv)); };
const gapTo = s => Math.ceil(Math.max(1, Math.round(s)) * 1.25) + 12;
function forward(list, d, g, span, loose, first){
  const next = [];
  list.forEach(x => { for (let e = first ? 0 : gapFrom(x.s, loose), hi = Math.min(span - x.sum, gapTo(x.s)); e <= hi; e++) next.push({ s:FSRS.step(x.s, d, g, e).s, sum:x.sum + e, e, par:x }); });
  return next;
}
// Stand vor dem Schritt: s0 mit step(s0, d, g, e).s = s, durch Einschachteln mit Sekante (Illinois)
function before(s, d, g, e){
  const f = x => FSRS.step(x, d, g, e).s - s; let a = 0.05, b = g === 1 ? 80 : Math.min(80, s), fa = f(a), fb = f(b), side = 0;
  if (fa > 0 || fb < 0) return null;
  for (let i = 0; i < 60 && b - a > 1e-14 * b; i++) {
    const c = i % 8 === 7 ? (a + b) / 2 : (fa * b - fb * a) / (fa - fb), fc = f(c); if (fc === 0) return c;
    if (fc * fb > 0) { b = c; fb = fc; if (side === -1) fa /= 2; side = -1; } else { a = c; fa = fc; if (side === 1) fb /= 2; side = 1; }
  }
  const c = Math.abs(fa) < Math.abs(fb) ? a : b; return Math.abs(f(c)) < 1e-9 * s ? c : null;
}
const gapsOf = x => { const g = []; for (; x.par; x = x.par) g.push(x.e); return g; };
function solve(n, bad, s, d, span, loose){
  const sols = [];
  for (const G of grades(n, bad, d)) {
    const D = [FSRS.step(null, null, G[0], 0).d]; for (let i = 1; i < n; i++) D.push(FSRS.step(1, D[i - 1], G[i], 1).d);
    const m = n <= 7 ? n - 1 : n >> 1; let F = [{ s:FSRS.step(null, null, G[0], 0).s, sum:0, par:null }];
    for (let i = 1; i <= m; i++) F = forward(F, D[i - 1], G[i], span, loose, i === 1);
    let B = [{ s, sum:0, par:null }];
    for (let i = n - 1; i > m; i--) { const next = []; B.forEach(x => { for (let e = 1; e <= Math.min(MAX_GAP, span - x.sum); e++) { const p = before(x.s, D[i - 1], G[i], e); if (p != null && e >= gapFrom(p, loose) && e <= gapTo(p)) next.push({ s:p, sum:x.sum + e, e, par:x }); } }); B = next; }
    F.sort((x, y) => x.s - y.s);
    B.forEach(z => { let lo = 0, hi = F.length; const min = z.s * (1 - 3e-11), max = z.s * (1 + 3e-11); while (lo < hi) { const mid = (lo + hi) >> 1; if (F[mid].s < min) lo = mid + 1; else hi = mid; }
      for (; lo < F.length && F[lo].s <= max; lo++) if (F[lo].sum + z.sum <= span) sols.push({ G, gaps:gapsOf(F[lo]).reverse().concat(gapsOf(z)) }); });
  }
  return sols;
}
const all = [], open = []; let shown = 0;
const ids = Object.keys(DB.st);
ids.forEach((id, k) => {
  const st = DB.st[id], z = st.h ? st.h0 : st, seq = [];
  if (z.s != null) {
    const n = (z.ok || 0) + (z.bad || 0), last = num(z.last);
    if (n > MAX_N) { open.push(`${id}: ${n} Wiederholungen`); return; }
    let S = solve(n, z.bad || 0, z.s, z.d, last, false); if (!S.length) S = solve(n, z.bad || 0, z.s, z.d, last, true);
    if (S.length !== 1) { open.push(`${id}: ${S.length} Lösungen`); return; }
    let t = last - S[0].gaps.reduce((a, b) => a + b, 0); S[0].G.forEach((g, i) => { if (i) t += S[0].gaps[i - 1]; seq.push({ d:iso(t), g }); });
  }
  (st.h || []).forEach(e => seq.push({ d:e.d, g:e.g, t:e.t }));
  let c = null; seq.forEach(r => { if (c) { r.gap = num(r.d) - num(c.last); r.R = +FSRS.retrievability(c, r.d).toFixed(4); } c = FSRS.review(c || {}, r.g, r.d, true); });
  all.push({ id, seq });
  if (process.stderr.isTTY && Math.floor(k / ids.length * 20) > shown) { shown++; process.stderr.write('.'); }
});
// Probe gegen das Protokoll: neue Sätze und Wiederholungen je Tag
let days = 0, same = 0; const odd = [];
Object.keys(DB.log).sort().forEach(d => { let ok = true; ['sv', 'es'].forEach(l => {
  const x = (DB.log[d] || {})[l] || {}; let f = 0, r = 0; all.forEach(o => { if (o.id.startsWith(l)) o.seq.forEach((e, i) => { if (e.d === d) { if (i) r++; else f++; } }); });
  if (f !== (x.fresh || 0) || r !== (x.rev || 0)) { ok = false; odd.push(`${d} ${l}: neu ${f} statt ${x.fresh || 0}, wiederholt ${r} statt ${x.rev || 0}`); } }); days++; if (ok) same++; });
console.log(`${all.length} von ${ids.length} Sätzen eindeutig, ${all.reduce((a, o) => a + o.seq.length, 0)} Antworten; ${same} von ${days} Tagen wie im Protokoll`);
open.concat(odd).slice(0, 20).forEach(x => console.log('  ' + x));
if (out) { fs.writeFileSync(path.resolve(out), JSON.stringify(all)); console.log('geschrieben: ' + out); }
