// Umbauen (seit 24.154.0): mehrere Familien, oft mehr als eine Anpassung, und der Hinweis verrät die Regel nicht.
// Lerntheorie dazu in docs/RESEARCH.md (Abschnitt „Umbauen“): gemischte Grammatik statt geblockter, Prüfstellen ohne Änderung.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
function seeded(seed){ let s = seed; return () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }; }
function withSeed(seed, fn){ const orig = Math.random; Math.random = seeded(seed); try { return fn(); } finally { Math.random = orig; } }
const norm = (s, lang) => ' ' + run(`norm(${JSON.stringify(s)}, '${lang}')`) + ' ';
const many = (lang, n, seed) => withSeed(seed, () => Array.from({ length:n }, () => run(`GENS.trans_${lang}.make()`)));
const play = (lang, d, input) => run(`(() => {
  S.run = { kind:'form', lang:'${lang}', queue:[{ type:'gen', gen:'trans_${lang}', data:${JSON.stringify(d)} }], idx:0, ok:0, bad:0, res:[], missed:[], cur:{ input:${JSON.stringify(input)}, state:'answer', result:null } };
  check(); const c = S.run.cur; return { result:c.result, parts:c.parts || null, partTrap:c.partTrap || '', posOk:!!c.posOk, html:feedbackHtml(S.run, S.run.queue[0], c) }; })()`);

for (const lang of ['sv', 'es']) {
  test(`Umbauen ${lang}: jede richtige Fassung enthält jede geprüfte Anpassung`, () => {
    for (const d of many(lang, 600, 11)) {
      assert.ok(Array.isArray(d.parts) && d.parts.length >= 1, d.src);
      for (const a of d.answers) for (const p of d.parts) assert.ok(p.s.some(s => norm(a, lang).includes(norm(s, lang))), `${a} ohne ${p.l}`);
    }
  });
  test(`Umbauen ${lang}: selten nur Wortstellung, oft mehrere Anpassungen oder ein Tausch`, () => {
    const ds = many(lang, 800, 7);
    const onlyOrder = ds.filter(d => d.parts.every(p => p.l === 'Wortstellung')).length;
    const more = ds.filter(d => d.parts.length > 1 || d.swap).length;
    assert.ok(onlyOrder < ds.length * 0.3, `nur Wortstellung: ${onlyOrder}`);
    // Spanisch: Modus und Zeit sind meist eine Anpassung, aber ob und welche, verrät der Satzanfang nicht (creo que, de niño, mañana)
    assert.ok(more > ds.length * (lang === 'sv' ? 0.5 : 0.3), `mehrere Anpassungen oder Tausch: ${more}`);
  });
}

test('Nomen tauschen: Prüfstellen ohne Änderung kommen vor, sind aber die Ausnahme', () => {
  for (const lang of ['sv', 'es']) {
    const swaps = many(lang, 1500, 3).filter(d => d.swap);
    const same = swaps.filter(d => d.answers[0].toLowerCase() === d.src.toLowerCase().replace(new RegExp(`\\b${d.swap[0]}\\b`), d.swap[1]));
    assert.ok(swaps.length > 100, lang);
    if (lang === 'sv') assert.ok(same.length > 0 && same.length < swaps.length * 0.4, `${lang}: ${same.length} von ${swaps.length}`);
    same.forEach(d => assert.match(d.note, /Es bleibt alles, wie es ist/));
  }
});

test('Spanisch Modus: Auch Auslöser mit Indikativ (creo que, sé que), sonst wäre der Subjuntivo vorhersehbar', () => {
  const seen = new Set();
  for (const d of many('es', 1500, 5)) {
    if (!/^(Creo|Sé|Es verdad|Me parece) que $/.test(d.start)) continue;
    seen.add(d.start);
    const rest = d.src[0].toLowerCase() + d.src.slice(1);
    assert.ok(d.answers.includes(d.start + rest) || d.answers.includes(d.start + d.src), d.answers[0]);
    assert.match(d.note, /Indikativ/);
  }
  assert.ok(seen.size >= 3, [...seen].join(', '));
});

const TOLD = { kind:'trans', src:'Johan: ”Du glömmer ofta nycklarna.”', start:'Johan berättade för mig att ', answers:['Johan berättade för mig att jag ofta glömde nycklarna.', 'Johan berättade för mig att jag ofta glömmer nycklarna.', 'Johan berättade att jag ofta glömde nycklarna.', 'Johan berättade att jag ofta glömmer nycklarna.'],
  full:'Johan berättade för mig att jag ofta glömde nycklarna.', note:'n', trap:'bisats', aim:'', label:'Bau den Satz um',
  parts:[{ l:'Pronomen', t:'', s:['att jag'] }, { l:'Wortstellung', t:'bisats', s:['ofta glömmer', 'ofta glömde'] }] };

test('Rückmeldung je Anpassung: was schon stimmt, was noch nicht; der Fehler zählt beim Thema der fehlenden', () => {
  const order = play('sv', TOLD, 'Johan berättade för mig att jag glömde ofta nycklarna.');
  assert.equal(order.result, 'bad');
  assert.deepEqual(order.parts, { ok:['Pronomen'], miss:['Wortstellung'] });
  assert.equal(order.partTrap, 'bisats');
  assert.match(order.html, /<span class="pc-ok">Pronomen<\/span><span class="pc-miss">Wortstellung<\/span>/);
  // Nur das Pronomen fehlt: kein Grammatikthema, die Stellung im Nebensatz zählt als getroffen
  const pron = play('sv', TOLD, 'Johan berättade för mig att du ofta glömde nycklarna.');
  assert.deepEqual(pron.parts, { ok:['Wortstellung'], miss:['Pronomen'] });
  assert.equal(pron.partTrap, ''); assert.ok(pron.posOk);
  // Alles Geprüfte stimmt, der Fehler liegt woanders: die eine andere Stelle steht da
  const other = play('sv', TOLD, 'Johan berättade för mig att jag ofta glömde nyckeln.');
  assert.deepEqual(other.parts, { ok:['Pronomen', 'Wortstellung'], miss:[] });
  assert.match(other.html, /<span class="pc-ok">Pronomen<\/span><span class="pc-ok">Wortstellung<\/span><\/p>/);
  assert.match(other.html, /nyckeln/);
});

// Bildschirmfoto vom 15.12. (24.160.0): „Lisa frågar om du ofta kommer för sent“ galt als falsch, war aber eine richtige Lesart
// (Lisas Frage an die Person weitergegeben, die sie meinte). Seit 24.160.0 nennt der Satzanfang wie im Spanischen (me pide que), zu
// wem gesprochen wurde: frågar mig, sa till mig att. Ohne „mig“ gilt die Antwort weiter, wenn „jag“ stimmt; „du“ ist dann falsch.
test('Wiedergegebene Rede und indirekte Frage mit „du“: Der Satzanfang nennt „mig“, „du“ gilt dann nicht', () => {
  const ds = withSeed(15, () => Array.from({ length:600 }, () => run('Math.random() < 0.5 ? svAsked() : svTold()'))).filter(d => /”(Du |[^”]* du )/.test(d.src));
  assert.ok(ds.length > 100, String(ds.length));
  for (const d of ds) {
    assert.match(d.start, / (frågar|frågade) mig $| till mig att $| för mig att $/, d.start);
    assert.ok(d.answers.every(a => / jag /.test(a) && !/ du /.test(a)), d.answers[0]);
    assert.ok(d.answers.some(a => a.startsWith(d.start)) && d.answers.some(a => !/ mig /.test(a)), d.answers.join(' / '));
  }
  const q = ds.find(d => /frågar mig $/.test(d.start) && d.parts.some(p => p.l === 'om'));
  const right = q.answers[0], plain = q.answers.find(a => !/ mig /.test(a)), you = right.replace(' om jag ', ' om du ');
  assert.equal(play('sv', q, right).result, 'ok');
  assert.equal(play('sv', q, plain).result, 'ok');
  const y = play('sv', q, you);
  assert.equal(y.result, 'bad');
  assert.deepEqual(y.parts.miss, ['Pronomen']);
  // „Jag …“ bleibt ohne „mig“: aus „jag“ wird „hon“ oder „han“, das ist eindeutig
  const own = withSeed(3, () => Array.from({ length:300 }, () => run('svTold()'))).filter(d => /”Jag /.test(d.src));
  assert.ok(own.length > 50 && own.every(d => !/mig/.test(d.start)));
});

test('Antwort mit Pronomen: ein falsches Genus macht die Stellung von inte nicht falsch (Bildschirmfoto vom 13.12.)', () => {
  // Seit 24.165.0 nach einem Genitiv (Eriks paraply statt tåget)
  const it = withSeed(2, () => { for (let i = 0; i < 2000; i++) { const d = run('svIt()'); if (d.src === 'Tar du Eriks paraply?' && /^Nej/.test(d.start)) return d; } });
  assert.deepEqual(play('sv', it, 'Nej, jag tar den inte.').parts, { ok:['Verneinung'], miss:['Pronomen'] });
  assert.equal(play('sv', it, 'Nej, jag tar den inte.').partTrap, 'genus');
  assert.deepEqual(play('sv', it, 'Nej, jag inte tar det.').parts, { ok:['Pronomen'], miss:['Verneinung'] });
});

test('Themenstatistik: falsche Wortstellung belastet „bisats“, ein falsches Pronomen nicht', () => {
  const rec = input => run(`(() => { DB = freshDB(); S.run = { kind:'form', lang:'sv', queue:[{ type:'gen', gen:'trans_sv', data:${JSON.stringify(TOLD)} }], idx:0, ok:0, bad:0, res:[], missed:[], cur:{ input:${JSON.stringify(input)}, state:'answer', result:null } };
    check(); recordAnswer('sv', S.run.queue[0], S.run.cur, false); return DB.tlog[today()].sv['p:bisats']; })()`);
  assert.deepEqual(rec('Johan berättade att jag glömde ofta nycklarna.'), [1, 1]);
  assert.deepEqual(rec('Johan berättade att du ofta glömde nycklarna.'), [1, 0]);
});

test('Übersetzen mit „inte“: Steht die Angabe im Deutschen vorn, darf sie hinten stehen und das Subjekt vorn', () => {
  let n = 0;
  withSeed(4, () => {
    for (let i = 0; i < 400; i++) {
      const d = run('genInte()'), vp = run('VP_SV').find(v => d.answers[0].startsWith(v[6] + ' '));
      if (!vp) continue;
      n++;
      const lead = vp[6][0].toLowerCase() + vp[6].slice(1);
      assert.ok(d.answers.some(a => /^(Jag|Du|Han|Hon|Vi|Ni|De) /.test(a) && a.includes(lead)), d.answers.join(' / '));
    }
  });
  assert.ok(n > 30, String(n));
  assert.ok(run('VP_SV').some(v => v[6] === 'På morgonen' && v[0] === 'glömmer'));
});

// 24.165.0: Aufgaben, die sich selbst verrieten (Nachzählung vom 19.12. an je 4000 Aufgaben)
test('Pronomen: Das Genus steht nicht im Artikel oder in der Endung des Nomens', () => {
  const sv = withSeed(21, () => Array.from({ length:500 }, () => run('svIt()')));
  // Schwedisch: nie die bestimmte Form, immer nach einem Genitiv; den, det und dem kommen alle vor
  for (const d of sv) assert.match(d.src, /\b(Lisas|Eriks|Saras|Johans) /, d.src);
  assert.deepEqual([...new Set(sv.map(d => d.full.match(/\b(den|det|dem)\b/)[1]))].sort(), ['dem', 'den', 'det']);
  // Ett-Wörter nur mit eigener Mehrzahl, sonst ginge auch dem
  const svIt0 = run('SV_ASKNOUN').filter(x => x[2] === 'ett').map(x => x[1].split(' ').pop());
  for (const n of svIt0) assert.match(n, /[aeiouyåäö]$/, n);
  // Spanisch: außer bei Personen ein Possessiv statt Artikel, das Pronomen also nicht aus el/la ablesbar
  const es = withSeed(22, () => Array.from({ length:500 }, () => run('esIt()')));
  for (const d of es) assert.doesNotMatch(d.src, /\b(el|la|los|las) [a-zñáéíóú]/, d.src);
  // Fallen: la foto, la moto, el mapa, el problema, el paraguas (Einzahl); ein falsches Pronomen zählt dort beim Genus
  const foto = es.find(d => /^¿Has visto mi foto/.test(d.src) && /^Sí/.test(d.start));
  assert.ok(foto, 'mi foto');
  assert.deepEqual(foto.answers, ['Sí, la he visto.']);
  assert.match(foto.note, /la fotografía/);
  assert.equal(foto.parts.find(p => p.l === 'Pronomen').t, 'genus');
  const par = es.find(d => /tu paraguas/.test(d.src));
  assert.ok(par && par.answers.every(a => /\blo\b|lo\.$/.test(a)), par && par.answers.join(' / '));
});

test('Nomen tauschen, Schwedisch: das neue Nomen in der Grundform; ett-Wort ohne eigene Plural gilt auch als Plural', () => {
  const ds = withSeed(23, () => Array.from({ length:600 }, () => run('svAgree()')));
  // Keine bestimmte Form mehr (huset, affären, butikerna), die das Genus zeigte
  const old = new Set(['bilen', 'huset', 'skorna', 'väskan', 'kortet', 'jackan', 'glasögonen', 'köket', 'mobilen', 'affären', 'kaféet', 'butikerna', 'biblioteket', 'restaurangen', 'museet']);
  assert.ok(ds.length && ds.every(d => !old.has(d.swap[0]) && !old.has(d.swap[1])));
  const kok = run(`svAgreeTask(3, 'lägenhet', 'kök')`);
  assert.deepEqual(kok.answers, ['Vårt nya kök är fint.', 'Våra nya kök är fina.']);
  assert.equal(play('sv', kok, 'Våra nya kök är fina.').result, 'ok');
  const hans = run(`svAgreeTask(5, 'affär', 'kafé')`);
  assert.equal(hans.full, 'Hans kafé var stängt hela dagen.');
  assert.deepEqual(hans.answers, ['Hans kafé var stängt hela dagen.']);
});

test('Satzanfänge, Schwedisch: eftersom und därför att mit Nebensatz, för ohne; i morgon und varje dag nur Inversion', () => {
  const cause = withSeed(24, () => Array.from({ length:300 }, () => run('svCause()')));
  const by = k => cause.filter(d => d.start.endsWith(k + ' '));
  assert.ok(by('för').length > 30 && by('eftersom').length > 30 && by('därför att').length > 20);
  // Nach för steht das Adverb hinter dem Verb, nach eftersom davor
  for (const d of by('för')) { const [, s, v, adv] = d.src.replace(/\.$/, '').match(/^(\S+) (\S+) (\S+)/); assert.ok(d.answers[0].includes(` ${s.toLowerCase()} ${v} ${adv}`), d.answers[0]); }
  for (const d of by('eftersom')) { const [, s, v, adv] = d.src.replace(/\.$/, '').match(/^(\S+) (\S+) (\S+)/); assert.ok(d.answers[0].includes(` ${s.toLowerCase()} ${adv} ${v}`), d.answers[0]); }
  const when = withSeed(25, () => Array.from({ length:600 }, () => run('svWhen()')));
  const starts = new Set(when.map(d => d.start.trim()));
  assert.deepEqual([...starts].sort(), ['Förra veckan', 'I morgon', 'Igår', 'Varje dag']);
  // I morgon: Präsens, ska und kommer att gelten; Varje dag: Präsens; Igår und förra veckan: Präteritum
  const mor = when.find(d => d.start === 'I morgon ');
  assert.ok(mor.answers.some(a => / ska /.test(a)) && mor.answers.some(a => / kommer \S+ att /.test(a)) && mor.answers.some(a => a.startsWith('Imorgon ')));
  assert.equal(play('sv', mor, mor.answers[0]).result, 'ok');
  for (const d of when.filter(x => x.start === 'Varje dag ')) assert.ok(d.answers[0].includes(d.src.split(' ')[1]), d.answers[0]);
  // varje dag nur mit Verben, die als Gewohnheit passen
  assert.ok(!when.some(d => d.start === 'Varje dag ' && /\b(köper|hittar|vinner|flyger|ser|läser|ringer|får)\b/.test(d.answers[0])));
});

test('Spanisch: para que und porque, cuando, es cierto que; „el lunes pasado“ und „antes“; „Hoy“ wie in Spanien', () => {
  const ds = many('es', 3000, 26), mood = ds.filter(d => d.trap === 'subjuntivo' && /^(Te |Siempre |Es cierto|No es cierto)/.test(d.start));
  const S = k => mood.filter(d => d.start === k + ' ');
  assert.ok(S('Te lo digo para que').length && S('Te lo digo porque').length && S('Te aviso cuando').length && S('Siempre me alegro cuando').length);
  for (const d of S('Te lo digo porque').concat(S('Siempre me alegro cuando'), S('Es cierto que'))) assert.match(d.note, /Indikativ/);
  // te aviso cuando nur mit Ana oder los niños, siempre … cuando nicht mit mañana
  for (const d of S('Te aviso cuando')) assert.match(d.answers[0], /cuando (Ana|los niños) /, d.answers[0]);
  for (const d of S('Siempre me alegro cuando')) assert.doesNotMatch(d.answers[0], /mañana/);
  const when = ds.filter(d => /^(El lunes pasado|Antes) $/.test(d.start));
  assert.ok(when.some(d => d.start === 'Antes ') && when.some(d => d.start === 'El lunes pasado '));
  for (const d of when.filter(x => x.start === 'Antes ')) assert.match(d.note, /Imperfecto/);
  // Hoy: nur das Perfecto gilt, das Indefinido ist „Andere Norm“ (fast richtig), die Aufgabe nennt die Norm
  const hoy = ds.find(d => d.start === 'Hoy ');
  assert.equal(hoy.norm, 'es');
  assert.ok(hoy.answers.every(a => /\b(he|has|ha|hemos|han) /.test(a)), hoy.answers.join(' / '));
  assert.equal(play('es', hoy, hoy.answers[0]).result, 'ok');
  const other = play('es', hoy, hoy.other[0]);
  assert.equal(other.result, 'near');
  assert.match(other.html, /Richtig in Lateinamerika/);
  assert.match(other.html, /<span class="tlw" lang="es">Hoy<\/span> läuft noch, darum in Spanien /);
  assert.match(run(`(() => { S.run = { kind:'form', lang:'es', queue:[{ type:'gen', gen:'trans_es', data:${JSON.stringify(hoy)} }], idx:0, ok:0, bad:0, res:[], missed:[], cur:{ input:'', state:'answer' } }; return viewRun(); })()`), /wie in Spanien/);
});
// 24.175.0: si-Satz wirklich → unwirklich (jetzt und Vergangenheit) und „Si mañana …“, wo nach si das Präsens bleibt
test('Spanisch, si-Satz: unwirklich verlangt Subjuntivo und Konditional; „si tendría“ und „si mañana tendré“ sind falsch', () => {
  const ds = many('es', 2500, 31).filter(d => d.trap === 'condicional');
  assert.ok(ds.length > 150, `${ds.length} si-Aufgaben`);
  const by = re => ds.find(d => re.test(d.answers[0]));
  const now = by(/^Si tuviera tiempo, iría al cine\.$/), past = by(/^Si hubiera tenido tiempo, habría ido al cine\.$/), tom = by(/^Si mañana tengo tiempo, voy al cine\.$/);
  assert.ok(now && past && tom);
  assert.equal(now.src, 'Si tengo tiempo, voy al cine.');
  assert.match(now.aim, /^Unwirklich: Es ist nicht so\.$/);
  for (const a of ['Si tuviera tiempo, iría al cine.', 'Si tuviese tiempo, iría al cine.', 'Si yo tuviera tiempo, iría al cine.']) assert.equal(play('es', now, a).result, 'ok', a);
  const wrong = play('es', now, 'Si tendría tiempo, iría al cine.');
  assert.equal(wrong.result, 'bad');
  assert.match(wrong.html, /<span class="pc-ok">Hauptsatz<\/span><span class="pc-miss">si\u2011Satz<\/span>/);
  assert.doesNotMatch(wrong.html, /Nach si nie Konditional/, 'die Diagnose sagt es schon');
  assert.equal(wrong.partTrap, 'condicional');
  // Vergangenheit: hubiera auch im Hauptsatz
  for (const a of ['Si hubiera tenido tiempo, habría ido al cine.', 'Si hubiese tenido tiempo, hubiera ido al cine.']) assert.equal(play('es', past, a).result, 'ok', a);
  assert.equal(play('es', past, 'Si tuviera tiempo, iría al cine.').result, 'bad');
  // Morgen: Präsens nach si, im Hauptsatz Präsens, Futur oder ir a
  for (const a of ['Si mañana tengo tiempo, voy al cine.', 'Si mañana tengo tiempo, iré al cine.', 'Si mañana tengo tiempo, voy a ir al cine.']) assert.equal(play('es', tom, a).result, 'ok', a);
  assert.equal(play('es', tom, 'Si mañana tendré tiempo, iré al cine.').result, 'bad');
  assert.match(tom.note, /nie das Futur \(si tendré\)/);
  // Pronomen vor dem Verb oder angehängt bei ir a; Namen und llover ohne zusätzliches Subjektpronomen
  const ayudo = by(/^Si mañana puedo, te ayudo\.$/);
  if (ayudo) assert.equal(play('es', ayudo, 'Si mañana puedo, voy a ayudarte.').result, 'ok');
  assert.ok(ds.filter(d => /^Si (Ana|Luis|el tren|los niños|lloviera|hubiera llovido)/.test(d.answers[0])).every(d => !d.answers.some(a => /^Si (mañana )?(yo|tú|nosotros) /.test(a))));
  // Anweisung in der Zielsprache bei „Alles“
  assert.equal(run(`UI_TL.es['Unwirklich: Es ist nicht so.']`), 'Irreal: no es así.');
  assert.equal(run(`UI_TL.es['Unwirklich, in der Vergangenheit: Es war nicht so.']`), 'Irreal, en el pasado: no fue así.');
});

// Seit 26.12.7: ingen gegen inte … någon und Imperativ mit Pronomen
test('ingen oder inte … någon: jede Musterlösung folgt der Regel, das Subjekt bleibt ingen', () => {
  const all = withSeed(11, () => Array.from({ length:600 }, () => run('svIngen()')));
  for (const d of all) for (const a of d.answers) {
    const sub = / att | eftersom /.test(a) ? a.replace(/^.*? (att|eftersom) /, '') : '';
    // Nebensatz: ingen, inget, inga nur ganz vorn (Subjekt), sonst inte vor dem Verb
    if (sub) assert.ok(/^(ingen|inget|inga)\b/.test(sub) || (/^\S+ inte /.test(sub) && !/\b(ingen|inget|inga)\b/.test(sub)), a);
    // Zweites Verb dabei: nie ingen als Objekt
    else if (/^(Vi|Jag) (har|kan|ska|brukar) /.test(a)) assert.ok(/ inte /.test(a) && !/\b(ingen|inget|inga)\b/.test(a), a);
    // Vorangestelltes: Verb vor dem Subjekt
    else assert.match(a, /^(I går|Igår|Förra veckan|Tyvärr|Än så länge|Numera) \S+ (vi|jag|det) (inte |ingen |inget |inga |ingenting )/);
  }
  // Der Satzanfang verrät die Form nicht: Nach „… säger att“ stehen beide
  const told = all.filter(d => / säger att $/.test(d.start));
  assert.ok(told.some(d => /att (ingen|inget|inga)/.test(d.full)) && told.some(d => / inte /.test(d.full)));
});
test('ingen oder inte … någon: die Rückmeldung nennt die Verneinung, nicht nur „falsch“', () => {
  const d = withSeed(3, () => { for (;;) { const x = run('svIngen()'); if (x.full === 'Vi har inte fått någon hjälp.') return x; } });
  assert.equal(play('sv', d, 'Vi har inte fått någon hjälp.').result, 'ok');
  assert.equal(play('sv', d, 'Vi har inte fått hjälp.').result, 'ok', 'ohne någon üblich');
  const c = play('sv', d, 'Vi har fått ingen hjälp.');
  assert.equal(c.result, 'bad'); assert.equal(c.partTrap, 'inversion', 'die Regel dazu steht bei „Inversion & inte“');
  // „inte fått ingen“: Fehler der Verneinung, nicht des Genus; „något hjälp“ umgekehrt
  assert.equal(play('sv', d, 'Vi har inte fått ingen hjälp.').partTrap, 'inversion');
  const g = play('sv', d, 'Vi har inte fått något hjälp.');
  assert.equal(g.result, 'bad'); assert.equal(g.partTrap, 'genus'); assert.match(g.html, /data-t="genus"><span class="fbr-k">Regel</);
});
test('Imperativ mit Pronomen: Formen von Hand gegen die Konjugation, Stellung je nach Verneinung', () => {
  const plain = s => s.normalize('NFD').replace(/[\u0300\u0301]/g, '').normalize('NFC');
  for (const [inf, cl, clU, pos, posU] of run('ES_ORDER')) {
    // Ohne Akzente ist die angehängte Form Imperativ + Pronomen (tú aus der Tabelle der Verbformen, usted = Subjuntivo)
    const imp = run(`ES_IMPV_IRR[${JSON.stringify(inf)}] || esConj(${JSON.stringify(inf)}).impv[0]`), usted = run(`conjugate(${JSON.stringify(inf)}, 'subj', 2)`);
    assert.equal(plain(pos), plain(imp + cl.replace(' ', '')), pos); assert.equal(plain(posU), plain(usted + clU.replace(' ', '')), posU);
    // Betonung ab der drittletzten Silbe trägt einen Akzent
    if (cl.includes(' ')) for (const f of [pos, posU]) assert.match(f, /[áéíóú]/, f);
  }
  const all = withSeed(5, () => Array.from({ length:500 }, () => run('esOrder()')));
  for (const d of all) for (const a of d.answers) assert.match(a, /^(No (me|te|se|le|lo|la)|Al contrario: [a-záéíóúñ]+(lo|la|las|me|te|le)\b|Señora, (no (me|se|le|lo|la) |[a-záéíóúñ]+(lo|la|las|me|se|le)\b)|Quiero que (tú )?(me|te|se|le|lo|la) )/, a);
  const d = all.find(x => x.full === 'No me lo digas.');
  assert.equal(play('es', d, 'No me lo digas.').result, 'ok'); assert.equal(play('es', d, 'No dímelo.').result, 'bad'); assert.equal(play('es', d, 'No me lo di.').result, 'bad');
});
