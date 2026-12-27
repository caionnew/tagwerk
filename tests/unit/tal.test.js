// Alltagssprache (part_tal.js, ALLTAG): Daten, Zerlegung, Vergleich im Hördiktat
const test = require('node:test'), assert = require('node:assert/strict'), { loadApp } = require('../helpers/load.js');
const app = loadApp(), ALLTAG = app.get('ALLTAG'), parse = app.get('talParse'), align = app.get('dictAlign'), run = app.run;
const all = lang => ALLTAG[lang].flatMap((p, n) => p.map((x, k) => ({ id:`tal-${lang}-${n}-${k}`, raw:x[0], de:x[1], ...parse(x[0], lang) })));
test('Daten: je Sprache zwei Päckchen zu 20, Klammern sauber, nichts doppelt, höchstens zwölf Wörter, jedes Wort nachschlagbar', () => {
  for (const lang of ['sv', 'es']) {
    assert.equal(ALLTAG[lang].map(p => p.length).join(), '20,20'); const xs = all(lang); assert.equal(new Set(xs.map(x => x.target)).size, 40);
    for (const x of xs) {
      assert.doesNotMatch(x.target + x.spoken, /[{}|~]/, x.raw); assert.match(x.target, /[.?!]$/, x.raw); assert.ok(x.de.length > 5 && /[.?!]$/.test(x.de), x.raw);
      assert.ok(x.target.split(' ').length <= 12, x.target); assert.equal(x.target.split(' ').length >= x.spoken.split(' ').length, true, x.raw);
      const miss = app.get('tokens')(x.target).filter(w => !/\d/.test(w) && !app.get('lookupWord')(lang, w) && !app.get('properNames')(lang).has(w)); assert.deepEqual([...miss], [], x.target);
    }
  }
});
test('Zerlegung: geschrieben, gesprochen, Zuordnung; gleiche Schreibweisen (i kväll, ikväll) zählen nicht als Unterschied', () => {
  const x = parse('{Vad|Va} ska {du|ru} göra {i kväll|ikväll}?', 'sv');
  assert.deepEqual([x.target, x.spoken, x.html], ['Vad ska du göra i kväll?', 'Va ska ru göra ikväll?', '<b>Va</b> ska <b>ru</b> göra ikväll?']); assert.equal(JSON.stringify([...x.say]), '[["vad","va"],["du","ru"]]');
  // ~ klingt so, die Stimme bekommt aber die normale Schreibung
  const y = parse('Glöm inte {att~å} säga {något|nåt}.', 'sv'); assert.deepEqual([y.spoken, y.html], ['Glöm inte att säga nåt.', 'Glöm inte <b>å</b> säga <b>nåt</b>.']); assert.equal(y.say.get('att'), 'å');
  assert.equal(JSON.stringify([...parse('Vi får se {vad|va} som händer {i morgon|imorron}.', 'sv').say]), '[["vad","va"],["imorgon","imorron"]]');
});
test('Vergleich: der geschriebene Satz ist richtig; wer schreibt, was klingt, hat alles gehört und nichts falsch', () => {
  for (const lang of ['sv', 'es']) for (const x of all(lang)) {
    const ok = align(x.target, x.target, lang, x.say); assert.ok(!ok.sp.length && !ok.near.length && !ok.extra.length, x.target);
    const heard = x.html.replace(/<[^>]+>/g, ''), as0 = align(x.target, heard, lang, x.say); assert.equal(as0.sp.length, 0, heard); assert.equal(as0.heard, as0.n, heard);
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
test('Schwedisch liest die Stimme fast überall normal geschrieben (Hörtest): kein å, dom, va, ru im Text für sie', () => {
  for (const x of all('sv')) assert.doesNotMatch(x.spoken, /(^|\s)(å|dom|va|ru|sku|ja|e|ä)(?=[\s.?!,])/i, x.spoken);
  assert.ok(all('es').some(x => /cansao/.test(x.spoken)));
});
test('Spanisch in zwei Fassungen: erst deutlich, ganz verstanden dann wie unter Freunden; ab Stufe 4 gleich so; Schwedisch nur eine', () => {
  const t = JSON.stringify([...Array(21).keys()].map(i => i * 3));
  run(`DB = freshDB(); S.lang = 'es'; globalThis.fetch = () => Promise.reject(new Error('x')); tonCanWas = tonCan; TON.list = {}; ['es', 'sv'].forEach(l => [0, 1].forEach(p => [false, true].forEach(d => { if (l === 'es' || !d) TON.list[talKey(l, p, d)] = { f:'x', h:hash(talText(l, p, d)), t:${t} }; })));`.replace("tonCanWas = tonCan; ", ''));
  const ids = l => JSON.parse(run(`JSON.stringify(talPick('${l}', 10).map(i => i.id))`));
  run('DB.ear = { es:{ l:2 }, sv:{ l:2 } }'); assert.ok(ids('es').every(x => x.endsWith('d'))); assert.ok(ids('sv').every(x => !x.endsWith('d')));
  run('DB.ear.es.l = 4'); assert.ok(ids('es').every(x => !x.endsWith('d'))); run('DB.ear.es.l = 2');
  const it = "itemById('tal-es-0-2d')"; assert.equal(run(`${it}.target`), 'Estoy cansado de decírselo.'); assert.equal(run(`talOther(${it}).id`), 'tal-es-0-2'); assert.equal(run("talOther(itemById('tal-es-0-2')).id"), 'tal-es-0-2d'); assert.equal(run("talOther(itemById('tal-sv-0-2'))"), null);
  run(`talGot(${it}, dictAlign(${it}.target, 'Estoy cansado', 'es'))`); assert.equal(run('DB.ear.es.t.length'), 0);
  run(`talGot(${it}, dictAlign(${it}.target, 'Estoy cansado de decírselo', 'es'))`); assert.equal(run('DB.ear.es.t.join()'), '2');
  run('DB.used.recentPick = {}'); const next = JSON.parse(run("JSON.stringify(talPick('es', 40).map(i => i.id))")); assert.ok(next.includes('tal-es-0-2')); assert.equal(next.filter(x => x.endsWith('d')).length, 39);
  assert.match(run(`talSaid(${it})`), /data-a="talsay" data-id="tal-es-0-2".*Unter Freunden.*<b>cansao<\/b>/); assert.match(run("talSaid(itemById('tal-es-0-2'))"), /Gesprochen.*<b>cansao<\/b>.*data-id="tal-es-0-2d".*Deutlich gesprochen/);
  assert.match(run("talSaid(itemById('tal-sv-0-5'))"), /Gesprochen.*<b>å<\/b> låsa/); assert.doesNotMatch(run("talSaid(itemById('tal-sv-0-5'))"), /talsay/);
});
test('Tempo: ruhig und zügig aus Text und Länge; Nacherzählen wählt nach der Stufe im Hördiktat', () => {
  assert.equal(run("tonSyl('es', 'La guerra que quiero')"), 6); assert.equal(run("tonSyl('sv', 'Vi går ut nu')"), 4);
  assert.deepEqual([3, 4.3, 5].map(v => run(`tonPace('sv', 'a '.repeat(100), { t:[0, ${100 / v}] })`)), ['ruhig', '', 'zügig']); assert.equal(run("tonPace('sv', 'a', null)"), '');
  run(`DB = freshDB(); TON.list = {}; TELL.es.forEach((s, i) => { const b = tellBody(s); TON.list['es:nz-' + s.id] = { h:hash(b), t:[0, tonSyl('es', b) / (4 + (i * 5 % 12) / 10)] }; });`);
  const v = id => run(`tonTempo('es', tellBody(TELL.es.find(s => s.id === '${id}')), TON.list['es:nz-${id}'])`), pick = l => { run(`DB.ear = { es:{ l:${l} } }`); return v(run("tellNext('es')")); };
  assert.equal(pick(1).toFixed(1), '4.0'); assert.equal(pick(5).toFixed(1), '5.1'); assert.ok(pick(3) > 4.3 && pick(3) < 4.8);
  // Fehlt eine Aufnahme, bleibt es bei der Reihenfolge
  run("delete TON.list['es:nz-' + TELL.es[3].id]"); assert.equal(run("tellNext('es')"), run('TELL.es[0].id'));
});
