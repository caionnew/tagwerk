// Datum und Ordnungszahlen (seit 26.12.27): schwedisch überall Ordnungszahlen, spanisch beim Datum Grundzahlen; Jahrhunderte, Könige.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs');
const { loadApp } = require('../helpers/load.js');
const { listing, FILE } = require('../../tools/datum.js');
const app = loadApp({ voices:true });
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const text = h => String(h).replace(/<[^>]+>/g, ' ').replace(/&nbsp;|\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
const seed = s => app.run(`Math.random = (() => { let a = ${s}; return () => (a = (a * 1664525 + 1013904223) % 4294967296) / 4294967296; })()`);
const level = (niv, lang = 'sv') => app.run(`DB = freshDB(); DB.settings.niveau = '${niv}'; DB.stairBase = { sv:NIV_RUNG.${niv}, es:NIV_RUNG.${niv} }; S.lang = '${lang}'; DATE_LAST.sv = []; DATE_LAST.es = []`);
const draw = (lang, n, hear = true) => run(`Array.from({ length:${n} }, () => genDate('${lang}', ['read', 'hear', 'write'][Math.floor(Math.random() * 3)], ${hear}))`);
// Eine feste Aufgabe; mit r = 0.9 immer die gewöhnliche Form, mit 0.1 die andere übliche
const task = (lang, start, o, dir, r = 0.9) => run(`(() => { const x = Math.random; Math.random = () => ${r}; try { return dateTask('${lang}', DATE_FRAMES.${lang}.findIndex(f => f[0].startsWith(${JSON.stringify(start)})), ${JSON.stringify(o)}, '${dir}'); } finally { Math.random = x; } })()`);
const begin = (d, lang, cur) => app.run(`S.lang = '${lang}'; S.run = { kind:'form', lang:'${lang}', queue:[${JSON.stringify({ type:'gen', gen:`time_${lang}`, data:d })}], idx:0, ok:0, bad:0, res:[], missed:[], secs:0 }; S.run.cur = ${JSON.stringify(cur)};`);
const answer = (d, input, lang = 'sv') => { begin(d, lang, { state:'answer', input }); app.run('check();'); return run('S.run.cur.result'); };
const view = () => run('viewRun()');

test('Alles, was die Übung sagt, ist gelesen: jeder Satz mit jeder Zahl, die er zulässt (tests/fixtures/datum.txt)', () => {
  const now = listing().split('\n'), read = new Set(fs.readFileSync(FILE, 'utf8').split('\n'));
  const added = now.filter(l => !read.has(l)), gone = [...read].filter(l => !now.includes(l));
  if (added.length || gone.length) assert.fail(`Sätze, Formen oder Erklärungen haben sich geändert. Neue lesen, dann node tools/datum.js --write\nneu:\n${added.slice(0, 40).join('\n')}\nweg:\n${gone.slice(0, 40).join('\n')}`);
});

test('Schwedische Ordnungszahlen: bis zwölf einzeln, dann -de und -nde, bei Zusammensetzungen nur die Einer', () => {
  assert.deepEqual(run('[1, 2, 3, 6, 7, 8, 12, 13, 18, 20, 21, 22, 23, 30, 31, 40, 99].map(svOrd)'), ['första', 'andra', 'tredje', 'sjätte', 'sjunde', 'åttonde', 'tolfte', 'trettonde', 'artonde', 'tjugonde', 'tjugoförsta', 'tjugoandra', 'tjugotredje', 'trettionde', 'trettioförsta', 'fyrtionde', 'nittionionde']);
  assert.deepEqual(run(`[1, 2, 3, 11, 12, 21, 22, 23, 30].map(n => ordDig('sv', n))`), ['1:a', '2:a', '3:e', '11:e', '12:e', '21:a', '22:a', '23:e', '30:e']);
  // Bei einem Mann ‹förste›, ‹andre›; ‹den andra› gilt still
  assert.deepEqual(run(`[dateForms('sv', 'kung', { n:2 }), dateForms('sv', 'kung', { n:2 }, true), dateForms('sv', 'kung', { n:12 })]`), [['den andre'], ['den andre', 'den andra'], ['den tolfte']]);
});

test('Spanisch: primer und tercer nur vor männlichem Nomen, weibliche Formen, ab elf Grundzahl', () => {
  assert.deepEqual(run(`['m', 'f', ''].map(f => [1, 3, 4, 10].map(n => esOrd(n, f)))`), [['primer', 'tercer', 'cuarto', 'décimo'], ['primera', 'tercera', 'cuarta', 'décima'], ['primero', 'tercero', 'cuarto', 'décimo']]);
  assert.deepEqual(run(`['m', 'f', ''].map(f => [1, 2].map(n => ordDig('es', n, f)))`), [['1.er', '2.º'], ['1.ª', '2.ª'], ['1.º', '2.º']]);
  assert.deepEqual(run(`[2, 9, 10, 11, 23].map(n => dateForms('es', 'kung', { n }))`), [['segundo'], ['noveno'], ['décimo', 'diez'], ['once'], ['veintitrés']]);
  // Tage: Grundzahl, beim Ersten beides; setiembre gilt still
  assert.deepEqual(run(`[[1, 5], [3, 5], [31, 8]].map(([n, m]) => dateForms('es', 'dat', { n, m }))`), [['uno de mayo', 'primero de mayo'], ['tres de mayo'], ['treinta y uno de agosto']]);
  assert.deepEqual(run(`[dateForms('es', 'dat', { n:2, m:9 }), dateForms('es', 'dat', { n:2, m:9 }, true)]`), [['dos de septiembre'], ['dos de septiembre', 'dos de setiembre']]);
});

test('Gezogene Aufgaben: gültige Tage, Sätze wechseln, je Stufe die passenden Sorten, die Zahl passt in den Satz', () => {
  for (const lang of ['sv', 'es']) for (const [niv, sorts] of [['grund', ['dat', 'ord']], ['mittel', ['dat', 'ord', 'sek', 'kung']], ['fort', ['dat', 'voll', 'ord', 'sek', 'kung']]]) {
    seed(5); level(niv, lang);
    const L = draw(lang, 900), F = run(`DATE_FRAMES.${lang}`), len = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    assert.deepEqual([...new Set(L.map(d => d.ds))].sort(), [...sorts].sort(), `${lang} ${niv}`);
    for (const d of L) {
      const [tpl, sort, lo, hi] = F[d.fr];
      assert.equal(sort, d.ds); assert.equal(d.tpl, tpl); assert.ok(d.trap === 'datum' && d.full && !/[#\d]|undefined/.test(d.full), d.full);
      if (d.mon) assert.ok(d.num >= 1 && d.num <= len[d.mon - 1], d.full);
      else assert.ok(Array.isArray(lo) ? lo.includes(d.num) : d.num >= lo && d.num <= (hi || lo), d.full);
      if (d.jr) assert.ok(d.jr >= lo && d.jr <= hi && d.mode !== 'write', 'volles Datum nur hören oder lesen');
      // Nie dieselbe Aufgabe wie das Beispiel im leeren Feld
      if (d.mode !== 'write') assert.notEqual(run(`dateEg(${JSON.stringify(d)})`).replace(/\.$/, ''), d.dig.replace(/\.$/, ''), d.full);
      if (d.mode === 'write') assert.ok(d.answers.includes(d.full), d.full); else assert.ok(run(`dateMatches('${lang}', ${JSON.stringify(d)}, '${d.answers[0]}')`), `${d.full} ${d.answers[0]}`);
    }
    // Zwei Aufgaben hintereinander nie im selben Satz
    assert.ok(L.every((d, i) => !i || d.ds !== L[i - 1].ds || d.fr !== L[i - 1].fr), `${lang} ${niv}: Satz doppelt`);
  }
});

test('In Worten: allein, mit Artikel oder als ganzer Satz; jede übliche Form, die falsche Art der Zahl nicht', () => {
  level('fort');
  const a = task('sv', 'Vi ses', { n:17, m:3 }, 'write');
  assert.equal(a.dig, '17/3'); assert.deepEqual(a.also, ['sjuttonde i tredje']);
  for (const x of ['sjuttonde mars', 'den sjuttonde mars', 'Den Sjuttonde Mars', 'sjuttonde i tredje', 'Vi ses den sjuttonde mars.']) assert.equal(answer(a, x), 'ok', x);
  for (const x of ['sjutton mars', 'sjunde mars', 'sjuttonde maj', '17 mars']) assert.equal(answer(a, x), 'bad', x);
  assert.equal(answer(task('sv', 'Hon fyller', { n:1, m:5 }, 'write'), 'den förste maj'), 'ok');
  const k = task('sv', 'Karl # dog', { n:12 }, 'write');
  assert.equal(k.dig, 'XII'); assert.equal(answer(k, 'den tolfte'), 'ok'); assert.equal(answer(k, 'tolfte'), 'ok'); assert.equal(answer(k, 'tolv'), 'bad');
  const j = task('sv', 'Slottet', { n:18 }, 'write');
  assert.equal(j.dig, '1700-talet'); assert.equal(answer(j, 'sjuttonhundratalet'), 'ok'); assert.equal(answer(j, 'på sjuttonhundratalet'), 'ok'); assert.equal(answer(j, 'artonhundratalet'), 'bad');
  level('fort', 'es');
  const e = task('es', 'Nos vemos', { n:3, m:5 }, 'write');
  for (const x of ['tres de mayo', 'el tres de mayo', 'Nos vemos el tres de mayo.']) assert.equal(answer(e, x, 'es'), 'ok', x);
  for (const x of ['tercero de mayo', 'tres mayo', 'el tres de marzo']) assert.equal(answer(e, x, 'es'), 'bad', x);
  const first = task('es', 'Hoy es', { n:1, m:5 }, 'write');
  for (const x of ['uno de mayo', 'primero de mayo']) assert.equal(answer(first, x, 'es'), 'ok', x);
  const p = task('es', 'Vivimos', { n:3, form:'m' }, 'write');
  assert.equal(p.dig, '3.er'); assert.equal(answer(p, 'tercer', 'es'), 'ok'); for (const x of ['tercero', 'tercera', 'tres']) assert.equal(answer(p, x, 'es'), 'bad', x);
  assert.equal(answer(task('es', 'Alfonso # murió', { n:13 }, 'write'), 'decimotercero', 'es'), 'bad');
  assert.equal(answer(task('es', 'A Alfonso', { n:10 }, 'write'), 'diez', 'es'), 'ok');
});

test('In Ziffern: jede übliche Schreibweise von Datum, Ordnungszahl und Jahrhundert', () => {
  level('fort');
  const d = task('sv', 'Vi ses', { n:7, m:3 }, 'hear');
  for (const x of ['7.3.', '7.3', '07.03.', '7/3', '7-3', '7 3', '7, 3', '0703', '7. März', '7 mars', 'den 7 mars', '7 mar']) assert.equal(answer(d, x), 'ok', x);
  for (const x of ['3.7.', '17.3.', '7', '73', 'sjunde mars', '7.13.']) assert.equal(answer(d, x), 'bad', x);
  const v = task('es', 'Nació', { n:17, m:3, y:1987 }, 'hear');
  for (const x of ['17.3.1987', '17.3.87', '17/03/1987', '17031987', '17 de marzo de 1987', '17. März 1987']) assert.equal(answer(v, x, 'es'), 'ok', x);
  for (const x of ['17.3.', '17.3.1978', '17.3.78', '7.3.1987']) assert.equal(answer(v, x, 'es'), 'bad', x);
  const o = task('sv', 'Vi bor', { n:3 }, 'read');
  for (const x of ['3', '3.', '3:e', '3e']) assert.equal(answer(o, x), 'ok', x);
  const s = task('sv', 'Slottet', { n:18 }, 'read');
  for (const x of ['18', '18.', 'XVIII', '18. Jh.', '18. Jahrhundert', '1700', '1700-talet']) assert.equal(answer(s, x), 'ok', x);
  for (const x of ['17', 'XVII', '1800']) assert.equal(answer(s, x), 'bad', x);
});

test('Nach falschen Ziffern: das Getippte in Worten, beim vollen Datum nur der falsche Teil; Unmögliches ohne Vergleich', () => {
  level('fort');
  const diff = (lang, d, x) => run(`dateDiff('${lang}', ${JSON.stringify(d)}, ${JSON.stringify(x)})`);
  const d = task('sv', 'Kursen', { n:17, m:3 }, 'hear'), v = task('es', 'Vendieron', { n:31, m:8, y:1967 }, 'hear'), s = task('sv', 'Slottet', { n:18 }, 'read');
  assert.deepEqual(diff('sv', d, '7.3.'), [['sjunde mars', '7.3.'], ['sjuttonde mars', '17.3.']]);
  assert.deepEqual(diff('es', v, '30.8.1967'), [['treinta de agosto', '30.8.'], ['treinta y uno de agosto', '31.8.']]);
  assert.deepEqual(diff('es', v, '31.8.1977'), [['mil novecientos setenta y siete', '1977'], ['mil novecientos sesenta y siete', '1967']]);
  assert.equal(diff('es', v, '30.8.1977')[0][1], '30.8.1977');
  assert.deepEqual(diff('sv', s, '17'), [['sextonhundratalet', '17. Jh.'], ['sjuttonhundratalet', '18. Jh.']]);
  for (const [l, q, x] of [['sv', d, '45.3.'], ['sv', d, '7.13.'], ['sv', d, 'abc'], ['es', v, '31.8.'], ['sv', s, '5'], ['es', task('es', 'Vivimos', { n:3, form:'m' }, 'hear'), '13']]) assert.equal(diff(l, q, x), null, x);
  assert.equal(answer(d, '7.3.'), 'bad');
  const h = view();
  assert.match(text(h), /Kursen börjar den sjuttonde mars = 17\.3\./); assert.match(text(h), /sjunde mars 7\.3\. sjuttonde mars 17\.3\./); assert.match(text(h), /Nicht verwechseln: sjunde/);
  assert.equal(answer(d, '17.3.'), 'ok'); assert.doesNotMatch(view(), /class="cmp|class="expl"/, 'richtig: kein Vergleich, keine Erklärung');
});

test('Rückmeldung beim Schreiben: der Satz mit der Lösung fett, die andere übliche Form, eine Erklärung nach einem Fehler', () => {
  level('fort', 'es');
  assert.equal(answer(task('es', 'Hoy es', { n:1, m:5 }, 'write'), 'uno mayo', 'es'), 'bad');
  let h = view();
  assert.match(h, /1\/5 = Hoy es <b>uno de mayo<\/b>/); assert.match(text(h), /Auch richtig: primero de mayo/); assert.match(text(h), /in Spanien meist el uno/);
  level('fort');
  // Gehört wurde die kurze Form: Die Erklärung sagt, was sie heißt
  const d = task('sv', 'Vi ses', { n:6, m:7 }, 'hear', 0.1);
  assert.equal(d.full, 'Vi ses den sjätte i sjunde.'); assert.match(d.note, /sjätte i sjunde› ist der 6\.7\./);
  assert.equal(answer(d, '6.7.'), 'ok');
});

test('Anzeige: der Satz mit Ziffern beim Schreiben, Dezimaltastatur beim Datum, kein Satz beim Hören', () => {
  level('fort');
  const show = (d, lang = 'sv') => { begin(d, lang, { state:'answer', input:'' }); return view(); };
  assert.match(show(task('sv', 'Vi bor', { n:3 }, 'write')), /<p class="de numq" lang="sv">Vi bor på <b>3:e<\/b> våningen\.<\/p>/);
  const w = show(task('sv', 'Vi ses', { n:24, m:12 }, 'read'));
  assert.match(w, /inputmode="decimal"/); assert.match(w, /placeholder="t\.ex\. 6\.7\."/, 'das Beispiel ist nicht die Lösung');
  assert.match(show(task('sv', 'Vi bor', { n:3 }, 'read')), /inputmode="numeric"/);
  const h = show(task('sv', 'Vi ses', { n:17, m:3 }, 'hear'));
  assert.match(h, /data-a="tplay"/); assert.doesNotMatch(text(h), /sjuttonde/);
  // „Ohne Ton“ macht aus dem Hören ein Lesen
  app.run('timeQuiet(S.run.queue[0].data)');
  assert.match(text(view()), /Skriv datumet med siffror Vi ses den sjuttonde mars\./);
});

test('Themenblatt: Beispiele mit deutscher Schreibweise, Könige mit römischer Zahl', () => {
  level('fort');
  const de = (...a) => run(`dateDe(${JSON.stringify(task(...a))})`);
  assert.deepEqual([de('sv', 'Vi ses', { n:24, m:10 }, 'write'), de('sv', 'Vi bor', { n:3 }, 'write'), de('es', 'La iglesia', { n:18 }, 'write'), de('sv', 'Han är född', { n:1, m:5, y:1980 }, 'read'), de('es', 'Felipe # nació', { n:6 }, 'write')], ['24.10.', '3.', '18. Jh.', '1.5.1980', 'VI']);
});

test('Mischung der täglichen Übung: alle drei Teile, der Anteil des Datums steigt mit der Stufe; ohne Stimme nie hören', () => {
  const part = {};
  for (const niv of ['grund', 'mittel', 'fort']) { seed(9); level(niv); const L = run(`Array.from({ length:2000 }, () => genTime('sv').trap)`); part[niv] = L.filter(t => t === 'datum').length / L.length; assert.deepEqual([...new Set(L)].sort(), ['datum', 'zahl', 'zeit']); }
  assert.ok(part.grund < part.mittel && part.mittel < part.fort && part.grund > 0.15 && part.fort < 0.42, JSON.stringify(part));
  seed(10); assert.ok(run(`Array.from({ length:60 }, () => genTime('sv', 'datum').trap)`).every(t => t === 'datum'));
  assert.ok(draw('sv', 300, false).every(d => d.mode !== 'hear'));
});

test('Neues kommt dran: Der Teil ohne Antworten hat Vorrang, die Übungsform macht dem Diktat nur an der Hälfte der Tage Platz', () => {
  const share = log => { seed(12); level('fort'); app.run(`DB.tlog = { [addDays(today(), -2)]:{ sv:${JSON.stringify(log)} } }`); const L = run(`Array.from({ length:1500 }, () => genTime('sv').trap)`); return L.filter(t => t === 'datum').length / L.length; };
  const known = { 'p:zeit':[40, 2], 'p:zahl':[40, 3] }, none = share(known), good = share(Object.assign({ 'p:datum':[40, 2] }, known)), bad = share(Object.assign({ 'p:datum':[40, 20] }, known));
  assert.ok(none > 0.55 && good < 0.45 && bad > 0.75, `${none} ${good} ${bad}`);
  // Uhrzeiten sitzen am besten: ohne Datum-Antworten an der Hälfte der Tage, auch wer täglich die Sprache wechselt; danach wieder vier von fünf Tagen draußen
  const out = log => run(`(() => { DB = freshDB(); DB.gen = { time_sv:{ recent:Array(20).fill(1) }, trans_sv:{ recent:[...Array(16).fill(1), 0, 0, 0, 0] }, spot_sv:{ recent:Array(20).fill(0) } }; DB.tlog = { [today()]:{ sv:${JSON.stringify(log)} } }; return [0, 1].map(odd => Array.from({ length:10 }, (x, i) => formOut(['spot_sv', 'trans_sv', 'time_sv'], 2 * i + odd) === 'time_sv').filter(Boolean).length); })()`);
  assert.deepEqual(out(known), [4, 4]); assert.deepEqual(out(Object.assign({ 'p:datum':[10, 1] }, known)), [8, 8]);
});

test('Nachschlagen: jedes Wort der Sätze, Ordnungszahlen auch zusammengesetzt, Jahrhunderte mit den Jahren', () => {
  const miss = run(`['sv', 'es'].flatMap(l => { const W = new Set(); DATE_FRAMES[l].forEach(([t, sort, lo, hi, form = '']) => { const os = sort === 'dat' || sort === 'voll' ? Array.from({ length:31 }, (x, i) => ({ n:i + 1, m:i % 12 + 1, y:sort === 'voll' ? hi : 0 })) : (Array.isArray(lo) ? lo : Array.from({ length:(hi || lo) - lo + 1 }, (x, i) => lo + i)).map(n => ({ n, form }));
    os.forEach(o => dateForms(l, sort, o, true).forEach(f => t.replace('#', f).split(/\\s+/).forEach(w => W.add(wordCore(w))))); }); return [...W].filter(w => w && !lookupWord(l, w)).map(w => l + ' ' + w); })`);
  assert.deepEqual(miss, []);
  assert.equal(run(`lookupWord('sv', 'sjuttonhundratalet').de`), 'das 18. Jahrhundert (1700 bis 1799)');
  assert.equal(run(`lookupWord('sv', 'tjugotredje').de`), '23. (Ordnungszahl)');
  assert.equal(run(`lookupWord('sv', 'fyrtionde').de`), '40. (Ordnungszahl)');
});
