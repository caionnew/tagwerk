// Alltagssprache (part_tal.js, ALLTAG): Daten, Zerlegung, Vergleich im Hördiktat
const test = require('node:test'), assert = require('node:assert/strict'), { loadApp } = require('../helpers/load.js');
const app = loadApp(), ALLTAG = app.get('ALLTAG'), parse = app.get('talParse'), align = app.get('dictAlign'), run = app.run;
const all = lang => ALLTAG[lang].flatMap((p, n) => p.map((x, k) => ({ id:`tal-${lang}-${n}-${k}`, raw:x[0], de:x[1], ...parse(x[0], lang) })));
test('Daten: je Sprache zwei Päckchen zu 20, Klammern sauber, nichts doppelt, höchstens zwölf Wörter, jedes Wort nachschlagbar', () => {
  for (const lang of ['sv', 'es']) {
    assert.equal(ALLTAG[lang].map(p => p.length).join(), '20,20'); const xs = all(lang); assert.equal(new Set(xs.map(x => x.target)).size, 40);
    for (const x of xs) {
      assert.doesNotMatch(x.target + x.spoken, /[{}|]/, x.raw); assert.match(x.target, /[.?!]$/, x.raw); assert.ok(x.de.length > 5 && /[.?!]$/.test(x.de), x.raw);
      assert.ok(x.target.split(' ').length <= 12, x.target); assert.equal(x.target.split(' ').length >= x.spoken.split(' ').length, true, x.raw);
      const miss = app.get('tokens')(x.target).filter(w => !/\d/.test(w) && !app.get('lookupWord')(lang, w) && !app.get('properNames')(lang).has(w)); assert.deepEqual([...miss], [], x.target);
    }
  }
});
test('Zerlegung: geschrieben, gesprochen, Zuordnung; gleiche Schreibweisen (i kväll, ikväll) zählen nicht als Unterschied', () => {
  const x = parse('{Vad|Va} ska {du|ru} göra {i kväll|ikväll}?', 'sv');
  assert.deepEqual([x.target, x.spoken, x.html], ['Vad ska du göra i kväll?', 'Va ska ru göra ikväll?', '<b>Va</b> ska <b>ru</b> göra ikväll?']); assert.equal(JSON.stringify([...x.say]), '[["vad","va"],["du","ru"]]');
  assert.equal(JSON.stringify([...parse('Vi får se {vad|va} som händer {i morgon|imorron}.', 'sv').say]), '[["vad","va"],["imorgon","imorron"]]');
});
test('Vergleich: der geschriebene Satz ist richtig; wer schreibt, was klingt, hat alles gehört und nichts falsch', () => {
  for (const lang of ['sv', 'es']) for (const x of all(lang)) {
    const ok = align(x.target, x.target, lang, x.say); assert.ok(!ok.sp.length && !ok.near.length && !ok.extra.length, x.target);
    const as = align(x.target, x.spoken, lang, x.say); assert.equal(as.sp.length, 0, `${x.spoken}: ${JSON.stringify(as.sp)}`); assert.equal(as.heard, as.n, x.spoken);
  }
  const it = app.get('itemById')('tal-es-0-2'); assert.equal(it.target, 'Estoy cansado de decírselo.');
  const al = align(it.target, 'Estoy cansao de decírselo', 'es', it.say); assert.equal(al.near.length, 1);
  assert.equal(app.get('dictNearWhy')('es', app.get('dictWords')(it.target), al.near[0], it.say), '‹cansado› klingt im Gespräch wie ‹cansao›.');
  // Gleichklänge ohne eigene Zeile: haber statt a ver, tubo statt tuvo, och statt att
  assert.equal(align('A ver si quedamos un día de estos.', 'haber si quedamos un día de estos', 'es').sp.length, 0);
  assert.equal(align('Tuvo que irse antes de tiempo.', 'tubo que irse antes de tiempo', 'es').sp.length, 0);
  assert.equal(align('Glöm inte att låsa när du går.', 'Glöm inte och låsa när du går', 'sv').sp.length, 0);
  assert.equal(align('De sa att de skulle komma vid sju.', 'Dem sa att dem skulle komma vid sju', 'sv').sp.length, 0);
});
test('Ohne Aufnahme gibt es die Übung nicht; kein Eintrag in Wiederholung oder Stufe', () => {
  assert.equal(run("talReady('sv')"), false); assert.equal(run("itemById('tal-sv-9-1')"), undefined);
  run(`DB = freshDB(); S.lang = 'sv'; { const W = itemById('tal-sv-0-5'); noteEar('sv', W.target, dictAlign(W.target, 'Glöm inte låsa när du går', 'sv', W.say), true); }`);
  assert.equal(run('DB.ear.sv.p'), undefined); assert.deepEqual([...run('DB.ear.sv.w.a')], [1, 1]);
  assert.equal(run("dictQuiet({ type:'dict', id:'tal-sv-0-5' }).gen"), 'spot_sv');
});
