// Verbformen (neu gebaut in 26.12.12): Muster je Form, Sätze, Erklärungen, Deutung falscher Formen, Wiederholung nach einem Fehler,
// Auswahl nach deinen Fehlern, Rundenende und Themenblatt
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs');
const { loadApp } = require('../helpers/load.js');
const { listing, FILE } = require('../../tools/verbuebung.js');
const app = loadApp();
const J = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
// text: je Element ein Leerzeichen (Tabellen); flat: Fließtext, wie er dasteht
const S = JSON.stringify, text = html => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(), flat = html => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const cellJs = (l, inf, t, i = 0) => `vfCells('${l}').find(c => c.inf === ${S(inf)} && c.t === '${t}' && c.i === ${i})`;
const kOf = (l, inf, t, i) => J(`${cellJs(l, inf, t, i)}.k`);
// Fester Zufall für alles, was würfelt
const seeded = (seed, body) => `(() => { const orig = Math.random; let a = (${seed} * 2654435761) % 4294967296; Math.random = () => (a = (a * 1664525 + 1013904223) % 4294967296) / 4294967296; Math.random(); Math.random(); try { ${body} } finally { Math.random = orig; } })()`;
const fresh = (lang, more = '') => J(`(() => { DB = freshDB(); DB.settings.niveau = 'fort'; DB.settings.autoplay = false; S.lang = '${lang}'; S.view = 'run'; S.popup = null; ${more} })()`);
// Eine Runde aus vorgegebenen Formen; type() prüft die Eingabe, next() geht weiter
const round = (lang, cells, kind = 'trap') => J(seeded(5, `DB = freshDB(); DB.settings.niveau = 'fort'; DB.settings.autoplay = false; S.lang = '${lang}'; S.view = 'run';
  S.run = { kind:'${kind}', lang:'${lang}', trap:'${lang === 'es' ? 'konjugation' : 'verbform'}', gen:'${lang === 'es' ? 'conj' : 'verb_sv'}', queue:[${cells.map(c => `{ type:'gen', gen:'${lang === 'es' ? 'conj' : 'verb_sv'}', data:vfTask(${cellJs(lang, ...c)}) }`).join(', ')}], idx:0, ok:0, bad:0, res:[], missed:[], secs:0, combo:0, best:0 }; prepCur();`));
const type = v => J(`(() => { S.run.cur.input = ${S(v)}; check(); const c = S.run.cur; return { state:c.state, res:c.result }; })()`);
const fb = () => app.run('feedbackHtml(S.run, S.run.queue[S.run.idx], S.run.cur)');

test('Alles, was die Übung fragt und sagt, ist gelesen (tests/fixtures/verbuebung.txt)', () => {
  const now = listing(app).split('\n'), read = new Set(fs.readFileSync(FILE, 'utf8').split('\n'));
  const added = now.filter(l => !read.has(l)), gone = [...read].filter(l => !now.includes(l));
  if (added.length || gone.length) assert.fail(`Formen, Sätze oder Erklärungen haben sich geändert. Neue lesen, dann node tools/verbuebung.js --write\nneu:\n${added.slice(0, 40).join('\n')}\nweg:\n${gone.slice(0, 40).join('\n')}`);
});

test('Jede Form steht in einem ganzen Satz, jedes Wort ist nachschlagbar, jede Person und jedes Subjekt', () => {
  const lookupWord = app.get('lookupWord'), tokens = app.get('tokens');
  const es = J(`vfCells('es').flatMap(c => VF_PERS.filter(p => p[1] === c.i).map(p => (TENSES_ES.find(T => T.id === c.t).frame(p[0]) + ' ' + conjComp(c.inf, c.i, c.t) + '.').replace('___', vfForms(c)[0])))`);
  const sv = J(`vfCells('sv').flatMap(c => vfForms(c).flatMap(f => VF_SUBJ.map(s => { const comp = VF_SV.find(v => v[0] === c.inf)[2], S1 = s[0].toUpperCase() + s.slice(1); return c.t === 'past' ? 'Igår ' + f + ' ' + s + ' ' + comp + '.' : c.t === 'sup' ? S1 + ' har ' + f + ' ' + comp + '.' : S1 + ' ' + f + ' ' + comp + '.'; })))`);
  assert.equal(es.length, 369 * 10, '53 Verben in sieben Zeitformen (vivir ohne Indefinido und Futur), zehn Subjekte');
  for (const [lang, list] of [['es', es], ['sv', sv]]) {
    const miss = new Set();
    for (const s of list) { assert.match(s, /^[A-ZÅÄÖ][^_]+ \S+\.$/, s); assert.ok(!/undefined|null/.test(s), s); tokens(s).forEach(w => { if (/\p{L}/u.test(w) && !lookupWord(lang, w)) miss.add(w); }); }
    assert.deepEqual([...miss], [], lang);
  }
  assert.ok(es.includes('Ayer ellas fueron puntuales.') && es.includes('Ayer ellas estuvieron en casa.') && es.includes('Es importante que él pida ayuda.'));
  assert.ok(es.includes('Mañana vosotros tendréis paciencia.') && es.includes('En ese caso, ustedes vendrían en tren.') && es.includes('Ojalá nosotros supiéramos la respuesta.'));
  assert.ok(!es.some(s => /^(Ayer|Mañana) \S+ viv/.test(s)), 'vivir weder mit „ayer“ noch mit „mañana“');
  assert.ok(sv.includes('Igår drack hon kaffe.') && sv.includes('Anna har gett barnen en present.') && sv.includes('Anna har givit barnen en present.') && sv.includes('Erik kör till jobbet.'));
});

test('Die Aufgabe: Lücke im Satz, Lösung füllt sie, beim Imperfecto de subjuntivo gelten -ra und -se, das Pronomen davor stört nicht', () => {
  for (const g of ['conj', 'verb_sv']) for (let k = 0; k < 300; k++) {
    const d = J(seeded(k + 1, `return GENS.${g}.make();`));
    assert.equal(d.full, d.prompt.replace('___', d.answers[0]));
    assert.ok(d.gap && d.vf && d.rep && d.deLine && typeof d.note === 'string', S(d));
  }
  const d = J(seeded(3, `return vfTask(${cellJs('es', 'tener', 'ra', 5)});`));
  assert.match(d.prompt, /^Ojalá (ellos|ellas|ustedes) ___ paciencia\.$/);
  assert.deepEqual(d.answers.slice(0, 2), ['tuvieran', 'tuviesen']);
  round('es', [['tener', 'ra', 5]]);
  assert.equal(type('tuviesen').res, 'ok');
  round('es', [['tener', 'indef', 2]]);
  assert.equal(type(J('S.run.queue[0].data.answers[1]')).res, 'ok', 'él tuvo');
  round('sv', [['ge', 'sup', 0]]);
  assert.equal(type('givit').res, 'ok');
  round('sv', [['säga', 'past', 0]]);
  assert.equal(type('sade').res, 'ok');
});

test('Muster: jede Form gehört zu genau einem, regelmäßig heißt regelmäßig', () => {
  const es = [['tener', 'indef', 2, 'indef:stark'], ['pedir', 'indef', 2, 'indef:3'], ['pedir', 'indef', 0, 'indef:reg'], ['dormir', 'indef', 5, 'indef:3'], ['llegar', 'indef', 0, 'indef:schreib'], ['llegar', 'indef', 2, 'indef:reg'],
    ['leer', 'indef', 2, 'indef:schreib'], ['leer', 'indef', 1, 'indef:schreib'], ['leer', 'indef', 0, 'indef:reg'], ['ser', 'indef', 0, 'indef:eigen'], ['dar', 'indef', 2, 'indef:eigen'], ['ver', 'indef', 2, 'indef:eigen'],
    ['tener', 'pres', 0, 'pres:yo'], ['tener', 'pres', 1, 'pres:dipht'], ['tener', 'pres', 3, 'pres:dipht'], ['decir', 'pres', 1, 'pres:ei'], ['hacer', 'pres', 1, 'pres:reg'], ['conocer', 'pres', 0, 'pres:yo'], ['estar', 'pres', 1, 'pres:eigen'],
    ['dar', 'pres', 4, 'pres:reg'], ['ver', 'pres', 4, 'pres:reg'], ['jugar', 'pres', 0, 'pres:dipht'], ['hablar', 'pres', 0, 'pres:reg'],
    ['tener', 'subj', 3, 'subj:yo'], ['ver', 'subj', 0, 'subj:yo'], ['dormir', 'subj', 3, 'subj:dipht'], ['poder', 'subj', 3, 'subj:dipht'], ['pedir', 'subj', 3, 'subj:ei'], ['llegar', 'subj', 0, 'subj:schreib'], ['empezar', 'subj', 0, 'subj:dipht'],
    ['saber', 'subj', 0, 'subj:eigen'], ['dar', 'subj', 0, 'subj:eigen'], ['comer', 'subj', 0, 'subj:reg'],
    ['ser', 'imp', 3, 'imp:eigen'], ['ver', 'imp', 0, 'imp:eigen'], ['tener', 'imp', 0, 'imp:reg'], ['tener', 'fut', 0, 'fut:stamm'], ['ser', 'fut', 0, 'fut:reg'], ['querer', 'cond', 4, 'cond:stamm'],
    ['tener', 'ra', 0, 'ra:stark'], ['ser', 'ra', 0, 'ra:stark'], ['dar', 'ra', 0, 'ra:stark'], ['pedir', 'ra', 3, 'ra:3'], ['leer', 'ra', 0, 'ra:3'], ['ver', 'ra', 0, 'ra:reg'], ['hablar', 'ra', 3, 'ra:reg']];
  for (const [inf, t, i, k] of es) assert.equal(kOf('es', inf, t, i), k, `${inf} ${t} ${i}`);
  const sv = [['dricka', 'past', 'iau'], ['sitta', 'sup', 'iau'], ['skriva', 'past', 'iei'], ['bjuda', 'past', 'yöu'], ['bära', 'sup', 'äau'], ['bära', 'pres', 'pres'], ['ta', 'past', 'aoa'], ['gå', 'past', 'egen'],
    ['kunna', 'past', 'hilf'], ['kunna', 'pres', 'pres'], ['sälja', 'past', 'misch'], ['prata', 'past', '1'], ['ringa', 'past', '2a'], ['köpa', 'sup', '2b'], ['köra', 'past', '2a'], ['köra', 'pres', 'pres'], ['möta', 'past', '2b'], ['bo', 'sup', '3']];
  for (const [inf, t, k] of sv) assert.equal(kOf('sv', inf, t, 0), k, `${inf} ${t}`);
  // Jedes Muster hat einen Namen; die Übersicht nennt jedes genau einmal
  for (const lang of ['es', 'sv']) {
    const keys = J(`vfKeys('${lang}')`), shown = J(`vfGroups('${lang}').flatMap(g => g[1])`);
    assert.deepEqual(shown.slice().sort(), keys.slice().sort(), lang);
    for (const k of keys) { const l = J(`vfLabel('${lang}', ${S(k)}, true)`); assert.ok(l && l !== k && !/undefined/.test(l) && !l.endsWith(k.split(':').pop()) || /regelmäßig|Gruppe/.test(l), `${lang} ${k}: ${l}`); }
  }
  assert.equal(J(`vfKeys('es').length`), 25); assert.equal(J(`vfKeys('sv').length`), 13);
  assert.equal(J(`vfCells('sv').filter(c => c.inf === 'veta').map(c => c.t).join()`), 'pres,past', 'veta ohne Supinum');
});

test('Erklärungen: Markierungen geschlossen, Fachbegriffe in der Sprache vorhanden, nichts über Dritte, die es nicht tun', () => {
  const TERMS = app.get('TERMS');
  for (const lang of ['es', 'sv']) {
    const notes = J(`[...new Set(vfCells('${lang}').map(verbWhy))]`).filter(Boolean);
    assert.ok(notes.length > (lang === 'es' ? 60 : 20), `${lang}: ${notes.length}`);
    for (const n of notes) {
      assert.ok(!/undefined|null|NaN|‹›|‹-›/.test(n), n);
      assert.equal((n.match(/‹/g) || []).length, (n.match(/›/g) || []).length, n);
      assert.match(n, /[.!]$/, n);
      for (const T of TERMS) if (new RegExp(`(^|[^\\p{L}])(${T.re})($|[^\\p{L}])`, 'u').test(n.replace(/‹[^›]*›/g, ''))) assert.ok(T[lang] || (!T.sv && !T.es), `${T.k} fehlt für ${lang}: ${n}`);
    }
  }
  const why = (l, inf, t, i = 0) => J(`verbWhy(${cellJs(l, inf, t, i)})`);
  assert.equal(why('es', 'tener', 'indef', 2), 'Starker Stamm ‹tuv-›, Endungen ohne Akzent: ‹tuve›, ‹tuvo›. Genauso: ‹estar›, ‹hacer›, ‹poder›.');
  assert.match(why('es', 'decir', 'indef', 5), /Nach ‹j› heißt es ‹-eron›\./);
  assert.equal(why('es', 'tener', 'subj', 0), 'Von der ‹yo›-Form des Präsens: ‹tengo› → ‹tenga›. Genauso: ‹hacer›, ‹decir›, ‹venir›.');
  assert.equal(why('es', 'pensar', 'pres', 3), 'Unbetonter Stamm, darum ohne Wechsel: ‹piensas›, aber ‹pensamos›. Genauso: ‹tener›, ‹querer›, ‹venir›.');
  // o → u in nosotros und vosotros gilt nur für Verben auf -ir: kein „Genauso: poder, volver“
  assert.equal(why('es', 'dormir', 'subj', 3), 'In ‹nosotros› und ‹vosotros› wird ‹o› zu ‹u›: ‹durmamos›, ‹durmáis›.');
  assert.equal(why('es', 'poder', 'subj', 0), 'Stammwechsel wie im Präsens: ‹puedo› → ‹pueda›. Genauso: ‹volver›.');
  assert.equal(why('es', 'jugar', 'pres', 0), 'Betonter Stamm: ‹u› wird ‹ue›. ‹jugamos› und ‹jugáis› bleiben.');
  assert.equal(why('es', 'tener', 'ra', 3), 'Aus der Form für ‹ellos› im Indefinido, ‹-ron› wird ‹-ra›: ‹tuvieron› → ‹tuviera›. Bei ‹nosotros› mit Akzent: ‹tuviéramos›.');
  assert.equal(why('es', 'pedir', 'indef', 2), 'Nur in der 3. Person wird ‹e› zu ‹i›: ‹pidió›, ‹pidieron›. Genauso: ‹repetir›, ‹servir›.');
  assert.equal(why('es', 'dormir', 'indef', 2), 'Nur in der 3. Person wird ‹o› zu ‹u›: ‹durmió›, ‹durmieron›.');
  assert.equal(why('es', 'saber', 'pres', 0), 'Die ‹yo›-Form ist unregelmäßig: ‹sé›.');
  assert.equal(why('es', 'hablar', 'pres', 0), '', 'regelmäßiges Präsens: die Formenreihe sagt alles');
  assert.equal(why('sv', 'dricka', 'past'), 'Reihe ‹i – a – u›. Genauso: ‹springa›, ‹vinna›, ‹hinna›.');
  assert.equal(why('sv', 'bjuda', 'past'), 'Reihe ‹u – ö – u›. Genauso: ‹njuta›, ‹ljuga›, ‹sjunga›.');
  assert.equal(why('sv', 'flyga', 'sup'), 'Reihe ‹y – ö – u›. Genauso: ‹frysa›, ‹bryta›.');
  assert.equal(why('sv', 'gå', 'past'), 'Wie ‹få›: ‹fick›, ‹fått›.');
  assert.equal(why('sv', 'säga', 'sup'), 'Wie ‹lägga›: ‹la›, ‹lagt›.');
  assert.equal(why('sv', 'se', 'sup'), 'Kurze Verben auf ‹-e›: Supinum auf ‹-ett›. Genauso: ‹be›, ‹le›, ‹ge›.');
  assert.equal(why('sv', 'köpa', 'past'), 'Nach ‹p› steht ‹-te› statt ‹-de›.');
  assert.equal(why('sv', 'glömma', 'past'), 'Präsens auf ‹-er›: Präteritum auf ‹-de›, Supinum auf ‹-t›. Vor ‹d› und ‹t› nur ein ‹m›.');
  assert.equal(why('sv', 'köra', 'pres'), 'Der Stamm endet auf ‹r›: Präsens ohne ‹-er›.');
  assert.equal(why('sv', 'äta', 'past'), '');
});

test('Was deine Form ist: regelmäßig gebildet, Stammwechsel an der falschen Stelle, Stamm richtig; schwedisch schwach oder andere Gruppe', () => {
  const rows = (l, inf, t, i, typed) => J(`verbRows(${cellJs(l, inf, t, i)}, ${S(typed)})`).flat().map(r => r.join(' | '));
  assert.deepEqual(rows('es', 'tener', 'indef', 2, 'tenió'), ['m | tenió | regelmäßig gebildet', 'w | tuvo | starker Stamm']);
  assert.deepEqual(rows('es', 'tener', 'indef', 2, 'tuvió'), ['m | tuvió | der Stamm stimmt', 'w | tuvo | Endung ‹-o›']);
  assert.deepEqual(rows('es', 'decir', 'indef', 5, 'dijieron'), ['m | dijieron | der Stamm stimmt', 'w | dijeron | Endung ‹-eron›']);
  assert.deepEqual(rows('es', 'pensar', 'pres', 0, 'penso'), ['m | penso | ohne Wechsel', 'w | pienso | mit ‹ie›']);
  assert.deepEqual(rows('es', 'pensar', 'pres', 3, 'piensamos'), ['m | piensamos | mit ‹ie›', 'w | pensamos | ohne Wechsel']);
  assert.deepEqual(rows('es', 'dormir', 'subj', 3, 'duermamos'), ['m | duermamos | mit ‹ue›', 'w | durmamos | mit ‹u›']);
  assert.deepEqual(rows('es', 'pedir', 'indef', 2, 'pedió'), ['m | pedió | ohne Wechsel', 'w | pidió | mit ‹i›']);
  assert.deepEqual(rows('es', 'tener', 'fut', 0, 'teneré'), ['m | teneré | regelmäßig gebildet', 'w | tendré | eigener Stamm']);
  assert.deepEqual(rows('es', 'tener', 'subj', 0, 'tena'), ['m | tena | regelmäßig gebildet', 'w | tenga | von der yo-Form']);
  assert.deepEqual(rows('es', 'llegar', 'indef', 0, 'llegé'), ['m | llegé | regelmäßig gebildet', 'w | llegué | andere Schreibung']);
  // Eine echte Form desselben Verbs: die Person in derselben Zeitform, sonst die Zeitform (auch wo nur der Akzent anders ist)
  assert.deepEqual(rows('es', 'tener', 'indef', 5, 'tuvo'), ['m | tuvo | él, ella, usted', 'w | tuvieron | ellos, ellas']);
  assert.deepEqual(rows('es', 'hablar', 'indef', 2, 'hablo'), ['m | hablo | Präsens', 'w | habló | Indefinido']);
  assert.deepEqual(rows('es', 'hablar', 'ra', 2, 'hablará'), ['m | hablará | Futur', 'w | hablara | Imperfecto de subjuntivo']);
  assert.deepEqual(rows('es', 'hablar', 'indef', 2, 'hablado'), ['m | hablado | Partizip', 'w | habló | Indefinido']);
  assert.deepEqual(rows('es', 'tener', 'pres', 0, 'tieno'), [], 'nichts Sicheres: nichts');
  assert.deepEqual(rows('es', 'tener', 'indef', 2, 'tuvo'), [], 'richtig');
  assert.deepEqual(rows('sv', 'dricka', 'past', 0, 'drickade'), ['m | drickade | schwach gebildet', 'w | drack | starkes Verb']);
  assert.deepEqual(rows('sv', 'sälja', 'past', 0, 'säljde'), ['m | säljde | ohne Vokalwechsel', 'w | sålde | mit Vokalwechsel']);
  assert.deepEqual(rows('sv', 'kunna', 'past', 0, 'kunnade'), ['m | kunnade | schwach gebildet', 'w | kunde | unregelmäßig']);
  assert.deepEqual(rows('sv', 'köpa', 'past', 0, 'köpade'), ['m | köpade | wie Gruppe 1', 'w | köpte | Gruppe 2']);
  assert.deepEqual(rows('sv', 'prata', 'sup', 0, 'pratt'), ['m | pratt | wie Gruppe 2', 'w | pratat | Gruppe 1']);
  assert.deepEqual(rows('sv', 'köpa', 'past', 0, 'köpde'), []);
});

test('Rückmeldung nach einem Fehler: Vergleich, Formenreihe mit der gefragten Form kräftig, eine Erklärung, Weg zur Regel', () => {
  round('es', [['tener', 'indef', 5]]);
  assert.deepEqual(type('tuvo'), { state:'done', res:'bad' });
  let h = fb(), t = text(h);
  assert.match(h, /<dl class="cmp">.*tuvo.*él, ella, usted.*tuvieron.*ellos, ellas/s, 'dein Wort und das richtige mit der Person');
  assert.match(h, /<dl class="vtab v6">/); assert.equal((h.match(/class="on"/g) || []).length, 1);
  assert.match(h, /<div class="on"><dt>ellos<\/dt><dd lang="es"><span data-a="lookup" data-w="tuvieron">tuvieron<\/span><\/dd><\/div>/, 'die gefragte Form kräftig, jede Form zum Nachschlagen');
  assert.match(t, /yo tuve tú tuviste él tuvo nosotros tuvimos vosotros tuvisteis ellos tuvieron/);
  assert.match(flat(h), /Starker Stamm tuv-, Endungen ohne Akzent: tuve, tuvo\. Genauso: estar, hacer, poder\./);
  assert.match(h, /data-a="topic" data-t="konjugation"/, 'Weg zur Regel');
  assert.equal((h.match(/class="expl"/g) || []).length, 1, 'eine Erklärung');
  // Eine Form, die es nicht gibt
  round('es', [['tener', 'indef', 2]]); type('tenió'); h = fb();
  assert.match(text(h), /tenió regelmäßig gebildet tuvo starker Stamm/);
  // Weiß ich nicht: Formenreihe und Erklärung, kein Vergleich
  round('es', [['tener', 'indef', 2]]); J('giveUp()'); h = fb();
  assert.ok(!/class="cmp"/.test(h)); assert.match(h, /class="vtab v6"/); assert.match(text(h), /Starker Stamm/);
  // Richtig: nichts davon
  round('es', [['tener', 'indef', 2]]); assert.equal(type('tuvo').res, 'ok'); h = fb();
  assert.ok(!/vtab|class="expl"|class="cmp"/.test(h));
  // Schwedisch: die vier Stammformen, bei zwei Formen beide
  round('sv', [['ge', 'sup', 0]]); type('gav'); h = fb(); t = text(h);
  assert.match(h, /<dl class="vtab v4">/);
  assert.match(t, /Grundform ge Präsens ger Präteritum gav Supinum gett , givit/);
  assert.match(h, /<div class="on"><dt>Supinum<\/dt>/);
  assert.match(t, /gav Präteritum .*gett Supinum/, 'der gewohnte Vergleich nennt die Formen');
  assert.match(flat(h), /Kurze Verben auf .e: Supinum auf .ett\. Genauso: be, le, se\./);
  round('sv', [['skriva', 'sup', 0]]); type('skriven');
  assert.match(text(fb()), /skriven Partizip skrivit Supinum/);
  round('sv', [['dricka', 'past', 0]]); type('drickade');
  assert.match(text(fb()), /drickade schwach gebildet drack starkes Verb/);
});

test('Ohne Akzent eine andere Form desselben Verbs ist falsch, sonst fast richtig', () => {
  round('es', [['hablar', 'indef', 2]]);
  assert.equal(type('hablo').res, 'bad', 'hablo ist Präsens');
  assert.match(text(fb()), /hablo Präsens habló Indefinido/);
  round('es', [['comer', 'indef', 2]]);
  assert.equal(type('comio').res, 'near', 'comio gibt es nicht: nur der Akzent fehlt');
  round('es', [['hablar', 'ra', 2]]);
  assert.equal(type('hablará').res, 'bad', 'hablará ist Futur');
  round('es', [['hablar', 'subj', 0]]);
  assert.equal(type('hablé').res, 'bad', 'hablé ist Indefinido');
  round('es', [['tener', 'imp', 0]]);
  assert.equal(type('tenia').res, 'near');
  round('sv', [['äta', 'past', 0]]);
  assert.equal(type('at').res, 'near', 'Schwedisch wie bisher');
  assert.equal(J(`verbOther(${cellJs('es', 'tener', 'indef', 2)}, 'él tuvo')`), false);
});

test('Nach einem Fehler dasselbe Muster noch einmal: anderes Verb, wo eine Regel gilt; andere Person, wo der Stamm zu lernen ist; sonst dieselbe Form', () => {
  const retry = (l, inf, t, i, n = 40) => { const out = new Set(); for (let k = 1; k <= n; k++) { const c = J(seeded(k, `return verbRetry(${cellJs(l, inf, t, i)});`)); out.add(`${c.inf} ${c.t} ${c.i}`); } return [...out].sort(); };
  // Regel: Subjuntivo von der yo-Form, dieselbe Person mit einem anderen Verb
  let r = retry('es', 'tener', 'subj', 2);
  assert.ok(r.length > 3 && r.every(x => / subj 2$/.test(x) && !/^tener /.test(x)), S(r));
  // Stamm: dasselbe Verb, andere Person
  r = retry('es', 'tener', 'indef', 2);
  assert.ok(r.length === 5 && r.every(x => /^tener indef [01345]$/.test(x)), S(r));
  r = retry('es', 'ser', 'imp', 0); assert.ok(r.every(x => /^ser imp [1-5]$/.test(x)), S(r));
  r = retry('es', 'querer', 'fut', 0); assert.ok(r.every(x => /^querer fut [1-5]$/.test(x)), S(r));
  // Familie: e → ie mit e → ie, die Formen auf -go untereinander, o → u nur mit dormir
  r = retry('es', 'pensar', 'pres', 0); assert.deepEqual(r, ['empezar pres 0', 'querer pres 0']);
  r = retry('es', 'volver', 'pres', 1); assert.deepEqual(r, ['dormir pres 1', 'poder pres 1']);
  r = retry('es', 'tener', 'pres', 0); assert.ok(r.length >= 5 && r.every(x => /^(hacer|decir|venir|poner|salir|traer) pres 0$/.test(x)), S(r));
  assert.deepEqual(retry('es', 'saber', 'pres', 0), ['saber pres 0'], 'sé steht für sich: dieselbe Form');
  assert.deepEqual(retry('es', 'dormir', 'indef', 2), ['dormir indef 2']);
  assert.deepEqual(retry('es', 'pedir', 'indef', 2), ['repetir indef 2', 'servir indef 2']);
  assert.deepEqual(retry('es', 'dormir', 'subj', 3), ['dormir subj 3']);
  assert.deepEqual(retry('es', 'jugar', 'pres', 0), ['jugar pres 0']);
  // Schwedisch: dieselbe Reihe, dieselbe Form; Zwillinge; eigene Reihen dieselbe Form
  r = retry('sv', 'dricka', 'past', 0); assert.ok(r.length === 5 && r.every(x => /^(springa|vinna|hinna|sitta|slippa) past 0$/.test(x)), S(r));
  assert.deepEqual(retry('sv', 'bjuda', 'sup', 0), ['ljuga sup 0', 'njuta sup 0', 'sjunga sup 0']);
  assert.deepEqual(retry('sv', 'gå', 'past', 0), ['få past 0']);
  assert.deepEqual(retry('sv', 'säga', 'sup', 0), ['lägga sup 0']);
  assert.deepEqual(retry('sv', 'se', 'sup', 0), ['be sup 0', 'ge sup 0', 'le sup 0']);
  assert.deepEqual(retry('sv', 'se', 'past', 0), ['se past 0']);
  assert.deepEqual(retry('sv', 'äta', 'past', 0), ['äta past 0']);
  assert.deepEqual(retry('sv', 'vara', 'sup', 0), ['vara sup 0']);
  assert.deepEqual(retry('sv', 'köra', 'pres', 0), ['bära pres 0', 'göra pres 0', 'höra pres 0', 'skära pres 0']);
  assert.deepEqual(retry('sv', 'kunna', 'pres', 0), ['kunna pres 0']);
  r = retry('sv', 'köpa', 'past', 0); assert.ok(r.length >= 5 && r.every(x => / past 0$/.test(x) && !/^köpa/.test(x)), S(r));
});

test('Runde: der Fehler zählt beim Muster, die zweite Aufgabe kommt ans Ende und heißt „Gleiches Muster“, am Rundenende steht ihr Ergebnis', () => {
  round('es', [['tener', 'subj', 2], ['hablar', 'pres', 0]]);
  type('tiene'); J('next()');
  assert.equal(J('S.run.queue.length'), 3);
  const again = J('S.run.queue[2]');
  assert.ok(again.requeue && again.sib === 1 && again.vk === 'tener:subj:2' && again.data.vf.k === 'subj:yo' && again.data.vf.inf !== 'tener' && again.data.vf.i === 2, S(again));
  assert.equal(J('DB.vf.es["subj:yo"]'), '0');
  type('hablo'); J('next()');
  assert.equal(J('DB.vf.es["pres:reg"]'), '1');
  // Seit 26.12.16 als Marke an der Anweisung, nicht mehr als eigene Zeile unter der Leiste; der Kopf ist nur noch die Leiste
  assert.match(app.run('viewRun()'), /<p class="kicker">[^]*?<span class="hintw"><span lang="es">El mismo patrón<\/span><\/span><\/p>/, 'bei „Fortgeschritten“ in der Sprache');
  assert.equal(text(app.run('runBar(S.run)')), 'Terminar 3/3', 'der Kopf ist die Leiste, kein Name des Themas darunter');
  J('S.run.cur.kickDe = true');
  assert.match(app.run('viewRun()'), /<span class="hintw">Gleiches Muster<\/span><\/p>/);
  type(J('S.run.queue[2].data.answers[0]')); J('next()');
  assert.equal(J('DB.vf.es["subj:yo"]'), '0', 'die zweite Aufgabe zählt nicht beim Muster');
  assert.deepEqual(J('[S.run.ok, S.run.bad, DB.gen.conj.ok, DB.gen.conj.bad]'), [1, 1, 1, 1], 'und nicht in der Runde');
  const first = J('S.run.res[0]');
  assert.equal(first.again, 1); assert.equal(first.sib, again.data.vf.inf);
  assert.match(text(app.run(`roundTaskHtml(S.run.res[0], 'es')`)), new RegExp(`Danach mit ${again.data.vf.inf} richtig`));
  // Dieselbe Form noch einmal heißt weiter „zweiter Versuch“
  round('es', [['saber', 'pres', 0]]); type('sabo'); J('next()');
  assert.ok(J('S.run.queue[1].requeue') && !J('S.run.queue[1].sib'));
  assert.match(text(app.run('viewRun()')), /Escribe la forma verbal correcta Segundo intento/);
  type('sabo'); J('next()');
  assert.match(text(app.run(`roundTaskHtml(S.run.res[0], 'es')`)), /Auch im zweiten Versuch falsch/);
  // Endlosrunde: zwei andere Aufgaben dazwischen
  round('sv', [['dricka', 'past', 0]], 'gen'); J('S.run.endless = true');
  type('drickade'); J(seeded(9, 'next();'));
  assert.deepEqual(J('S.run.queue.map(x => (x.requeue ? "wieder" : "neu"))'), ['neu', 'neu', 'neu', 'wieder']);
  assert.equal(J('S.run.queue[3].data.vf.k'), 'iau');
});

test('Runden aus älteren Fassungen: Aufgaben ohne Muster laufen wie bisher', () => {
  fresh('es');
  const old = { prompt:'Ayer él ___ ayuda.', answers:['pidió', 'él pidió'], gap:true, full:'Ayer él pidió ayuda.', label:'Setz die passende Verbform ein', hint:'pedir (bestellen, bitten), Indefinido', note:'pedir, Indefinido, él: pidió' };
  J(`(() => { S.run = { kind:'daily', lang:'es', queue:[{ type:'gen', gen:'conj', data:${S(old)} }], idx:0, ok:0, bad:0, res:[], missed:[], secs:0 }; prepCur(); })()`);
  assert.match(app.run('viewRun()'), /pedir \(bestellen, bitten\), Indefinido/);
  assert.equal(type('pedió').res, 'bad');
  const h = fb();
  assert.ok(!/vtab/.test(h)); assert.match(flat(h), /pedir, Indefinido, él: pidió/);
  J('next()');
  assert.equal(J('DB.vf'), undefined, 'ohne Muster wird nichts mitgeschrieben');
  assert.equal(J('S.run.finished'), true);
});

test('Auswahl: was öfter falsch war, kommt öfter; Regelmäßiges selten; die Stufe begrenzt die Zeitformen', () => {
  const share = (lang, setup, hit) => J(seeded(11, `DB = freshDB(); DB.settings.niveau = 'fort'; ${setup} let n = 0; for (let k = 0; k < 4000; k++) { const c = verbPick('${lang}'); if (${hit}) n++; } return n / 4000;`));
  const base = share('es', '', `c.k === 'indef:stark'`), weak = share('es', `DB.vf = { es:{ 'indef:stark':'000000000000' } };`, `c.k === 'indef:stark'`), sure = share('es', `DB.vf = { es:{ 'indef:stark':'111111111111' } };`, `c.k === 'indef:stark'`);
  assert.ok(weak > base * 1.7 && sure < base * 0.6, S([base, weak, sure]));
  const reg = share('es', '', `/reg$/.test(c.k)`);
  assert.ok(reg > 0.1 && reg < 0.25, `regelmäßig ${reg}`);
  const regSv = share('sv', '', `/^[123]/.test(c.k)`);
  assert.ok(regSv > 0.07 && regSv < 0.2, `schwach ${regSv}`);
  // Ein Muster mit vielen Verben kommt öfter als eins mit wenigen
  assert.ok(share('es', '', `c.k === 'indef:stark'`) > 1.4 * share('es', '', `c.k === 'indef:3'`));
  const tenses = lv => J(seeded(3, `DB = freshDB(); DB.settings.niveau = '${lv}'; const s = new Set(); for (let k = 0; k < 2000; k++) s.add(verbPick('es').t); return [...s].sort();`));
  assert.deepEqual(tenses('grund'), ['fut', 'imp', 'indef', 'pres', 'subj'], 'neues Gerät: gemessen wird „Mittel“, die höhere Stufe gilt');
  assert.deepEqual(tenses('fort'), ['cond', 'fut', 'imp', 'indef', 'pres', 'ra', 'subj']);
  // Nur ein Muster (Runde vom Themenblatt): unabhängig von der Stufe
  assert.ok(J(seeded(4, `DB = freshDB(); DB.settings.niveau = 'grund'; let ok = true; for (let k = 0; k < 200; k++) ok = ok && verbFor('es', 'ra:stark').vf.k === 'ra:stark'; return ok;`)));
  assert.equal(J(`verbFor('es', 'konjugation')`), null, 'ein Thema ist kein Muster: dann wie immer');
  // Kaputte Daten
  assert.equal(typeof J(seeded(2, `DB = freshDB(); DB.vf = { es:'x', sv:{ iau:7, iei:null, egen:'01x10' } }; verbPick('sv'); verbPick('es'); verbNote(vfCells('sv')[0], true); return DB.vf.sv.iau;`)), 'string');
  assert.equal(J(`(() => { DB = freshDB(); for (let k = 0; k < 30; k++) verbNote(vfCells('sv')[0], k % 2 === 0); return DB.vf.sv.iau; })()`), '101010101010', 'die letzten zwölf');
});

test('Ein Muster üben: Runde mit Aufgaben nur dieses Musters, höchstens so viele wie Formen; „Noch eine Runde“ bleibt dabei', () => {
  fresh('es', `S.view = 'home';`);
  J(seeded(6, `startRun('trap', { trap:'konjugation', k:'indef:stark' }); for (let i = 0; i < S.run.queue.length; i++) { S.run.idx = i; prepCur(); } S.run.idx = 0;`));
  let q = J('S.run.queue.map(x => x.data.vf.k)');
  assert.equal(q.length, 10); assert.ok(q.every(k => k === 'indef:stark'));
  assert.equal(new Set(J('S.run.queue.map(x => x.data.rep)')).size, 10, 'keine Form doppelt');
  assert.equal(J('S.run.vfk'), 'indef:stark');
  fresh('es', `S.view = 'home';`);
  J(seeded(6, `startRun('trap', { trap:'konjugation', k:'indef:3' });`));
  assert.equal(J('S.run.queue.length'), 8, 'acht Formen, acht Aufgaben');
  fresh('sv', `S.view = 'home';`);
  J(seeded(6, `startRun('trap', { trap:'verbform', k:'äau' });`));
  assert.equal(J('S.run.queue.length'), 6);
  fresh('sv', `S.view = 'home';`);
  J(seeded(6, `startRun('trap', { trap:'verbform' });`));
  assert.equal(J('S.run.queue.length'), 10); assert.equal(J('S.run.vfk'), undefined);
});

test('Rundenende und Themenblatt: Muster mit ihren letzten Antworten, zum Antippen', () => {
  round('es', [['tener', 'indef', 2]]);
  J(`DB.vf = { es:{ 'indef:stark':'0100', 'pres:reg':'1111', 'subj:yo':'000', 'ra:3':'010101010101' } }`);
  type('tuvo'); J('next()');
  let h = app.run('verbRoundHtml(S.run)');
  assert.match(h, /Wo es hakt/); assert.match(h, /Die letzten 12 Antworten je Muster/);
  const rows = [...h.matchAll(/data-a="vfgo" data-g="conj" data-k="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(rows, ['indef:stark', 'ra:3'], 'ab vier Antworten, nur mit Fehlern, die meisten zuerst; subj:yo hat erst drei');
  assert.match(h, /aria-label="3 von 5 falsch"/);
  assert.match(text(h), /Indefinido: starker Stamm \(tuve, dije\)/);
  // Im Tagwerk nicht, ohne Fehler nicht
  J('S.run.kind = "daily"'); assert.equal(app.run('verbRoundHtml(S.run)'), '');
  J('S.run.kind = "trap"; DB.vf = { es:{ "pres:reg":"1111" } }'); assert.equal(app.run('verbRoundHtml(S.run)'), '');
  for (const [lang, gen, trap, n] of [['es', 'conj', 'konjugation', 25], ['sv', 'verb_sv', 'verbform', 13]]) {
    fresh(lang, `S.view = 'home'; DB.vf = { ${lang}:{ ${lang === 'es' ? "'indef:stark'" : 'iau'}:'0110' } };`);
    h = app.run(`topicNumbersHtml('${lang}', '${trap}', false)`);
    assert.equal((h.match(/data-a="vfgo"/g) || []).length, n, lang);
    assert.match(h, new RegExp(`data-g="${gen}" data-k="${lang === 'es' ? 'indef:stark' : 'iau'}".*?aria-label="2 von 4 falsch"`, 's'));
    assert.match(h, /aria-label="noch nicht geübt"/);
    J(`S.view = 'run'`);
    assert.ok(!/vfgo/.test(app.run(`topicNumbersHtml('${lang}', '${trap}', false)`)), 'in einer Runde keine zweite starten');
  }
  assert.ok(!/vfgo/.test(app.run(`(() => { S.view = 'home'; return topicNumbersHtml('es', 'serestar', false); })()`)));
});

test('Aufgabe: Grundform zum Nachschlagen, Zeitform; bei „Fortgeschritten“ in der Sprache und ohne Deutsch', () => {
  round('es', [['tener', 'ra', 2]]);
  let h = app.run('viewRun()');
  assert.match(h, /<p class="vline"><b lang="es" data-a="lookup" data-w="tener">tener<\/b><span class="vl-t" lang="es">imperfecto de subjuntivo<\/span><\/p>/);
  assert.match(h, /Escribe la forma verbal correcta/);
  J('S.run.cur.kickDe = true'); h = app.run('viewRun()');
  assert.match(h, /<span class="vl-de" lang="de">haben<\/span><span class="vl-t">Imperfecto de subjuntivo<\/span>/);
  assert.match(h, /Setz die passende Verbform ein/);
  round('sv', [['dricka', 'sup', 0]]); h = app.run('viewRun()');
  assert.match(h, /data-w="dricka">dricka<\/b><span class="vl-t" lang="sv">supinum<\/span>/);
  assert.match(h, /Skriv rätt verbform/);
  assert.match(text(h), /(Hon|Han|Anna|Erik) har kaffe\./);
  assert.match(h, /<input type="text" id="answer" class="gapin"/);
});

test('Speicher: Backup nimmt die Muster mit, alte Stände ohne sie laufen, „Sprache zurücksetzen“ ist getrennt', () => {
  fresh('es', `DB.vf = { es:{ 'indef:stark':'0101' }, sv:{ iau:'11' } };`);
  const txt = app.run('backupText()');
  J('DB = freshDB()');
  J(`applyBackup(parseBackup(${S(txt)}))`);
  assert.deepEqual(J('DB.vf'), { es:{ 'indef:stark':'0101' }, sv:{ iau:'11' } });
  const old = JSON.parse(txt); delete old.vf;
  J(`applyBackup(parseBackup(${S(S(old))}))`);
  assert.equal(J('DB.vf'), undefined);
  assert.equal(typeof J(seeded(1, `return verbPick('es').k;`)), 'string');
});
