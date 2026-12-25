// Zeitstrahl (24.166.0): ein Bild statt eines deutschen Satzes. Schwedisch: för … sedan, om, i + Zeitraum, i måndags, på måndag,
// på måndagar, i somras, i sommar, på somrarna, dazu bodde gegen har bott. Spanisch: Indefinido, Imperfecto, Perfecto am Bild.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
function seeded(seed){ let s = seed; return () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }; }
function withSeed(seed, fn){ const orig = Math.random; Math.random = seeded(seed); try { return fn(); } finally { Math.random = orig; } }
const many = (g, n, seed) => withSeed(seed, () => Array.from({ length:n }, () => run(`GENS.${g}.make()`)));
const play = (lang, d, input) => run(`(() => { DB = freshDB();
  S.run = { kind:'form', lang:'${lang}', queue:[{ type:'gen', gen:'strahl_${lang}', data:${JSON.stringify(d)} }], idx:0, ok:0, bad:0, res:[], missed:[], cur:{ input:${JSON.stringify(input)}, state:'answer', result:null } };
  check(); const c = S.run.cur; return { result:c.result, html:feedbackHtml(S.run, S.run.queue[0], c), view:viewRun() }; })()`);

test('Zeitstrahl: jede Aufgabe mit genau einer Lücke, Bild, Beschreibung und Thema', () => {
  for (const [g, traps, types] of [['strahl_sv', ['tid', 'tempus'], ['point', 'span', 'days', 'seasons']], ['strahl_es', ['pasado', 'perfecto'], ['point', 'habit', 'bg', 'closed', 'today']]]) {
    const ds = many(g, 600, 31);
    for (const d of ds) {
      assert.equal(d.prompt.split('___').length, 2, d.prompt);
      assert.ok(d.answers.length && d.full === d.full.charAt(0).toUpperCase() + d.full.slice(1) && /[.!?]$/.test(d.full), d.full);
      assert.ok(traps.includes(d.trap) && types.includes(d.tl.t) && d.alt && d.note, JSON.stringify(d));
    }
    assert.deepEqual([...new Set(ds.map(d => d.tl.t))].sort(), types.slice().sort());
    assert.deepEqual([...new Set(ds.map(d => d.trap))].sort(), traps.slice().sort());
  }
});

test('Schwedisch: die Präposition passt zum Bild, Zahl als Wort oder Ziffer', () => {
  const ds = many('strahl_sv', 800, 32);
  for (const d of ds) {
    const tl = d.tl, a = d.answers;
    if (tl.t === 'point') assert.ok(a.every(x => (tl.side < 0 ? /^för .+ (sedan|sen)$/ : /^om /).test(x)), a.join(' / '));
    if (tl.t === 'span' && d.trap === 'tid') assert.ok(a.every(x => /^i /.test(x)), a.join(' / '));
    if (tl.t === 'span' && d.trap === 'tempus') assert.ok(tl.to === 'now' ? /^har /.test(a[0]) : !/^har /.test(a[0]), d.prompt + ' ' + a[0]);
    if (tl.t === 'days') {
      // vorbei: diese Woche vor heute; kommend: nächste Woche; jede Woche: beide Wochen
      const past = tl.on.length === 1 && tl.on[0] < tl.today, fut = tl.on.length === 1 && tl.on[0] >= 7;
      assert.ok(past ? /^i \S+s$/.test(a[0]) : fut ? /^på \S+dag$/.test(a[0]) : /^på \S+dagar$/.test(a[0]), JSON.stringify(tl) + ' ' + a[0]);
      assert.ok(tl.on.length === 2 || past || fut);
    }
    if (tl.t === 'seasons') { const one = tl.on.length === 1; assert.ok(one ? (tl.on[0] < tl.nowAt ? /^i \S+as$/.test(a[0]) : /^i (sommar|höst|vinter)$/.test(a[0])) : /^på /.test(a[0]), a[0]); }
    // Im Bild nur Zielsprache
    for (const t of [tl.label, tl.now].concat(tl.cells || []).filter(Boolean)) assert.doesNotMatch(t, /Jahr|Monat|Woche|Tag|Stunde|Minute|jetzt|heute/, t);
  }
  const p = ds.find(d => d.tl.t === 'point' && d.tl.side < 0);
  const n = p.tl.label.split(' ')[0];
  assert.equal(play('sv', p, p.answers[0]).result, 'ok');
  assert.equal(play('sv', p, `för ${n} ${p.tl.label.split(' ')[1]} sedan`).result, 'ok');
  assert.equal(play('sv', p, `i ${p.tl.label}`).result, 'bad');
});

test('Spanisch: Aspekt am Bild; Hintergrund auch mit estar + Gerundium; „hoy“ wie in Spanien', () => {
  const ds = many('strahl_es', 800, 33);
  for (const d of ds) {
    // Immer mit Subjekt, sonst wüsste man die Person nicht
    assert.match(d.prompt, /^(Ana|Yo|Nosotros|Mis padres) /, d.prompt);
    if (d.tl.t === 'habit') assert.match(d.answers[0], /(aba|ía|ábamos|íamos|aban|ían|iba|íbamos|iban)$/, d.answers[0]);
    if (d.tl.t === 'bg' && d.prompt.indexOf('___') < d.prompt.indexOf('cuando')) assert.ok(d.answers.length === 2 && /^(estaba|estaban|estábamos) /.test(d.answers[1]), d.answers.join(' / '));
    if (d.tl.t === 'today') { assert.equal(d.norm, 'es'); assert.match(d.answers[0], /^(he|ha|hemos|han) /); assert.equal(d.other.length, 1); }
    if (d.tl.t === 'closed') assert.match(d.prompt, /(dos|tres|cuatro|cinco) años/);
  }
  const t = ds.find(x => x.tl.t === 'today');
  assert.equal(play('es', t, t.answers[0]).result, 'ok');
  const o = play('es', t, t.other[0]);
  assert.equal(o.result, 'near'); assert.match(o.html, /Richtig in Lateinamerika/); assert.match(o.view, /wie in Spanien/);
  const bg = ds.find(x => x.tl.t === 'bg' && x.answers.length === 2);
  assert.equal(play('es', bg, bg.answers[1]).result, 'ok');
});

test('Ansicht: Bild mit Art und Beschreibung über der Lücke, Text im Bild in der Zielsprache', () => {
  for (const [g, lang] of [['strahl_sv', 'sv'], ['strahl_es', 'es']]) for (const d of many(g, 120, 34)) {
    const v = play(lang, d, '').view;
    assert.match(v, new RegExp(`<div class="tl" data-t="${d.tl.t}" role="img" aria-label="[^"]+"><svg viewBox="0 0 320 100" lang="${lang}"`));
    const texts = [...v.matchAll(/<text [^>]*>([^<]*)<\/text>/g)].map(m => m[1]);
    assert.ok(texts.length >= 1);
    for (const t of texts) assert.doesNotMatch(t, /jetzt|heute|Jahre|Monate/, t);
  }
});

test('Thema üben: Zeitstrahl liefert Aufgaben des Themas (tid, nicht tempus); im Tagwerk mit Schwerpunkt ebenso', () => {
  run(`DB = freshDB(); S.lang = 'sv';`);
  assert.equal(run(`trapMeta('sv', 'tid').gen`), 'strahl_sv'); assert.equal(run(`trapMeta('es', 'pasado').gen`), 'strahl_es');
  const q = run(`(() => { startRun('trap', { trap:'tid' }); return S.run.queue.filter(x => x.type === 'gen'); })()`);
  assert.equal(q.length, 3); assert.ok(q.every(x => x.gen === 'strahl_sv' && x.focus === 'tid'));
  assert.ok(run(`Array.from({ length:40 }, () => makeFresh('strahl_sv', 'tid').trap)`).every(t => t === 'tid'));
  assert.ok(run(`Array.from({ length:40 }, () => makeFresh('strahl_es', 'perfecto').trap)`).every(t => t === 'perfecto'));
});

// 24.167.0: Bild über dem Satz, Aufbau beim ersten Zeichnen, Lösung im Bild, Rundenende, Themenblatt
test('Nach dem Prüfen steht die Lösung im Bild; das Bild sitzt direkt über dem Satz und baut sich beim ersten Zeichnen auf', () => {
  const bg = many('strahl_es', 300, 41).find(d => d.tl.t === 'bg' && d.answers.length === 2);
  const before = run(`(() => { S.run = { kind:'form', lang:'es', queue:[{ type:'gen', gen:'strahl_es', data:${JSON.stringify(bg)} }], idx:0, ok:0, bad:0, res:[], missed:[], cur:{ input:'', state:'answer', intro:true } }; return viewRun(); })()`);
  assert.match(before, /<div class="ex-a"><div class="tl enter" data-t="bg"[^>]*>.*<\/div><p class="cloze"/s);
  assert.match(before, new RegExp(`>${bg.tl.verb}</text>`)); assert.match(before, new RegExp(`>${bg.tl.verb2}</text>`));
  const after = play('es', bg, 'xyz');
  assert.match(after.view, /class="tl solved" data-t="bg"/);
  assert.match(after.view, new RegExp(`class="tl-lab tl-sol">${bg.tl.f}</text>`)); assert.match(after.view, new RegExp(`class="tl-lab tl-sol tl-ev2t">${bg.tl.f2}</text>`));
  assert.match(after.view, new RegExp(`aria-label="[^"]*: ${bg.tl.f}, ${bg.tl.f2}"`));
  // Schwedisch: die Zeitangabe unter dem Punkt oder der Strecke
  const sv = many('strahl_sv', 300, 42).find(d => d.tl.t === 'point');
  assert.match(play('sv', sv, 'xyz').view, new RegExp(`class="tl-sol tl-(start|end)">${sv.tl.ans}</text>`));
});

test('Jahreszeiten: sieben Felder, der letzte vor jetzt, der kommende danach', () => {
  for (const d of many('strahl_sv', 1500, 43).filter(x => x.tl.t === 'seasons')) {
    assert.equal(d.tl.cells.length, 7); assert.equal(d.tl.nowAt, 3);
    const se = d.answers[0].match(/(som|höst|vint)/)[1];
    for (const i of d.tl.on) assert.ok(d.tl.cells[i].startsWith(se === 'som' ? 'sommar' : se === 'höst' ? 'höst' : 'vinter'), JSON.stringify(d.tl));
    assert.ok(d.tl.on.length === 2 ? d.tl.on[0] < 3 && d.tl.on[1] > 3 : /as$/.test(d.answers[0]) === d.tl.on[0] < 3, JSON.stringify(d.tl) + d.answers[0]);
  }
});

test('Rundenende: Zeitstrahl-Aufgaben zeigen das Bild klein als Frage', () => {
  const d = many('strahl_sv', 50, 44)[0];
  const h = run(`(() => { DB = freshDB(); S.run = { kind:'form', lang:'sv', queue:[{ type:'gen', gen:'strahl_sv', data:${JSON.stringify(d)} }], idx:0, ok:0, bad:0, res:[], missed:[], cur:{ input:'xyz', state:'answer', result:null } };
    check(); next(); const x = S.run.res[0]; return { x, html:roundTaskHtml(x, 'sv') }; })()`);
  assert.deepEqual(h.x.tl, d.tl);
  assert.match(h.html, /<div class="rk-b"><div class="tl mini" data-t="/);
  assert.match(h.html, /viewBox="0 22 320 80"/);
});

test('Themenblatt: „Am Zeitstrahl“ bei Zeit-Präpositionen, Tempus, Indefinido/Imperfecto und Perfecto, mit Lösung und Bedeutung', () => {
  for (const [lang, trap, n] of [['sv', 'tid', 8], ['sv', 'tempus', 2], ['es', 'pasado', 4], ['es', 'perfecto', 2]]) {
    const h = run(`strahlSheetHtml('${lang}', '${trap}')`);
    assert.equal((h.match(/<li>/g) || []).length, n, `${lang} ${trap}`);
    assert.equal((h.match(/class="tl mini"/g) || []).length, n);
    assert.ok((h.match(/tl-sol/g) || []).length >= n, `${lang} ${trap}: Lösung im Bild`);
  }
  assert.equal(run(`strahlSheetHtml('sv', 'bisats')`), '');
  assert.match(run(`(() => { openTopic('sv', 'tid'); return topicSheetHtml(S.pop); })()`), /<p class="pop-sub">Am Zeitstrahl<\/p>/);
});
