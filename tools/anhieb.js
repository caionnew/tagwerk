#!/usr/bin/env node
// Neue Sätze auf Anhieb (27.1.7): Was misst der Anteil richtiger erster Kontakte, und was das Modell in part_anhieb.js? Ein Lernender mit
// bekanntem Können bekommt neue Sätze aus der echten Satzbank mit der echten Auswahl (pickNew), Leiter (stairStep) und Zählung (noteFirst).
// Können je Thema th + N(0; 0,6), Satz N(Stufe; 0,7), erster freier Versuch am nächsten Tag 1,1 Logit schwerer. Zuwachs in Logit je Quartal.
// Verglichen werden Monat 4 und 7 mit Monat 1; ohne Zuwachs sollte „besser“ in der Hälfte der Läufe herauskommen. Ergebnis: docs/RESEARCH.md
//
//   node tools/anhieb.js [Läufe, sonst 60] [Abstand A2 zu B2, sonst 1.6] [Abstand B1 zu B2, sonst 0.8]
const { loadApp } = require('../tests/helpers/load.js');
const RUNS = Number(process.argv[2]) || 60, A2 = Number(process.argv[3]) || 1.6, B1 = Number(process.argv[4]) || 0.8, MONTHS = 7;
const app = loadApp();
app.run(`globalThis.RD = Date; globalThis.DAY = '2026-12-01'; const parts = () => DAY.split('-').map(Number);
globalThis.Date = class extends RD { constructor(...a){ if (a.length) super(...a); else { const [y, m, d] = parts(); super(y, m - 1, d, 12); } } static now(){ const [y, m, d] = parts(); return new RD(y, m - 1, d, 12).getTime(); } };
globalThis.lauf = (lang, base, perDay, th0, grow, seed) => {
  let s = seed >>> 0 || 1; const r = () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }, g = () => Math.sqrt(-2 * Math.log(r() + 1e-12)) * Math.cos(6.283185 * r()), P = x => 1 / (1 + Math.exp(-x));
  DAY = '2026-12-01'; DB = freshDB(); DB.settings.lang = lang; DB.stairBase = { sv:2, es:2 }; DB.stairBase[lang] = base; Math.random = r; buildBank();
  const top = Object.fromEntries(TRAPS[lang].map(t => [t.id, g() * 0.6])), OFF = { 1:-${A2}, 2:-${B1}, 3:0 }, diff = {}, wahr = [], Z = Array.from({ length:41 }, (_, i) => (i - 20) / 6); let wait = [];
  const days = dayDiff(addDays('2026-12-01', ${MONTHS} * 30.5 | 0), '2026-12-01');
  for (let d = 0; d < days; d++) {
    DAY = addDays('2026-12-01', d); const th = th0 + grow * d / 91, ab = i => th + top[i.trap] - (diff[i.id] = diff[i.id] ?? OFF[i.lvl] + g() * 0.7);
    wait.forEach(i => stairStep(lang, i, r() < P(ab(i) - 1.1))); wait = [];
    pickNew(lang, Math.floor(perDay) + (r() < perDay % 1 ? 1 : 0)).forEach(i => { const ok = r() < P(ab(i)); noteFirst(lang, i.id, i.trap, ok); stairStep(lang, i, ok); DB.st[i.id] = { s:30, d:5, ivl:30, last:DAY, due:addDays(DAY, 400), reps:1, ok:1, bad:0 }; if (r() < 0.7) wait.push(i); });
    if (DAY.slice(8) === '15') { let a = 0, w = 0; Object.values(top).forEach(t => Z.forEach(z => { const q = Math.exp(-z * z / 2); w += q; a += q * P(th + t - 0.7 * z); })); wahr.push(a / w); }
  }
  const F = DB.first[lang], roh = Object.keys(F).sort().map(ym => { let n = 0, k = 0, n3 = 0, k3 = 0; Object.entries(F[ym]).forEach(([key, v]) => { n += v[0]; k += v[0] - v[1]; if (key.endsWith(':3')) { n3 += v[0]; k3 += v[0] - v[1]; } }); return { n, alle:k / n, b2:n3 ? k3 / n3 : null }; });
  return JSON.stringify(anhiebFit(lang).map((o, m) => Object.assign({ wahr:wahr[m] }, roh[m], { modell:o.p, lo:o.lo, hi:o.hi })).filter(x => x.wahr != null));
};`);
const mean = a => a.reduce((x, y) => x + y, 0) / a.length, pc = x => `${Math.round(x * 100)}`.padStart(3);
for (const [name, lang, base, per, th0] of [['Schwedisch, 3 neue am Tag, Start B2', 'sv', 2, 3, 1.3], ['Spanisch, 2 neue am Tag, Start B1', 'es', 1, 2, 0.1]]) {
  console.log(`\n${name}; A2 ${A2} und B1 ${B1} Logit leichter als B2; ${RUNS} Läufe`);
  for (const grow of [0, 0.4, 0.8]) {
    const R = Array.from({ length:RUNS }, (_, i) => JSON.parse(app.run(`lauf('${lang}', ${base}, ${per}, ${th0}, ${grow}, ${7919 * (i + 1) + grow * 1000})`))), all = R.flat();
    console.log(` Zuwachs ${grow}`); ['wahr', 'alle', 'b2', 'modell'].forEach(f => console.log('  ', f.padEnd(7), Array.from({ length:MONTHS }, (_, m) => pc(mean(R.map(x => x[m][f]).filter(v => v != null)))).join(' '), ' %', f === 'wahr' ? '' : `  Monat 4 und 7 über Monat 1: ${[3, 6].map(m => pc(mean(R.filter(x => x[m][f] != null && x[0][f] != null).map(x => (x[m][f] > x[0][f] ? 1 : x[m][f] === x[0][f] ? 0.5 : 0)))) + ' %').join(', ')}`));
    console.log(`   50-%-Bereich trifft den wahren Wert in ${pc(mean(all.map(x => +(x.wahr >= x.lo && x.wahr <= x.hi))))} %, mittlerer Fehler ${(mean(all.map(x => Math.abs(x.modell - x.wahr))) * 100).toFixed(1)} Punkte, Bereich im Mittel ${(mean(all.map(x => x.hi - x.lo)) * 100).toFixed(1)} Punkte breit`);
  }
}
