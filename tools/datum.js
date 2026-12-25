#!/usr/bin/env node
// Listet, was die Übung zu Datum und Ordnungszahlen (genDate in src/js/datum.js) sagt: je Satz bis zu sechs Angaben mit Ziffern, Satz,
// anderen üblichen Formen und der Erklärung. tests/unit/datum.test.js vergleicht mit der gelesenen Liste tests/fixtures/datum.txt.
// Nach jeder Änderung an Sätzen, Grenzen, Formen oder Erklärungen: die neuen Zeilen lesen, dann
//   node tools/datum.js --write     (schreibt die Liste neu)
//   node tools/datum.js             (zeigt sie)
const fs = require('fs'), path = require('path');
const { loadApp } = require('../tests/helpers/load.js');
const FILE = path.join(__dirname, '..', 'tests', 'fixtures', 'datum.txt');
// Tage mit Besonderheiten und je ein anderer Monat, damit jeder vorkommt
const DAYS = [[1, 5], [2, 1], [3, 12], [7, 2], [8, 8], [11, 11], [12, 10], [13, 4], [17, 3], [20, 9], [21, 6], [22, 7], [30, 4], [31, 1]];

function listing(app = loadApp()){
  const J = code => JSON.parse(JSON.stringify(app.run(code))), lines = [];
  for (const lang of ['sv', 'es']) {
    J(`DATE_FRAMES.${lang}`).forEach(([tpl, sort, lo, hi, form = ''], fi) => {
      const range = Array.isArray(lo) ? lo : Array.from({ length:(hi || lo) - lo + 1 }, (x, i) => lo + i);
      const os = sort === 'dat' ? [0, 5, 10].map(k => DAYS[(fi + k) % DAYS.length]).map(([n, m]) => ({ n, m, y:0 })) : sort === 'voll' ? [[1, 5, lo], [17, 3, hi], [31, 8, 1987]].map(([n, m, y]) => ({ n, m, y:Math.max(lo, y) }))
        : range.map(n => ({ n, form }));
      lines.push(`# ${lang} ${tpl} (${sort}${sort === 'kung' ? '' : sort === 'dat' ? '' : `, ${Array.isArray(lo) ? lo.join(' ') : `${lo} bis ${hi}`}`}${form ? `, ${form}` : ''})`);
      os.forEach(o => { const d = J(`(() => { const orig = Math.random; Math.random = () => 0.9; try { return dateTask('${lang}', ${fi}, ${JSON.stringify(o)}, '${sort === 'voll' ? 'hear' : 'write'}'); } finally { Math.random = orig; } })()`);
        lines.push(`${d.dig} | ${d.full}${d.also && d.also.length ? ` | auch: ${d.also.join(', ')}` : ''} | ${d.note}`); });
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
