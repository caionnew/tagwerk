// Spanisch: betontes Subjektpronomen (seit 24.121.0). Richtig, wenn der deutsche Satz dieselbe Person nennt und die Verbform dazu
// passt; am Satzanfang, vor dem Verb im Satz und direkt nach dem Verb. Fälle aus den Screenshots vom 2.12.: „¿Qué harías tú?“ galt
// als falsch, „Tú estoy cansado“ und „¿Me diría ella …?“ zu „Würden Sie …“ als richtig.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const judgeX = app.get('judgeX'), BANK = app.get('BANK'), judgeOpts = app.get('judgeOpts'), answersFor = app.get('answersFor');
const item = de => { const it = BANK.es.find(i => i.de === de); assert.ok(it, de); return it; };
const judge = (de, input) => { const it = item(de), ex = { type:'free', id:it.id, norm:'es' }; return judgeX(input, answersFor(ex), 'es', judgeOpts(ex)).res; };

test('Pronomen nach dem Verb: richtig mit passender Person, auch am Satzende', () => {
  assert.equal(judge('Was würdest du tun?', 'Qué harías tú'), 'ok');
  assert.equal(judge('Was würdest du tun?', '¿Tú qué harías?'), 'ok');
  assert.equal(judge('Was würdest du tun?', '¿Qué harías yo?'), 'bad');
  assert.equal(judge('Was würdest du tun?', '¿Qué haría usted?'), 'bad');
  assert.equal(judge('Würden Sie mir bitte sagen, wie spät es ist?', '¿Me diría usted qué hora es, por favor?'), 'ok');
});

test('Höfliches Sie ist usted, nicht ella; „Sie ist“ am Satzanfang ist ella, nicht usted', () => {
  assert.equal(judge('Würden Sie mir bitte sagen, wie spät es ist?', '¿Me diría ella qué hora es, por favor?'), 'bad');
  assert.equal(judge('Sie ist sehr nett.', 'Ella es muy simpática.'), 'ok');
  assert.equal(judge('Sie ist sehr nett.', 'Usted es muy simpática.'), 'bad');
  assert.equal(judge('Sie ist sehr nett.', 'Es usted muy simpática.'), 'bad');
});

test('Pronomen am Satzanfang mit falscher Person oder falscher Verbform ist falsch', () => {
  assert.equal(judge('Ich bin müde.', 'Yo estoy cansado.'), 'ok');
  assert.equal(judge('Ich bin müde.', 'Tú estoy cansado.'), 'bad');
  assert.equal(judge('Er ist intelligent.', 'Él es inteligente.'), 'ok');
  assert.equal(judge('Er ist intelligent.', 'Ella es inteligente.'), 'bad');
  assert.equal(judge('Wir sind fertig.', 'Ellos estamos listos.'), 'bad');
  // Objekt im Deutschen, Subjekt im Spanischen: zählt als dieselbe Person, wenn das Verb passt
  assert.equal(judgeX('Yo tengo frío.', ['Tengo frío.'], 'es', { de:'Mir ist kalt.' }).res, 'ok');
  assert.equal(judgeX('Yo me gusta el libro.', ['Me gusta el libro.'], 'es', { de:'Mir gefällt das Buch.' }).res, 'bad');
  // Unpersönliches hace dazwischen: Das Verb ist dejé
  assert.equal(judgeX('Yo hace un año dejé de fumar.', ['Hace un año dejé de fumar.'], 'es', { de:'Vor einem Jahr habe ich mit dem Rauchen aufgehört.' }).res, 'ok');
});

test('Pronomen im Satz: vor dem Verb, auch über Adverbien hinweg; nicht nach no, Artikel oder Präposition', () => {
  assert.equal(judge('Als ich endlich die Schlüssel fand, war der Zug schon weg.', 'Cuando yo por fin encontré las llaves, el tren ya se había ido.'), 'ok');
  assert.equal(judge('Mach dir keine Sorgen, mir wird schon etwas einfallen.', 'No tú te preocupes, ya se me ocurrirá algo.'), 'bad');
  assert.equal(judgeX('Creo que él tiene razón.', ['Creo que tiene razón.'], 'es', { de:'Ich glaube, dass er recht hat.' }).res, 'ok');
  assert.equal(judgeX('Creo que él siempre tiene razón.', ['Creo que siempre tiene razón.'], 'es', { de:'Ich glaube, dass er immer recht hat.' }).res, 'ok');
  // Am Satzende nur direkt nach dem Verb: „la cabeza“ ist das Subjekt
  assert.equal(judgeX('Me duele la cabeza yo.', ['Me duele la cabeza.'], 'es', { de:'Mir tut der Kopf weh.' }).res, 'bad');
});
