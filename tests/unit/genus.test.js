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
  const d = run(`(() => { let d; for (let k = 0; k < 400 && (!d || d.word !== 'avtal'); k++) d = genGenus('sv'); return d; })()`);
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
  const answer = v => run(`(() => { let d; for (let k = 0; k < 400 && (!d || d.word !== 'avtal'); k++) d = genGenus('sv');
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
