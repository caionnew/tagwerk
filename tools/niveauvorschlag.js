#!/usr/bin/env node
// Vorschlag zum Niveau (24.135.0): Wie oft schlägt die Regel „Mittel der Leiter über die Themen, 14 Übungstage in Folge jenseits
// der Grenze“ einen Wechsel vor, wenn das Niveau passt (Fehlalarm), und wie oft und wie schnell, wenn nicht? 17 Themen, je Thema
// eine Leiter mit Sprossen 0 bis 3 (A2, B1, B2, B2 mit einer Lücke), Start aus dem Niveau, ein Fehler eine tiefer, drei Treffer in
// Folge eine höher (stairStep). Je Thema und Tag ein erster Kontakt mit Wahrscheinlichkeit q (0,15 und 0,3), 120 Tage, 400 Läufe.
// p je Sprosse ist die Wahrscheinlichkeit, beim ersten Kontakt richtig zu sein. Ergebnisse in docs/RESEARCH.md.
//
//   node tools/niveauvorschlag.js
function rng(seed){ let x = seed >>> 0 || 1; return () => { x ^= x << 13; x >>>= 0; x ^= x >> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; }
function sim(p, q, days, s, rule, seed){
  const r = rng(seed), K = 17, rung = Array(K).fill(s), k = Array(K).fill(0); let streak = 0, fired = -1;
  for (let d = 0; d < days; d++) {
    for (let t = 0; t < K; t++) if (r() < q) { const ok = r() < p[rung[t]]; if (!ok) { rung[t] = Math.max(0, rung[t] - 1); k[t] = 0; } else if (++k[t] >= 3) { rung[t] = Math.min(3, rung[t] + 1); k[t] = 0; } }
    const m = rung.reduce((a, x) => a + x - s, 0) / K;
    if (rule(m)) { if (++streak >= 14 && fired < 0) fired = d; } else streak = 0;
  }
  return fired;
}
// p je Sprosse [A2, B1, B2-2, B2-1]; benannt nach der Trefferquote auf der Startsprosse
const P = {
  'sehr leicht': [0.99, 0.97, 0.93, 0.93], 'leicht': [0.98, 0.94, 0.86, 0.86], 'passt B2': [0.97, 0.9, 0.8, 0.8], 'passt B1': [0.93, 0.8, 0.62, 0.62],
  'B1 schwer': [0.85, 0.6, 0.4, 0.4], 'B1 sehr schwer': [0.7, 0.45, 0.3, 0.3], 'passt A2': [0.8, 0.6, 0.45, 0.45], 'zu schwer B2': [0.88, 0.7, 0.5, 0.5]
};
const run = (s, label, rule, names) => { for (const q of [0.15, 0.3]) console.log(`  q=${q} ${label}: ` + names.map(n => { const f = []; for (let i = 1; i <= 400; i++) f.push(sim(P[n], q, 120, s, rule, i * 7919)); const h = f.filter(x => x >= 0).sort((a, b) => a - b); return `${n} ${Math.round(100 * h.length / 400)} %${h.length ? ` (T${h[h.length >> 1]})` : ''}`; }).join(' | ')); };
console.log('Fortgeschritten (Start 2), runter: Mittel ≤ −1'); run(2, '≤−1', m => m <= -1, ['passt B2', 'zu schwer B2', 'B1 schwer']);
console.log('Mittel (Start 1), hoch'); for (const t of [0.75, 1]) run(1, `≥+${t}`, m => m >= t, ['passt B1', 'passt B2', 'leicht', 'sehr leicht']);
console.log('Mittel (Start 1), runter'); for (const t of [-0.5, -0.65, -0.75]) run(1, `≤${t}`, m => m <= t, ['passt B1', 'B1 schwer', 'B1 sehr schwer']);
console.log('Grundlagen (Start 0), hoch'); for (const t of [1, 1.25]) run(0, `≥+${t}`, m => m >= t, ['passt A2', 'passt B1', 'passt B2']);
