#!/usr/bin/env node
// Typprüfung des ganzen Skripts (seit 26.12.23), ohne den Code umzuschreiben: TypeScript leitet die Typen aus dem JavaScript ab und
// meldet, was nicht zusammenpasst: zu viele Argumente, Eigenschaften, die es an einem Objekt nicht gibt, Vergleiche, die nie zutreffen.
// Alle Quelldateien in Bau-Reihenfolge hintereinander, wie in tools/lint.js. Angaben zum Browser: tools/typen.d.ts.
// Aufruf: node tools/typen.js   (läuft auch als Einheitstest in tests/unit/lint.test.js und mit npm run lint)
const fs = require('fs'), os = require('os'), path = require('path');
const { spawnSync } = require('child_process');
const { ORDER } = require('./build.js');
const SRC = path.join(__dirname, '..', 'src');

function typen(){
  let line = 1;
  const files = ORDER.map(f => { const text = fs.readFileSync(path.join(SRC, f), 'utf8'), x = { f, text, start:line }; line += text.split('\n').length; return x; });
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'typen-'));
  try {
    fs.writeFileSync(path.join(dir, 'app.js'), files.map(x => x.text).join('\n'));
    fs.copyFileSync(path.join(__dirname, 'typen.d.ts'), path.join(dir, 'typen.d.ts'));
    fs.writeFileSync(path.join(dir, 'tsconfig.json'), JSON.stringify({ files:['typen.d.ts', 'app.js'],
      compilerOptions:{ allowJs:true, checkJs:true, noEmit:true, strict:false, noImplicitAny:true, target:'es2023', lib:['es2023', 'dom', 'dom.iterable'], types:[], skipLibCheck:true } }));
    const tsc = path.join(path.dirname(require.resolve('typescript/package.json')), 'bin', 'tsc');
    const run = spawnSync(process.execPath, [tsc, '-p', dir, '--pretty', 'false'], { encoding:'utf8', maxBuffer:1e8 }), out = run.stdout + run.stderr;
    const found = [...out.matchAll(/^(\S+)\((\d+),\d+\): error (TS\d+): (.*)$/gm)].map(([, file, l, code, message]) => {
      if (!/app\.js$/.test(file)) return { file:'tools/typen.d.ts', line:+l, rule:code, message };
      const x = files.filter(y => y.start <= +l).pop();
      return { file:'src/' + x.f, line:+l - x.start + 1, rule:code, message };
    }).filter(m => !/^TS7/.test(m.rule));
    // Lief die Prüfung gar nicht, darf das nicht wie „keine Funde“ aussehen
    if (!/error TS7/.test(out) && !found.length) throw new Error(`Typprüfung lief nicht: ${out.slice(0, 400) || run.error}`);
    return found;
  } finally { fs.rmSync(dir, { recursive:true, force:true }); }
}
module.exports = { typen };

if (require.main === module) {
  const found = typen();
  found.forEach(m => console.log(`${m.file}:${m.line}  ${m.message}  (${m.rule})`));
  console.log(found.length ? `${found.length} Funde` : 'Keine Funde');
  process.exitCode = found.length ? 1 : 0;
}
