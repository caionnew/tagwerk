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
test('Ohne Aufnahme gibt es die Übung nicht; kein Eintrag in Wiederholung, wohl aber für die Hörstufe', () => {
  assert.equal(run("talReady('sv')"), false); assert.equal(run("itemById('tal-sv-9-1')"), undefined);
  run(`DB = freshDB(); S.lang = 'sv'; { const W = itemById('tal-sv-0-5'); noteEar(W, dictAlign(W.target, 'Glöm inte låsa när du går', 'sv', W.say)); }`);
  assert.equal(run('DB.ear.sv.n'), 1, 'zählt für die Hörstufe'); assert.deepEqual([...run('DB.ear.sv.w.a')], [1, 1]);
  assert.equal(run("dictQuiet({ type:'dict', id:'tal-sv-0-5' }).gen"), 'spot_sv');
});
test('Schwedisch liest die Stimme fast überall normal geschrieben (Hörtest): kein å, dom, va, ru im Text für sie', () => {
  for (const x of all('sv')) assert.doesNotMatch(x.spoken, /(^|\s)(å|dom|va|ru|sku|ja|e|ä)(?=[\s.?!,])/i, x.spoken);
  assert.ok(all('es').some(x => /cansao/.test(x.spoken)));
});
test('Spanisch in zwei Fassungen: die passt, die zur Hörstufe passt; deutlich ganz verstanden, dann wie unter Freunden; Schwedisch nur eine', () => {
  const t = JSON.stringify([...Array(21).keys()].map(i => i * 3));
  run(`DB = freshDB(); S.lang = 'es'; globalThis.fetch = () => Promise.reject(new Error('x')); tonCanWas = tonCan; TON.list = {}; ['es', 'sv'].forEach(l => [0, 1].forEach(p => [false, true].forEach(d => { if (l === 'es' || !d) TON.list[talKey(l, p, d)] = { f:'x', h:hash(talText(l, p, d)), t:${t} }; })));`.replace("tonCanWas = tonCan; ", ''));
  const ids = l => JSON.parse(run(`JSON.stringify(talPick('${l}', 10).map(i => i.id))`));
  // Normales Tempo: deutlich sind die Sätze B1, wie unter Freunden eine halbe Stufe mehr
  run("['es', 'sv'].forEach(l => [0, 1].forEach(p => [false, true].forEach(d => { const e = TON.list[talKey(l, p, d)]; if (e) { const secs = tonSyl(l, talText(l, p, true)) / TON_NORM[l]; e.t = e.t.map((_, i) => i * secs / 20); } })))");
  const clear = l => ids(l).filter(x => x.endsWith('d')).length; run('DB.ear = { es:{ h:2.6, n:20 }, sv:{ h:2.6, n:20 } }'); assert.equal(clear('es'), 10); assert.equal(clear('sv'), 0);
  run('DB.ear.es.h = 4.6'); assert.equal(clear('es'), 0); run('DB.ear.es.h = 3.6; DB.used.recentPick = {}'); const mixed = clear('es'); assert.ok(mixed > 0 && mixed < 10, `gemischt: ${mixed}`); run('DB.ear.es.h = 2.6');
  const it = "itemById('tal-es-0-2d')"; assert.equal(run(`${it}.target`), 'Estoy cansado de decírselo.'); assert.equal(run(`talOther(${it}).id`), 'tal-es-0-2'); assert.equal(run("talOther(itemById('tal-es-0-2')).id"), 'tal-es-0-2d'); assert.equal(run("talOther(itemById('tal-sv-0-2'))"), null);
  run(`talGot(${it}, dictAlign(${it}.target, 'Estoy cansado', 'es'))`); assert.equal(run('DB.ear.es.t.length'), 0);
  run(`talGot(${it}, dictAlign(${it}.target, 'Estoy cansado de decírselo', 'es'))`); assert.equal(run('DB.ear.es.t.join()'), '2');
  run('DB.used.recentPick = {}'); const next = JSON.parse(run("JSON.stringify(talPick('es', 40).map(i => i.id))")); assert.ok(next.includes('tal-es-0-2')); assert.equal(next.filter(x => x.endsWith('d')).length, 39, 'nur der verstandene kommt anders');
  assert.match(run(`talSaid(${it})`), /data-a="talsay" data-id="tal-es-0-2".*Unter Freunden.*<b>cansao<\/b>/); assert.match(run("talSaid(itemById('tal-es-0-2'))"), /Gesprochen.*<b>cansao<\/b>.*data-id="tal-es-0-2d".*Deutlich gesprochen/);
  assert.match(run("talSaid(itemById('tal-sv-0-5'))"), /Gesprochen.*<b>å<\/b> låsa/); assert.doesNotMatch(run("talSaid(itemById('tal-sv-0-5'))"), /talsay/);
});
test('Einatmen vor dem Satz fällt weg, ein leiser Anlaut bleibt (speechEdge)', () => {
  const SR = 24000, edge = app.get('speechEdge'); let seed = 7; const zufall = () => (seed = (seed * 16807) % 2147483647) / 1073741823.5 - 1;
  // [Art, Dauer in s, Pegel]: Rauschen (Atem oder s), Stille, Stimme mit 140 Hz
  const ton = (...T) => { const o = []; for (const [art, s, g] of T) for (let i = 0; i < s * SR; i++) o.push(art === 'still' ? zufall() * 1e-4 : g * (art === 'atem' ? zufall() : [1, 2, 3, 4].reduce((q, k) => q + Math.sin(2 * Math.PI * 140 * k * i / SR) / k, 0) / 2)); return Float32Array.from(o); };
  const anfang = (text, ...T) => edge(ton(...T, ['stimme', 1, 0.3], ['still', 0.5]), SR, text)[0] / 100, nah = (x, y) => assert.ok(Math.abs(x - y) <= 0.04, `${x} statt ${y}`);
  nah(anfang('Vad är det?', ['still', 0.1], ['atem', 0.3, 0.02], ['still', 0.15]), 0.53);
  nah(anfang('Vad är det?', ['still', 0.1], ['atem', 0.15, 0.02]), 0.23);       // Atem geht direkt in die Stimme über
  nah(anfang('Hon sa det.', ['still', 0.1], ['atem', 0.3, 0.02], ['still', 0.15]), 0.52);
  nah(anfang('Ska vi gå?', ['still', 0.1], ['atem', 0.12, 0.03], ['still', 0.07]), 0.07); // s, Verschluss, a: gehört zum Wort
  nah(anfang('No lo sé.', ['still', 0.1]), 0.08);
  // Hinten bleibt ein kurzer Rest, ohne Sprache alles
  assert.equal(edge(ton(['still', 0.1], ['stimme', 1, 0.3], ['still', 1]), SR, 'No')[1], 130); assert.deepEqual([...edge(ton(['still', 0.5]), SR, 'No')], [0, 50]);
});
// Bis 26.12.75 hing es am geraden Tag, Hörstücke auch: In einer Sprache kam nie Alltagssprache, in der anderen nur
test('„Está …“: das leise e vor dem s bleibt dran; bei anderen Vokalen beginnt der Satz weiter mit dem Klang', () => {
  // 0,3 s Stille, 40 ms leises e, 80 ms Zischen, 30 ms Stille, dann laut
  const sr = 24000, x = new Float32Array(sr), put = (a, b, f) => { for (let i = Math.round(a * sr); i < b * sr; i++) x[i] = f(i); }; let s = 1; const rnd = () => ((s = s * 16807 % 2147483647) / 2147483647 - 0.5);
  put(0.3, 0.34, i => 0.012 * Math.sin(i * 0.1) * Math.sin((i - 0.3 * sr) / (0.04 * sr) * Math.PI)); put(0.34, 0.42, () => 0.05 * rnd()); put(0.45, 0.8, i => 0.4 * Math.sin(i * 0.05) + 0.1 * Math.sin(i * 0.1));
  const e = app.get('speechEdge'), es = e(x, sr, 'Está en casa.')[0], a = e(x, sr, 'Ahora en casa.')[0]; assert.ok(es <= 31, `Está ab ${es}`); assert.ok(a > es, `Ahora ab ${a}`);
});
test('Im Tagwerk: jedes zweite Diktat ist Alltagssprache, je Sprache gezählt, ohne Aufnahme keines', () => {
  const a = loadApp(), turns = l => JSON.parse(a.run(`JSON.stringify([1, 2, 3, 4].map(() => talTurn('${l}')))`));
  assert.deepEqual(turns('sv'), [false, false, false, false]);
  a.run("globalThis.Audio = class { canPlayType(){ return 'probably'; } }; globalThis.fetch = () => {}; TON.list = {}; ['sv', 'es'].forEach(l => { TON.list[talKey(l, 0)] = { f:'x', h:hash(talText(l, 0)), t:Array.from({ length:21 }, (_, i) => i) }; })");
  assert.deepEqual(turns('sv'), [true, false, true, false]); assert.equal(a.run("talTurn('es')"), true); assert.equal(a.run("talTurn('sv')"), true); assert.equal(a.run("talTurn('es')"), false);
});
// llamao klang wie llevado, deutlich postre wie postro (seine Meldung vom 28.12.)
test('Misslungene Stellen einer Aufnahme: Der Satz kommt nur in der anderen Fassung, ohne Vergleich damit; eine neue Aufnahme ist frei davon', () => {
  const a = loadApp(), r = a.run, AUS = a.get('TAL_AUS'), t = JSON.stringify([...Array(21).keys()].map(i => i * 3)), pick = () => JSON.parse(r("JSON.stringify(talPick('es', 40).map(i => i.id))"));
  for (const [f, ks] of Object.entries(AUS)) { const m = /^(sv|es)-tald?-(\d)\.[0-9a-f]{8}\.ogg$/.exec(f); assert.ok(m, f); for (const k of ks) assert.ok(a.get('ALLTAG')[m[1]][m[2] - 1][k], `${f} ${k}`); }
  // Die Sperre selbst an ausgedachten Dateien: So prüft der Test sie auch, wenn eine Fassung gerade ohne Fund ist
  r("TAL_AUS['es-tal-2.11111111.ogg'] = [14, 15]; TAL_AUS['es-tald-2.11111111.ogg'] = [13]");
  const name = d => `es-tal${d ? 'd' : ''}-2.11111111.ogg`, load = (plain, clear) => r(`DB = freshDB(); S.lang = 'es'; TON.list = {}; [0, 1].forEach(p => [false, true].forEach(d => { if (d && ${JSON.stringify(clear)} === null) return; TON.list[talKey('es', p, d)] = { f:p ? (d ? ${JSON.stringify(clear)} : ${JSON.stringify(plain)}) : 'x', h:hash(talText('es', p, d)), t:${t} }; }));`);
  assert.equal(a.get('itemById')('tal-es-1-15').target, 'Hasta ahora no ha llamado nadie.'); assert.equal(a.get('itemById')('tal-es-1-13').target, '¿Te vas a acabar el postre?');
  load(name(false), name(true));
  // Hohe Hörstufe will alles wie unter Freunden, niedrige alles deutlich: Die gesperrte Fassung kommt in keinem Fall
  for (const h of [2, 5.5]) { r(`DB.ear = { es:{ h:${h}, n:20 } }; DB.used.recentPick = {}`); const ids = pick(); assert.equal(ids.length, 40); for (const x of ['tal-es-1-14d', 'tal-es-1-15d', 'tal-es-1-13']) assert.ok(ids.includes(x), `${h}: ${x}`); }
  assert.equal(r("talOther(itemById('tal-es-1-15d'))"), null); assert.equal(r("talSaid(itemById('tal-es-1-15d'))"), ''); assert.equal(r("talOther(itemById('tal-es-1-13'))"), null); assert.equal(r("talOther(itemById('tal-es-1-1d')).id"), 'tal-es-1-1');
  // Ohne die deutliche Fassung fehlt der Satz ganz
  load(name(false), null); const left = pick(); assert.equal(left.length, 38); assert.ok(!left.some(x => /^tal-es-1-1[45]/.test(x)));
  load('es-tal-2.00000000.ogg', name(true)); r('DB.ear = { es:{ h:5.5, n:20 } }'); assert.ok(pick().includes('tal-es-1-15'));
});
