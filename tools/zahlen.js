#!/usr/bin/env node
// Listet, was die Zahlen-Übung (genNum in src/js/forms.js) sagt: je Satz die kleinste und die größte Zahl und bis zu vier dazwischen,
// mit Ziffern, Satz, weiteren üblichen Formen und der Erklärung beim Schreiben. tests/unit/zahlen.test.js vergleicht mit der gelesenen
// Liste tests/fixtures/zahlen.txt. Ändern sich Sätze, Grenzen, Zahlwörter oder Erklärungen: die neuen Zeilen lesen (Zahlwort richtig?
// Satz idiomatisch, auch mit dieser Zahl? Erklärung wahr?), dann
//   node tools/zahlen.js --write     (schreibt die Liste neu)
//   node tools/zahlen.js             (zeigt sie)
const fs = require('fs'), path = require('path');
const { loadApp } = require('../tests/helpers/load.js');
const FILE = path.join(__dirname, '..', 'tests', 'fixtures', 'zahlen.txt');
// Zahlen mit Besonderheiten: auf 1, runde Hunderter, cien und ciento, quinientos, mil, Jahre um 2000, große
const PROBE = [16, 21, 31, 47, 60, 100, 101, 115, 199, 256, 453, 500, 700, 921, 1001, 1100, 1500, 1658, 1987, 2000, 2005, 2024, 2500, 4268, 7700, 9977, 12000, 16000, 45000, 85000, 250000, 700000];

function listing(app = loadApp()){
  const J = code => JSON.parse(JSON.stringify(app.run(code))), lines = [];
  // Die gewöhnliche Form (Zufall 0,9); beim Schreiben stehen die anderen üblichen unter „auch“
  const task = (lang, fi, n, year) => J(`(() => { const orig = Math.random; Math.random = () => 0.9; try { return numTask('${lang}', ${fi}, ${n}, ${year}, 'write'); } finally { Math.random = orig; } })()`);
  const one = n => n % 10 === 1 && n % 100 !== 11;
  for (const lang of ['sv', 'es']) {
    J(`NUM_FRAMES.${lang}`).forEach(([tpl, sizes, unit, lo, hi, , flag = ''], fi) => {
      const year = sizes === 'jahr';
      // Dieselben Ausschlüsse wie in genNum
      const ok = n => year || !((n >= 2000 && one(Math.floor(n / 1000))) || (one(n) && (lang === 'sv' ? !!unit : flag === 'x')));
      const mid = PROBE.filter(n => n > lo && n < hi && ok(n)), step = Math.max(1, Math.ceil(mid.length / 4));
      const ns = [...new Set([lo, ...mid.filter((n, i) => i % step === 0).slice(0, 4), hi])].filter(ok);
      lines.push(`# ${lang} ${tpl} (${sizes}, ${lo} bis ${hi}${flag ? ', ' + flag : ''})`);
      ns.forEach(n => { const d = task(lang, fi, n, year); lines.push(`${d.dig.replace(/\u00a0/g, ' ')}${d.sym ? ' ' + d.sym : ''} | ${d.full}${d.also.length ? ` | auch: ${d.also.join(', ')}` : ''}${d.note ? ` | ${d.note}` : ''}`); });
    });
  }
  return lines.join('\n') + '\n';
}
module.exports = { listing, FILE };

if (require.main === module) {
  const text = listing();
  if (process.argv.includes('--write')) { fs.writeFileSync(FILE, text); console.log('geschrieben: ' + path.relative(process.cwd(), FILE)); }
  else process.stdout.write(text);
}
