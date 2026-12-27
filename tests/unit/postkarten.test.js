// Postkarten als Geschichte (24.115.0): Beginn, Etappen mit Gewicht, Festkarten, Jahreszeit-Fassungen, Daten, Darstellung.
const test = require('node:test'), assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { loadApp } = require('../helpers/load.js');
const app = loadApp({ voices:true });
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const POST = app.get('POST');
const words = s => s.split(/\s+/).filter(x => /\p{L}|\d/u.test(x)).length;
const allCards = l => POST[l].story.concat(POST[l].fests);
const variants = (c, key, base) => (c[key] ? Object.values(c[key]).map(v => c[base].replace('{}', v)) : [c[base]]);
// Exakte Verteilung des Abstands: G = 4 + H, H beta-geometrisch mit p ~ Beta(4, b), b = (45·w − 4)·3
const tail = (w, g) => { const b = (45 * w - 4) * 3; let s = 1; for (let i = 0; i < g - 4; i++) s *= (b + i) / (4 + b + i); return s; };
const rank = a => { const o = a.map((v, i) => [v, i]).sort((x, y) => x[0] - y[0]), r = new Array(a.length); for (let i = 0; i < o.length;) { let j = i; while (j < o.length && o[j][0] === o[i][0]) j++; for (let k = i; k < j; k++) r[o[k][1]] = (i + j - 1) / 2; i = j; } return r; };
const corr = (x, y) => { const mx = x.reduce((a, b) => a + b, 0) / x.length, my = y.reduce((a, b) => a + b, 0) / y.length; let sxy = 0, sxx = 0, syy = 0; for (let i = 0; i < x.length; i++) { sxy += (x[i] - mx) * (y[i] - my); sxx += (x[i] - mx) ** 2; syy += (y[i] - my) ** 2; } return sxy / Math.sqrt(sxx * syy); };

test('Etappe mit Gewicht 1: Abstand 4 + beta-geometrisch, Mittel 45, ohne Obergrenze, ohne Muster', () => {
  const r = run(`(() => {
    const gaps = [], wd = [0, 0, 0, 0, 0, 0, 0]; let n = 0, last = '2027-01-01', p = postP('sv', last, 1);
    for (let i = 1; i <= 200000; i++) {
      const t = addDays('2027-01-01', i); n++;
      if (postRand('sv', t) < postHazard(n, p)) { gaps.push(n); wd[new Date(t + 'T12:00:00Z').getUTCDay()]++; n = 0; last = t; p = postP('sv', last, 1); }
    }
    return { gaps, wd };
  })()`);
  const g = r.gaps, N = g.length, share = k => g.filter(x => x >= k).length / N, sorted = g.slice().sort((a, b) => a - b);
  const mean = g.reduce((a, b) => a + b, 0) / N;
  // Standardabweichung je Abstand etwa 59, Standardfehler des Mittels etwa 0,6
  assert.ok(Math.abs(mean - 45) < 2.5, `Mittel ${mean}`);
  assert.equal(sorted[0], 4);
  let med = 4; while (tail(1, med + 1) > 0.5) med++;
  assert.ok(Math.abs(sorted[Math.floor(N / 2)] - med) <= 1, `Median ${sorted[Math.floor(N / 2)]} gegen ${med}`);
  for (const k of [6, 23, 45, 90, 180]) {
    const P = tail(1, k), se = Math.sqrt(P * (1 - P) / N);
    assert.ok(Math.abs(share(k) - P) < 4 * se + 0.003, `P(G ≥ ${k}): ${share(k).toFixed(4)} gegen ${P.toFixed(4)}`);
  }
  assert.ok(sorted[N - 1] > 300, 'sehr lange Stille bleibt möglich');
  const rho = corr(rank(g.slice(0, -1)), rank(g.slice(1)));
  assert.ok(Math.abs(rho) < 4 / Math.sqrt(N), `Rangkorrelation ${rho}`);
  const chi = r.wd.reduce((a, o) => a + (o - N / 7) ** 2 / (N / 7), 0);
  assert.ok(chi < 22.46, `Wochentage χ² = ${chi.toFixed(1)}`);
  // Gewicht skaliert das Mittel; Rate je Etappe im Mittel 4/(4 + b)
  const half = run(`(() => { let s = 0; for (let i = 0; i < 3000; i++) s += postP('es', addDays('2026-01-01', i), 0.5); return s / 3000; })()`);
  assert.ok(Math.abs(half - 4 / (4 + (22.5 - 4) * 3)) < 0.006, `Rate bei w = 0,5: ${half}`);
  assert.deepEqual(run('[1, 2, 3, 4, 5, 50].map(n => postHazard(n, 0.2))'), [0, 0, 0, 0.2, 0.2, 0.2]);
});

test('Beginn: nicht vor dem dritten Tagwerk, dann 0,1 je Tagwerk, im Mittel nach 12', () => {
  // Unabhängige Ströme (je Lauf ein eigener Schlüssel statt der Sprache), damit sich die Läufe nicht überlappen
  const starts = run(`(() => { const out = []; for (let s = 0; s < 6000; s++) { let n = 0; for (let i = 0; ; i++) { const t = addDays('2026-01-01', i); n++; if (n >= POST_START_MIN && postRand('x' + s, 's|' + t) < POST_START_P) { out.push(n); break; } } } return out; })()`);
  const mean = starts.reduce((a, b) => a + b, 0) / starts.length;
  assert.equal(Math.min(...starts), 3);
  assert.ok(Math.abs(mean - 12) < 0.5, `Mittel ${mean}`);
  const at3 = starts.filter(x => x === 3).length / starts.length;
  assert.ok(Math.abs(at3 - 0.1) < 0.025, `P(Beginn beim dritten) ${at3}`);
  // Über postAfterDaily: erste Karte ist der Anfang der Geschichte, der Zähler beginnt neu
  const r = run(`(() => { DB = freshDB(); let first = null, d = null; for (let i = 0; i < 400 && !first; i++) { d = addDays('2026-11-29', i); first = postAfterDaily('sv', d); } return { first, s:DB.post.sv, d }; })()`);
  assert.equal(r.first, 'sv-goteborg');
  assert.equal(r.s.v, 2);
  assert.equal(r.s.n, 0);
  assert.deepEqual(r.s.got, [{ id:'sv-goteborg', d:r.d }]);
});

test('Ein Tag zählt einmal; höchstens eine Karte am Tag; nach der letzten geschriebenen Karte wartet die Geschichte', () => {
  const r = run(`(() => {
    DB = freshDB(); DB.post = { sv:{ v:2, n:0, got:[] } };
    postAfterDaily('sv', '2027-03-01'); postAfterDaily('sv', '2027-03-01');
    const once = DB.post.sv.n;
    DB.post.sv = { v:2, n:500, got:POST.sv.story.map((c, i) => ({ id:c.id, d:addDays('2026-01-01', i) })) };
    const ids = []; for (let i = 0; i < 400; i++) { const id = postAfterDaily('sv', addDays('2027-01-02', i)); if (id) ids.push(id); }
    return { once, ids, n:DB.post.sv.n };
  })()`);
  assert.equal(r.once, 1);
  assert.ok(r.ids.every(id => id.startsWith('sv-f-')), 'nur Festkarten: ' + r.ids.join(', '));
  assert.ok(r.n > 500, 'der Zähler läuft weiter');
});

test('Festkarten: am Tag, nur während die Geschichte läuft, mit Wahrscheinlichkeit 0,4, je einmal; der Abstand bleibt', () => {
  const r = run(`(() => {
    const on = (w, t) => postFestOn({ when:w }, t);
    return {
      lucia:[on('12-13', '2027-12-13'), on('12-13', '2027-12-14')],
      // Mittsommerabend: Freitag zwischen 19. und 25. Juni (2027: 25. Juni, 2026: 19. Juni)
      mids:[on('midsommar', '2027-06-25'), on('midsommar', '2027-06-18'), on('midsommar', '2026-06-19'), on('midsommar', '2026-06-26')],
      // Ostern 2027 am 28. März: Aschermittwoch 10. Februar, Gründonnerstag 25. März
      ostern:[on('E-46', '2027-02-10'), on('E-46', '2027-02-11'), on('E-3', '2027-03-25'), on('E-3', '2027-03-28')],
      share:(() => { let k = 0; for (let y = 2027; y < 2827; y++) if (postRand('sv', 'f|' + y + '-12-13') < POST_FEST_P) k++; return k / 800; })(),
      before:(() => { DB = freshDB(); return postAfterDaily('sv', '2027-12-13'); })()
    };
  })()`);
  assert.deepEqual(r.lucia, [true, false]);
  assert.deepEqual(r.mids, [true, false, true, false]);
  assert.deepEqual(r.ostern, [true, false, true, false]);
  assert.ok(Math.abs(r.share - 0.4) < 0.06, `Anteil ${r.share}`);
  assert.equal(r.before, null, 'vor dem Beginn keine Festkarte');
  // Ein Jahr, in dem die Lucia-Karte kommt: Sie trägt den Ort der letzten Karte, der Zähler läuft weiter, im Jahr darauf nicht noch einmal
  const y = run(`(() => { for (let y = 2027; ; y++) if (postRand('sv', 'f|' + y + '-12-13') < POST_FEST_P) return y; })()`);
  const f = run(`(() => {
    DB = freshDB(); DB.post = { sv:{ v:2, n:7, got:[{ id:'sv-goteborg', d:'${y}-01-01' }, { id:'sv-arvika', d:'${y}-02-01' }] } };
    const id = postAfterDaily('sv', '${y}-12-13'), s = JSON.parse(JSON.stringify(DB.post.sv));
    DB.post.sv.t = null; const again = postAfterDaily('sv', '${y + 1}-12-13');
    return { id, s, again };
  })()`);
  assert.equal(f.id, 'sv-f-lucia');
  assert.equal(f.s.n, 8);
  assert.deepEqual(f.s.got[2], { id:'sv-f-lucia', d:`${y}-12-13`, at:'Arvika' });
  assert.notEqual(f.again, 'sv-f-lucia');
});

test('Alte Stände aus 24.114 werden zurückgesetzt', () => {
  const r = run(`(() => { DB = freshDB(); DB.post = { sv:{ n:5, t:'2026-11-29', got:[{ id:'sv-stockholm', d:'2026-11-29' }] } };
    const before = postGot('sv').length; postAfterDaily('sv', '2026-12-01'); return { before, s:DB.post.sv }; })()`);
  assert.equal(r.before, 0);
  assert.equal(r.s.v, 2);
  assert.equal(r.s.n, 1);
  assert.deepEqual(r.s.got, []);
});

test('Drei Jahre tägliches Tagwerk: Geschichte in Reihenfolge, Festkarten nur an ihrem Tag', () => {
  const r = run(`(() => { DB = freshDB(); const got = { sv:[], es:[] };
    for (let i = 0; i < 3 * 365; i++) { const t = addDays('2026-11-29', i); for (const l of ['sv', 'es']) { const id = postAfterDaily(l, t); if (id) got[l].push([id, t]); } }
    return got; })()`);
  for (const l of ['sv', 'es']) {
    const story = r[l].filter(([id]) => POST[l].story.some(c => c.id === id)).map(([id]) => id);
    assert.deepEqual(story, Array.from(POST[l].story.slice(0, story.length), c => c.id), `${l}: Reihenfolge`);
    assert.ok(story.length >= 5, `${l}: ${story.length} Karten der Geschichte`);
    for (const [id, t] of r[l].filter(([id]) => id.includes('-f-'))) assert.ok(run(`postFestOn(postCard('${l}', '${id}'), '${t}')`), `${id} am ${t}`);
  }
});

test('Daten: Felder, Längen jeder Zusammensetzung, Jahreszeiten lückenlos, Satz im festen Teil, Bildpfad', () => {
  const STAMP_ART = app.get('STAMP_ART'), GEO = app.get('GEO'), ids = new Set();
  const months = keys => { const m = []; for (const k of keys) { const [a, b] = k.split('-').map(Number); for (let i = a; ; i = i % 12 + 1) { m.push(i); if (i === b) break; } } return m.sort((x, y) => x - y); };
  for (const lang of ['sv', 'es']) {
    const P = POST[lang];
    assert.ok(P.from && P.sign && P.to, lang);
    const ws = P.story.slice(1).map(c => c.w);
    assert.equal(P.story[0].w, undefined, 'die erste Karte ist der Beginn');
    ws.forEach(w => assert.ok(w >= 0.3 && w <= 3, `${lang}: Gewicht ${w}`));
    const mw = ws.reduce((a, b) => a + b, 0) / ws.length;
    assert.ok(mw > 0.7 && mw < 1.3, `${lang}: mittleres Gewicht ${mw}`);
    for (const c of allCards(lang)) {
      assert.ok(!ids.has(c.id), c.id); ids.add(c.id);
      assert.ok(c.id.startsWith(lang + '-'), c.id);
      for (const t of variants(c, 's', 'text')) { const n = words(t); assert.ok(n >= 50 && n <= 70, `${c.id}: ${n} Wörter`); assert.ok(!t.includes('{}'), c.id); }
      assert.equal(c.text.split('{}').length - 1, c.s ? 1 : 0, `${c.id}: Stelle im Text`);
      assert.equal(c.de, undefined, `${c.id}: keine Übersetzung der Karte, jedes Wort lässt sich antippen`);
      if (c.s) {
        assert.deepEqual(months(Object.keys(c.s)), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], `${c.id}: Jahreszeiten`);
      }
      assert.ok(c.text.replace('{}', '').toLowerCase().includes(c.ex[0].toLowerCase().replace(/[.!?]$/, '')), `${c.id}: Satz zum Mitnehmen im festen Teil`);
      assert.ok(c.ex[1], c.id);
      assert.ok(STAMP_ART[c.stamp], `${c.id}: Briefmarke ${c.stamp}`);
      assert.ok(c.place, c.id);
      for (const img of c.imgs ? Object.values(c.imgs) : [c.img]) {
        const md5 = crypto.createHash('md5').update(img.f.normalize('NFC').replace(/ /g, '_'), 'utf8').digest('hex');
        assert.equal(img.h, md5.slice(0, 2), `${c.id}: ${img.f}`);
        assert.ok(img.by || img.t, c.id);
      }
    }
    for (const c of P.story) { assert.ok(GEO[c.m] && GEO[c.m].pts[c.pt], `${c.id}: Ort ${c.pt}`); assert.ok(['l', 'r', 't'].includes(c.lab), c.id); }
    for (const c of P.fests) assert.match(c.when, /^(\d\d-\d\d|E-\d+|midsommar)$/, c.id);
  }
  assert.equal(run(`postImg(POST.es.story[0].img, 960)`), 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Meifr%C3%A9n_-_El_puerto_de_barcelona.jpg/960px-Meifr%C3%A9n_-_El_puerto_de_barcelona.jpg');
  assert.equal(run(`postCredit(POST.sv.story[7].img)`), 'Ferdinand Boberg · Gammelstad · Nordiska museet');
});

test('Jahreszeit nach dem Monat der Ankunft: Text und Vorlesen passen zusammen', () => {
  const r = run(`(() => { DB = freshDB(); S.postSide = {};
    const c = postCard('sv', 'sv-arvika'), at = d => postcardHtml('sv', c, { id:c.id, d }, false), ctl = d => postCtlHtml('sv', c, { id:c.id, d });
    const plain = h => h.replace(/<[^>]+>/g, '');
    return { jan:plain(at('2027-01-20')), jul:plain(at('2027-07-20')), dec:plain(at('2027-12-01')), deJul:ctl('2027-07-20'), map:postSeason({ '12-02':'w', '03-05':'f', '06-08':'s', '09-11':'h' }, '2027-02-28') };
  })()`);
  assert.match(r.jan, /ligger under snö/);
  assert.match(r.dec, /ligger under snö/);
  assert.match(r.jul, /med gräs mellan brädorna/);
  assert.doesNotMatch(r.jul, /\{\}/);
  assert.doesNotMatch(r.deJul, /postde|Auf Deutsch/);
  assert.match(r.deJul, /data-a="postsay"[^>]*data-text="[^"]*med gräs mellan brädorna[^"]*Kram, Elin\./);
  assert.equal(r.map, 'w');
});

test('Karte: Rückseite mit Text, Marke, Stempel, Unterschrift; Festkarte mit dem Ort der letzten Karte im Stempel', () => {
  const r = run(`(() => { DB = freshDB(); S.postSide = {};
    const a = postcardHtml('sv', postCard('sv', 'sv-goteborg'), { id:'sv-goteborg', d:'2026-12-03' }, true);
    const f = postcardHtml('es', postCard('es', 'es-f-reyes'), { id:'es-f-reyes', d:'2027-01-06', at:'Peñíscola' }, false);
    S.postSide = { 'sv-goteborg':'front' }; const b = postcardHtml('sv', postCard('sv', 'sv-goteborg'), { id:'sv-goteborg', d:'2026-12-03' }, false); S.postSide = {};
    return { a, f, b, small:postmarkSvg('San Sebastián', '2027-01-12') };
  })()`);
  assert.match(r.a, /class="pcard arrive"/);
  assert.match(r.a, /<div class="pb" aria-hidden="false">/);
  assert.match(r.a, />GÖTEBORG<\/textPath>/);
  assert.match(r.a, />3\.12\.26<\/textPath>/);
  assert.match(r.a, /<p class="psign" lang="sv">Hälsningar, Elin<\/p>/);
  assert.match(r.a, /data-w="skridskor"/);
  assert.match(r.a, /<p class="pcred">Vilhelm Hammershøi · Ida læser et brev<\/p>/);
  assert.match(r.f, />PEÑÍSCOLA<\/textPath>/);
  assert.match(r.f, /<p class="psign" lang="es">Un saludo, Marta<\/p>/);
  assert.match(r.b, /class="pcard flipped"/);
  // Vorn tippt man aufs Bild, um zurückzudrehen
  assert.match(r.b, /<div class="pf" aria-hidden="false" data-a="postflip" data-id="sv-goteborg">/);
  assert.match(r.small, /<text font-size="5">/);
});

test('Rundenende und Üben: Karte nur, wenn Post kam; Album mit Festkarte, neueste zuerst; Reise ohne Festkarten', () => {
  const r = run(`(() => {
    DB = freshDB(); S.postSide = {}; S.lang = 'es';
    const before = viewExtra().includes('data-r="post"');
    DB.post = { es:{ v:2, n:0, got:[{ id:'es-barcelona', d:'2026-12-01' }, { id:'es-tarragona', d:'2027-01-02' }, { id:'es-f-reyes', d:'2027-01-06', at:'Tarragona' }, { id:'es-peniscola', d:'2027-02-20' }] } };
    const done = postDoneHtml({ lang:'es', post:'es-peniscola', stamped:true }), none = postDoneHtml({ lang:'es', post:null });
    const row = viewExtra(); S.postTab = 'cards'; const cards = viewPost('extra'); S.postTab = 'map'; const map = viewPost('extra'); S.postTab = 'cards';
    return { before, done, none, row, cards, map };
  })()`);
  assert.equal(r.before, false);
  assert.match(r.done, /<h2 class="grp">Post von Marta<\/h2>/);
  assert.match(r.done, /data-a="postadd" data-id="es-peniscola"/);
  assert.match(r.done, /nos tiene amarrados en el puerto/);
  assert.equal(r.none, '');
  assert.match(r.row, /Postkarten<\/span><span class="rd">4 Karten von Marta<\/span>/);
  const order = [...r.cards.matchAll(/data-a="postopen" data-id="([\w-]+)"/g)].map(m => m[1]);
  assert.deepEqual(order, ['es-peniscola', 'es-f-reyes', 'es-tarragona', 'es-barcelona']);
  assert.match(r.cards, /aria-label="Reyes, 6\. Januar 2027"/);
  // Über zwei Jahre: je Jahr eine Seite, neueste zuerst
  assert.deepEqual([...r.cards.matchAll(/<h2 class="grp">(\d{4})<\/h2>/g)].map(m => m[1]), ['2027', '2026']);
  assert.equal((r.map.match(/class="proute"/g) || []).length, 2);
  assert.match(r.map, /aria-label="Reise: Barcelona, Tarragona, Peñíscola"/);
  assert.match(r.map, /class="mpt pcur"/);
});

test('Heute: am Tag der Ankunft der Weg zurück zur Karte, sonst nichts', () => {
  const r = run(`(() => { DB = freshDB(); S.lang = 'sv';
    DB.post = { sv:{ v:2, n:0, got:[{ id:'sv-goteborg', d:addDays(today(), -40) }, { id:'sv-arvika', d:today() }] } };
    const on = postHomeHtml('sv'); DB.post.sv.got[1].d = addDays(today(), -1); const off = postHomeHtml('sv');
    return { on, off }; })()`);
  assert.match(r.on, /data-a="postopen" data-id="sv-arvika"/);
  assert.match(r.on, /<span class="rt">Post von Elin<\/span><span class="rd">Arvika<\/span>/);
  assert.equal(r.off, '');
});
