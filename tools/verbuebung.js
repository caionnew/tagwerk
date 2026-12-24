#!/usr/bin/env node
// Listet alles, was die Übung „Verbformen“ (src/js/part_verb.js) fragen und sagen kann: je Verb und Zeitform ein Satz, die Formen
// mit ihrem Muster und die Erklärungen. tests/unit/verben.test.js vergleicht mit der gelesenen Liste tests/fixtures/verbuebung.txt.
// Ändern sich Verben, Ergänzungen, Muster oder Erklärungen: die neuen Zeilen lesen (Form richtig? Satz idiomatisch? Erklärung wahr?), dann
//   node tools/verbuebung.js --write     (schreibt die Liste neu)
//   node tools/verbuebung.js             (zeigt sie)
const fs = require('fs'), path = require('path');
const { loadApp } = require('../tests/helpers/load.js');
const FILE = path.join(__dirname, '..', 'tests', 'fixtures', 'verbuebung.txt');

function listing(app = loadApp()){
  const J = code => JSON.parse(JSON.stringify(app.run(code))), lines = [];
  for (const lang of ['es', 'sv']) {
    // Satz mit der ersten Person der Liste, damit die Zeile fest ist (die Übung würfelt unter él, ella, usted)
    const rows = J(`(() => { const orig = Math.random; Math.random = () => 0; try { return vfCells('${lang}').map(c => ({ inf:c.inf, t:c.t, i:c.i, k:c.k, f:vfForms(c).join('/'), s:vfTask(c).full, why:verbWhy(c) })); } finally { Math.random = orig; } })()`);
    const by = new Map();
    rows.forEach(r => { const k = `${r.inf} ${r.t}`; if (!by.has(k)) by.set(k, []); by.get(k).push(r); });
    by.forEach((L, k) => {
      lines.push(`# ${lang} ${k} | ${L[0].s}`);
      lines.push(L.map(r => `${r.f} [${r.k.split(':').pop()}]`).join(' · '));
      [...new Set(L.map(r => r.why).filter(Boolean))].forEach(w => lines.push(`  ${w}`));
    });
  }
  return lines.join('\n') + '\n';
}
module.exports = { listing, FILE };

if (require.main === module) {
  const text = listing();
  if (process.argv.includes('--write')) { fs.writeFileSync(FILE, text); console.log('geschrieben: ' + path.relative(process.cwd(), FILE)); }
  else process.stdout.write(text);
  console.error(`${text.split('\n').filter(l => l.startsWith('# es ')).length} spanische und ${text.split('\n').filter(l => l.startsWith('# sv ')).length} schwedische Verben mit Zeitform`);
}
