// Klick-Verteiler (seit 24.170.0 eine Tabelle ACTIONS in part_events.js statt eines switch): Jedes data-a, das eine Vorlage fest
// setzt, hat einen Handler; kein Name ist doppelt vergeben.
const test = require('node:test'), assert = require('node:assert/strict');
const fs = require('fs'), path = require('path'), espree = require('espree');
const SRC = path.join(__dirname, '../../src/js');
const ev = fs.readFileSync(path.join(SRC, 'part_events.js'), 'utf8');
const ast = espree.parse(ev, { ecmaVersion:'latest' });
const decl = name => ast.body.filter(s => s.type === 'VariableDeclaration').flatMap(s => s.declarations).find(d => d.id.name === name);
const keys = node => node.init.properties.map(p => p.key.name || p.key.value);
test('Klick-Verteiler: jedes feste data-a hat einen Handler, keiner ist doppelt', () => {
  const own = keys(decl('ACTIONS')), alias = keys(decl('ACTION_ALIAS')), all = own.concat(alias);
  assert.equal(new Set(all).size, all.length, 'doppelter Name');
  decl('ACTION_ALIAS').init.properties.forEach(p => assert.ok(own.includes(p.value.value), `Alias ${p.key.name} zeigt auf ${p.value.value}`));
  const code = fs.readdirSync(SRC).map(f => fs.readFileSync(path.join(SRC, f), 'utf8')).join('\n');
  const used = new Set([...code.matchAll(/data-a="([A-Za-z0-9_-]+)"/g)].map(m => m[1]));
  assert.deepEqual([...used].filter(a => !all.includes(a)).sort(), []);
});
