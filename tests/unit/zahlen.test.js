// Zahlen (seit 26.12.13): fünf Größen statt nur 13 bis 99, viele Sätze statt immer „Det kostar … kronor“, Jahreszahlen, Hunderter-
// Zählweise (femtonhundra), spanisch weibliche Hunderter und un, una. Die Stufe bestimmt die Mischung, bei „Fortgeschritten“ vor allem hören.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs');
const { loadApp } = require('../helpers/load.js');
const { listing, FILE } = require('../../tools/zahlen.js');
const app = loadApp({ voices:true });
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const text = h => String(h).replace(/<[^>]+>/g, ' ').replace(/&nbsp;|\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
// Fester Zufall: jede Probe ist wiederholbar
const seed = s => app.run(`Math.random = (() => { let a = ${s}; return () => (a = (a * 1664525 + 1013904223) % 4294967296) / 4294967296; })()`);
// Stufe: Einstellung und Ausgangsstufe der Treppe, wie nach der Wahl beim ersten Start
const level = (niv, lang = 'sv') => app.run(`DB = freshDB(); DB.settings.niveau = '${niv}'; DB.stairBase = { sv:NIV_RUNG.${niv}, es:NIV_RUNG.${niv} }; S.lang = '${lang}'; NUM_LAST.sv = []; NUM_LAST.es = []`);
const draw = (lang, n, dir = `['read', 'hear', 'write'][Math.floor(Math.random() * 3)]`, hear = true) => run(`Array.from({ length:${n} }, () => genNum('${lang}', ${dir}, ${hear}))`);
const sizeOf = d => (d.yr ? 'jahr' : d.num < 100 ? 'zehn' : d.num < 1000 ? 'hundert' : d.num < 10000 ? 'tausend' : 'gross');

test('Alles, was die Übung sagt, ist gelesen: je Satz die Grenzen und besondere Zahlen (tests/fixtures/zahlen.txt)', () => {
  const now = listing().split('\n'), read = new Set(fs.readFileSync(FILE, 'utf8').split('\n'));
  const added = now.filter(l => !read.has(l)), gone = [...read].filter(l => !now.includes(l));
  if (added.length || gone.length) assert.fail(`Sätze, Zahlwörter oder Erklärungen haben sich geändert. Neue lesen, dann node tools/zahlen.js --write\nneu:\n${added.slice(0, 40).join('\n')}\nweg:\n${gone.slice(0, 40).join('\n')}`);
});

test('Schwedische Zahlwörter: in einem Wort, auch nach tusen; runde Hunderter auch in Hunderten', () => {
  const sv = n => run(`svNum(${n})`), all = n => run(`svNum(${n}, true)`);
  assert.deepEqual([13, 21, 47, 100, 101, 256, 999].map(n => sv(n)[0]), ['tretton', 'tjugoett', 'fyrtiosju', 'hundra', 'hundraett', 'tvåhundrafemtiosex', 'niohundranittionio']);
  assert.deepEqual(sv(1000), ['tusen']);
  assert.deepEqual(sv(1001), ['ettusenett']);
  assert.deepEqual(sv(1500), ['ettusenfemhundra', 'femtonhundra']);
  assert.deepEqual(sv(2500), ['tvåtusenfemhundra', 'tjugofemhundra']);
  assert.deepEqual(sv(2463), ['tvåtusenfyrahundrasextiotre']);
  assert.deepEqual([12000, 45000, 250000].map(n => sv(n)[0]), ['tolvtusen', 'fyrtiofemtusen', 'tvåhundrafemtiotusen']);
  // ett + tusen: nie drei t
  assert.deepEqual(sv(21000), ['tjugoettusen']);
  // Still gelten auch: etthundra, tusen statt ettusen, und die Hunderter-Zählweise, die man kaum hört (tjugoetthundra)
  assert.ok(all(150).includes('etthundrafemtio') && !sv(150).includes('etthundrafemtio'));
  assert.ok(all(1500).includes('tusenfemhundra') && all(1000).includes('ettusen'));
  assert.deepEqual(sv(2100), ['tvåtusenetthundra']);
  assert.ok(all(2100).includes('tjugoetthundra'));
  assert.ok(sv(1100).includes('elvahundra'), 'elvahundra ist geläufig');
  // Über 9900 und bei krummen Zahlen keine Hunderter-Zählweise
  assert.ok(![12500, 2550, 3000].some(n => all(n).some(w => !/tusen/.test(w))));
});

test('Schwedische Jahreszahlen: bis 1999 in Hunderten, ab 2000 beides, ab 2010 auch kurz', () => {
  const y = n => run(`svYear(${n})`);
  assert.deepEqual([1200, 1658, 1900, 1905, 1987].map(n => y(n)), [['tolvhundra'], ['sextonhundrafemtioåtta'], ['nittonhundra'], ['nittonhundrafem'], ['nittonhundraåttiosju']]);
  assert.deepEqual(y(2000), ['tvåtusen', 'tjugohundra']);
  assert.deepEqual(y(2005), ['tvåtusenfem', 'tjugohundrafem']);
  assert.deepEqual(y(2024), ['tjugohundratjugofyra', 'tvåtusentjugofyra', 'tjugotjugofyra']);
});

test('Spanische Zahlwörter: cien und ciento, quinientos, weibliche Hunderter, un und una vor dem Nomen, mil ohne un', () => {
  const es = (n, fem = false, noun = false) => run(`esNum(${n}, ${fem}, ${noun})`);
  assert.deepEqual([16, 21, 23, 30, 31, 47, 100, 101, 105, 199].map(n => es(n)), ['dieciséis', 'veintiuno', 'veintitrés', 'treinta', 'treinta y uno', 'cuarenta y siete', 'cien', 'ciento uno', 'ciento cinco', 'ciento noventa y nueve']);
  assert.deepEqual([200, 500, 700, 900, 921].map(n => es(n)), ['doscientos', 'quinientos', 'setecientos', 'novecientos', 'novecientos veintiuno']);
  assert.deepEqual([1000, 1001, 1200, 1987, 2024, 45000, 100000, 250000].map(n => es(n)), ['mil', 'mil uno', 'mil doscientos', 'mil novecientos ochenta y siete', 'dos mil veinticuatro', 'cuarenta y cinco mil', 'cien mil', 'doscientos cincuenta mil']);
  // Vor einem weiblichen Nomen: Hunderter auf -as, auch vor mil
  assert.deepEqual([200, 453, 1500, 3300, 250000].map(n => es(n, true, true)), ['doscientas', 'cuatrocientas cincuenta y tres', 'mil quinientas', 'tres mil trescientas', 'doscientas cincuenta mil']);
  assert.equal(es(100, true, true), 'cien');
  // un, una
  assert.deepEqual([21, 31, 81, 101, 301].map(n => es(n, false, true)), ['veintiún', 'treinta y un', 'ochenta y un', 'ciento un', 'trescientos un']);
  assert.deepEqual([21, 31, 1001].map(n => es(n, true, true)), ['veintiuna', 'treinta y una', 'mil una']);
  assert.equal(es(11, false, true), 'once');
  // Vor mil immer die kurze Form
  assert.deepEqual([es(21000), es(31000), es(21000, true, true)], ['veintiún mil', 'treinta y un mil', 'veintiún mil']);
});

test('Ziffern: schwedisch mit Lücke ab vier Stellen, spanisch ab fünf; Jahre ohne Lücke', () => {
  assert.deepEqual(run(`[numDigits('sv', 950), numDigits('sv', 2500), numDigits('sv', 45000), numDigits('sv', 1987, true)]`), ['950', '2\u00a0500', '45\u00a0000', '1987']);
  assert.deepEqual(run(`[numDigits('es', 2500), numDigits('es', 45000), numDigits('es', 250000), numDigits('es', 2024, true)]`), ['2500', '45\u00a0000', '250\u00a0000', '2024']);
});

test('Wörterbuch: jedes zusammengesetzte schwedische Zahlwort führt zurück zur Zahl', () => {
  const bad = run(`(() => { const out = [], ns = [];
    for (let n = 100; n < 1000; n += 1) ns.push(n);
    for (let n = 1000; n < 10000; n += 37) ns.push(n);
    for (let n = 1100; n < 10000; n += 100) ns.push(n);
    for (let n = 10000; n < 1000000; n += 1000) ns.push(n);
    ns.forEach(n => svNum(n, true).forEach(w => { if (svNumParse(w.replace(/ /g, '')) !== n) out.push(n + ' ' + w); w.split(' ').forEach(p => { if (!lookupWord('sv', p)) out.push('? ' + p); }); }));
    for (let y = 1200; y < 2030; y++) svYear(y).slice(0, 2).forEach(w => { if (svNumParse(w.replace(/ /g, '')) !== y) out.push(y + ' ' + w); });
    return out.slice(0, 8); })()`);
  assert.deepEqual(bad, []);
  assert.equal(run(`svNumParse('femtonhundra')`), 1500);
  assert.ok(/1987/.test(run(`lookupWord('sv', 'nittonhundraåttiosju').de`)));
  // Kein Zahlwort: kein Treffer
  assert.equal(run(`[svNumParse('hundratals'), svNumParse('tusenfoting'), svNumParse('tjugohus')].filter(x => x != null).length`), 0);
});

test('Größen je Stufe: Grundlagen bis 999, Mittel dazu Tausender und Jahre, Fortgeschritten dazu große Zahlen', () => {
  for (const lang of ['sv', 'es']) {
    const share = niv => { level(niv, lang); seed(11); const n = {}; draw(lang, 1500).forEach(d => { const s = sizeOf(d); n[s] = (n[s] || 0) + 1; }); return n; };
    const g = share('grund'), m = share('mittel'), f = share('fort');
    assert.deepEqual(Object.keys(g).sort(), ['hundert', 'zehn'], lang);
    assert.deepEqual(Object.keys(m).sort(), ['hundert', 'jahr', 'tausend', 'zehn'], lang);
    assert.deepEqual(Object.keys(f).sort(), ['gross', 'hundert', 'jahr', 'tausend', 'zehn'], lang);
    assert.ok(g.zehn > g.hundert && f.zehn < 0.25 * 1500, `${lang}: Zweistellige sind bei „Fortgeschritten“ die Ausnahme: ${JSON.stringify(f)}`);
  }
});

test('Stufe: die höhere aus Einstellung und gemessenem Stand; ohne Messung die Einstellung allein', () => {
  level('grund');
  assert.equal(run(`topNiv('sv')`), 'grund');
  level('fort');
  assert.equal(run(`topNiv('sv')`), 'fort');
  // Gemessen höher als eingestellt: alle Themen auf der obersten Stufe
  level('grund');
  app.run(`DB.stair = { sv:Object.fromEntries(TRAPS.sv.map(t => [t.id, { o:RUNG_TOP }])) }`);
  assert.equal(run(`measuredNiv('sv')`), 'fort');
  assert.equal(run(`topNiv('sv')`), 'fort');
  level('mittel');
});

test('Sätze: jeder kommt vor, keiner gleich wieder, Zahl im Bereich des Satzes', () => {
  for (const lang of ['sv', 'es']) {
    level('fort', lang); seed(5);
    const ds = draw(lang, 2500), frames = run(`NUM_FRAMES.${lang}`), seen = new Set(ds.map(d => d.fr));
    assert.equal(seen.size, frames.length, `${lang}: alle ${frames.length} Sätze kommen vor`);
    assert.ok(frames.length >= 20, `${lang}: mindestens zwanzig Sätze`);
    // Derselbe Satz frühestens nach sechs anderen; nur bei großen Zahlen (sechs Sätze) früher, aber nie vor drei anderen
    ds.forEach((d, i) => { const gap = sizeOf(d) === 'gross' ? 3 : 6; assert.ok(!ds.slice(Math.max(0, i - gap), i).some(x => x.fr === d.fr), `${lang}: Satz ${d.fr} zu früh wieder (Aufgabe ${i})`); });
    for (const size of ['zehn', 'hundert', 'tausend', 'jahr']) assert.ok(frames.filter(f => f[1].split(' ').includes(size)).length >= 7, `${lang}: mindestens sieben Sätze für ${size}`);
    ds.forEach(d => { const f = frames[d.fr]; assert.ok(d.num >= f[3] && d.num <= f[4], `${lang}: ${d.num} in „${f[0]}“`); assert.ok(f[1].split(' ').includes(sizeOf(d)), `${lang}: ${sizeOf(d)} in „${f[0]}“`); });
    // Der Satz enthält die Zahl in Worten an der Stelle der Raute
    ds.forEach(d => { const [pre, post] = d.tpl.split('#'); assert.ok(d.full.startsWith(pre) && d.full.endsWith(post) && d.full.length > d.tpl.length, d.full); });
    // Genug verschiedene Aufgaben für die Wiederholungssperre
    assert.ok(new Set(ds.slice(0, 80).map(d => d.rep)).size >= 60, lang);
  }
});

test('Zahlen auf 1: schwedisch nie vor einem Nomen; spanisch mit un oder una, nicht hinter página und vor por ciento', () => {
  level('fort', 'sv'); seed(3);
  const one = n => n % 10 === 1 && n % 100 !== 11;
  const sv = draw('sv', 3000), fsv = run(`NUM_FRAMES.sv`);
  assert.ok(!sv.some(d => !d.yr && one(d.num) && fsv[d.fr][2]), 'schwedisch');
  assert.ok(sv.some(d => !d.yr && one(d.num) && !fsv[d.fr][2]), 'hinter dem Nomen oder allein kommen sie vor (Ta buss 41)');
  assert.ok(!sv.concat(draw('es', 1500)).some(d => !d.yr && d.num >= 2000 && one(Math.floor(d.num / 1000))), 'keine Tausender auf 1');
  level('fort', 'es'); seed(4);
  const es = draw('es', 4000), fes = run(`NUM_FRAMES.es`);
  assert.ok(!es.some(d => one(d.num) && fes[d.fr][6] === 'x'));
  const un = es.filter(d => !d.yr && one(d.num) && fes[d.fr][2] && fes[d.fr][6] !== 'f'), una = es.filter(d => one(d.num) && fes[d.fr][6] === 'f');
  assert.ok(un.length > 5 && una.length > 0, `${un.length} ${una.length}`);
  un.forEach(d => assert.match(d.full, /(veintiún| un) [a-zñ]+/, d.full));
  una.forEach(d => assert.match(d.full, /(veintiuna| una) [a-zñ]+/, d.full));
  // Weibliches Nomen: Hunderter auf -as, sonst nie
  es.forEach(d => { const fem = fes[d.fr][6] === 'f'; assert.equal(/ientas\b/.test(d.full), fem && /[2-9]\d\d$|[2-9]\d\d\d\d\d$/.test(String(d.num)) && (d.num % 1000 >= 200 || d.num >= 200000), d.full); });
});

test('Gesagt wird: Jahre in Hunderten, Preise mit runden Hundertern halb so oft in Hunderten, sonst nie', () => {
  level('fort', 'sv'); seed(9);
  const ds = draw('sv', 4000), frames = run(`NUM_FRAMES.sv`);
  const yrs = ds.filter(d => d.yr && d.num < 2000);
  assert.ok(yrs.length > 300 && yrs.every(d => /hundra/.test(d.full) && !/tusen/.test(d.full)));
  const round = ds.filter(d => !d.yr && d.num >= 1100 && d.num < 10000 && d.num % 100 === 0 && d.num % 1000 && !(Math.floor(d.num / 100) % 10 === 1 && d.num !== 1100));
  const price = round.filter(d => d.sym), other = round.filter(d => !d.sym), hund = d => !/tusen/.test(d.full);
  assert.ok(price.length > 100 && other.length > 10, `${price.length} ${other.length}`);
  const part = price.filter(hund).length / price.length;
  assert.ok(part > 0.35 && part < 0.65, `in Hunderten: ${part}`);
  assert.ok(!other.some(hund), 'Einwohner, Seiten: nie in Hunderten gesagt');
  assert.ok(price.filter(hund).every(d => /Hunderten/.test(d.note)));
  // Zeichen neben dem Feld nur bei Preisen
  ds.forEach(d => assert.equal(d.sym, /kronor/.test(frames[d.fr][0]) ? 'kr' : ''));
});

test('Hören vor allem bei „Fortgeschritten“; ohne Stimme nie; sonst die Richtung der Runde', () => {
  const modes = (niv, hear) => { level(niv); seed(8); const n = { read:0, hear:0, write:0 }; draw('sv', 2000, `'read'`, hear).forEach(d => { n[d.mode]++; }); return n; };
  const f = modes('fort', true);
  assert.ok(f.hear > f.write && f.write > f.read && f.hear > 800, JSON.stringify(f));
  const q = modes('fort', false);
  assert.equal(q.hear, 0);
  assert.ok(q.read > 800 && q.write > 800);
  assert.deepEqual(modes('mittel', true), { read:2000, hear:0, write:0 });
});

test('Aufgabe: Ziffern als Antwort beim Lesen und Hören; beim Schreiben gelten Wort, Wort mit Nomen und ganzer Satz', () => {
  level('fort', 'sv'); seed(2);
  const ds = draw('sv', 600);
  ds.filter(d => d.mode !== 'write').forEach(d => { assert.deepEqual(d.answers, [String(d.num)]); assert.equal(d.say, d.full); assert.match(d.label, /in Ziffern$/); });
  const w = ds.filter(d => d.mode === 'write');
  w.forEach(d => { assert.ok(d.full.includes(d.answers[0]), d.full); assert.ok(d.answers.includes(d.full)); assert.equal(d.label, 'Schreib die Zahl in Worten'); assert.ok(!d.also.includes(d.answers[0])); });
  assert.ok(w.some(d => d.also.length), 'manche Zahlen haben eine zweite übliche Form');
  // „Auch richtig“ nennt nur übliche Formen: in Hunderten bei Preisen und bis 1900, sonst gilt es still
  const berg = run(`numTask('sv', NUM_FRAMES.sv.findIndex(f => f[0].startsWith('Berget')), 8500, false, 'write')`);
  assert.deepEqual(berg.also, []);
  assert.ok(berg.answers.includes('åttiofemhundra') && berg.answers.includes('åttatusenfemhundra meter'));
  assert.deepEqual(run(`numTask('sv', NUM_FRAMES.sv.findIndex(f => f[0].startsWith('Berget')), 1500, false, 'write')`).also, ['femtonhundra']);
  const resa = run(`numTask('sv', NUM_FRAMES.sv.findIndex(f => f[0].startsWith('Resan')), 2500, false, 'write')`);
  assert.deepEqual(resa.also.concat(resa.answers[0]).sort(), ['tjugofemhundra', 'tvåtusenfemhundra']);
  // „Auch richtig“ nennt nur übliche Formen
  assert.ok(!w.some(d => d.also.some(a => /^ettusenhundra|^tusen[a-zåäö]|etthundra$/.test(a))), JSON.stringify(w.flatMap(d => d.also).slice(0, 12)));
  // Jede Aufgabe trägt, was die Ansicht braucht, und nichts Eigenes im Speicher
  assert.deepEqual(Object.keys(ds.find(d => d.mode === 'hear')).sort(), ['answers', 'dig', 'fr', 'full', 'kind', 'label', 'mode', 'note', 'num', 'rep', 'say', 'sym', 'tpl', 'trap'].sort());
});

const ex = d => JSON.stringify({ type:'gen', gen:d.lang === 'es' ? 'time_es' : 'time_sv', data:d });
const answer = (d, input, lang = 'sv') => { app.run(`S.lang = '${lang}'; S.run = { kind:'form', lang:'${lang}', queue:[${ex(Object.assign({ lang }, d))}], idx:0, ok:0, bad:0, res:[], missed:[], secs:0 }; S.run.cur = { state:'answer', input:${JSON.stringify(input)} }; check();`); return run(`S.run.cur.result`); };
const task = (lang, fr, n, mode, year) => { level('fort', lang); return run(`numTask('${lang}', ${fr}, ${n}, ${!!year}, '${mode}')`); };
const frameOf = (lang, start) => run(`NUM_FRAMES.${lang}.findIndex(f => f[0].startsWith(${JSON.stringify(start)}))`);

test('Prüfen: schwedische Zahl in Worten mit oder ohne Lücke, jede übliche Form; Ziffern mit Lücke oder Punkt', () => {
  seed(21);
  const d = task('sv', frameOf('sv', 'Jackan kostar'), 1500, 'write');
  assert.ok(d, 'Aufgabe gefunden');
  for (const a of ['ettusen femhundra', 'ettusenfemhundra', 'femtonhundra', 'tusen femhundra', 'Femtonhundra kronor', 'Jackan kostar femtonhundra kronor.', 'ettusen fem hundra']) assert.equal(answer(d, a), 'ok', a);
  for (const a of ['ettusen sexhundra', 'femhundra', 'femton']) assert.equal(answer(d, a), 'bad', a);
  const y = task('sv', frameOf('sv', 'Hon är född'), 1987, 'write', true);
  assert.equal(answer(y, 'nittonhundraåttiosju'), 'ok');
  assert.equal(answer(y, 'nittonhundra åttiosju'), 'ok');
  assert.equal(answer(y, 'nittonhundrasjuttioåtta'), 'bad');
  seed(22);
  const h = task('sv', frameOf('sv', 'Cykeln kostar'), 2500, 'hear');
  for (const a of ['2500', '2 500', '2.500', '2500 kr']) assert.equal(answer(h, a), 'ok', a);
  assert.equal(answer(h, '2050'), 'bad');
  seed(23);
  const e = task('es', frameOf('es', 'El libro tiene'), 200, 'write');
  assert.equal(answer(e, 'doscientas', 'es'), 'ok');
  assert.equal(answer(e, 'doscientas páginas', 'es'), 'ok');
  assert.equal(answer(e, 'doscientos', 'es'), 'bad', 'männliche Form vor páginas ist falsch');
});

test('Anzeige: beim Schreiben der Satz mit der Zahl in Ziffern; Zeichen neben dem Feld nur bei Preisen', () => {
  seed(31);
  const view = (d, lang = 'sv') => { app.run(`S.lang = '${lang}'; S.run = { kind:'form', lang:'${lang}', queue:[${ex(Object.assign({ lang }, d))}], idx:0, ok:0, bad:0, res:[], missed:[], secs:0, cur:{ state:'answer', input:'' } };`); return run(`viewRun()`); };
  const w = view(task('sv', frameOf('sv', 'Hon är född'), 1987, 'write', true));
  assert.match(w, /<p class="de numq" lang="sv">Hon är född <b>1987<\/b>\.<\/p>/);
  assert.doesNotMatch(w, /clockbig|unitwrap/);
  const r = view(task('sv', frameOf('sv', 'Staden har'), 45000, 'read'));
  assert.match(text(r), /Staden har fyrtiofemtusen invånare\./);
  assert.doesNotMatch(r, /unitwrap/, 'Einwohner: kein kr neben dem Feld');
  const p = view(task('sv', frameOf('sv', 'Cykeln kostar'), 2500, 'read'));
  assert.match(p, /unitwrap/);
  assert.match(text(p), /kr/);
  const h = view(task('sv', frameOf('sv', 'Cykeln kostar'), 2500, 'hear'));
  assert.match(h, /data-a="tplay"/);
  assert.doesNotMatch(text(h), /tvåtusen|tjugofem/, 'beim Hören steht der Satz nicht da');
});

test('Rückmeldung: nach falschen Ziffern steht, wie die getippte Zahl hieße; Erklärung nur nach einem Fehler', () => {
  seed(41);
  const y = task('sv', frameOf('sv', 'Hon är född'), 1987, 'hear', true);
  assert.equal(answer(y, '1978'), 'bad');
  let h = run(`viewRun()`);
  assert.match(text(h), /Hon är född nittonhundraåttiosju = 1987/);
  assert.match(h, /<dl class="cmp cmp-w">/);
  assert.match(text(h.match(/<dl class="cmp cmp-w">.*?<\/dl>/s)[0]), /nittonhundrasjuttioåtta 1978 nittonhundraåttiosju 1987/);
  assert.match(text(h), /Jahreszahlen zählt man in Hunderten/);
  assert.equal(answer(y, '1987'), 'ok');
  h = run(`viewRun()`);
  assert.doesNotMatch(h, /class="cmp|class="expl"/, 'richtig: kein Vergleich, keine Erklärung');
  // Spanisch: die getippte Zahl in der Form, die im Satz stünde (weiblich)
  const e = task('es', frameOf('es', 'El libro tiene'), 453, 'hear');
  assert.equal(answer(e, '353', 'es'), 'bad');
  assert.match(text(run(`viewRun()`)), /trescientas cincuenta y tres 353 cuatrocientas cincuenta y tres 453/);
  // Schreiben: Ziffern = Satz, das Gesuchte fett, die zweite übliche Form darunter
  seed(42);
  const w = task('sv', frameOf('sv', 'Jackan kostar'), 1500, 'write');
  assert.equal(answer(w, 'femhundra'), 'bad');
  h = run(`viewRun()`);
  assert.match(text(h), /1 500 kr = Jackan kostar /);
  assert.match(text(h), /Auch richtig: (femtonhundra|ettusenfemhundra)/);
});

test('Aufgaben älterer Fassungen (ohne Satznummer) bleiben Preise und lassen sich beantworten', () => {
  const old = { kind:'time', mode:'write', num:75, cur:'kronor', answers:['sjuttiofem', 'sjuttio fem', 'sjuttiofem kronor'], full:'Det kostar sjuttiofem kronor.', note:'Zusammengeschrieben, Zehner zuerst: fyrtiosju.', label:'Schreib den Preis in Worten', trap:'zahl' };
  app.run(`S.lang = 'sv'; S.run = { kind:'form', lang:'sv', queue:[${ex(old)}], idx:0, ok:0, bad:0, res:[], missed:[], secs:0, cur:{ state:'answer', input:'' } };`);
  assert.match(run(`viewRun()`), /<p class="clockbig">75 kr<\/p>/);
  assert.equal(answer(old, 'sjuttiofem'), 'ok');
  assert.match(text(run(`viewRun()`)), /75 kr = Det kostar sjuttiofem kronor\./);
  assert.match(text(run(`viewRun()`)), /Zusammengeschrieben, Zehner zuerst/, 'die Erklärung steht bei alten Aufgaben wie bisher immer da');
  const hear = { kind:'time', mode:'hear', say:'Det kostar fyrtiosju kronor.', num:47, answers:['47'], full:'Det kostar fyrtiosju kronor.', note:'', label:'Hör zu und schreib den Preis als Zahl', trap:'zahl' };
  assert.equal(answer(hear, '47'), 'ok');
  assert.equal(answer(hear, '74'), 'bad');
  assert.doesNotMatch(run(`viewRun()`), /class="cmp/);
  assert.equal(run(`timeQuiet(${JSON.stringify(hear)}).label`), 'Schreib den Preis als Zahl');
  assert.equal(run(`timeQuiet({ kind:'time', mode:'hear', fr:3, num:47 }).label`), 'Schreib die Zahl in Ziffern');
});

test('Themenblatt: die Beispiele der Tabelle sind die Formen, die die Übung bildet', () => {
  const row = (lang, k) => run(`TRAPS.${lang}.find(t => t.id === 'zahl').table.find(r => r[0] === '${k}')[2]`);
  assert.equal(row('sv', '256'), run(`svNum(256)[0]`));
  assert.equal(row('sv', '1987'), run(`svYear(1987)[0]`));
  assert.equal(row('sv', '2024'), run(`svYear(2024).slice(0, 2).join(', ')`));
  assert.equal(row('sv', '1500'), run(`svNum(1500)[1]`) + ' kronor');
  assert.equal(row('sv', '45 000'), run(`svNum(45000)[0]`));
  assert.equal(row('es', '105'), run(`esNum(105)`));
  assert.equal(row('es', '1200'), run(`esNum(1200)`));
  assert.equal(row('es', '1987'), run(`esNum(1987)`));
  assert.equal(row('es', '45 000'), run(`esNum(45000)`));
  assert.equal(row('es', '500, 700, 900'), [500, 700, 900].map(n => run(`esNum(${n})`)).join(', '));
});

test('Erklärungen: zur Zahl passend, höchstens eine, jedes Beispiel darin stimmt', () => {
  const note = (lang, n, o) => run(`numNote('${lang}', ${n}, ${JSON.stringify(o)})`);
  assert.match(note('sv', 1987, { year:true }), /in Hunderten/);
  assert.match(note('sv', 2013, { year:true }), /Ab 2000 geht beides/);
  assert.match(note('sv', 9614, { write:true }), /in einem Wort, auch nach ‹tusen›/);
  assert.match(note('sv', 743, { write:true }), /schreibt man zusammen/);
  assert.equal(note('sv', 743, {}), '', 'beim Lesen und Hören keine Rechtschreibregel');
  assert.equal(note('sv', 40, { write:true }), '');
  assert.match(note('es', 81, { noun:true, write:true }), /‹un›/);
  assert.match(note('es', 453, { fem:true, noun:true }), /weiblichen Nomen/);
  assert.match(note('es', 795, {}), /quinientos/);
  assert.match(note('es', 1242, { write:true }), /‹mil› steht ohne ‹un›/);
  assert.match(note('es', 232, { write:true }), /Nur zwischen Zehnern und Einern/);
  assert.match(note('es', 87, { write:true }), /Ab 31/);
  assert.match(note('es', 18, { write:true }), /Bis 29/);
  assert.equal(note('es', 40, { write:true }), '', 'cuarenta: kein y, also auch keine Regel dazu');
  assert.equal(note('es', 45000, { write:true }), '');
  // Beispiele in den Texten sind die Formen der Übung
  assert.equal(run(`svNum(3500)[0]`), 'tretusenfemhundra');
  assert.equal(run(`svNum(350)[0]`), 'trehundrafemtio');
  assert.equal(run(`esNum(232)`), 'doscientos treinta y dos');
});
