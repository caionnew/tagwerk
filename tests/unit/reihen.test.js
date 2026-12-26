// Reihen (24.97.0): Lesetexte in Fortsetzungen. Erst die Regeln für die Inhalte (gelten für jedes Paket in data/reihen.js), dann der
// Rahmen mit einer Testreihe (tests/fixtures/reihe.js): Karte, Übersicht ohne Vorgriff, Reihenfolge, „Bisher“, nächster Teil,
// Fragen in der Zielsprache, Fortsetzung auf „Heute“, Lesetext-Lücken aus gelesenen Teilen.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const FIX = require('../fixtures/reihe.js');
const { assertNoLengthTell } = require('../helpers/fragen.js');
const app = loadApp();
const run = code => app.run(code);
// Erzählformen (nur intern, die App zeigt sie nicht); dieselbe Liste in docs/REIHEN.md
const FORMS = { live:'Wie es geschah', figur:'Mit erfundener Figur', stimmen:'Viele Stimmen', chronik:'Familienchronik', briefe:'Briefe und Dokumente',
  spuren:'Ermittlung', ding:'Ein Gegenstand erzählt', wahl:'Du entscheidest', tage:'Ein Tag, der alles änderte', reise:'Reisetagebuch',
  sachbuch:'Sachbuch in Fortsetzungen' };
// Länge eines Teils in Wörtern; das Sachbuch braucht Platz für Vorlauf und Folgen (seit 24.147.0)
const LEN = form => (form === 'sachbuch' ? [300, 450] : [180, 330]);
const SERIES = app.get('SERIES'), SHIPPED = JSON.parse(JSON.stringify(SERIES)), TEXTS = app.get('TEXTS'), textSentences = app.get('textSentences'), tokens = app.get('tokens'), lookupWord = app.get('lookupWord');

// Prüft eine Reihe nach docs/REIHEN.md; gibt die Mängel zurück
function problems(lang, s, { length = true, lookup = true } = {}){
  const out = [], bad = m => out.push(`${s.id}: ${m}`);
  if (!/^[a-z0-9]+$/.test(s.id)) bad('Kennung nur Kleinbuchstaben und Ziffern');
  if (!s.title || !s.topic || !/^(A2|B1|B2|C1)$/.test(s.level)) bad('Titel, Thema oder Niveau');
  if (!FORMS[s.form]) bad(`Erzählform „${s.form}“ unbekannt`);
  if (!s.teaser || !Array.isArray(s.intro) || s.intro.length !== 2 || !s.real) bad('Kartentext, Einleitung (Zielsprache, Deutsch) oder „Was ist echt?“ fehlt');
  // „Was ist echt?“ sagt, was erfunden und was belegt ist; die Quellen stehen ohnehin am Ende jedes Teils, die Form verrät es nicht
  if (/Quellen|Erzählform|Brief|Akte/.test(s.real || '')) bad('„Was ist echt?“ ohne Hinweis auf Quellen oder Erzählform');
  if (s.real && s.real.length > 200) bad(`„Was ist echt?“ zu lang (${s.real.length} Zeichen, höchstens 200)`);
  if (!Array.isArray(s.parts) || s.parts.length < 2) { bad('mindestens zwei Teile'); return out; }
  const N = s.parts.length;
  (s.cast || []).forEach(([n, d, k]) => { if (!n || !d || !(k >= 1 && k <= N)) bad(`Person ${n}`); });
  (s.words || []).forEach(([w, k]) => {
    if (!(k >= 1 && k <= N)) bad(`Wort ${w}: Teil`);
    // gebeugt zählt mit (livvakter, biografen): Wortanfang oder Grundform aus dem Wörterbuch
    else if (!s.parts.slice(0, k).some(p => tokens(p.body).some(t => t.toLowerCase().startsWith(w.toLowerCase()) || (lookupWord(lang, t) || {}).l === w))) bad(`Wort ${w} kommt bis Teil ${k} nicht vor`);
  });
  s.parts.forEach((p, i) => {
    const at = `Teil ${i + 1}`, sents = textSentences(p.body || '').flat();
    if (!p.title || !p.when || !p.body) bad(`${at}: Titel, Zeitangabe oder Text`);
    if (length) { const n = p.body.split(/\s+/).length, [lo, hi] = LEN(s.form); if (n < lo || n > hi) bad(`${at}: ${n} Wörter (${lo} bis ${hi})`); }
    sents.forEach(x => { if (!/[.!?»”"]$/.test(x)) bad(`${at}: Satzende „${x}“`); });
    if (i > 0 && (!p.hook || !Array.isArray(p.recap) || p.recap.length !== 2)) bad(`${at}: Vorschau oder „Bisher“ fehlt`);
    if (!p.src || !p.src.length) bad(`${at}: Quellen fehlen`);
    if (!p.q || p.q.length !== 3) bad(`${at}: drei Fragen`);
    // „Erinnerst du dich?“: ab Teil 3 höchstens eine Frage, deren Textstelle in einem früheren Teil steht
    let back = 0;
    (p.q || []).forEach(([q, opts, src, qt, ot]) => {
      if (!q.endsWith('?') || opts.length !== 3 || new Set(opts).size !== 3) bad(`${at}: Frage „${q}“`);
      const earlier = i >= 2 && src && !sents.some(x => x.includes(src)) && s.parts.slice(0, i).some(e => textSentences(e.body || '').flat().some(x => x.includes(src)));
      if (earlier) back++;
      else if (!src || !sents.some(x => x.includes(src))) bad(`${at}: Textstelle zu „${q}“ fehlt im Text`);
      if (qt != null && (!/\?$/.test(qt) || !ot || ot.length !== 3 || new Set(ot).size !== 3)) bad(`${at}: Frage in der Zielsprache zu „${q}“`);
    });
    if (back > 1) bad(`${at}: ${back} Fragen zu früheren Teilen (höchstens eine)`);
    if (!p.keep || p.keep.length < 2) bad(`${at}: zwei Sätze zum Übernehmen`);
    (p.keep || []).forEach(([x, de]) => { if (!sents.includes(x) || !de) bad(`${at}: „${x}“ ist kein ganzer Satz im Text`); });
  });
  // Bücher (books): Titel und geplante Teile; zusammen mindestens so viele wie erschienen
  if (s.books && (!s.books.every(b => b[0] && b[1] >= 1) || s.books.reduce((n, b) => n + b[1], 0) < N)) bad('Bücher: Titel, Zahl der Teile');
  // Nächster geplanter Teil (more): Titel, Zeitangabe, Vorschau; erscheint am Ende des letzten Teils
  if (s.more && (!s.more.title || !s.more.when || !/[.!?]$/.test(s.more.hook || ''))) bad('Nächster Teil (more): Titel, Zeitangabe oder Vorschau');
  if (lookup) {
    const words = [s.title, s.teaser, s.intro[0]].concat(s.parts.flatMap(p => [p.title, p.body, p.hook || '', p.recap ? p.recap[0] : '']), s.more ? [s.more.title, s.more.hook] : []);
    const miss = new Set(); words.forEach(t => tokens(t).forEach(w => { if (/[a-zà-ÿ]/i.test(w) && !lookupWord(lang, w)) miss.add(w); }));
    if (miss.size) bad(`nicht nachschlagbar: ${[...miss].join(', ')}`);
  }
  return out;
}

test('Inhalte: jede Reihe hält die Regeln aus docs/REIHEN.md ein, Kennungen eindeutig auch gegenüber den Lesetexten', () => {
  for (const lang of ['sv', 'es']) {
    assert.deepEqual(SHIPPED[lang].flatMap(s => problems(lang, s)), [], lang);
    const ids = TEXTS[lang].map(t => t.id).concat(SHIPPED[lang].flatMap(s => s.parts.map((_, i) => `${s.id}-${i + 1}`)));
    assert.equal(new Set(ids).size, ids.length, lang);
    assert.equal(new Set(SHIPPED[lang].map(s => s.id)).size, SHIPPED[lang].length);
  }
});
test('Fragen: Die richtige Antwort verrät sich nicht durch ihre Länge', () => {
  for (const lang of ['sv', 'es']) {
    const qs = SHIPPED[lang].flatMap(s => s.parts.flatMap(p => p.q));
    for (const [k, name] of [[1, 'deutsch'], [4, 'Zielsprache']]) {
      assertNoLengthTell(qs.filter(q => q[k]).map(q => q[k]), `Reihen ${lang} ${name}`);
    }
  }
});
test('Die Prüfung greift: Testreihe im Aufbau fehlerfrei, kaputte Fassung mit Mängeln', () => {
  assert.deepEqual(problems('sv', FIX, { length:false, lookup:false }), []);
  const broken = JSON.parse(JSON.stringify(FIX)); delete broken.parts[1].recap; broken.parts[2].q[0][2] = 'Steht nicht im Text.'; broken.form = 'roman'; broken.words.push(['älg', 1]);
  // Teil 2 darf noch nicht zurückfragen, Teil 3 nur einmal
  broken.parts[1].q[0][2] = FIX.parts[0].q[0][2]; broken.parts[2].q[2][2] = FIX.parts[0].q[0][2];
  const p = problems('sv', broken, { length:false, lookup:false });
  for (const m of ['Erzählform', 'Teil 2: Vorschau oder „Bisher“', 'Teil 2: Textstelle', 'Teil 3: Textstelle', 'Teil 3: 2 Fragen zu früheren Teilen', 'Wort älg']) assert.ok(p.some(x => x.includes(m)), m);
});

run(`SERIES.sv.push(${JSON.stringify(FIX)})`);
const reset = (niv = 'mittel', extra = '') => run(`(() => { DB = freshDB(); DB.settings.niveau = '${niv}'; S.lang = 'sv'; S.series = null; S.text = null; ${extra}; })()`);
const readPart = (k, day = 'today()') => `DB.used.texts = DB.used.texts || {}; DB.used.texts['sv:test-${k}'] = { best:3, n:1, last:${day} };`;

test('Karte in „Lesen und Hören“: Fortschritt, Beginnen und Weiter, keine Erzählform (man liest unvoreingenommen hinein); Einzeltexte darunter', () => {
  reset();
  let h = run('viewTexts()');
  assert.match(h, /<h2 class="grp">Reihen<\/h2><div class="tgrid2"><button type="button" class="tcard scard" data-a="sopen" data-s="/);
  h = h.slice(h.indexOf('data-s="test"'));
  assert.doesNotMatch(h.slice(0, h.indexOf('</button>')), /Wie es geschah|class="tag form"/);
  assert.match(h, /<span class="sdash" aria-label="0 von 3 Teilen gelesen"><i><\/i><i><\/i><i><\/i><\/span><span class="scta">Beginnen ›<\/span>/);
  assert.match(h, /<h2 class="grp">Einzelne Texte<\/h2><div class="tgrid2"><button type="button" class="tcard" data-a="textopen"/);
  reset('mittel', readPart(1));
  h = run('viewTexts()');
  assert.match(h, /<i class="on"><\/i><i><\/i><i><\/i><\/span><span class="scta">Weiter mit Teil 2 ›<\/span>/);
  reset('mittel', readPart(1) + readPart(2) + readPart(3));
  assert.match(run('viewTexts()'), /<span class="scta">Alle 3 Teile gelesen<\/span>/);
  reset(); const h0 = run('(() => { const keep = SERIES.es; SERIES.es = []; S.lang = "es"; const h = viewTexts(); SERIES.es = keep; return h; })()');
  assert.doesNotMatch(h0, /Reihen/, 'ohne Reihen kein Abschnitt');
});

test('Übersicht: Einleitung je Niveau, Teile ohne Vorgriff, Personen nach dem Lesen, Wörter ab Teil 1, gelesene Teile noch einmal lesbar', () => {
  reset(); run(`S.series = { lang:'sv', id:'test' }`);
  let h = run('viewSeries()');
  assert.match(h, /<p class="shook wordrow" lang="sv"><span data-a="lookup"/, 'Einleitung in der Zielsprache');
  assert.match(h, /data-a="sde">Auf Deutsch<\/button>/);
  assert.match(h, /<li class="mr now"><i><\/i><button type="button" class="mr-b" data-a="spart" data-s="test" data-i="0"/);
  assert.match(h, /<li class="mr next"><i><\/i><span class="mr-b"><span class="mr-t">Teil 2<\/span><span class="mr-d mr-hid" aria-hidden="true"><\/span><\/span><\/li>/, 'späterer Titel und Zeitangabe verdeckt, Balken statt Zeit');
  assert.doesNotMatch(h, /1 mars 1986|Wie es geschah/, 'keine Zeitangabe gesperrter Teile, keine Erzählform');
  assert.doesNotMatch(h, /Natten<|Morgonen|Ingvar Carlsson|sjukhus|regering/);
  assert.doesNotMatch(h, /Lisbet Palme|<h2 class="grp">Personen/, 'vor dem ersten Teil noch keine Personen'); assert.match(h, /data-w="livvakt"/, 'Wörter von Teil 1 zum Vorbereiten');
  assert.doesNotMatch(h, /class="legend"/, 'keine Erklärung unter der Schiene');
  assert.match(h, /<button type="button" class="primary" data-a="spart" data-s="test" data-i="0">Beginnen<\/button>/);
  run('S.series.de = true');
  assert.match(run('viewSeries()'), /<p class="tl-de" lang="de">Am 28\. Februar 1986/);
  reset('grund'); run(`S.series = { lang:'sv', id:'test' }`);
  h = run('viewSeries()');
  assert.match(h, /<p class="shook">Am 28\. Februar 1986/); assert.doesNotMatch(h, /Auf Deutsch/);
  reset('mittel', readPart(1) + readPart(2)); run(`S.series = { lang:'sv', id:'test' }`);
  h = run('viewSeries()');
  assert.match(h, /<li class="mr done"><i><\/i><button type="button" class="mr-b" data-a="spart" data-s="test" data-i="0" aria-label="Teil 1: Fredag kväll, gelesen, noch einmal lesen">/);
  assert.match(h, /<li class="mr now"><i><\/i><button[^>]*data-i="2"/);
  assert.match(h, /Lisbet Palme/, 'Person aus Teil 1 nach dem Lesen');
  assert.doesNotMatch(h, /Ingvar Carlsson/, 'Person aus Teil 3 erst, wenn Teil 3 gelesen ist');
  assert.match(h, /data-w="sjukhus"/, 'Wort aus Teil 2 nach dem Lesen von Teil 2');
  assert.match(h, /<h2 class="grp">Personen bisher<\/h2>/);
});

test('Reihenfolge: Zu den Fragen gehen macht den Teil gelesen und öffnet den nächsten; gesperrte Teile lassen sich nicht öffnen', () => {
  reset();
  run(`seriesCmd('spart', { dataset:{ s:'test', i:'2' } })`);
  assert.equal(run('S.text && S.text.id'), null, 'Teil 3 ist noch zu');
  run(`seriesCmd('sopen', { dataset:{ s:'test' } })`);
  assert.equal(run('S.view'), 'series', 'unbegonnen: Übersicht');
  run(`seriesCmd('spart', { dataset:{ s:'test', i:'0' } })`);
  assert.equal(run('S.text.id'), 'test-1'); assert.equal(run('S.text.back'), 'series');
  run(`readCmd('tquiz', {})`);
  assert.deepEqual(JSON.parse(run(`JSON.stringify(DB.used.texts['sv:test-1'])`)), { read:true, last:run('today()') });
  run(`seriesCmd('sopen', { dataset:{ s:'test' } })`);
  assert.equal(run('S.text.id'), 'test-2', 'begonnen: gleich der nächste Teil');
  // Fragen beantworten: das beste Ergebnis kommt dazu, gelesen bleibt
  run(`(() => { S.text.quiz = true; [0, 1, 2].forEach(k => readCmd('tpick', { dataset:{ k:String(k), i:'0' } })); })()`);
  assert.equal(run(`DB.used.texts['sv:test-2'].best`), 3);
});

test('Lange Reihe mit Büchern (24.148.0): Karte mit einem Abschnitt je Buch, Schiene und Personen nach Büchern, Titel erst offen, Kopf mit Buch', () => {
  const T = "SERIES.sv.find(s => s.id === 'test')";
  run(`${T}.books = [['Första', 2], ['Andra', 3]]; ${T}.more = { title:'Spåren', when:'1987', hook:'Polisen letar vidare.' }`);
  try {
    reset('mittel', readPart(1));
    let h = run('viewTexts()'); h = h.slice(h.indexOf('data-s="test"'));
    assert.match(h, /<span class="sdash sbooks" aria-label="1 von 3 Teilen gelesen"><i style="flex:2"><b style="width:50%"><\/b><\/i><i style="flex:3"><b style="width:0%"><\/b><\/i><\/span>/);
    run(`S.series = { lang:'sv', id:'test' }`);
    h = run('viewSeries()');
    assert.match(h, /<span class="tag">3 von 5 Teilen<\/span>/);
    assert.match(h, /<section class="mile srail"><p class="sbook" lang="sv">Bok I · Första<\/p><ol class="mrail rl-sv">/);
    assert.match(h, /<p class="sbook" lang="sv">Bok II<\/p><ol class="mrail rl-sv"><li class="mr next">/, 'Titel des zweiten Buchs erst, wenn sein erster Teil offen ist');
    assert.match(h, /<li class="mr next"><i><\/i><span class="mr-b"><span class="mr-t">Teil 4<\/span><span class="mr-d">folgt<\/span><\/span><\/li><\/ol><\/section>/);
    assert.match(h, /<h2 class="grp">Personen bisher<\/h2><p class="sbook" lang="sv">Bok I<\/p><div class="rows">/);
    reset('mittel', readPart(1) + readPart(2));
    run(`S.series = { lang:'sv', id:'test' }`);
    assert.match(run('viewSeries()'), /<p class="sbook" lang="sv">Bok II · Andra<\/p>/);
    run(`openPart('sv', ${T}, 2)`);
    assert.match(run('viewText()'), /<div class="tchips"><span class="tag" lang="sv">Bok II<\/span><span class="tag">Teil 3 von 5<\/span>/);
    // Alles gelesen, das nächste Buch beginnt mit dem angekündigten Teil: Überschrift ohne Titel (24.151.0)
    run(`${T}.books = [['Första', 3], ['Andra', 2]]`);
    reset('mittel', readPart(1) + readPart(2) + readPart(3));
    run(`S.series = { lang:'sv', id:'test' }`);
    assert.match(run('viewSeries()'), /<p class="sbook" lang="sv">Bok II<\/p><ol class="mrail rl-sv"><li class="mr next">/, 'Titel des nächsten Buchs erst, wenn sein erster Teil erschienen ist');
  } finally { run(`delete ${T}.books; delete ${T}.more`); }
});

test('Teil im Leser: Kopf, Datumszeile, „Bisher“ je Niveau, am Ende die Vorschau auf den nächsten Teil oder das Ende der Reihe', () => {
  reset('mittel', readPart(1)); run(`openPart('sv', SERIES.sv.find(s => s.id === 'test'), 1)`);
  let h = run('viewText()');
  assert.match(h, /<h1 class="vt">Natten på Sveavägen<\/h1>/);
  assert.match(h, /<div class="tchips"><span class="tag">Teil 2 von 3<\/span><span class="tag">B2<\/span><\/div>/);
  assert.match(h, /<h1 class="rtitle" lang="sv">Natten<\/h1><p class="rdate">Stockholm, lördag 1 mars 1986<\/p>/);
  assert.match(h, /<div class="sbisher"><p class="sbisher-k">Bisher<\/p><p class="sbisher-t wordrow" lang="sv">/);
  run(`S.text.quiz = true; S.text.picks = { 0:0, 1:0, 2:1 }; S.text.qi = 3;`);
  h = run('viewText()');
  assert.match(h, /<section class="snext"><p class="find-k">Im nächsten Teil · 1 mars 1986<\/p><p class="snext-h" lang="sv">Morgonen<\/p>/);
  assert.match(h, /data-a="snext" data-s="test" data-i="2" aria-label="Weiter mit Teil 3">Weiter<\/button>/);
  assert.match(h, /data-a="textgap" data-id="test-2">Lückentext üben/);
  assert.match(h, /<p class="legend">Quellen: Wikipedia, „Mordet på Olof Palme“\.<\/p>/);
  assert.doesNotMatch(h, /Nächster Text/);
  reset('grund', readPart(1) + readPart(2)); run(`openPart('sv', SERIES.sv.find(s => s.id === 'test'), 2)`);
  assert.match(run('viewText()'), /<p class="sbisher-t">Olof Palme wird auf der Sveavägen erschossen/);
  run(`S.text.quiz = true; S.text.picks = { 0:0, 1:0, 2:0 }; S.text.qi = 3;`);
  assert.match(run('viewText()'), /<p class="find-k">Ende der Reihe<\/p><p class="snext-t">Du hast alle 3 Teile gelesen\.<\/p>/);
  // Reihe im Entstehen (more): Vorschau auf den geplanten Teil, ohne „Weiter“, zurück zur Übersicht
  run(`SERIES.sv.find(s => s.id === 'test').more = { title:'Spåren', when:'1987', hook:'Polisen letar vidare.' }`);
  h = run('viewText()');
  assert.match(h, /<p class="find-k">Im nächsten Teil · 1987<\/p><p class="snext-h" lang="sv">Spåren<\/p>/);
  assert.match(h, /<p class="snext-t">Noch nicht erschienen\.<\/p>/);
  assert.match(h, /data-a="tab" data-v="series">Zur Übersicht/);
  assert.doesNotMatch(h, /Ende der Reihe|data-a="snext"/);
  run(`delete SERIES.sv.find(s => s.id === 'test').more`);
  reset(); run(`openPart('sv', SERIES.sv.find(s => s.id === 'test'), 0)`);
  assert.doesNotMatch(run('viewText()'), /sbisher/, 'Teil 1 ohne „Bisher“');
});

// Text eines Absatzes ohne die Auszeichnung der einzelnen Wörter
const plain = (h, cls) => { const m = h.match(new RegExp(`<p class="${cls}[^>]*>(.*?)</p>`, 's')); return m && m[1].replace(/<[^>]+>/g, ''); };
test('Fragen eines Teils bei „Fortgeschritten“ in der Zielsprache, sonst deutsch', () => {
  reset('fort'); run(`openPart('sv', SERIES.sv.find(s => s.id === 'test'), 0); S.text.quiz = true;`);
  let h = run('viewText()');
  assert.equal(plain(h, 'tq-q'), 'Var har Olof och Lisbet Palme varit i kväll?');
  assert.match(h, /lang="sv">På bio<\/button>/);
  reset('mittel'); run(`openPart('sv', SERIES.sv.find(s => s.id === 'test'), 0); S.text.quiz = true;`);
  assert.match(run('viewText()'), /<p class="tq-q">Wo waren Olof und Lisbet Palme an diesem Abend\?<\/p>/);
});
test('„Erinnerst du dich?“: Textstelle aus einem früheren Teil steht nach der Antwort mit „In Teil …“', () => {
  reset('mittel', readPart(1) + readPart(2)); run(`openPart('sv', SERIES.sv.find(s => s.id === 'test'), 2); Object.assign(S.text, { quiz:true, qi:1 });`);
  assert.doesNotMatch(run('viewText()'), /In Teil/, 'vor der Antwort keine Textstelle');
  run('S.text.picks[1] = 1');
  assert.equal(plain(run('viewText()'), 'tq-src'), 'In Teil 2 En taxichaufför som står vid rödljuset har sett allt.');
  assert.match(run('viewText()'), /data-here="text:sv:test-2"/, 'Bedeutungen aus dem Teil, aus dem der Satz stammt');
  run('Object.assign(S.text, { qi:0 }); S.text.picks[0] = 0');
  assert.match(run('viewText()'), /<span class="lbl-s">Im Text<\/span>/);
});

test('Heute: Fortsetzung statt Fundstück, wenn eine Reihe offen ist, kürzlich gelesen und heute noch nicht', () => {
  reset('mittel', readPart(1, 'addDays(today(), -1)'));
  const h = run(`findHtml('sv')`);
  assert.match(h, /<section class="find scont"><p class="find-k">Fortsetzung · Natten på Sveavägen · Teil 2 von 3<\/p>/);
  assert.match(h, /data-a="spart" data-l="sv" data-s="test" data-i="1">Weiterlesen<\/button>/);
  reset('mittel', readPart(1));
  assert.doesNotMatch(run(`findHtml('sv')`), /scont/, 'heute schon gelesen');
  reset('mittel', readPart(1, 'addDays(today(), -8)'));
  assert.doesNotMatch(run(`findHtml('sv')`), /scont/, 'länger als eine Woche her');
  reset('mittel', readPart(1, 'addDays(today(), -1)') + readPart(2, 'addDays(today(), -1)') + readPart(3, 'addDays(today(), -1)'));
  assert.doesNotMatch(run(`findHtml('sv')`), /scont/, 'Reihe zu Ende');
});

test('Gelesene Teile liefern Lesetext-Lücken, beschriftet mit dem Namen der Reihe', () => {
  reset('mittel', readPart(1));
  assert.ok(run(`readTexts('sv').some(t => t.id === 'test-1')`));
  assert.ok(!run(`readTexts('sv').some(t => t.id === 'test-2')`));
  assert.equal(run(`textById('sv', 'test-1').label`), 'Natten på Sveavägen');
  const d = run(`(() => { const t = textById('sv', 'test-1'); return textGapData('sv', gapSentences(t)[0], t.label || t.title, { lenient:true }); })()`);
  assert.match(d.label, /„Natten på Sveavägen“/);
});
