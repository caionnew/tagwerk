#!/usr/bin/env node
// Klar bewegte Themen im Rückblick (topicMoves in part_rueck.js): Wie oft meldet die Regel etwas, wo sich nichts geändert hat, und wie oft
// erkennt sie eine echte Veränderung? Je Thema n Aufgaben in den ersten und in den letzten 13 Wochen, wahre Fehlerquoten a und b.
// Im Backup vom 24.11.2026 waren es im Median 1,2 Aufgaben je Thema und Tag, in 13 Wochen also rund 109. Ergebnis in docs/RESEARCH.md.
// Aufruf: node tools/jahresthemen.js
const app = require('../tests/helpers/load.js').loadApp(), pLess = app.get('pLess'), rnd = app.get('rng32')(5);
const bin = (n, p) => { let k = 0; for (let i = 0; i < n; i++) if (rnd() < p) k++; return k; };
const N = 1500, pc = v => `${(v / N * 100).toFixed(1).replace('.', ',')} %`;
for (const [n, a, b] of [[55, 0.2, 0.2], [109, 0.1, 0.1], [109, 0.2, 0.2], [300, 0.2, 0.2], [55, 0.3, 0.15], [109, 0.3, 0.15], [109, 0.2, 0.1], [300, 0.2, 0.1]]) {
  const hit = { 0.95:0, 0.975:0, 0.99:0 }; let worse = 0;
  for (let i = 0; i < N; i++) {
    const A = bin(n, a), B = bin(n, b), q = (A + B + 1) / (2 * n + 2), p = pLess(2 * q + B, 2 * (1 - q) + n - B, 2 * q + A, 2 * (1 - q) + n - A);
    Object.keys(hit).forEach(t => { if (p >= Number(t)) hit[t]++; }); if (p <= 0.01) worse++;
  }
  console.log(`je ${n} Aufgaben, ${a * 100} → ${b * 100} %: „weniger Fehler“ ab 95 %: ${pc(hit[0.95])}, ab 97,5 %: ${pc(hit[0.975])}, ab 99 %: ${pc(hit[0.99])}; „mehr Fehler“ ab 99 %: ${pc(worse)}`);
}
