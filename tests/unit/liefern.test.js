// Liefern (tools/liefern.js): Was vor dem Patch stimmen muss. Der Trockenlauf selbst braucht Git und läuft nur beim Liefern
const test = require('node:test'), assert = require('node:assert/strict');
const { faults } = require('../../tools/liefern.js'), { bareJs, bareCss } = require('../../tools/build.js');
const ok = { version:'27.1.14', lock:{ version:'27.1.14', packages:{ '':{ version:'27.1.14' } } }, changelog:'# Änderungen\n\n## 27.1.14\nText\n\n## 27.1.13\n', ideen:'Stand: 1. Januar 2027 (nach 27.1.14)', dirty:'', commits:['27.1.14: Schneller'] };
test('Liefern: eine vergessene Stelle der Version hält den Patch auf', () => {
  assert.deepEqual(faults(ok), []);
  for (const [k, v, want] of [['dirty', ' M src/style.css', /Nicht im Commit/], ['commits', [], /Kein Commit/], ['commits', ['Schneller'], /heißt „Schneller“/], ['changelog', '## 27.1.13\n', /beginnt mit 27\.1\.13/], ['ideen', '(nach 27.1.13)', /IDEEN/], ['lock', { version:'27.1.13', packages:{ '':{ version:'27.1.14' } } }, /package-lock/]]) {
    const f = faults({ ...ok, [k]:v }); assert.equal(f.length, 1, k); assert.match(f[0], want);
  }
});
test('Build ohne Kommentare: nur Kommentare verschwinden, nicht Adressen, Muster und Texte, die so aussehen', () => {
  const js = "// oben\nconst a = 'https://x.test/'; // hinten\n  /* für sich */\nconst b = /\\/\\*x/.test(a) ? `\n  // Text, kein Kommentar\n` : /** @type {any} */ (a);\n/* zwei\n   Zeilen */\nlet c = 1 /* mitten */+ 2;\n";
  assert.equal(bareJs(js), "const a = 'https://x.test/';\nconst b = /\\/\\*x/.test(a) ? `\n  // Text, kein Kommentar\n` : (a);\nlet c = 1 + 2;\n");
  assert.equal(bareCss('/* oben */\na{ content:"/* nein */"; } /* hinten */\n\nb{ color:red; }\n'), 'a{ content:"/* nein */"; } \nb{ color:red; }\n');
});
