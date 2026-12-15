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
  assert.match(order.html, /Stimmt schon: Pronomen\. Noch nicht: Wortstellung\./);
  // Nur das Pronomen fehlt: kein Grammatikthema, die Stellung im Nebensatz zählt als getroffen
  const pron = play('sv', TOLD, 'Johan berättade för mig att du ofta glömde nycklarna.');
  assert.deepEqual(pron.parts, { ok:['Wortstellung'], miss:['Pronomen'] });
  assert.equal(pron.partTrap, ''); assert.ok(pron.posOk);
  // Alles Geprüfte stimmt, der Fehler liegt woanders: die eine andere Stelle steht da
  const other = play('sv', TOLD, 'Johan berättade för mig att jag ofta glömde nyckeln.');
  assert.deepEqual(other.parts, { ok:['Pronomen', 'Wortstellung'], miss:[] });
  assert.match(other.html, /Stimmt schon: Pronomen, Wortstellung\./);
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
  const it = withSeed(2, () => { for (let i = 0; i < 2000; i++) { const d = run('svIt()'); if (d.src === 'Tar du tåget?' && /^Nej/.test(d.start)) return d; } });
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
