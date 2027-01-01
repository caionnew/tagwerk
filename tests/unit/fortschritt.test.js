// Fortschritt: Zahlen, die man leicht falsch liest. Jede Zahl sagt, was sie zählt.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const text = html => html.replace(/<[^>]+>/g, ' ').replace(/[ \t\n]+/g, ' ').trim();

test('Lernzeit als Kennzahl: bis 10 Stunden in Minuten, nie „1 Stunden“', () => {
  assert.deepEqual(run('bigTime(4865)'), ['81', 'Minuten']);
  assert.deepEqual(run('bigTime(60)'), ['1', 'Minute']);
  assert.deepEqual(run('bigTime(0)'), ['0', 'Minuten']);
  assert.deepEqual(run('bigTime(599 * 60)'), ['599', 'Minuten']);
  assert.deepEqual(run('bigTime(600 * 60)'), ['10,0', 'Stunden']);
  assert.deepEqual(run('bigTime(150 * 3600)'), ['150', 'Stunden']);
});

test('Überblick: 81 Minuten statt „1 Stunden“, Sprachkarte nennt „heute geübt“, solange es keinen Tagesstand von vor einer Woche gibt', () => {
  run(`(() => { DB = freshDB(); const t = today(); DB.log = { [t]: { sv: { n: 30, a: 30, ok: 28, secs: 4865, rev: 12, revOk: 12, fresh: 3 } } }; DB.done = { [t]: true };
    DB.st = {}; BANK.sv.slice(0, 5).forEach(i => { DB.st[i.id] = { ok: 1, bad: 0, alts: [], s: 2, d: 5, ivl: 2, last: t, due: addDays(t, 2), reps: 1 }; });
    S.view = 'progress'; S.ptab = 'all'; })()`);
  const html = text(run('viewProgress()'));
  assert.match(html, /81 Minuten/);
  assert.doesNotMatch(html, /\b1 Stunden/);
  assert.match(html, /1 Übungstag 1 Tagwerk 30 Aufgaben/);
  assert.match(html, /gefestigte Sätze heute geübt Behalten 100[\u00a0 ]%/);
});

// Seit 24.160.0: Zuwachs an gefestigten Sätzen statt „heute geübt“ (das zeigt der Kalender darüber), gegen den Tagesstand vor 7 bis 10 Tagen
test('Gliederung: Gruppe mit Überschrift über ihren Abschnitten, allein trägt der Abschnitt sie selbst, eine leere Gruppe fehlt', () => {
  const sec = (...p) => run(`secHtml('Gruppe', ${p.map(x => JSON.stringify(x)).join(', ')})`), a = '<h3 class="grp" id="a">A</h3><p>eins</p>', b = '<h3 class="grp">B</h3><p>zwei</p>';
  assert.equal(sec(a, '', b), `<h2 class="sec">Gruppe</h2>${a}${b}`);
  assert.equal(sec('', a), '<h2 class="sec" id="a">A</h2><p>eins</p>');
  assert.equal(sec('', ''), '');
});
test('Sprachkarte: Zuwachs an gefestigten Sätzen in 7 Tagen, sonst der nächste Tagesstand bis 10 Tage zurück', () => {
  const tile = (back, m) => { run(`(() => { DB = freshDB(); const t = today(); DB.log = { [t]: { sv: { n: 30, secs: 600, rev: 12, revOk: 11 } } }; DB.done = { [t]: true }; DB.st = {};
    BANK.sv.slice(0, 20).forEach((i, k) => { DB.st[i.id] = { ok: 3, bad: 0, alts: [], s: 30, d: 5, ivl: k < 12 ? 30 : 3, last: t, due: addDays(t, 3), reps: 3 }; });
    DB.snap = ${back} ? { [addDays(t, -${back})]: { sv: { n: 15, m: ${m}, k: 14 } } } : {}; S.view = 'progress'; S.ptab = 'all'; })()`);
    return text(run('viewProgress()')).match(/seit \d+\. \S+(?: \d{4})? Schwedisch (.*?) Gewohnheit/)[1]; };
  assert.match(tile(7, 5), /^12 gefestigte Sätze \+7 in 7 Tagen Behalten 92[\u00a0 ]%$/);
  assert.match(tile(9, 12), /^12 gefestigte Sätze ±0 in 9 Tagen /);
  assert.match(tile(8, 14), /^12 gefestigte Sätze −2 in 8 Tagen /);
  assert.match(tile(12, 5), /^12 gefestigte Sätze heute geübt /);
  assert.match(tile(0, 0), /^12 gefestigte Sätze heute geübt /);
});

test('Themenblatt „Deine Zahlen“: Stand nennt Sätze, geübt und gefestigt (bis 24.74 auf der Themenkachel)', () => {
  run(`(() => { DB = freshDB(); const t = today(); DB.st = {};
    BANK.sv.filter(i => i.trap === 'inversion').slice(0, 3).forEach((i, k) => { DB.st[i.id] = { ok: 2, bad: 0, alts: [], s: 30, d: 5, ivl: k ? 5 : 30, last: t, due: addDays(t, 5), reps: 2 }; }); })()`);
  const n = run(`BANK.sv.filter(i => i.trap === 'inversion').length`);
  assert.ok(n > 3);
  // Seit 24.140.0 als Balken mit Legende: gefestigt, im Aufbau, noch nicht geübt (zusammen alle Sätze des Themas)
  const st = run(`topicNumbersHtml('sv', 'inversion')`);
  assert.match(text(st), new RegExp(`${n} Sätze 1 gefestigt 2 im Aufbau ${n - 3} noch nicht geübt`));
  assert.match(st, new RegExp(`<div class="sbar" role="img" aria-label="1 gefestigt, 2 im Aufbau, ${n - 3} noch nicht geübt von ${n} Sätzen"><span class="sfill"><i class="s-m" style="width:${(100 / n).toFixed(1)}%"></i><i class="s-y" style="width:${(200 / n).toFixed(1)}%"></i></span></div>`));
  // Ohne Schätzungen führt die Themenliste zu Regel und Beispielen aller Themen; kein Raster mehr
  const list = run(`topicListHtml('sv')`);
  assert.match(text(list), /^Themen Regel und Beispiele: /);
  assert.doesNotMatch(list, /erscheinen, sobald/);
  assert.match(list, /<button type="button" class="link inl" data-a="topic" data-t="bisats">/);
  assert.doesNotMatch(list, /tgrid|gefestigt/);
});

test('Legenden: „Schätzung“ als Begriff, kein ≈; Übungsart mit demselben Modell und eigenem Schnitt', () => {
  run(`DB = freshDB(); DB.tlog = { [today()]: { sv: { 'p:inversion': [48, 6], 'p:bisats': [25, 5], 'p:tempus': [12, 1], 't:free': [12, 6], 't:gap': [64, 8], 't:tiles': [30, 2], 'e:word': 10 } } };`);
  let html = run(`topicListHtml('sv')`);
  // Legende mit Zeichen; „Schätzung“ öffnet die Erklärung, kein geschwungenes Gleichheitszeichen
  assert.match(html, /<i class="mk-dot"><\/i><button type="button" class="term" data-a="term" data-k="schaetzung">Schätzung<\/button>/);
  assert.match(text(html), /Schätzung Bereich Schnitt \d+\u00a0% % klar über Schnitt/);
  assert.doesNotMatch(html, /≈/);
  run(`S.errTab = 't'`);
  html = run(`errorWaysHtml('sv')`);
  const T = run(`typeModel('sv')`);
  assert.ok(T.fitted);
  assert.match(text(html), new RegExp(`Schnitt der Übungsarten ${Math.round(T.mu * 100)}\u00a0%`));
  // Reihenfolge nach Schätzung, Freies Übersetzen (6 von 12) vorn; Zahl = Schätzung, nicht die rohe Quote
  const names = [...html.matchAll(/<span class="mname">([^<]+)<\/span>/g)].map(m => m[1]);
  assert.deepEqual(names, T.topics.map(x => run(`ERR_TYPES['${x.id}']`)));
  assert.equal(names[0], 'Freies Übersetzen');
  assert.match(html, new RegExp(`Freies Übersetzen</span><span class="mright"><span class="mval"><span class="mpct">${Math.round(T.topics[0].mean * 100)}\u00a0%`));
  assert.equal((html.match(/class="mstrip"/g) || []).length, 3);
  run(`S.errTab = null`);
});

test('Behalten deutlich über Plan: auf jedem Niveau längeres Tagwerk; schwerere Sätze bringt die Leiter je Thema', () => {
  run(`(() => { DB = freshDB(); const t = today(); DB.log = { [t]: { sv: { n: 50, a: 50, ok: 49, secs: 900, rev: 45, revOk: 44, fresh: 5 } } };
    DB.st = {}; BANK.sv.slice(0, 5).forEach(i => { DB.st[i.id] = { ok: 1, bad: 0, alts: [], s: 2, d: 5, ivl: 2, last: t, due: addDays(t, 2), reps: 1 }; });
    S.view = 'progress'; S.ptab = 'sv'; S.lang = 'sv'; })()`);
  // Seit 24.135.0 nicht mehr „Das Niveau „Fortgeschritten“ bringt schwerere“: Ein Wechsel lässt jedes Thema auf seiner Stufe
  for (const niv of ['grund', 'mittel', 'fort']) {
    run(`DB.settings.niveau = '${niv}'`);
    const html = run('viewProgress()');
    assert.match(html, /Ein längeres Tagwerk würde dich nicht überfordern\./, niv);
    assert.doesNotMatch(html, /Schwerere Sätze kommen je Thema von selbst/, 'Verfahren, keine Auskunft (seit 24.141.0)');
    assert.doesNotMatch(html, /bringt längere und schwerere/);
  }
});

test('Themenliste: Schätzung aus dem Fehlermodell, Streifen mit Bereich, Achse, Reihenfolge nach Schätzung', () => {
  // Zahlen aus dem Screenshot vom 24.11. (alles von heute, also ohne Vergessen); bis 24.70 stand 5 von 13 unten
  run(`DB = freshDB(); DB.clear = {}; DB.tlog = { [today()]: { sv: { 'p:bisats': [37, 8], 'p:inversion': [73, 7], 'p:species': [13, 5], 'p:tid': [20, 0], 'p:passiv': [2, 1], 't:gap': [145, 21] } } };`);
  const M = run(`topicModel('sv')`), html = run(`topicListHtml('sv')`);
  const rows = [...html.matchAll(/data-t="(\w+)" data-z="1" class="mrow[^"]*"[^>]*>.*?<span class="mpct(?: cl)?">(\d+)\u00a0%<\/span>.*?<i class="m95" style="left:([\d.]+)%; width:([\d.]+)%"><\/i><i class="m50" style="left:([\d.]+)%; width:([\d.]+)%"><\/i><i class="mdot" style="left:([\d.]+)%"><\/i><i class="mmu" style="left:([\d.]+)%"><\/i>/g)]
    .map(m => ({ id:m[1], p:+m[2], lo:+m[3], w:+m[4], dot:+m[7], mu:+m[8] }));
  // Reihenfolge und Zahlen wie im Modell; unter 3 Aufgaben (2 von passiv) kein eigener Eintrag, sondern unter „Noch ohne Schätzung“
  assert.deepEqual(rows.map(r => r.id), M.topics.filter(x => x.n >= 3).map(x => x.id));
  assert.match(text(html), /Noch ohne Schätzung: .*s\u2011Passiv/);
  // 5 von 13 vorn, das oft geübte, sichere Thema (7 von 73) hinter Wortstellung im Nebensatz
  assert.equal(rows[0].id, 'species');
  assert.ok(rows.findIndex(r => r.id === 'bisats') < rows.findIndex(r => r.id === 'inversion'));
  const max = /<span style="left:100\.0%">50\u00a0%<\/span>/.test(html) ? 0.5 : /75\u00a0%<\/span><\/div>/.test(html) ? 0.75 : 1;
  rows.forEach(r => { const x = M.topics.find(y => y.id === r.id);
    assert.equal(r.p, Math.round(x.mean * 100), r.id);
    assert.ok(Math.abs(r.dot - Math.min(1, x.mean / max) * 100) < 0.06, r.id);
    assert.ok(Math.abs(r.lo - Math.min(1, x.lo / max) * 100) < 0.06 && Math.abs(r.lo + r.w - Math.min(1, x.hi / max) * 100) < 0.11, r.id);
    assert.ok(Math.abs(r.mu - M.mu / max * 100) < 0.06); });
  // Achse in 25er-Schritten bis zur Skala; der letzte Eintrag ohne Trennlinie
  assert.match(html, /<div class="maxis" aria-hidden="true"><span style="left:0\.0%">0\u00a0%<\/span>/);
  assert.equal((html.match(/class="mrow mlast"/g) || []).length, 1);
  // Vorlesen: was die Grafik zeigt, als Satz
  assert.match(html, /aria-label="Adjektivendungen &amp; bestimmte Form: geschätzte Fehlerquote \d+\u00a0%, wahrscheinlich \d+\u00a0% bis \d+\u00a0%/);
  // Ohne acht Wochen Protokoll noch keine Pfeile und kein Hinweis, ab wann
  assert.doesNotMatch(html, /class="aslot"|class="arw/);
  assert.doesNotMatch(text(html), /zeigen Pfeile/);
});

test('Themennamen brechen nicht am Bindestrich um: „si‑Sätze“, „s‑Passiv“ mit geschütztem Bindestrich', () => {
  assert.equal(run(`keepHyph('Konditional & si-Sätze')`), 'Konditional & si\u2011Sätze');
  assert.equal(run(`keepHyph('s-Passiv, „man“ & „det finns“')`), 's\u2011Passiv, „man“ & „det finns“');
  assert.equal(run(`keepHyph('Präteritum oder Perfekt')`), 'Präteritum oder Perfekt');
  run(`DB = freshDB(); DB.st = {}; DB.focus = {}; DB.tlog = { [today()]: { es: { 'p:condicional': [40, 15], 'p:perfecto': [12, 2], 'p:porpara': [30, 1], 'p:serestar': [30, 1], 't:gap': [112, 19] } } };`);
  assert.match(run(`topicListHtml('es')`), /Konditional &amp; si\u2011Sätze/);
  assert.match(run(`weakHtml('es')`), /Konditional &amp; si\u2011Sätze/);
  // Schwerpunkt: der Name bleibt als Ganzes zusammen
  assert.match(run(`(S.lang = 'es', DB.settings.lang = 'es', viewHome())`), /<b class="nobr">Konditional &amp; si\u2011Sätze<\/b>/);
});

test('Thema üben: Schätzung je Thema; oben dieselben drei höchsten Fehlerquoten wie auf Heute; Satz-Themen mit Balken, erzeugte ohne', () => {
  run(`(() => { DB = freshDB(); const t = today(); DB.st = {};
    DB.gen = { verbind_es: { ok: 2, bad: 1, recent: [1, 0, 1] }, det_es: { ok: 3, bad: 0, recent: [1, 1, 1] } };
    BANK.es.filter(i => i.trap === 'condicional').slice(0, 2).forEach(i => { DB.st[i.id] = { ok: 2, bad: 0, alts: [], s: 30, d: 5, ivl: 6, last: t, due: addDays(t, 6), reps: 2 }; });
    S.lang = 'es'; })()`);
  let html = run('viewPickTopic()');
  let [sents, gens] = html.split('Immer neue Aufgaben');
  assert.ok(gens, 'zweite Gruppe fehlt');
  const sentRows = run(`topicRows('es').filter(r => !r.gen).length`), genRows = run(`topicRows('es').filter(r => r.gen).length`);
  assert.equal((sents.match(/class="bar"/g) || []).length, sentRows);
  assert.equal((gens.match(/class="bar/g) || []).length, 0, 'erzeugte Themen ohne Balken (kein „Anteil richtig“ mehr)');
  assert.equal((gens.match(/data-a="trapgo"/g) || []).length, genRows);
  assert.doesNotMatch(text(html), /Der Balken zeigt|10 Aufgaben zu einem Thema/);
  assert.doesNotMatch(text(html), /richtig|grüne Balken|Höchste Fehlerquoten|klar über/, 'ohne Daten keine Liste oben, keine Generator-Quote');
  const row = (h, t) => text(h.split(`data-t="${t}"`)[1].split('</button>')[0].replace(/^[^>]*>/, ''));
  assert.match(row(gens, 'verbind'), /^Konnektoren Noch zu wenige Aufgaben für eine Schätzung$/);
  assert.match(row(sents, 'condicional'), /^Konditional &amp; si.Sätze 2 von \d+ Sätzen geübt$/);
  // Der Balken zeigt den geübten Anteil (2 von n), nicht den gefestigten (0)
  const nCond = run(`BANK.es.filter(i => i.trap === 'condicional').length`);
  assert.match(sents.split('data-t="condicional"')[1].split('</button>')[0], new RegExp(`<span class="bar" aria-hidden="true"><span style="width:${Math.max(3, Math.round(2 / nCond * 100))}%">`));
  // Mit Daten: oben dieselben drei wie auf Heute (Satz- und erzeugte Themen zusammen), nicht doppelt; markiert nur klar über Schnitt
  run(`DB.tlog = { [today()]: { es: { 'p:condicional':[40, 16], 'p:prep':[24, 10], 'p:porpara':[30, 1], 'p:serestar':[30, 1], 'p:pasado':[30, 2] } } };`);
  html = run('viewPickTopic()');
  const est = id => run(`pct(topicModel('es').topics.find(x => x.id === '${id}').mean)`), mu = run(`pct(topicModel('es').mu)`), top3 = run(`weakTopics('es').map(x => x.id)`), clear = run(`[...clearSet('es')]`);
  const [, topPart] = html.split('<h2 class="grp">Höchste Fehlerquoten</h2>'), top = topPart.split('<h2 class="grp">Weitere Themen</h2>')[0];
  assert.match(text(top), new RegExp(`^Geschätzt ?, dein Schnitt ${mu}\\.`));
  assert.deepEqual((top.match(/data-t="[^"]+"/g) || []).map(x => x.slice(8, -1)), top3);
  assert.deepEqual(top3.slice(0, 2).sort(), ['condicional', 'prep']);
  assert.ok(clear.includes('condicional'), JSON.stringify(run(`topicModel('es').topics.map(x => [x.id, x.pAbove])`)));
  // „Klar über Schnitt“ als rot hinterlegte Quote, erklärt in der Zeile darüber
  assert.match(row(top, 'condicional'), new RegExp(`^Konditional &amp; si.Sätze Fehlerquote ${est('condicional')} · 2 von \\d+ Sätzen geübt$`));
  assert.match(top.split('data-t="condicional"')[1], new RegExp(`^[^>]*>.*?Fehlerquote <span class="mpct cl">${est('condicional')}</span>`));
  assert.match(text(top), /klar über Schnitt\./);
  // Seit 26.12.17 hat das Thema Sätze
  assert.match(row(top, 'prep'), new RegExp(`^Verben mit Präposition Fehlerquote ${est('prep')} · \\d+ Sätze$`));
  assert.equal(/<span class="mpct cl">/.test(top.split('data-t="prep"')[1].split('</button>')[0]), clear.includes('prep'));
  for (const id of top3) assert.equal((html.match(new RegExp(`data-t="${id}"`, 'g')) || []).length, 1, 'nicht doppelt: ' + id);
  [sents, gens] = html.split('<h2 class="grp">Weitere Themen</h2>')[1].split('Immer neue Aufgaben');
  const low = ['porpara', 'serestar', 'pasado'].find(id => !top3.includes(id));
  assert.match(row(sents, low), new RegExp(`Fehlerquote ${est(low)} · \\d+ Sätze$`));
});

test('Grammatik-Training zählt nur den Generator (ab 10 Aufgaben als Anteil), „Thema üben“ das ganze Thema', () => {
  run(`DB = freshDB(); DB.gen = { prep_es: { ok: 9, bad: 3, recent: [1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0] }, det_es: { ok: 8, bad: 2, recent: [1, 1] } }; S.lang = 'es';`);
  assert.equal(run(`genStatText('prep_es')`), 'Zuletzt 75\u00a0% richtig (letzte 12)');
  assert.equal(run(`genStatText('det_es')`), 'Bisher 80\u00a0% richtig');
  assert.equal(run(`genStatText('conj')`), 'Noch nicht geübt');
  run(`DB.gen.conj = { ok: 1, bad: 0, recent: [1] }`);
  assert.equal(run(`genStatText('conj')`), '1 Aufgabe, 1 richtig');
  const drill = text(run('viewPickGen()').split('data-g="prep_es"')[1].split('</button>')[0]);
  assert.match(drill, /Zuletzt 75\u00a0% richtig \(letzte 12\)/);
  const topic = text(run('viewPickTopic()').split('data-t="prep"')[1].split('</button>')[0]);
  assert.doesNotMatch(topic, /richtig/);
});

test('Heute, „Höchste Fehlerquoten“: bis zu drei Themen über dem Schnitt und jedes klar darüber, sobald das Modell rechnet', () => {
  run(`(() => { DB = freshDB(); const t = today(); DB.st = {};
    BANK.es.filter(i => i.trap === 'serestar').slice(0, 5).forEach(i => { DB.st[i.id] = { ok: 1, bad: 0, alts: [], s: 2, d: 5, ivl: 2, last: t, due: addDays(t, 2), reps: 1 }; }); })()`);
  assert.equal(run(`weakHtml('es')`), '');
  run(`DB.tlog = { [today()]: { es: { 'p:condicional':[40, 16], 'p:prep':[24, 10], 'p:perfecto':[20, 9], 'p:porpara':[30, 1], 'p:serestar':[30, 1], 'p:pasado':[30, 2], 'p:genus':[20, 9], 'p:subjuntivo':[2, 2], 't:gap':[196, 50] } } };`);
  const M = run(`topicModel('es')`), ids = run(`weakTopics('es').map(x => x.id)`), clear = run(`[...clearSet('es')]`);
  // Höchste Schätzungen über dem Schnitt in der Reihenfolge des Modells; unter 3 Aufgaben nicht. Genus ist seit 24.109.0 ein Thema mit Themenblatt.
  // Seit 24.139.0 dazu Konditional: 16 von 40 falsch sind klar über dem Schnitt, die Schätzung (39 %) liegt aber unter der von
  // Verben mit Präposition (10 von 24, 40 %, noch nicht klar). Nach der Schätzung allein stand es auf Platz 4 und fehlte.
  const est = M.topics.filter(x => x.id !== 'subjuntivo' && x.n >= 3);
  assert.deepEqual(ids.slice(0, 3), est.slice(0, 3).map(x => x.id));
  const above = est.filter(x => x.mean > M.mu);
  assert.deepEqual(ids, est.filter(x => clear.includes(x.id) || above.indexOf(x) > -1 && above.indexOf(x) < 3).map(x => x.id));
  assert.deepEqual(ids, ['perfecto', 'genus', 'prep', 'condicional']);
  assert.ok(clear.includes('condicional') && !clear.includes('prep'), JSON.stringify(M.topics.map(x => [x.id, x.pAbove])));
  const html = run(`weakHtml('es')`);
  assert.match(text(html), /^Höchste Fehlerquoten /);
  assert.equal((html.match(/class="row mrowh"/g) || []).length, 4);
  assert.equal((html.match(/class="mpct cl"/g) || []).length, ids.filter(i => clear.includes(i)).length);
  assert.equal(/klar über Schnitt/.test(html), ids.some(i => clear.includes(i)), 'Legende nur, wenn markiert');
  // Die übrigen Themen mit Schätzung: eine Zeile mit Anzahl, Spanne und je Thema einem Punkt, zur Themenliste im Sprach-Tab
  const rest = est.filter(x => !ids.includes(x.id)), pc = v => run(`pct(${v})`);
  const restRow = html.split('class="row mrest"')[1].split('</button>')[0];
  assert.match(html, /<button type="button" class="row mrest" data-a="toerr" aria-label="3 weitere Themen: geschätzte Fehlerquote 5\u00a0% bis 8\u00a0%\. Alle Themen im Fortschritt">/);
  assert.equal(text('<x' + restRow), `3 weitere Themen ${Math.round(Math.min(...rest.map(x => x.mean)) * 100)}–${pc(Math.max(...rest.map(x => x.mean)))}`);
  assert.equal((restRow.match(/class="mpt"/g) || []).length, 3);
  assert.equal((restRow.match(/class="mmu"/g) || []).length, 1, 'mit dem Schnitt');
  // Punkte auf derselben Skala wie die Streifen darüber, darunter die Achse; Legende innen unter den Zeilen
  const max = run(`modelScale(weakTopics('es'), topicModel('es').mu)`);
  rest.forEach(x => assert.ok(restRow.includes(`left:${(Math.min(1, x.mean / max) * 100).toFixed(1)}%`), x.id));
  assert.match(html, /<div class="raxis"><div class="maxis" aria-hidden="true"><span style="left:0\.0%">0\u00a0%<\/span>/);
  assert.match(html, /<p class="legend inrows"><span class="mkey">.*<\/p><\/div>$/);
  // Keine Pfeile auf Heute: Veränderung steht in der Themenliste
  assert.doesNotMatch(html, /class="aslot"|class="arw/);
  // Ein übriges Thema: Einzahl, eine Zahl statt Spanne
  run(`DB.clear = {}; DB.tlog[today()].es = { 'p:prep':[24, 10], 'p:perfecto':[20, 9], 'p:genus':[20, 9], 'p:pasado':[30, 2] };`);
  const one = run(`weakHtml('es')`).split('class="row mrest"')[1].split('</button>')[0];
  assert.match(text('<x' + one), new RegExp(`^1 weiteres Thema ${pc(run(`topicModel('es').topics.find(x => x.id === 'pasado').mean`))}$`));
  // Seit 24.140.0 nur Themen über dem Schnitt: Liegen alle gleich, gibt es keine „höchsten“; alle stehen in der Punktzeile
  run(`DB.clear = {}; DB.tlog = { [today()]: { es: { 'p:condicional':[30, 3], 'p:prep':[30, 3], 'p:perfecto':[30, 3], 'p:porpara':[30, 3], 't:gap':[120, 7] } } };`);
  assert.deepEqual(run(`weakTopics('es')`), []);
  const eq = run(`weakHtml('es')`);
  assert.match(eq, /^<h2 class="grp">Fehlerquoten<\/h2>/);
  assert.match(eq, /<button type="button" class="row mrest" data-a="toerr" aria-label="4 Themen: geschätzte Fehlerquote \d+\u00a0%\. Alle Themen im Fortschritt">/, 'eine Zahl statt Spanne, alle gleich');
  assert.equal((eq.match(/class="mpt"/g) || []).length, 4);
  assert.doesNotMatch(eq, /mpct cl|klar über|class="row mrowh"/);
  // Eins darüber, zwei darunter: eine Zeile, die beiden anderen als Punkte (bis 24.139 standen alle drei als „höchste“ da)
  run(`DB.tlog = { [today()]: { es: { 'p:condicional':[30, 9], 'p:prep':[30, 3], 'p:perfecto':[30, 3] } } };`);
  assert.deepEqual(run(`weakTopics('es').map(x => x.id)`), ['condicional']);
  const one2 = run(`weakHtml('es')`);
  assert.match(one2, /^<h2 class="grp">Höchste Fehlerquoten<\/h2>/);
  assert.match(text('<x' + one2.split('class="row mrest"')[1].split('</button>')[0]), /^2 weitere Themen /);
  // Rechnet das Modell nicht (weniger als 3 Themen mit Daten), bleibt die Liste weg
  run(`DB.tlog = { [today()]: { es: { 'p:condicional':[30, 9], 'p:prep':[30, 3] } } };`);
  assert.deepEqual(run(`weakTopics('es')`), []);
});

// Runde 2 (24.73): eine Zahl je Sache, Urteile nur mit genug Daten
test('Behalten: „deutlich darüber/darunter“ nur, wenn es mit 95 % stimmt; 10 von 10 reichen dafür nicht', () => {
  const view = (ok, n, niv) => text(run(`(() => { DB = freshDB(); DB.settings.niveau = '${niv || 'mittel'}'; DB.log = { [today()]: { sv: { n: ${n}, rev: ${n}, revOk: ${ok} } } }; DB.st = {}; S.view = 'progress'; S.ptab = 'sv'; S.lang = 'sv'; return viewProgress(); })()`));
  // Seit 24.141.0 als Zeile neben der Zahl statt eines Absatzes
  assert.match(view(10, 10), /Behalten, letzte 30 Tage 100\u00a0% Ziel 90\u00a0%, für ein Urteil noch zu wenige 10 von 10 fälligen Sätzen beim ersten Versuch gewusst\./);
  assert.match(view(90, 93, 'fort'), /97\u00a0% deutlich über dem Ziel von 90\u00a0% 90 von 93 fälligen Sätzen beim ersten Versuch gewusst\. Ein längeres Tagwerk würde dich nicht überfordern\./);
  assert.match(view(7, 10), /70\u00a0% deutlich unter dem Ziel von 90\u00a0%/, '7 von 10 liegen weit genug unter 90 %: P(darunter) 97 %');
  assert.match(view(30, 50), /deutlich unter dem Ziel/);
  assert.match(view(45, 50), /90\u00a0% im Plan, Ziel 90\u00a0%/);
  // Seit 24.135.0: Zwischen 80 und 95 % urteilt die Sicherheit, nicht die Grenze (Schwedisch am 10.12.: 81 % aus 368 hieß „im Plan“)
  const sv81 = view(298, 368);
  assert.match(sv81, /81\u00a0% unter dem Ziel von 90\u00a0%/);
  assert.doesNotMatch(sv81, /im Plan|kürzeres Tagwerk|deutlich|Am Umfang des Tagwerks|Meine ist auch richtig/);
  assert.match(view(88, 93), /im Plan, Ziel 90/, '95 % aus 93: sicher nicht darunter, aber nicht deutlich darüber');
});

test('Erzeugte Themen: keine zweite Quote „zuletzt richtig“ in der Themenliste und im Themenblatt; Genus-Fallen bleiben', () => {
  run(`DB = freshDB(); DB.st = {}; DB.gen = { prep_es: { ok: 9, bad: 3, recent: [1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0] } }; DB.genus = { es: { mano: { ok: 0, bad: 1, last: 0 } } };
    DB.tlog = { [today()]: { es: { 'p:prep':[12, 3], 'p:porpara':[20, 2], 'p:serestar':[20, 1] } } }; S.view = 'progress'; S.ptab = 'es'; S.lang = 'es';`);
  const p = text(run('viewProgress()'));
  assert.doesNotMatch(p, /zuletzt richtig|Erzeugte Aufgaben/);
  assert.match(p, /Genus-Fallen: la mano\. Genus üben/);
  run(`openTopic('es', 'prep', 'num')`);
  const sheet = text(run('topicSheetHtml(S.pop)'));
  assert.doesNotMatch(sheet, /richtig\./);
  assert.match(sheet, /\d+\s% geschätzte Fehlerquote/);
});

test('Kurznamen der Generatoren auf Deutsch, in beiden Sprachen gleich', () => {
  const shorts = run(`Object.fromEntries(Object.entries(GENS).map(([k, g]) => [k, g.short || '']))`);
  assert.equal(shorts.verbind_es, shorts.verbind_sv); assert.equal(shorts.prep_es, shorts.prep_sv);
  assert.ok(!Object.values(shorts).some(s => /Konectores|Conectores|Preposiciones/.test(s)), JSON.stringify(shorts));
});

test('Schwerpunkt der Woche: auf „Heute“ als Begriff erklärt; „Alle Begriffe“ führt zu einer Liste mit den Begriffen der App', () => {
  run(`DB = freshDB(); DB.st = {}; DB.focus = {}; S.lang = 'sv'; DB.settings.lang = 'sv';`);
  assert.match(run('viewHome()'), /<p class="hint focusline"><button type="button" class="term" data-a="term" data-k="schwerpunkt">Schwerpunkt<\/button>: <b class="nobr">/);
  run(`S.pop = { type:'term', k:'schwerpunkt', lang:'sv' }`);
  const sheet = text(run('termSheetHtml(S.pop)'));
  assert.match(sheet, /so oft Schwerpunkt, wie wahrscheinlich es gerade dein schwächstes ist/);
  assert.match(run('termSheetHtml(S.pop)'), /data-a="ref" data-r="terms">Alle Begriffe/);
  const list = run(`(S.ref = 'terms', viewRef())`), app = list.split('Begriffe der App')[1];
  assert.ok(app, 'Gruppe der App-Begriffe fehlt');
  for (const k of run(`TERMS.filter(t => t.app).map(t => t.k)`)) assert.match(app, new RegExp(`data-k="${k}"`), k);
  assert.doesNotMatch(list.split('Begriffe der App')[0], /data-k="schaetzung"/);
});

// Runde 2b (24.74): Fehlerquoten zeigen, nur bei „klar über Schnitt“ handeln; Karte „Fehler“
test('Themenliste und Karte „Wie du Fehler machst“: Legende unter der Grafik, Uhrzeiten öffnen ihr Themenblatt, Übungsart vorgewählt', () => {
  run(`DB = freshDB(); DB.st = {}; DB.clear = {}; S.errTab = null; S.lang = 'sv';
    DB.tlog = { [today()]: { sv: { 'p:species':[20, 9], 'p:bisats':[30, 4], 'p:inversion':[30, 3], 'p:zeit':[20, 4], 't:gap':[60, 5], 't:free':[20, 2], 't:tiles':[20, 1] } } };`);
  let html = run(`topicListHtml('sv')`);
  const legendAt = html.indexOf('<span class="mkey">'), axisAt = html.indexOf('class="maxis"');
  assert.ok(axisAt > 0 && legendAt > axisAt, 'Legende unter Streifen und Achse');
  assert.doesNotMatch(text(html), /Tipp auf ein Thema/);
  // Uhrzeiten haben seit 24.109.0 ein Themenblatt wie die anderen Themen
  assert.match(html, /<button type="button" data-a="topic" data-t="zeit" data-z="1" class="mrow[^"]*" aria-label="Uhrzeiten: geschätzt/);
  // Themen mit Themenblatt öffnen auf „Deine Zahlen“
  assert.match(html, /<button type="button" data-a="topic" data-t="species" data-z="1" class="mrow/);
  const clear = run(`[...clearSet('sv')]`);
  assert.ok(clear.includes('species'));
  assert.equal((html.match(/class="mpct cl">/g) || []).length, clear.length, 'je markiertes Thema eine rote Quote');
  assert.match(html, /<span class="mpct cl kpill">%<\/span>klar über Schnitt/);
  // Seit 26.12.14 hat das Thema Sätze und kann Schwerpunkt der Woche sein; dann steht das dahinter
  assert.match(html, /aria-label="Adjektivendungen[^"]*, klar über Schnitt(, Schwerpunkt der Woche)?"/);
  // Karte: Übungsart vorgewählt, sobald drei Übungsarten Daten haben, auch unter 8 Fehlern
  html = run(`errorWaysHtml('sv')`);
  assert.match(html, /^<h3 class="grp">Wie du Fehler machst<\/h3>/);
  assert.ok(html.includes('aria-checked="true" data-a="errtab" data-t="t"'));
  // „Wortart“ erst mit Schätzungen je Wortart (w:), hier keine
  assert.deepEqual([...html.matchAll(/data-a="errtab" data-t="(\w)"/g)].map(m => m[1]), ['t', 's']);
  assert.ok(html.indexOf('class="maxis"') < html.indexOf('<span class="mkey">'));
  // Ohne Daten: keine Karte
  run(`DB.tlog = {}`);
  assert.equal(run(`errorWaysHtml('sv')`), '');
  run(`S.errTab = null`);
});

test('Pfeile: die vier Wochen bis Sonntag gegen die vier davor, Stufen nach Sicherheit, kein Pfeil bei kaum Unterschied', () => {
  // Zehn Wochen Protokoll: species wird besser (8 → 2 Fehler je Woche bei 20), bisats schlechter, inversion bleibt
  run(`(() => { DB = freshDB(); DB.st = {}; DB.clear = {}; S.lang = 'sv'; const t = today(); DB.tlog = {};
    for (let k = 70; k >= 0; k--) { const d = addDays(t, -k), old = d < addDays(mondayOf(t), -28);
      DB.tlog[d] = { sv: { 'p:species':[3, old ? (k % 3 ? 1 : 2) : (k % 4 ? 0 : 1)], 'p:bisats':[3, old ? (k % 4 ? 0 : 1) : (k % 3 ? 1 : 2)], 'p:inversion':[3, k % 5 ? 0 : 1], 'p:tempus':[1, 0], 't:gap':[10, 2] } }; } })()`);
  const C = run(`topicChange('sv')`);
  assert.ok(C.ready);
  assert.equal(run(`mondayOf(today())`), C.mon);
  assert.equal(C.aFrom, run(`addDays(mondayOf(today()), -28)`));
  // Nur Tage vor diesem Montag zählen: heute geübt ändert nichts
  const sp = C.topics.species;
  assert.equal(sp.A.n, 84); assert.equal(sp.B.n, 84);
  assert.ok(sp.better && sp.p > 0.95 && sp.lvl === 3, JSON.stringify(sp));
  assert.ok(!C.topics.bisats.better && C.topics.bisats.lvl === 3);
  // tempus: 28 gegen 28, keine Fehler → P = 50 %, kein Pfeil
  assert.ok(Math.abs(C.topics.tempus.p - 0.5) < 1e-3 && C.topics.tempus.lvl === 0);
  // Stufen: unter 60 % keiner, ab 60 blass, ab 80 mittel, ab 95 kräftig, symmetrisch für „schlechter“
  assert.deepEqual([0.55, 0.65, 0.85, 0.96, 0.45, 0.3, 0.1, 0.04].map(p => run(`changeLevel(${p})`)), [0, 1, 2, 3, 0, 1, 2, 3]);
  // pLess ist P(X1 < X2): symmetrisch und gegen eine Monte-Carlo-freie Probe (gleiche Verteilungen → ½)
  assert.ok(Math.abs(run('pLess(3, 7, 3, 7)') - 0.5) < 1e-4);
  assert.ok(Math.abs(run('pLess(2, 8, 4, 6)') + run('pLess(4, 6, 2, 8)') - 1) < 1e-4);
  const html = run(`topicListHtml('sv')`);
  const slot = id => html.split(`data-t="${id}"`)[1].split('</button>')[0].match(/<span class="aslot">(.*?)<\/span>/)[1];
  assert.match(slot('species'), /^<svg class="arw l3" viewBox="0 0 16 12" aria-hidden="true"><polyline points="1.5,1 /, 'fallend = besser');
  assert.match(slot('bisats'), /^<svg class="arw l3"[^>]*><polyline points="1.5,11 /, 'steigend = schlechter');
  assert.equal(slot('tempus'), '', 'kaum Unterschied: leere Stelle, kein waagrechter Pfeil');
  assert.match(text(html), /besser, schlechter als die vier Wochen davor; kräftiger = sicherer/);
  assert.match(html, /aria-label="Adjektivendungen[^"]*, besser mit über 99\u00a0% Wahrscheinlichkeit"/);
  // Jede Zeile mit Pfeil sagt es auch zum Vorlesen; welche das sind, hängt vom Wochentag ab (Zeiträume bis Sonntag)
  for (const [id, c] of Object.entries(C.topics)) if (c.lvl) assert.match(html, new RegExp(`data-t="${id}"[^>]*aria-label="[^"]*, (besser|schlechter) mit [^"]+ Wahrscheinlichkeit(, Schwerpunkt der Woche)?"`), id);
  // „Deine Zahlen“ nennt dieselben Zahlen, seit 24.140.0 als zwei Zeilen (erst die vier Wochen davor, dann die letzten vier) und das Urteil
  const z = text(run(`topicNumbersHtml('sv', 'species')`)), dm = d => run(`fmtDM('${d}')`);
  assert.match(z, new RegExp(`Veränderung ${dm(C.bFrom)} bis ${dm(run(`addDays('${C.aFrom}', -1)`))} ${sp.B.k} von 84 falsch · \\d+\u00a0% ${dm(C.aFrom)} bis ${dm(run(`addDays('${C.mon}', -1)`))} ${sp.A.k} von 84 falsch · \\d+\u00a0% besser mit ${run(`probPct(${sp.p})`)} Wahrscheinlichkeit ?\\.`));
  assert.match(text(run(`topicNumbersHtml('sv', 'tempus')`)), /0 von 28 falsch · 0\u00a0% Keine Veränderung zu erkennen\./);
  // Unter acht Wochen: kein Pfeil, kein Abschnitt „Veränderung“, keine Ankündigung
  run(`Object.keys(DB.tlog).filter(d => d < addDays(today(), -40)).forEach(d => delete DB.tlog[d])`);
  const C2 = run(`topicChange('sv')`);
  assert.ok(!C2.ready);
  assert.equal(C2.from, run(`(() => { const f = Object.keys(DB.tlog).sort()[0], d = addDays(f, 56); return mondayOf(d) === d ? d : addDays(mondayOf(d), 7); })()`));
  const z2 = text(run(`topicNumbersHtml('sv', 'species')`));
  assert.doesNotMatch(z2, /Veränderung|vergleicht|Ab \d+\./); assert.match(z2, /Letzte 30 Tage \d+ von \d+ falsch/);
});

test('Themenblatt: zwei Reiter, aus Fortschritt auf „Deine Zahlen“; Zahlen als Tabelle, Verlauf seit Beginn zum Antippen, Etappen, nicht gewusste Sätze', () => {
  run(`(() => { DB = freshDB(); DB.st = {}; DB.clear = {}; S.lang = 'sv'; S.view = 'progress'; const t = today(); DB.tlog = {};
    for (let k = 30; k >= 0; k--) DB.tlog[addDays(t, -k)] = { sv: { 'p:inversion':[4, k % 3 ? 0 : 1], 'p:bisats':[3, 1], 'p:tempus':[3, 0] } };
    const it = BANK.sv.filter(i => i.trap === 'inversion'); DB.st[it[0].id] = { ok:1, bad:2, lapses:2, alts:[], s:2, d:5, ivl:1, last:t, due:t, reps:3 };
    DB.etap = [{ d:addDays(t, -3), l:'sv', k:'inversion', s:1, b:[120, 30], c:[120, 12], i:2 }]; })()`);
  run(`openTopic('sv', 'inversion')`);
  let h = run('topicSheetHtml(S.pop)');
  assert.match(h, /aria-checked="true" data-a="toptab" data-t="rule">Regel/);
  assert.match(h, /Beispiele/); assert.doesNotMatch(h, /Verlauf seit|class="pcsvg/);
  run(`openTopic('sv', 'inversion', 'num')`);
  h = run('topicSheetHtml(S.pop)');
  assert.match(h, /aria-checked="true" data-a="toptab" data-t="num">Deine Zahlen/);
  assert.doesNotMatch(h, /Typischer Fehler/);
  // Zahlen zur Schätzung als Tabelle; „seit“ nur, weil es mehr ist als die letzten 30 Tage (31 Tage Protokoll)
  const M = run(`topicModel('sv')`), x = M.topics.find(y => y.id === 'inversion'), pc = v => run(`pct(${v})`), first = run(`addDays(today(), -30)`);
  assert.match(text(h), new RegExp(`\\d+\u00a0% geschätzte Fehlerquote .*95-%-Bereich ${Math.round(x.lo * 100)}–${pc(x.hi)} Dein Schnitt ${pc(M.mu)} Wahrscheinlichkeit, darüber zu liegen ${run(`probPct(${x.pAbove})`)} Letzte 30 Tage 10 von 120 falsch Seit ${run(`fmtDM('${first}')`)} 11 von 124 falsch`));
  // Verlauf seit dem ersten Tag des Themas (bis 24.139: zwölf Wochen fest, auch wenn das Thema erst vier alt war); beim Öffnen einmal eingeblendet
  assert.match(text(h), new RegExp(`Verlauf seit ${run(`fmtDM('${first}')`)}`));
  assert.match(h, /<svg viewBox="0 0 340 176" class="pcsvg enter" id="tpsvg" tabindex="0" role="img"/);
  assert.match(h, /<div class="sbar enter"/);
  assert.doesNotMatch(run('topicSheetHtml(S.pop)'), /class="pcsvg enter"|sbar enter/, 'nur beim ersten Zeichnen');
  const R = run(`topicTrend('sv', 'inversion')`), D = JSON.parse(h.match(/data-pc="([^"]+)"/)[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&'));
  assert.equal(R.step, 2, '31 Tage: alle zwei Tage');
  assert.equal(R.pts[R.pts.length - 1].ds, run('today()'));
  assert.equal(R.pts.reduce((a, p) => a + p.n, 0), 124, 'jede Aufgabe in genau einem Abschnitt');
  assert.equal(R.pts.reduce((a, p) => a + p.k, 0), 11);
  assert.equal(D.x.length, R.pts.length);
  assert.equal(D.v[0][D.v[0].length - 1], pc(x.mean), 'letzte Stelle = Schätzung oben');
  assert.equal(D.v[3][D.v[3].length - 1], `${R.pts[R.pts.length - 1].k} von ${R.pts[R.pts.length - 1].n}`);
  assert.match(D.d[D.d.length - 1], / bis heute$/);
  // Achse mit Einheit an jeder Zahl (bis 24.139: „50 %“, „25“, „0“), keine rohen Quoten als Punkte mehr
  const yl = [...h.matchAll(/class="yl">([^<]+)</g)].map(m => m[1]);
  assert.ok(yl.length >= 3 && yl.every(v => /^\d+\u00a0%$/.test(v)), yl.join(' | '));
  assert.doesNotMatch(h, /Woche, Größe nach Anzahl|class="craw"|Verlauf, 12 Wochen/);
  assert.match(text(h), /Etappen \d+\. \S+( \d{4})? Fehler halbiert: 25\u00a0% → 10\u00a0%/);
  assert.match(text(h), /Bei Wiederholungen nicht gewusst \S.* 2× \S/);
  assert.match(h, /<span class="exc" aria-label="2-mal nicht gewusst">2×<\/span>/);
  // Umschalten bleibt im Blatt
  run(`S.pop.tab = 'rule'`);
  assert.match(run('topicSheetHtml(S.pop)'), /Typischer Fehler|Beispiele/);
  // Keine Etappe: kein Abschnitt, auch nicht, wie weit die Blöcke sind (Verfahren, keine Auskunft)
  run(`DB.etap = []; DB.tblk = { sv: { inversion: { b:[5], cn:14, cb:2 } } }`);
  assert.doesNotMatch(text(run(`topicNumbersHtml('sv', 'inversion')`)), /Etappen|Geprüft wird|Noch keine/);
});

// Seit 24.160.0 statt der Minuten der letzten 14 Tage (die zeigt „Lernzeit“ im Überblick): neue Sätze, die noch kommen, mit Reichweite
// nach dem Tempo der letzten 28 Tage, erst ab 14 Tagen mit Daten, grob in Tagen, Wochen oder Monat und Jahr
test('Sprach-Tab: neue Sätze übrig mit Reichweite; Lernminuten erklären den gestrichelten Pausetag', () => {
  const setup = (days, fresh) => run(`(() => { DB = freshDB(); DB.st = {}; const t = today(); DB.done = {}; for (let k = 0; k < ${days}; k++) if (k !== 3) { DB.log[addDays(t, -k)] = { sv:{ n:10, secs:600, fresh:${fresh} } }; DB.done[addDays(t, -k)] = true; }
    BANK.sv.slice(0, 3).forEach(i => { DB.st[i.id] = { ok:1, bad:0, alts:[], s:2, d:5, ivl:2, last:t, due:addDays(t, 2), reps:1 }; }); S.view = 'progress'; S.ptab = 'sv'; S.lang = 'sv';
    return BANK.sv.length - 3; })()`);
  const left = setup(20, 3), p = text(run('viewProgress()'));
  assert.doesNotMatch(p, /Minuten, letzte 14 Tage/);
  // 19 Übungstage mit je 3 neuen in 20 Tagen: 2,85 am Tag
  const end = run(`(() => { const d = dateOf(addDays(today(), Math.round(${left} / (57 / 20)))); return MONTHS_FULL[d.getMonth()] + ' ' + d.getFullYear(); })()`);
  assert.ok(p.includes(`${left.toLocaleString('de-DE')} neue Sätze übrig, bis etwa ${end}`), p.slice(0, 200));
  // Weniger als 14 Tage Daten oder keine neuen Sätze: ohne Reichweite
  setup(10, 3); assert.match(text(run('viewProgress()')), /neue Sätze übrig Sätze und Wörter Verlauf/);
  setup(20, 0); assert.match(text(run('viewProgress()')), /neue Sätze übrig Sätze und Wörter Verlauf/);
  assert.equal(run(`(() => { const x = Object.assign({}, newLeft('sv')); return x.reach; })()`), '');
  // Viel Tempo: Tage und Wochen statt eines Monats
  const l2 = setup(20, 120), d2 = Math.round(l2 / (19 * 120 / 20)); assert.equal(run(`newLeft('sv').reach`), `für etwa ${d2} Tage`);
  const l3 = setup(20, 25), d3 = Math.round(l3 / (19 * 25 / 20)); assert.equal(run(`newLeft('sv').reach`), `für etwa ${Math.round(d3 / 7)} Wochen`);
  setup(20, 3);
  const free = run(`streakData().free.has(addDays(today(), -3))`), m = text(run('minutesHtml()'));
  if (free) assert.match(m, /Pausetag/); else assert.doesNotMatch(m, /Pausetag/);
});

test('Erklärung „Schätzung“: klar über Schnitt (90/60), Pfeile, Unterschied zu „Behalten“, Schnitt der Themen; kein „Fehlerquelle“ in den Texten', () => {
  const t = run(`TERMS.find(x => x.k === 'schaetzung').app[0]`);
  assert.match(t, /Die Pfeile in der Themenliste vergleichen die letzten vier Wochen mit den vier davor, neu an jedem Montag; je kräftiger, desto sicherer, ohne Pfeil kein klarer Unterschied\./);
  assert.match(t, /„Klar über Schnitt“ heißt: mit mindestens 90 % Wahrscheinlichkeit über deinem Schnitt\. Die rote Hinterlegung bleibt, bis es unter 60 % fällt/);
  // Seit 24.126.0 liest ein beschriftetes Beispiel des Balkens den Bereich vor, der Text steht in drei Absätzen
  const sheet = run(`termSheetHtml({ k:'schaetzung', lang:'sv' })`);
  assert.match(sheet, /<svg class="estfig"[^>]*role="img"/);
  for (const w of ['dein Schnitt', 'Schätzung', 'wahre Quote: zu 50 % hier', 'zu 95 % hier']) assert.ok(sheet.includes(`>${w}</text>`), w);
  assert.equal((sheet.match(/<p class="pop-t">/g) || []).length, 3);
  assert.doesNotMatch(run(`termSheetHtml({ k:'abrufbar', lang:'sv' })`), /estfig/);
  assert.match(t, /„Behalten“ zählt nur Wiederholungen/);
  assert.match(t, /jedes Thema zählt gleich, nicht jede Aufgabe/);
  const all = run(`JSON.stringify(TERMS)`);
  assert.doesNotMatch(all, /Fehlerquelle/);
  run(`DB = freshDB(); DB.settings.niveau = 'fort'; S.view = 'settings'`);
  const st = text(run('viewSettings()'));
  assert.match(st, /Auch die Aufgaben in der Sprache, Deutsch auf Tipp\. Nach dem Prüfen Lösung vorlesen .*Neue Sätze Automatisch von Tatoeba holen Wie schwer neue Sätze sind, passt die App je Thema an\./);
  assert.doesNotMatch(st, /Einfache nur in Themen|FSRS|Gilt ab dem nächsten Tagwerk/);
});

// 24.141.0: „Behalten“ ohne Absatz. Tabelle nach Übungsform und Stand, mit dem, was der Plan erwartet; Woche antippen
test('Behalten: Tabelle frei übersetzt, Lücke, gefestigt, im Aufbau mit „erwartet“; nur vollständige Tage; Woche antippen', () => {
  const card = () => run(`retHtml('sv', 0.8, 0, 0, 0.5)`), txt = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  // Zehn Tage ohne die neuen Felder, dann drei mit: 30 Wiederholungen je Tag, 18 frei (12 gewusst), 6 gefestigt (6 gewusst)
  run(`(() => { DB = freshDB(); DB.st = {}; S.rtWeek = null; DB.log = {};
    for (let k = 12; k >= 0; k--) { const x = { n:30, rev:30, revOk:24, revM:6, revMOk:6 }; if (k <= 2) Object.assign(x, { revOk:22, revR:27000, revF:18, revFOk:12, revFR:17100, revMR:5400 }); DB.log[addDays(today(), -k)] = { sv:x }; } })()`);
  const z = run(`retSum('sv', daysFrom(addDays(today(), -29), 30))`);
  assert.equal(z.full, false, 'ein Teil der Tage ohne Felder');
  let h = txt(card());
  // Ab dem ersten Tag mit den Feldern, nicht über einen Teil der Tage gemischt
  assert.match(h, new RegExp(`Seit ${run(`fmtDM(addDays(today(), -2))`)} Wiederholungen fällig gewusst erwartet Frei übersetzt 54 67 % 95 % Lücke, Wortkästchen 36 83 % 83 % Gefestigt 18 100 % 90 % Im Aufbau 72 67 % 90 % Zusammen 90 73 % 90 %`));
  assert.match(card(), /<th scope="col"><button type="button" class="term" data-a="term" data-k="erwartet">erwartet<\/button><\/th>/);
  // Alle 30 Tage vollständig: „Letzte 30 Tage“
  run(`Object.keys(DB.log).forEach(d => Object.assign(DB.log[d].sv, { revOk:22, revR:27000, revF:18, revFOk:12, revFR:17100, revMR:5400 }))`);
  assert.match(txt(card()), /Letzte 30 Tage Wiederholungen fällig gewusst erwartet Frei übersetzt 234 /);
  // Ohne jede Aufteilung (alte Tage, nichts gefestigt) keine Tabelle: Sie wiederholte nur die Zahl oben
  run(`DB.log = { [today()]: { sv:{ n:30, rev:30, revOk:24 } }, [addDays(today(), -8)]: { sv:{ n:30, rev:30, revOk:27 } } }`);
  assert.doesNotMatch(card(), /class="rtdet"/);
  // Woche antippen: ihre Zahlen, auch ohne Aufteilung; der Strich „erwartet“ fehlt ohne Felder
  run(`S.rtWeek = mondayOf(today())`);
  h = card();
  assert.match(txt(h), /Diese Woche Wiederholungen fällig gewusst Zusammen 30 80 %/);
  assert.match(h, /class="mc sel now" aria-label="Diese Woche: 80\u00a0% gewusst, 24 von 30"/);
  assert.doesNotMatch(h, /rexp/);
  run(`S.rtWeek = null`);
  // Bis 24.140: Absatz mit Gründen und Bedienhinweis
  assert.doesNotMatch(txt(card()), /Am Umfang des Tagwerks|Oft fallen|Meine ist auch richtig|Ziel: etwa/);
  // Nach 400 Tagen bleiben die Zahlen zum Behalten als Monatssumme
  assert.ok(['rev', 'revOk', 'revM', 'revMOk', 'revR', 'revF', 'revFOk', 'revFR', 'revMR'].every(k => run('ARCH_KEYS').includes(k)));
  assert.match(txt(run(`termSheetHtml({ type:'term', k:'erwartet', lang:'sv' })`)), /erwartet ist der Durchschnitt\. Kommt ein Satz pünktlich, sind es 90 %\./);
});

// 13.12. (Durchsicht der Statistiken): Lag der Wortschatz vor 30 Tagen höher (Sätze ruhen, zurückgesetzt), stand „Wörter +-394“ da
test('Wörter im Sprach-Tab: Zuwachs nur, wenn es einer ist', () => {
  run(`(() => { DB = freshDB(); DB.st = {}; S.ptab = 'sv'; S.lang = 'sv'; BANK.sv.slice(0, 20).forEach(i => { DB.st[i.id] = { s:5, d:5, ivl:5, last:today(), due:addDays(today(), 3), reps:1, ok:1, bad:0, alts:[] }; });
    DB.log[today()] = { sv:{ n:20 } }; DB.snap = { [addDays(today(), -30)]: { sv:{ n:30, m:0, k:30, w:9999 } } }; })()`);
  const h = run('viewProgress()');
  assert.match(h, /<span>Wörter<\/span>/);
  assert.doesNotMatch(h, /\+-/);
  run(`DB.snap[addDays(today(), -30)].sv.w = 10`);
  // Mit dem Zeitraum (seit 24.161.0): „+356“ allein sagte nicht, seit wann
  assert.match(run('viewProgress()'), /<span>Wörter, <span class="up">\+\d+<\/span> in 30 Tagen<\/span>/);
  run(`DB.snap = { [addDays(today(), -33)]: { sv:{ n:30, m:0, k:30, w:10 } } }`);
  assert.match(run('viewProgress()'), /<span class="up">\+\d+<\/span> in 33 Tagen<\/span>/, 'der nächste Stand, den es gibt');
});
