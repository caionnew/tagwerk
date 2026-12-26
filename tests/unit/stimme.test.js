// Welche Stimme liest vor (seit 26.12.48): Kürzel aller Browser, Land der Sprache zuerst, neuronale vor alten, eigene Wahl
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp({ voices:true }), run = app.run;
const names = (vs, lang) => { run(`DB = freshDB(); speechSynthesis.getVoices = () => ${JSON.stringify(vs)}`); return JSON.parse(run(`JSON.stringify(voicesFor('${lang}').map(v => v.name))`)); };

test('Kürzel: Chrome und Samsung (sv_SE), Firefox auf Android (swe-SE-f000, spa-ESP-default), sonst sv-SE; Estnisch ist nicht Spanisch', () => {
  const vs = ['sv_SE', 'swe-SE-f000', 'sv-SE', 'est-EE-f000', 'spa-ESP-default', 'es_ES', 'eng-US-f000'].map(lang => ({ lang, name:lang }));
  assert.deepEqual(names(vs, 'sv'), ['sv_SE', 'swe-SE-f000', 'sv-SE']);
  assert.deepEqual(names(vs, 'es'), ['spa-ESP-default', 'es_ES']);
});
test('Spanien vor den USA und Mexiko, darunter neuronale vor alten; ohne Stimme aus Spanien eine andere', () => {
  const vs = [{ lang:'es-US', name:'Google español de Estados Unidos' }, { lang:'es-ES', name:'Microsoft Helena' }, { lang:'es-MX', name:'Microsoft Dalia Online (Natural)' }, { lang:'es-ES', name:'Microsoft Elvira Online (Natural)' }];
  assert.deepEqual(names(vs, 'es'), ['Microsoft Elvira Online (Natural)', 'Microsoft Helena', 'Microsoft Dalia Online (Natural)', 'Google español de Estados Unidos']);
  assert.deepEqual(names(vs.slice(0, 1), 'es'), ['Google español de Estados Unidos']);
  assert.equal(run(`voiceFor('sv')`), null);
});
test('Eigene Wahl gilt, solange es die Stimme gibt; Einstellungen: Auswahl nur bei mehreren, sonst der Name', () => {
  names([{ lang:'es-ES', name:'A' }, { lang:'es-ES', name:'B' }, { lang:'sv-SE', name:'C' }], 'es');
  run(`DB.settings.voice = { es:'B' }`); assert.equal(run(`voiceFor('es').name`), 'B');
  const h = run('voiceRows()');
  assert.match(h, /<select data-voice="es"[^>]*><option>A<\/option><option selected>B<\/option><\/select>/);
  assert.match(h, /<span class="rt">Schwedisch<\/span><span class="rd">C<\/span>/);
  run(`DB.settings.voice = { es:'weg' }`); assert.equal(run(`voiceFor('es').name`), 'A');
});
test('Seseo nach der Stimme, die liest: „spa-ESP“ ist Spanien, „spa-MEX“ nicht', () => {
  names([{ lang:'spa-ESP-default', name:'x' }], 'es'); assert.equal(run('esSeseo()'), false);
  names([{ lang:'spa-MEX-default', name:'x' }], 'es'); assert.equal(run('esSeseo()'), true);
});
