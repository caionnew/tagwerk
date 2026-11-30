// Die richtige Antwort (in den Daten immer die erste) darf sich nicht an ihrer Länge verraten. Ohne Absicht ist sie unter drei
// Antworten je etwa zu einem Drittel die längste, die kürzeste oder dazwischen. Geprüft über alle Fragen einer Sprache, dazu kein
// Ausreißer, der mindestens ein Viertel länger ist als beide anderen. Bis 24.118 war die richtige Antwort in 101 von 123 Fragen der
// Reihen und in 100 von 144 Fragen der Lesetexte die längste.
const assert = require('node:assert/strict');
function lengthTells(lists){
  const r = { long:0, short:0, clear:0, n:0 };
  lists.forEach(o => { const [a, b, c] = o.map(x => x.length); r.n++; if (a > Math.max(b, c)) r.long++; if (a < Math.min(b, c)) r.short++; if (a >= 1.25 * Math.max(b, c)) r.clear++; });
  return r;
}
function assertNoLengthTell(lists, label){
  const r = lengthTells(lists);
  assert.ok(r.n > 0, `${label}: keine Fragen`);
  assert.ok(r.long <= 0.45 * r.n, `${label}: richtige Antwort ${r.long} von ${r.n} mal die längste`);
  assert.ok(r.short <= 0.45 * r.n, `${label}: richtige Antwort ${r.short} von ${r.n} mal die kürzeste`);
  assert.ok(r.long + r.short >= 0.4 * r.n, `${label}: richtige Antwort fast immer mittellang`);
  assert.equal(r.clear, 0, `${label}: richtige Antwort deutlich länger als beide anderen`);
}
module.exports = { lengthTells, assertNoLengthTell };
