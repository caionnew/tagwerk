// Zweite Leiter: Wie viele Lücken vor der ersten freien Übersetzung? (Entscheidung für 24.173.0, docs/RESEARCH.md)
//   node tools/zweiteleiter.js        (etwa eine Minute)
// Modell wie tools/erstfrei.js: Freies Übersetzen folgt der Vergessenskurve der App, aber mit eigener Stabilität. Neu: Diese
// Stabilität wächst mit den Lücken davor, s_frei = s0 · m · (S_g / S_2)^β. S_g ist die FSRS-Stabilität nach g richtigen Lücken,
// m die Schwierigkeit des Themas (lognormal, σ 0,6), β, wie viel eine Lücke für das freie Übersetzen bringt: 0 nichts, 1 so viel
// wie für die Lücke selbst. Abgeglichen auf deinen Stand vom 20.12.: erster freier Versuch 46 % richtig, im Mittel 2 Tage nach der
// letzten Lücke (Rückstand). Lücken gelingen zu 85 %, eine misslungene kommt am nächsten Tag noch einmal. Nach dem ersten freien
// Versuch plant FSRS weiter, und der Abruf folgt seinem Zustand (wie in erstfrei.js). Gezählt je Satz bis Tag 180: Aufgaben
// (Lücken, freie Versuche, Wiederholungen), Fehlschläge, Abruf am Ende. Die Leiter: Misslingt der erste freie Versuch, kommt der
// nächste Satz des Themas mit einer Lücke mehr (bis 4), nach drei gelungenen in Folge mit einer weniger (bis 1).
const { loadApp } = require('../tests/helpers/load.js');
const app = loadApp(), F = app.get('FSRS'), R = (t, s) => F.recallP(t, s);
const rng = seed => { let x = seed >>> 0; return () => { x ^= x << 13; x >>>= 0; x ^= x >> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; };
const gauss = rnd => Math.sqrt(-2 * Math.log(rnd() || 1e-12)) * Math.cos(2 * Math.PI * rnd());
const H = 180, P_GAP = 0.85, DELAY = 2, TOPICS = 400, PER_TOPIC = 18, G_MAX = 4;
// Lücken nach dem Plan der App: erste am Tag 0, jede weitere nach dem FSRS-Abstand, eine misslungene am nächsten Tag noch einmal.
// Ergebnis: Zustand nach g richtigen Lücken, Tag der letzten, Zahl der Lücken-Aufgaben.
function gaps(g, rnd){
  let st = null, day = 0, tasks = 0, good = 0;
  while (good < g) {
    const ok = rnd() < P_GAP; tasks++;
    st = st ? F.step(st.s, st.d, ok ? 3 : 1, day - st.last) : F.step(null, null, ok ? 3 : 1, 0); st.last = day;
    if (ok) good++;
    day += ok && good < g ? Math.max(1, F.interval(st.s)) : 1;
  }
  return { st, day, tasks };
}
// Mittlere Stabilität nach g richtigen Lücken (für den Faktor (S_g / S_2)^β)
const SG = [0, 1, 2, 3, 4].map(g => { if (!g) return 0; const rnd = rng(9); let s = 0; for (let k = 0; k < 4000; k++) s += Math.log(gaps(g, rnd).st.s); return Math.exp(s / 4000); });
function sentence(g, s0m, beta, rnd){
  const G = gaps(g, rnd), sf = s0m * Math.pow(SG[g] / SG[2], beta), first = rnd() < R(DELAY, sf);
  let tasks = G.tasks + 1, lapses = first ? 0 : 1, st = F.step(G.st.s, G.st.d, first ? 3 : 1, DELAY), last = G.day + DELAY;
  for (;;) {
    const ivl = F.interval(st.s), next = last + ivl; if (next > H) break;
    const ok = rnd() < R(ivl, st.s); if (!ok) lapses++;
    st = F.step(st.s, st.d, ok ? 3 : 1, ivl); last = next; tasks++;
  }
  return { first, tasks, lapses, end:R(H - last, st.s) };
}
// s0 so wählen, dass mit zwei Lücken im Mittel über die Themen 46 % gelingen
function calib(beta){
  let lo = 0.01, hi = 100;
  for (let it = 0; it < 40; it++) {
    const m = Math.sqrt(lo * hi), rnd = rng(3); let ok = 0;
    for (let k = 0; k < 6000; k++) ok += R(DELAY, m * Math.exp(0.6 * gauss(rnd)));
    if (ok / 6000 < 0.46) lo = m; else hi = m;
  }
  return Math.sqrt(lo * hi);
}
function run(policy, beta, s0){
  const rnd = rng(11); let n = 0, first = 0, tasks = 0, lapses = 0, end = 0, gs = 0;
  for (let t = 0; t < TOPICS; t++) {
    const m = s0 * Math.exp(0.6 * gauss(rnd)); let g = policy === 'leiter' ? 2 : policy, k = 0;
    for (let i = 0; i < PER_TOPIC; i++) {
      const x = sentence(g, m, beta, rnd); n++; gs += g;
      first += x.first; tasks += x.tasks; lapses += x.lapses; end += x.end;
      if (policy === 'leiter') { if (!x.first) { g = Math.min(G_MAX, g + 1); k = 0; } else if (++k >= 3) { g = Math.max(1, g - 1); k = 0; } }
    }
  }
  return { first:first / n, tasks:tasks / n, lapses:lapses / n, end:end / n, g:gs / n };
}
const pct = x => `${Math.round(100 * x)} %`, n1 = x => x.toFixed(1).replace('.', ',');
console.log(`Stabilität nach g Lücken (Tage): ${SG.slice(1).map((s, i) => `${i + 1}: ${n1(s)}`).join(', ')}`);
for (const beta of [0, 0.25, 0.5, 1]) {
  const s0 = calib(beta);
  console.log(`\nβ = ${String(beta).replace('.', ',')} (eine Lücke bringt dem freien Übersetzen ${beta === 0 ? 'nichts' : beta === 1 ? 'so viel wie der Lücke' : 'einen Teil'})`);
  for (const p of [1, 2, 3, 4, 'leiter']) {
    const x = run(p, beta, s0);
    console.log(`  ${p === 'leiter' ? 'Leiter (Start 2)' : `immer ${p} Lücke${p > 1 ? 'n' : ''}`.padEnd(16)}: erster freier Versuch ${pct(x.first).padStart(4)}, Aufgaben je Satz ${n1(x.tasks)}, Fehlschläge ${n1(x.lapses)}, Abruf an Tag ${H} ${pct(x.end)}${p === 'leiter' ? `, im Mittel ${n1(x.g)} Lücken` : ''}`);
  }
}

// Teil 2: Statt mehr Lücken die Stufe. Der erste freie Versuch zählt für die Leiter je Thema mit, wie der erste Kontakt (Lücke):
// misslungen eine Sprosse tiefer, drei gelungene Messungen in Folge eine höher (Regel aus 24.133.0). Wahrscheinlichkeiten je Sprosse
// (A2, B1, B2, B2 mit einer Lücke) aus deinem Backup vom 20.12.: erster Kontakt 95, 93, 81, 81 %; erster freier Versuch auf B2 46 %,
// darunter geschätzt aus den Fehlschlägen beim freien Übersetzen (B2-Sätze hatten 53 bis 77 % mindestens einen, B1 27 bis 43 %,
// A2 28 %): 70 und 75 %. Fehlschläge je Satz bis heute: A2 0,42, B1 0,60, B2 1,3 (Mittel der beiden Sprachen).
{
  const PC = [0.95, 0.93, 0.81, 0.81], PF = [0.75, 0.70, 0.46, 0.46], LAP = [0.42, 0.60, 1.3, 1.3], NAME = ['A2', 'B1', 'B2', 'B2+'];
  const sim = (withFree, start, pf = PF) => {
    const rnd = rng(5), at = [0, 0, 0, 0]; let ok = 0, n = 0, lap = 0, sent = 0;
    for (let t = 0; t < 2000; t++) {
      let r = start, k = 0;
      for (let i = 0; i < 40; i++) {
        at[r]++; sent++; lap += LAP[r];
        const ev = withFree ? [PC[r], pf[r]] : [PC[r]];
        for (const p of ev) {
          const good = rnd() < p; n++; ok += good;
          if (!good) { r = Math.max(0, r - 1); k = 0; } else if (++k >= 3) { r = Math.min(3, r + 1); k = 0; }
        }
      }
    }
    return { mix:at.map(x => x / sent), ok:ok / n, lap:lap / sent };
  };
  console.log('\nTeil 2: Stufe statt Lücken (40 neue Sätze je Thema, Start B2)');
  for (const [lbl, wf] of [['nur erster Kontakt (heute)', false], ['dazu erster freier Versuch', true]]) {
    const x = sim(wf, 2);
    console.log(`  ${lbl.padEnd(27)}: neue Sätze ${x.mix.map((v, i) => `${NAME[i]} ${pct(v)}`).join(', ')}; Messungen richtig ${pct(x.ok)}; Fehlschläge je Satz ${x.lap.toFixed(2).replace('.', ',')}`);
  }
  // Empfindlichkeit: A2 und B1 frei leichter als geschätzt (85 und 78 %), und B2 frei so gut wie die Lücke minus 20 Punkte (61 %)
  for (const [lbl, pf] of [['A2/B1 frei 85/78 %', [0.85, 0.78, 0.46, 0.46]], ['B2 frei 61 %', [0.75, 0.70, 0.61, 0.61]]]) {
    const x = sim(true, 2, pf);
    console.log(`  ${lbl.padEnd(27)}: neue Sätze ${x.mix.map((v, i) => `${NAME[i]} ${pct(v)}`).join(', ')}; Messungen richtig ${pct(x.ok)}; Fehlschläge je Satz ${x.lap.toFixed(2).replace('.', ',')}`);
  }
}
