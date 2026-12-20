// Genus aus deinen Sätzen (24.142.0): Bis dahin zog „en oder ett?“/„el oder la?“ nur aus 80 und 67 Grundwörtern, zufällig.
// Jetzt kommen die Nomen der Sätze dazu, die du geübt hast, mit Abstand je Wort und einem eigenen Satz nach der Antwort.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const pool = lang => run(`genusPool('${lang}').map(e => ({ w:e.w, g:e.g, de:e.de, cur:!!e.cur, items:e.items }))`);

test('Genus: Nomen aus der Satzbank mit Beleg, Deutsch als Nomen, Grundwörter bleiben', () => {
  const sv = pool('sv'), es = pool('es'), find = (P, w) => P.find(e => e.w === w);
  // Grundwörter (forms.js) und mindestens 200 dazu je Sprache
  assert.equal(sv.filter(e => e.cur).length, 80); assert.equal(es.filter(e => e.cur).length, 67);
  assert.ok(sv.filter(e => !e.cur).length >= 200, String(sv.length)); assert.ok(es.filter(e => !e.cur).length >= 250, String(es.length));
  // Je Wort ein Genus und ein deutsches Nomen
  for (const P of [sv, es]) for (const e of P) { assert.ok(['en', 'ett', 'el', 'la'].includes(e.g), e.w); assert.match(e.cur ? e.de.replace(/^(der|die|das) /, '') : e.de, /^\p{Lu}/u, `${e.w}: ${e.de}`); }
  for (const [w, g] of [['avtal', 'ett'], ['företag', 'ett'], ['område', 'ett'], ['styrelse', 'en'], ['lägenhet', 'en'], ['erbjudande', 'ett']]) assert.equal(find(sv, w).g, g, w);
  for (const [w, g] of [['reunión', 'la'], ['proyecto', 'el'], ['ayuntamiento', 'el'], ['mitad', 'la'], ['paraguas', 'el'], ['autopista', 'la']]) assert.equal(find(es, w).g, g, w);
  // Nicht: el vor betontem a (el área ist weiblich), beide Artikel je nach Person oder Bedeutung, Abkürzungen,
  // Wörter, deren erste Bedeutung kein Nomen ist („el nuevo“ aus el Año Nuevo)
  for (const w of ['área', 'gerente', 'policía', 'orden', 'iva', 'nuevo', 'segundo']) assert.ok(!find(es, w) || find(es, w).cur, w);
  // Grundwörter behalten Deutsch mit Artikel und bekommen Sätze, wo der Artikel passt
  assert.equal(find(sv, 'hus').de, 'das Haus'); assert.ok(find(sv, 'hus').items.length > 0);
  assert.equal(find(es, 'agua').g, 'el'); assert.ok(find(es, 'agua').items.length > 0);
});

test('Genus: Beispielsätze nur, wo das Wort als Nomen steht und der Begleiter passt', () => {
  const sv = pool('sv'), target = id => run(`itemById(${JSON.stringify(id)}).target`);
  for (const e of sv) for (const x of e.items) assert.ok(target(x.id).includes(x.tok), `${e.w}: ${x.tok}`);
  // „en kort promenad“ ist kein Beleg für ett kort (Karte); man nach det ist meist das Pronomen
  const kort = sv.find(e => e.w === 'kort');
  assert.ok(kort.items.every(x => !/\ben kort\b/i.test(target(x.id))), JSON.stringify(kort.items));
  const man = sv.find(e => e.w === 'man');
  assert.ok(man.items.every(x => !/\bdet man\b/i.test(target(x.id))));
  // Spanisch: immer mit Artikel davor, im Genus des Worts
  for (const e of pool('es').filter(x => !x.cur)) for (const x of e.items) {
    const T = target(x.id).split(/[^\p{L}]+/u), i = T.indexOf(x.tok);
    assert.ok(i > 0 && ({ el:'el', la:'la', un:'el', una:'la' })[T[i - 1].toLowerCase()] === e.g, `${e.w}: ${target(x.id)}`);
  }
});

test('Genus: gefragt werden Grundwörter und Nomen aus geübten Sätzen; falsch kommt wieder, Sicheres erst nach Tagen', () => {
  run(`DB = freshDB(); DB.st = {}; DB.genus = {}; S.lang = 'sv';`);
  const sv = pool('sv'), mineE = sv.find(e => e.w === 'avtal'), other = sv.filter(e => !e.cur && e.w !== 'avtal');
  // Nur Grundwörter, solange kein Satz geübt ist
  assert.ok(run(`Array.from({ length:150 }, () => genGenus('sv').word)`).every(w => sv.find(e => e.w === w).cur));
  // Ein geübter Satz mit avtal: avtal kommt, die übrigen Nomen der Satzbank nicht
  run(`DB.st[${JSON.stringify(mineE.items[0].id)}] = { s:5, d:5, ivl:5, last:addDays(today(), -2), due:today(), reps:2, ok:2, bad:0, alts:[] }`);
  const ws = run(`Array.from({ length:400 }, () => genGenus('sv').word)`);
  assert.ok(ws.includes('avtal'));
  assert.ok(!ws.some(w => other.some(e => e.w === w && !e.items.some(x => x.id === mineE.items[0].id))));
  // Mit eigenem Satz und Satz dazu
  const d = run(`(() => { let d; for (let k = 0; k < 400 && (!d || d.word !== 'avtal'); k++) d = genGenus('sv', 'art'); return d; })()`);
  assert.equal(d.answer, 'ett'); assert.equal(d.deLine, 'Vertrag, Abkommen');
  assert.ok(d.ex && d.ex.target.includes(d.ex.tok) && d.ex.de, JSON.stringify(d.ex));
  // Alle Grundwörter heute dreimal richtig: nicht fällig. Dann kommt nur, was fällig ist
  run(`DB.genus.sv = {}; GENUS.sv.forEach(x => { DB.genus.sv[x[0]] = { ok:3, bad:0, last:1, c:3, d:today() }; })`);
  const mine = sv.filter(x => !x.cur && x.items.some(i => i.id === mineE.items[0].id)).map(x => x.w).sort();
  assert.ok(mine.includes('avtal'));
  assert.deepEqual([...new Set(run(`Array.from({ length:200 }, () => genGenus('sv').word)`))].sort(), mine);
  // Ein Grundwort zuletzt falsch: kommt wieder, auch am selben Tag
  run(`DB.genus.sv.hus = { ok:3, bad:1, last:0, c:0, d:today() }`);
  assert.ok(run(`Array.from({ length:80 }, () => genGenus('sv').word)`).includes('hus'));
  // Abstände: 1, 3, 7, 21, 60 Tage nach 1 bis 5 Treffern in Folge; ohne c (ältere Stände) zählt last
  assert.deepEqual(run(`[1, 2, 3, 4, 5].map(c => [genusDue({ last:1, c, d:addDays(today(), -[1, 3, 7, 21, 60][c - 1]) }, today()), genusDue({ last:1, c, d:addDays(today(), 1 - [1, 3, 7, 21, 60][c - 1]) }, today())])`), [[true, false], [true, false], [true, false], [true, false], [true, false]]);
  assert.equal(run(`genusDue({ ok:2, bad:0, last:1 }, today())`), true, 'ältere Einträge ohne Tag: fällig');
});

test('Genus: Antwort merkt Treffer in Folge, Tag und Genus; Rückmeldung mit eigenem Satz; Fallen mit Artikel', () => {
  run(`DB = freshDB(); DB.st = {}; DB.genus = {}; S.lang = 'sv';`);
  const e = pool('sv').find(x => x.w === 'avtal');
  run(`DB.st[${JSON.stringify(e.items[0].id)}] = { s:5, d:5, ivl:5, last:addDays(today(), -2), due:today(), reps:2, ok:2, bad:0, alts:[] }`);
  const answer = v => run(`(() => { let d; for (let k = 0; k < 400 && (!d || d.word !== 'avtal'); k++) d = genGenus('sv', 'art');
    S.run = { kind:'form', lang:'sv', gen:'genus_sv', queue:[{ type:'gen', gen:'genus_sv', data:d }, { type:'gen', gen:'genus_sv', data:d }], idx:0, ok:0, bad:0, res:[], missed:[], secs:0, combo:0, best:0 };
    S.view = 'run'; S.run.cur = { input:'', state:'answer' }; choose('${v}'); const h = feedbackHtml(S.run, S.run.queue[0], S.run.cur); next(); return h; })()`);
  const h = answer('ett');
  assert.deepEqual(run(`DB.genus.sv.avtal`), { ok:1, bad:0, last:1, c:1, d:run('today()'), g:'ett' });
  assert.match(h, /<p class="dc-h">Aus deinen Sätzen<\/p><div class="solrow"><p class="gx-t" lang="sv">[^<]*<b>avtalet<\/b>/);
  // Morgen wieder fällig (ein Tag nach einem Treffer); falsch setzt die Folge zurück
  run(`DB.genus.sv.avtal.d = addDays(today(), -1)`);
  answer('en');
  assert.deepEqual(run(`[DB.genus.sv.avtal.c, DB.genus.sv.avtal.last, DB.genus.sv.avtal.bad]`), [0, 0, 1]);
  assert.match(run(`S.ptab = 'sv'; viewProgress()`), /Genus-Fallen: ett avtal\./);
});

// 24.165.0 Genus überall: Das Genus steckt auch in Possessiv, ingen/inget, Ausruf, Demonstrativ, otro/otra, mucho/mucha
test('Genus überall: wechselnder Träger, gespeichert je Wort mit dem Genus, el agua weiblich', () => {
  run(`DB = freshDB(); DB.st = {}; DB.genus = {};`);
  for (const lang of ['sv', 'es']) {
    const ds = run(`Array.from({ length:600 }, () => genGenus('${lang}'))`), kinds = new Set(ds.map(d => d.carry || 'art'));
    assert.deepEqual([...kinds].sort(), lang === 'sv' ? ['art', 'ingen', 'pick', 'poss', 'vilken'] : ['art', 'dem', 'mucho', 'otro', 'pick']);
    // Der Artikel ist nur noch ein Träger unter mehreren; seit 26.12.1 etwa so oft wie „Welches Wort passt?“, otro selten
    const art = ds.filter(d => !d.carry).length, otro = ds.filter(d => d.carry === 'otro').length;
    assert.ok(art > 100 && art < 250, `${lang}: ${art}`);
    assert.ok(otro < 100, `otro: ${otro}`);
    for (const d of ds.filter(x => x.carry && x.carry !== 'pick')) {
      assert.ok(d.options.includes(d.answer) && d.options.length === 2, JSON.stringify(d));
      assert.ok(d.frame.includes('___') && d.full === d.frame.replace('___', d.answer).replace(/^\p{Ll}/u, m => /[.!?]$/.test(d.frame) ? m.toUpperCase() : m), d.full);
      assert.equal(d.label, `${d.options[0]} oder ${d.options[1]}?`);
      assert.ok(['en', 'ett', 'el', 'la'].includes(d.g), d.word);
    }
  }
  const find = (lang, k, w) => run(`(() => { for (let i = 0; i < 4000; i++) { const d = genGenus('${lang}', '${k}'); if (d.word === '${w}') return d; } return null; })()`);
  assert.equal(find('sv', 'poss', 'hus').full, 'mitt hus');
  assert.equal(find('sv', 'ingen', 'bil').full, 'Det finns ingen bil här.');
  assert.equal(find('sv', 'vilken', 'bord').full, 'Vilket fint bord!');
  assert.equal(find('es', 'otro', 'problema').full, 'otro problema');
  assert.equal(find('es', 'dem', 'mano').full, 'esta mano');
  // el agua: el nur direkt davor, sonst weiblich; gespeichert bleibt el (Genus-Fallen: el agua)
  for (const k of ['dem', 'otro', 'mucho']) { const d = find('es', k, 'agua'); assert.match(d.answer, /^(esta|otra|mucha)$/); assert.equal(d.g, 'el'); assert.match(d.note, /weiblich/); }
  // Träger, die zum Wort nicht passen, kommen nicht: mucho nur bei Stoffnamen, ingen nicht bei dag, Ausruf nur bei Grundwörtern
  assert.equal(find('es', 'mucho', 'mesa').carry, undefined, 'Artikel statt mucho');
  assert.ok(!run(`Array.from({ length:3000 }, () => genGenus('sv')).some(d => d.carry === 'ingen' && d.word === 'dag')`));
  // Antwort: richtig ist die Form, gespeichert das Genus
  const d = find('sv', 'poss', 'hus');
  run(`(() => { S.run = { kind:'form', lang:'sv', gen:'genus_sv', queue:[{ type:'gen', gen:'genus_sv', data:${JSON.stringify(d)} }], idx:0, ok:0, bad:0, res:[], missed:[], secs:0, combo:0, best:0 };
    S.view = 'run'; S.run.cur = { input:'', state:'answer' }; choose('mitt'); next(); })()`);
  assert.equal(run('DB.genus.sv.hus.g'), 'ett'); assert.equal(run('DB.genus.sv.hus.last'), 1);
  // Ansicht: Rahmen mit Lücke, Formen als Knöpfe, lange Formen kleiner; Rückmeldung mit der Form fett
  const v = run(`(() => { const d = ${JSON.stringify(find('sv', 'vilken', 'bord'))}; S.run = { kind:'form', lang:'sv', gen:'genus_sv', queue:[{ type:'gen', gen:'genus_sv', data:d }], idx:0, ok:0, bad:0, res:[], missed:[], secs:0, combo:0, best:0 };
    S.run.cur = { input:'', state:'answer' }; const a = viewRun(); choose('Vilket fint'); return [a, feedbackHtml(S.run, S.run.queue[0], S.run.cur)]; })()`);
  assert.match(v[0], /<p class="genus-w genus-f" lang="sv"><span class="genus-gap">___<\/span> bord!<\/p>/);
  assert.match(v[0], /class="genus-o long" data-a="genuspick" data-v="Vilket fint"/);
  assert.match(v[1], /<b>Vilket fint<\/b> bord!/);
});

test('Genus, Schwedisch: Hinweis bei zusammengesetzten Nomen, nicht bei Vorsilben und -dom', () => {
  assert.match(run(`genusCompound('sjukhus', 'ett')`), /ett hus → ett sjukhus/);
  assert.match(run(`genusCompound('årsmöte', 'ett')`), /ett möte → ett årsmöte/);
  for (const [w, g] of [['person', 'en'], ['försvar', 'ett'], ['barndom', 'en'], ['frukost', 'en']]) assert.equal(run(`genusCompound('${w}', '${g}')`), '', w);
});

test('Genus: Nach der Antwort steht die richtige Form in der Lücke oder vor dem Wort (24.167.0)', () => {
  run(`DB = freshDB(); DB.st = {}; DB.genus = {};`);
  const show = (k, w, pickV) => run(`(() => { let d; for (let i = 0; i < 4000 && (!d || d.word !== '${w}'); i++) d = genGenus('sv', '${k}');
    S.run = { kind:'form', lang:'sv', gen:'genus_sv', queue:[{ type:'gen', gen:'genus_sv', data:d }], idx:0, ok:0, bad:0, res:[], missed:[], secs:0, combo:0, best:0 };
    S.run.cur = { input:'', state:'answer' }; const a = viewRun(); choose(${JSON.stringify(pickV)}); return [a, viewRun()]; })()`);
  const [a, b] = show('poss', 'hus', 'min');
  assert.match(a, /<span class="genus-gap">___<\/span> hus/);
  assert.match(b, /<span class="genus-fill enter">mitt<\/span> hus/);
  const [, c] = show('art', 'hus', 'ett');
  assert.match(c, /<p class="genus-w" lang="sv"><span class="genus-fill enter">ett<\/span> hus<\/p>/);
});

// 26.12.1 (Rückmeldung vom 20.12.: „egal, was kommt, links el, rechts la“): Welches Wort passt? Der Begleiter steht fest, zur Wahl
// zwei Nomen mit verschiedenem Genus, alphabetisch; am liebsten mit derselben Endung. Deutsch in der Aufgabe ohne Artikel.
test('Genus, Welches Wort passt: zwei Nomen verschiedenen Genus, alphabetisch, gleiche Endung bevorzugt; Deutsch ohne Artikel', () => {
  run(`DB = freshDB(); DB.st = {}; DB.genus = {};`);
  for (const lang of ['sv', 'es']) {
    const ds = run(`Array.from({ length:1500 }, () => genGenus('${lang}', 'pick'))`).filter(d => d.carry === 'pick');
    assert.ok(ds.length > 1400, lang);
    const g = run(`Object.fromEntries(genusPool('${lang}').map(e => [e.w, e.g]))`);
    for (const d of ds) {
      assert.equal(d.options.length, 2);
      assert.deepEqual(d.options, d.options.slice().sort((a, b) => a.localeCompare(b, lang)), 'alphabetisch, keine feste Seite je Genus');
      assert.notEqual(g[d.options[0]], g[d.options[1]], d.options.join('/'));
      assert.equal(d.answer, d.word);
      assert.equal(d.full, d.frame.replace('___', d.word));
      assert.equal(d.label, 'Welches Wort passt?');
      assert.doesNotMatch(d.optDe, /\b(der|die|das) /);
      assert.ok(!d.options.includes('agua'), 'el agua nicht: el vor einem weiblichen Wort');
    }
    // Beide Seiten richtig: die Antwort steht etwa gleich oft links und rechts
    const left = ds.filter(d => d.options[0] === d.answer).length;
    assert.ok(left > ds.length * 0.3 && left < ds.length * 0.7, `${lang}: links ${left} von ${ds.length}`);
    // Gleiche Endung bei der Mehrheit
    assert.ok(ds.filter(d => d.options[0].slice(-1) === d.options[1].slice(-1)).length > ds.length * 0.6, lang);
  }
  const d = run(`(() => { for (let i = 0; i < 4000; i++) { const x = genGenus('es', 'pick'); if (x.word === 'piel' && x.mate === 'pie') return x; } return null; })()`);
  assert.ok(d);
  assert.match(d.note, /^(la|esta|otra) passt nur zu einem weiblichen Nomen: la piel, aber el pie\./);
  // Ansicht: Begleiter mit Lücke, Nomen als Knöpfe, darunter beide Bedeutungen; nach der Antwort das Nomen in der Lücke
  const v = run(`(() => { const d = ${JSON.stringify(d)}; S.run = { kind:'form', lang:'es', gen:'genus_es', queue:[{ type:'gen', gen:'genus_es', data:d }], idx:0, ok:0, bad:0, res:[], missed:[], secs:0, combo:0, best:0 };
    S.run.cur = { input:'', state:'answer' }; const a = viewRun(); choose('pie'); return [a, feedbackHtml(S.run, S.run.queue[0], S.run.cur), S.run.cur.result]; })()`);
  assert.match(v[0], /<span class="genus-gap">___<\/span><\/p><p class="genus-de">Fuß · Haut<\/p>/);
  assert.match(v[0], /data-a="genuspick" data-v="pie"[^>]*>pie<\/button><button[^>]*data-v="piel"/);
  assert.equal(v[2], 'bad');
  assert.match(v[1], /<b>piel<\/b>/);
  // Vorwärts: Deutsch ohne Artikel
  const f = run(`(() => { for (let i = 0; i < 4000; i++) { const x = genGenus('es', 'art'); if (x.word === 'pie') return x; } return null; })()`);
  const w = run(`(() => { S.run = { kind:'form', lang:'es', gen:'genus_es', queue:[{ type:'gen', gen:'genus_es', data:${JSON.stringify(f)} }], idx:0, ok:0, bad:0, res:[], missed:[], secs:0, combo:0, best:0 }; S.run.cur = { input:'', state:'answer' }; return viewRun(); })()`);
  assert.match(w, /<p class="genus-de">Fuß<\/p>/);
});
