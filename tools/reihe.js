#!/usr/bin/env node
// Prüfhilfe beim Schreiben neuer Teile einer Reihe (seit 24.152.0). Die Tests in tests/unit/reihen.test.js prüfen dieselben Regeln,
// melden aber nur, dass etwas nicht stimmt; das hier zeigt, wo:
// Wörter je Teil, Wörter ohne Wörterbucheintrag, Längenverteilung der Antworten (wie tests/helpers/fragen.js, über alle Reihen der
// Sprache) samt Fragen mit auffällig langer richtiger Antwort, Fragen zu früheren Teilen, Merksätze, und ab Teil N alle Wörter, die
// das Wörterbuch als Verbform liest. Diese Liste lesen: eine Mehrzahl wie „cazas“, „fusiles“ oder „reservas“ zeigt sonst die
// Bedeutung des Verbs; dann eigener Eintrag in src/data/gloss.js oder den Satz umformulieren.
//   node tools/reihe.js es guerralarga        (alles, Verbformen aller Teile)
//   node tools/reihe.js es guerralarga 23     (Verbformen erst ab Teil 23)
const { loadApp } = require('../tests/helpers/load.js');
const { lengthTells } = require('../tests/helpers/fragen.js');

const [lang = 'es', id, from = '1'] = process.argv.slice(2);
const app = loadApp();
const SERIES = app.get('SERIES'), tokens = app.get('tokens'), lookupWord = app.get('lookupWord'), textSentences = app.get('textSentences');
const all = SERIES[lang] || [], s = all.find(x => x.id === id);
if (!s) {
  console.log(`Reihe ${lang}:${id || '?'} nicht gefunden. Vorhanden: ${all.map(x => x.id).join(', ')}`);
  process.exit(1);
}
const ab = Math.max(1, Number(from) || 1);
const sentencesOf = p => textSentences(p.body).flat();

console.log(`${s.title}: ${s.parts.length} Teile${s.more ? `, angekündigt: ${s.more.title}` : ''}`);
console.log('Wörter je Teil: ' + s.parts.map((p, i) => `${i + 1}:${p.body.split(/\s+/).length}`).join(' '));

const texts = [s.title, s.teaser, s.intro[0]].concat(s.more ? [s.more.title, s.more.hook] : [],
  s.parts.flatMap(p => [p.title, p.body, p.hook || '', p.recap ? p.recap[0] : '']));
const missing = new Set();
texts.forEach(t => tokens(t).forEach(w => { if (/\p{L}/u.test(w) && !lookupWord(lang, w)) missing.add(w.toLowerCase()); }));
console.log(`Ohne Wörterbucheintrag (${missing.size})${missing.size ? ': ' + [...missing].sort().join(' ') : ''}`);

// Antwortlängen: k = 1 deutsche, k = 4 fremdsprachige Antworten; Grenzen wie im Test
const qs = all.flatMap(x => x.parts.flatMap(p => p.q || []));
for (const [k, name] of [[1, 'deutsch'], [4, lang]]) {
  const t = lengthTells(qs.filter(q => q[k]).map(q => q[k]));
  const ok = t.clear === 0 && t.long <= 0.45 * t.n && t.short <= 0.45 * t.n && t.long + t.short >= 0.4 * t.n;
  console.log(`Antwortlängen ${name}: richtige Antwort am längsten ${t.long}, am kürzesten ${t.short}, auffällig lang ${t.clear}, von ${t.n}${ok ? '' : '  ← verletzt die Grenzen'}`);
}
s.parts.forEach((p, i) => (p.q || []).forEach((q, j) => [1, 4].forEach(k => {
  const [x, y, z] = q[k].map(a => a.length);
  if (x >= 1.25 * Math.max(y, z)) console.log(`  Teil ${i + 1}, Frage ${j + 1}: richtige Antwort auffällig lang (${x}/${y}/${z}): ${q[k][0]}`);
})));

// Fragen zu früheren Teilen und Merksätze
s.parts.forEach((p, i) => {
  const own = sentencesOf(p), back = [];
  (p.q || []).forEach((q, j) => {
    if (own.some(x => x.includes(q[2]))) return;
    const k = s.parts.slice(0, i).findIndex(e => sentencesOf(e).some(x => x.includes(q[2])));
    back.push(k < 0 ? `Frage ${j + 1}: Textstelle nirgends gefunden` : `Frage ${j + 1} zu Teil ${k + 1}`);
  });
  (p.keep || []).forEach(([x]) => { if (!own.includes(x)) back.push(`Merksatz kein ganzer Satz des Teils: ${x}`); });
  if (back.length || i >= 2) console.log(`Teil ${i + 1}: ${back.length ? back.join('; ') : 'keine Frage zu einem früheren Teil'}`);
});

// Verbformen zum Lesen
const seen = new Set(), verbs = [];
s.parts.slice(ab - 1).forEach(p => tokens(p.body).forEach(w => {
  const l = w.toLowerCase();
  if (seen.has(l) || !/\p{L}/u.test(l)) return;
  seen.add(l);
  const r = lookupWord(lang, l);
  if (r && r.v) verbs.push(`${l} → ${r.l || '?'}: ${r.de.slice(0, 70)}`);
}));
console.log(`Als Verbform gelesen ab Teil ${ab} (${verbs.length}):`);
verbs.forEach(v => console.log('  ' + v));
