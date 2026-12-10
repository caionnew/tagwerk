// Erste freie Übersetzung: wann nach der zweiten richtigen Lücke? (Entscheidung für 24.132.0, docs/RESEARCH.md)
//   node tools/erstfrei.js        (wenige Sekunden)
// Modell: Freies Übersetzen folgt derselben Vergessenskurve wie FSRS (R(t, s) der App), aber mit eigener, kleiner Stabilität s0,
// abgeglichen auf die Trefferquote beim ersten freien Versuch nach dem FSRS-Abstand aus den Lücken (im Backup vom 10.12.2026 etwa
// 55 bis 68 %: von den Sätzen, die schon frei kamen, gingen 49 % (es) und 62 % (sv) bei keiner Wiederholung schief, und mindestens
// jede fünfte Wertung war falsch). Ab dem ersten freien Versuch plant FSRS mit seinem Zustand, und der wahre Abruf folgt diesem
// Zustand (für alle Varianten gleich günstig angenommen). Gezählt je Satz bis Tag 180: Wiederholungen, Fehlschläge, Abruf am Ende.
// Ergebnis am 10.12.2026 (mittlere Annahme 62 %): erster freier Versuch nach 11 Tagen 62 % richtig, 5,6 Wiederholungen,
// 0,85 Fehlschläge; nach 3 Tagen 74 %, 6,0, 0,75; am nächsten Tag 85 %, 5,4, 0,59. Der nächste Tag ist bei allen drei Annahmen
// in allen drei Zahlen vorn: Jeder vermiedene Fehlschlag spart im Mittel 7 bis 8 Wiederholungen (die Schwierigkeit springt von
// 2,1 auf 7,4 und sinkt danach kaum, die Abstände danach: 2, 5, 12, 28, 59 Tage statt 46, 163).
const { loadApp } = require('../tests/helpers/load.js');
const app = loadApp(), F = app.get('FSRS'), R = (t, s) => F.recallP(t, s);
const solveS = (p, t) => { let lo = 1e-4, hi = 1e4; for (let k = 0; k < 200; k++) { const m = Math.sqrt(lo * hi); if (R(t, m) < p) lo = m; else hi = m; } return Math.sqrt(lo * hi); };
const rng = seed => { let x = seed >>> 0; return () => { x ^= x << 13; x >>>= 0; x ^= x >> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; };
// Zustand nach zwei richtigen Lücken (Tag 0, Tag 2), wie in der App
let c = F.step(null, null, 3, 0); c = F.step(c.s, c.d, 3, 2);
const S2 = c.s, D2 = c.d, IVL2 = F.interval(S2), H = 180, N = 20000;
function one(gap, s0, rnd){
  let ok = rnd() < R(gap, s0), reviews = 1, lapses = ok ? 0 : 1, st = F.step(S2, D2, ok ? 3 : 1, gap), last = 2 + gap;
  for (;;) {
    const ivl = F.interval(st.s), next = last + ivl; if (next > H) break;
    const g = rnd() < R(ivl, st.s) ? 3 : 1; if (g === 1) lapses++;
    st = F.step(st.s, st.d, g, ivl); last = next; reviews++;
  }
  return { ok, reviews, lapses, rEnd:R(H - last, st.s) };
}
const pct = x => `${Math.round(100 * x)} %`, n2 = x => x.toFixed(2).replace('.', ',');
console.log(`Nach zwei richtigen Lücken: Stabilität ${n2(S2)} Tage, Abstand ${IVL2} Tage.`);
for (const p0 of [0.55, 0.62, 0.68]) {
  const s0 = solveS(p0, IVL2);
  console.log(`\nAnnahme: ${pct(p0)} richtig nach ${IVL2} Tagen (Stabilität des freien Übersetzens ${n2(s0)} Tage)`);
  for (const gap of [IVL2, 3, 1]) {
    const rnd = rng(42); let ok = 0, rev = 0, lap = 0, end = 0;
    for (let k = 0; k < N; k++) { const x = one(gap, s0, rnd); ok += x.ok; rev += x.reviews; lap += x.lapses; end += x.rEnd; }
    console.log(`  ${gap === 1 ? "am nächsten Tag" : `nach ${gap} Tagen`}: erster Versuch ${pct(ok / N)} richtig, ${n2(rev / N)} Wiederholungen, ${n2(lap / N)} Fehlschläge, Abruf an Tag ${H} ${pct(end / N)}`);
  }
}
// Was ein Fehlschlag kostet (auch ein falsch gewerteter): erster freier Versuch erzwungen richtig oder falsch
const cost = ok => { const rnd = rng(7); let rev = 0; for (let k = 0; k < N; k++) { let st = F.step(S2, D2, ok ? 3 : 1, IVL2), last = 2 + IVL2, n = 1; for (;;) { const iv = F.interval(st.s), nx = last + iv; if (nx > H) break; st = F.step(st.s, st.d, rnd() < R(iv, st.s) ? 3 : 1, iv); last = nx; n++; } rev += n; } return rev / N; };
const a = cost(true), b = cost(false);
console.log(`\nWiederholungen bis Tag ${H} nach dem ersten freien Versuch: richtig ${n2(a)}, falsch ${n2(b)}, ein Fehlschlag kostet ${n2(b - a)}.`);
