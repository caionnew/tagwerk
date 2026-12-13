// Fehler finden aus der Satzbank in mehr Themen (seit 24.146.0): „falsch:“ in jedem Thema außer der Vermutung, Wortstellung,
// Zeitform, por/para, ser/estar, Pronomen, falsche Freunde. Die Fehler stammen aus vorhandenen Sätzen und aus der Vorab-Prüfung.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const spots = lang => run(`bankSpots('${lang}').map(f => f())`);
const byWords = lang => Object.fromEntries(spots(lang).map(d => [d.words.join(' '), d]));

test('jedes „falsch:“ gilt beim Übersetzen als falsch, in jedem Thema', () => {
  const bad = run(`['sv', 'es'].flatMap(l => BANK[l].filter(i => i.wrong && i.wrong.length).flatMap(i => i.wrong.map(w => {
    const j = judgeX(w, answersFor({ type:'free', id:i.id }), l, judgeOpts({ type:'free', id:i.id })); return j && j.res === 'bad' ? null : l + ': ' + w; }))).filter(Boolean)`);
  assert.deepEqual(bad, []);
  // Im Thema Vermutung kein „falsch:“: Das Präsens ist dort richtiges Spanisch, nur ohne „wohl“
  assert.equal(run(`BANK.es.filter(i => i.trap === 'conjetura' && i.wrong.length).length`), 0);
});

test('genug Sätze je neuer Art, jede Aufgabe mit genau einer Stelle und Erklärung', () => {
  const n = (lang, trap) => spots(lang).filter(d => d.trap === trap).length;
  for (const [lang, trap, min] of [['sv', 'inversion', 40], ['sv', 'bisats', 30], ['sv', 'tempus', 20], ['es', 'porpara', 40], ['es', 'serestar', 30], ['es', 'pronombres', 20]]) {
    assert.ok(n(lang, trap) >= min, `${lang}/${trap}: ${n(lang, trap)}`);
  }
  for (const lang of ['sv', 'es']) for (const d of spots(lang)) {
    assert.ok(d.wrong.length >= 1 && d.wrong.length <= 2, d.words.join(' '));
    assert.ok(d.wrong.length === 1 || d.wrong[1] - d.wrong[0] <= 3, d.words.join(' '));
    assert.ok(d.note, d.words.join(' '));
    if (d.fix) assert.ok(d.fix.length && d.fix.every(Boolean), d.words.join(' '));
  }
});

test('Wortstellung: Vertauschung markiert beide Wörter, Antippen genügt', () => {
  const sv = byWords('sv'), es = byWords('es');
  assert.deepEqual([sv['Idag jag jobbar inte.'].wrong, sv['Idag jag jobbar inte.'].fix], [[1, 2], null]);
  assert.equal(sv['Idag jag jobbar inte.'].full, 'Idag jobbar jag inte.');
  // Gegen den Zielsatz, nicht gegen eine Alternative mit anderer Wortfolge
  assert.equal(sv['Här jag har bott i fem år.'].full, 'Här har jag bott i fem år.');
  assert.deepEqual(sv['Jag vet att han kommer inte idag.'].wrong, [4, 5]);
  assert.deepEqual([es['Lo te doy mañana.'].wrong, es['Lo te doy mañana.'].fix], [[0, 1], null]);
});

test('Formen: Verbesserung eintippen, auch mit verschiedener Wortzahl', () => {
  const sv = byWords('sv'), es = byWords('es');
  const ig = sv['Igår har jag träffat en gammal vän.'];
  assert.deepEqual(ig.wrong, [1, 3]); assert.equal(ig.full, 'Igår träffade jag en gammal vän.'); assert.ok(ig.fix.includes('träffade'));
  const bo = sv['Jag bor i Stockholm i två år.'];
  assert.deepEqual(bo.wrong, [1]); assert.equal(bo.fix[0], 'har bott'); assert.equal(bo.trap, 'tid');
  // se lo statt le lo: Ersatz vor bloßem Weglassen (nicht „¡No lo cuentes a nadie!“)
  const no = es['¡No le lo cuentes a nadie!'];
  assert.equal(no.full, '¡No se lo cuentes a nadie!'); assert.deepEqual(no.fix, ['se']);
  // Andere Fassungen derselben Stelle gelten beim Eintippen auch
  const av = sv['Av måndag jobbar jag på kontoret igen.'];
  assert.ok(av.fix.includes('Från') && av.fix.includes('Från och med'), av.fix.join('/'));
  assert.ok(es['El regalo es por ti.'] && es['Mi hermano está médico.']);
  // Fehlt im Fehler nur ein Wort, gibt es keine Aufgabe (nichts zum Antippen)
  assert.ok(!Object.keys(sv).some(s => s.startsWith('Ingen vet vad hände')));
});

test('Fehlerarten: neue Themen dabei, mit Generator gemischt wo es einen gibt', () => {
  const CATS = app.get('SPOT_CATS');
  for (const [lang, k] of [['sv', 'tid'], ['sv', 'falska'], ['es', 'pronombres'], ['es', 'preposiciones'], ['es', 'falsos']]) {
    assert.equal(typeof CATS[lang][k], 'function', `${lang}/${k}`);
    assert.ok(run(`BANK_CATS.${lang}.includes('${k}')`), `${lang}/${k}`);
  }
  // Inversion: auch echte Sätze der Satzbank, nicht nur erzeugte
  const bank = new Set(spots('sv').filter(d => d.trap === 'inversion').map(d => d.full));
  const got = Array.from({ length:200 }, () => CATS.sv.inversion()).filter(d => bank.has(d.full)).length;
  assert.ok(got > 30 && got < 170, String(got));
  // Themenblatt: typischer Fehler jetzt auch für Zeitangaben, falsche Freunde, Pronomen
  const te = app.get('typicalError');
  for (const [lang, trap] of [['sv', 'tid'], ['sv', 'falska'], ['es', 'pronombres'], ['es', 'falsos']]) {
    const d = te(lang, trap); assert.ok(d && d.wrong.length && d.trap === trap, `${lang}/${trap}`);
  }
});
