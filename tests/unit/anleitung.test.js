// CLAUDE.md (Anleitung für die Arbeit am Repo) bleibt aktuell: Jede genannte Datei existiert, jedes Modul und jede Datendatei ist genannt.
const test = require('node:test'), assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..'), text = fs.readFileSync(path.join(ROOT, 'CLAUDE.md'), 'utf8');
const DIRS = ['', 'src', 'src/js', 'src/data', 'tests/unit', 'tests/e2e', 'tests/helpers', 'tools', 'docs'];
test('CLAUDE.md: jede genannte Datei existiert', () => {
  // Platzhalter (tagwerk-*.patch, <version>) und das Build-Ergebnis dist/ ausgenommen
  const names = [...new Set(text.match(/[\w./*<>-]+\.(?:js|md|sh|json|css|html)\b/g) || [])].filter(n => !/[*<>]/.test(n) && !n.startsWith('dist/'));
  const missing = names.filter(n => (n.includes('/') ? !fs.existsSync(path.join(ROOT, n)) : !DIRS.some(d => fs.existsSync(path.join(ROOT, d, n)))));
  assert.deepEqual(missing, []);
});
test('CLAUDE.md: jedes Modul und jede Datendatei steht in der Code-Landkarte', () => {
  const files = ['src/js', 'src/data'].flatMap(d => fs.readdirSync(path.join(ROOT, d)).filter(f => f.endsWith('.js')));
  assert.deepEqual(files.filter(f => !text.includes(f)), []);
});
test('tools/pruefen.js: jede Quelldatei hat ihre Browser-Tests, und die gibt es', () => {
  const { SPECS } = require('../../tools/pruefen.js'), files = ['style.css', 'index.html', ...['src/js', 'src/data'].flatMap(d => fs.readdirSync(path.join(ROOT, d)))];
  assert.deepEqual([files.filter(f => SPECS[f] == null), Object.keys(SPECS).filter(f => !files.includes(f))], [[], []]);
  assert.deepEqual([...new Set(Object.values(SPECS).flatMap(s => s.split(' ').filter(Boolean)))].filter(s => !fs.existsSync(path.join(ROOT, 'tests/e2e', `${s}.spec.js`))), []);
});
test('tools/pruefen.js: findet Browser-Tests, die einen entfernten Text erwarten', () => {
  const { goneTexts } = require('../../tools/pruefen.js'), before = "d:'Ein ausgezeichneter Artikel', t:'Lesetexte', v:'Zu wenige Aufgaben'", now = "d:'Ein guter Artikel', t:'Lesetexte', v:'Noch offen'";
  assert.deepEqual(goneTexts("await expect(w).toHaveText('Ein ausgezeichneter Artikel');\nawait expect(k).toHaveText('Lesetexte');", before, now), ['Ein ausgezeichneter Artikel']);
  assert.deepEqual(goneTexts('toHaveText(/(besser|Zu wenige)/); toHaveText(`${n} Zu wenige Aufgaben`)', before, now), ['Zu wenige', 'Zu wenige Aufgaben']);
  // Was nie im Quelltext stand (Eingaben, Kommentare), zählt nicht
  assert.deepEqual(goneTexts("// 'Ein ausgezeichneter Artikel'\nfill('min egen mening')", before, now), []);
});
test('CLAUDE.md: keine Versionsnummer und keine Testzahlen (die ändern sich mit jedem Update)', () => {
  assert.doesNotMatch(text, /\b2\d\.\d{1,3}\.\d{1,3}\b/);
  assert.doesNotMatch(text, /\(zurzeit \d+\)/);
});
