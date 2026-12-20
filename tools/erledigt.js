// Wie viele neue Sätze braucht ein Thema, bis es für neue Sätze erledigt ist? (Entscheidung für 26.12.2, docs/RESEARCH.md)
//   node tools/erledigt.js        (wenige Sekunden)
// Regeln wie in der App: Leiter mit vier Sprossen (RUNGS), ein Fehler eine tiefer, drei Treffer in Folge eine höher (stairStep);
// jeder neue Satz gibt zwei Messungen, die Lücke beim ersten Kontakt und den ersten freien Versuch. Erledigt (topicsDone): oberste
// Sprosse, von den Messungen dort die letzten 10, mindestens 8, davon mindestens 80 % richtig. Start auf B2 mit zwei Lücken.
// Trefferquoten je Messung: Lücke pg, frei pf auf B2; eine Sprosse tiefer (B1) beide um 0,1 höher, auf A2 um 0,15.
// Gezählt je Fall in 20 000 Läufen: Anteil erledigt bis 16, 24 und 72 Sätze, Median und 90-%-Punkt der Sätze bis erledigt.
'use strict';
const { loadApp } = require('../tests/helpers/load.js');
const app = loadApp(), RUNGS = app.get('RUNGS'), TOP = RUNGS.length - 1, UP = app.get('STAIR_UP');
const rng = seed => { let x = seed >>> 0; return () => { x ^= x << 13; x >>>= 0; x ^= x >> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; };
const N = 20000, CAP = 72, START = 2;

function sentencesToDone(pg, pf, rnd){
  let r = START, k = 0, h = '';
  for (let n = 1; n <= CAP; n++) {
    const up = r >= 2 ? 0 : r === 1 ? 0.1 : 0.15;
    for (const p of [pg, pf]) {
      const ok = rnd() < Math.min(0.98, p + up);
      if (r === TOP) h = (h + (ok ? '1' : '0')).slice(-10);
      if (!ok) { r = Math.max(0, r - 1); k = 0; } else if (++k >= UP) { r = Math.min(TOP, r + 1); k = 0; }
      if (r === TOP && h.length >= 8 && (h.split('1').length - 1) / h.length >= 0.8) return n;
    }
  }
  return null;
}

const CASES = [[0.95, 0.95], [0.9, 0.9], [0.9, 0.8], [0.85, 0.75], [0.8, 0.8], [0.85, 0.6], [0.8, 0.5]];
console.log('Lücke  frei   bis 16  bis 24  bis 72  Median  90 %');
for (const [pg, pf] of CASES) {
  const rnd = rng(Math.round(pg * 1000) * 7 + Math.round(pf * 1000)), res = [];
  for (let i = 0; i < N; i++) { const n = sentencesToDone(pg, pf, rnd); if (n !== null) res.push(n); }
  res.sort((a, b) => a - b);
  const share = c => `${Math.round(res.filter(n => n <= c).length / N * 100)} %`.padStart(6);
  const q = f => (f * N < res.length ? String(res[Math.floor(f * N)]) : '–').padStart(6);
  console.log(`${pg.toFixed(2)}  ${pf.toFixed(2)}  ${share(16)}  ${share(24)}  ${share(72)}  ${q(0.5)}  ${q(0.9)}`);
}
