// Statische Prüfung des ganzen Skripts (tools/lint.js): keine undefinierten oder doppelten Namen, keine doppelten Schlüssel,
// keine unbenutzten Variablen. Fängt Kollisionen zwischen Dateien, bevor sie auf dem Handy auffallen.
const test = require('node:test'), assert = require('node:assert');
const { lint, lintTests } = require('../../tools/lint.js'), { typen } = require('../../tools/typen.js');
test('ESLint findet im Gesamtskript nichts', async () => {
  const found = await lint();
  assert.deepStrictEqual(found.map(m => `${m.file}:${m.line} ${m.message}`), []);
});
test('ESLint findet in Tests und Werkzeugen nichts (unbenutzte oder undefinierte Namen)', async () => {
  const found = await lintTests();
  assert.deepStrictEqual(found.map(m => `${m.file}:${m.line} ${m.message}`), []);
});
test('Typprüfung (26.12.23): im Gesamtskript passt alles zusammen', () => {
  assert.deepStrictEqual(typen().map(m => `${m.file}:${m.line} ${m.message}`), []);
});
