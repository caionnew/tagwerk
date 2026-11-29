// Postkarten (24.114.0): Rhythmus nach Tagwerken, Feste am Tag, Zeiträume, Daten, Karte, Album und Reisekarte.
const test = require('node:test'), assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { loadApp } = require('../helpers/load.js');
const app = loadApp({ voices:true });
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const POST = app.get('POST');
const words = s => s.split(/\s+/).filter(x => /\p{L}|\d/u.test(x)).length;

test('Rhythmus: Abstand 4 + beta-geometrisch (Beta(4, 27)), Mittel 13, Median 9, langer Rand ohne Obergrenze', () => {
  // Simulation über 400 000 Tage mit täglichem Tagwerk, mit denselben Funktionen wie in der App
  const r = run(`(() => {
    const gaps = [], wd = [0, 0, 0, 0, 0, 0, 0]; let n = 0, last = '2027-01-01', p = postP('sv', last);
    for (let i = 1; i <= 400000; i++) {
      const t = addDays('2027-01-01', i); n++;
      if (postRand('sv', t) < postHazard(n, p)) { gaps.push(n); wd[new Date(t + 'T12:00:00Z').getUTCDay()]++; n = 0; last = t; p = postP('sv', last); }
    }
    return { gaps, wd };
  })()`);
  const g = r.gaps, N = g.length, share = k => g.filter(x => x >= k).length / N;
  // Theorie: P(G ≥ 4 + k) = Π_{i<k} (27 + i) / (31 + i)
  const P = gg => { let s = 1; for (let i = 0; i < gg - 4; i++) s *= (27 + i) / (31 + i); return s; };
  const mean = g.reduce((x, y) => x + y, 0) / N, sorted = g.slice().sort((x, y) => x - y);
  assert.ok(Math.abs(mean - 13) < 0.4, `Mittel ${mean}`);                       // Standardfehler etwa 0,08
  assert.equal(sorted[Math.floor(N / 2)], 9);
  assert.equal(sorted[0], 4);
  assert.ok(sorted[N - 1] > 120, 'sehr lange Stille bleibt möglich');
  for (const k of [6, 21, 30, 45, 60]) {
    const se = Math.sqrt(P(k) * (1 - P(k)) / N);
    assert.ok(Math.abs(share(k) - P(k)) < 4 * se + 0.002, `P(G ≥ ${k}): ${share(k).toFixed(4)} gegen ${P(k).toFixed(4)}`);
  }
  // Kein Muster: aufeinanderfolgende Abstände unabhängig (Rangkorrelation), Ankunft gleich verteilt über die Wochentage
  const rank = a => { const o = a.map((v, i) => [v, i]).sort((x, y) => x[0] - y[0]), rk = new Array(a.length); for (let i = 0; i < o.length;) { let j = i; while (j < o.length && o[j][0] === o[i][0]) j++; for (let k = i; k < j; k++) rk[o[k][1]] = (i + j - 1) / 2; i = j; } return rk; };
  const x = rank(g.slice(0, -1)), y = rank(g.slice(1)), mx = x.reduce((u, v) => u + v, 0) / x.length, my = y.reduce((u, v) => u + v, 0) / y.length;
  let sxy = 0, sxx = 0, syy = 0; for (let i = 0; i < x.length; i++) { sxy += (x[i] - mx) * (y[i] - my); sxx += (x[i] - mx) ** 2; syy += (y[i] - my) ** 2; }
  const rho = sxy / Math.sqrt(sxx * syy);
  assert.ok(Math.abs(rho) < 4 / Math.sqrt(N), `Rangkorrelation ${rho}`);
  const chi = r.wd.reduce((u, o) => u + (o - N / 7) ** 2 / (N / 7), 0);
  assert.ok(chi < 22.46, `Wochentage χ² = ${chi.toFixed(1)} (6 Freiheitsgrade, 99,9 %)`);
  assert.deepEqual(run('[1, 2, 3, 4, 5, 13, 50].map(n => postHazard(n, 0.2))'), [0, 0, 0, 0.2, 0.2, 0.2, 0.2]);
  // Rate je Abstand: im Mittel 4/31, je Sprache unabhängig
  const ps = run(`(() => { const a = []; for (let i = 0; i < 4000; i++) a.push([postP('sv', addDays('2026-01-01', i)), postP('es', addDays('2026-01-01', i))]); return a; })()`);
  const m = ps.reduce((u, v) => u + v[0], 0) / ps.length;
  assert.ok(Math.abs(m - 4 / 31) < 0.004, `mittlere Rate ${m}`);
  assert.ok(ps.filter(v => v[0] === v[1]).length < 5);
  // Der Tageszufall gleichverteilt
  const u = run(`(() => { const b = [0, 0, 0, 0]; for (let i = 0; i < 40000; i++) b[Math.floor(postRand('es', addDays('2026-01-01', i)) * 4)]++; return b; })()`);
  u.forEach(k => assert.ok(Math.abs(k - 10000) < 400, JSON.stringify(u)));
});

test('Erste Karte mit dem ersten Tagwerk; danach mindestens drei Tagwerke ohne Post; höchstens eine Karte am Tag', () => {
  const r = run(`(() => {
    DB = freshDB();
    const first = postAfterDaily('sv', '2026-11-29'), again = postAfterDaily('sv', '2026-11-29');
    const next = [1, 2, 3].map(i => postAfterDaily('sv', addDays('2026-11-29', i)));
    return { first, again, next, s:DB.post.sv };
  })()`);
  assert.equal(r.first, 'sv-stockholm');
  assert.equal(r.again, null);
  assert.deepEqual(r.next, [null, null, null]);
  assert.equal(r.s.n, 3);
  assert.deepEqual(r.s.got, [{ id:'sv-stockholm', d:'2026-11-29' }]);
  // Ein zweites Tagwerk am selben Tag zählt nicht noch einmal
  assert.equal(run(`(() => { postAfterDaily('sv', '2026-12-02'); return DB.post.sv.n; })()`), 3);
});

test('Pausen zählen nicht: Nach drei Wochen ohne Tagwerk ist die Karte nicht sicher, gezählt wird ab der letzten', () => {
  const r = run(`(() => {
    DB = freshDB(); postAfterDaily('es', '2026-11-29');
    // 21 Tage Pause, dann ein Tagwerk: das erste seit der Karte, also keine Post
    return { after:postAfterDaily('es', '2026-12-20'), n:DB.post.es.n };
  })()`);
  assert.equal(r.after, null);
  assert.equal(r.n, 1);
});

test('Feste kommen an ihrem Tag, auch kurz nach einer Karte; verpasst, im selben Winter nicht mehr', () => {
  const r = run(`(() => {
    DB = freshDB(); postAfterDaily('sv', '2026-12-11');
    const lucia = postAfterDaily('sv', '2026-12-13');
    DB = freshDB(); postAfterDaily('es', '2026-11-29');
    const days = []; for (let i = 0; i < 40; i++) { const t = addDays('2026-12-01', i); if (t === '2026-12-31') continue; const id = postAfterDaily('es', t); if (id) days.push(id); }
    return { lucia, es:days };
  })()`);
  assert.equal(r.lucia, 'sv-lucia');
  assert.ok(!r.es.includes('es-nochevieja'), 'Silvester ohne Tagwerk: keine Silvesterkarte danach');
  assert.ok(r.es.includes('es-reyes'), 'Dreikönig am Tag');
});

test('Zeiträume: über den Jahreswechsel, um Ostern, sonst nicht', () => {
  const r = run(`(() => {
    const c = id => POST.sv.cards.concat(POST.es.cards).find(x => x.id === id);
    return {
      winter:[postInWin({ win:['12-14', '01-02'] }, '2026-12-31'), postInWin({ win:['12-14', '01-02'] }, '2027-01-02'), postInWin({ win:['12-14', '01-02'] }, '2027-01-03')],
      kiruna:[postInWin(c('sv-kiruna'), '2026-12-13'), postInWin(c('sv-kiruna'), '2026-12-14'), postInWin(c('sv-kiruna'), '2027-01-01')],
      // Ostern 2027 am 28. März: Karneval in Cádiz vom 4. bis 14. Februar
      cadiz:[postInWin(c('es-cadiz'), '2027-02-03'), postInWin(c('es-cadiz'), '2027-02-04'), postInWin(c('es-cadiz'), '2027-02-14'), postInWin(c('es-cadiz'), '2027-02-15')],
      fest:[postInWin(c('sv-julafton'), '2026-12-24'), postInWin(c('sv-julafton'), '2026-12-23')]
    };
  })()`);
  assert.deepEqual(r.winter, [true, true, false]);
  assert.deepEqual(r.kiruna, [false, true, false]);
  assert.deepEqual(r.cadiz, [false, true, true, false]);
  assert.deepEqual(r.fest, [true, false]);
});

test('Ein Winter mit täglichem Tagwerk: Karten in der Reihenfolge der Reise, jede im eigenen Zeitraum', () => {
  const r = run(`(() => { DB = freshDB(); const got = { sv:[], es:[] };
    for (let i = 0; i < 120; i++) { const t = addDays('2026-11-29', i); for (const l of ['sv', 'es']) { const id = postAfterDaily(l, t); if (id) got[l].push([id, t]); } }
    return got; })()`);
  for (const l of ['sv', 'es']) {
    const order = POST[l].cards.map(c => c.id), idx = r[l].map(([id]) => order.indexOf(id));
    assert.ok(r[l].length >= 6, `${l}: ${r[l].length} Karten`);
    for (const [id, t] of r[l]) assert.ok(run(`postInWin(postCard('${l}', '${id}'), '${t}')`), `${id} am ${t}`);
    assert.deepEqual(idx.filter(i => !POST[l].cards[i].fest), idx.filter(i => !POST[l].cards[i].fest).slice().sort((a, b) => a - b), `${l}: Reihenfolge`);
  }
});

test('Daten: Felder, Längen, Satz im Text, Briefmarke, Ort auf der Karte, Bildpfad', () => {
  const STAMP_ART = app.get('STAMP_ART'), GEO = app.get('GEO');
  const ids = new Set();
  for (const lang of ['sv', 'es']) {
    const P = POST[lang];
    assert.ok(P.from && P.sign && P.to, lang);
    for (const c of P.cards) {
      assert.ok(!ids.has(c.id), c.id); ids.add(c.id);
      assert.ok(c.id.startsWith(lang + '-'), c.id);
      const n = words(c.text);
      assert.ok(n >= 50 && n <= 70, `${c.id}: ${n} Wörter`);
      assert.ok(words(c.de) >= 40, c.id);
      assert.ok(c.text.toLowerCase().includes(c.ex[0].toLowerCase().replace(/[.!?]$/, '')), `${c.id}: Satz zum Mitnehmen steht im Text`);
      assert.ok(c.ex[1], c.id);
      assert.ok(STAMP_ART[c.stamp], `${c.id}: Briefmarke ${c.stamp}`);
      assert.ok(GEO[c.m] && GEO[c.m].pts[c.pt], `${c.id}: Ort ${c.pt} auf ${c.m}`);
      assert.ok(['l', 'r', 't'].includes(c.lab), c.id);
      assert.equal([c.win, c.fest, c.easter].filter(Boolean).length, 1, `${c.id}: genau ein Zeitraum`);
      if (c.win) c.win.forEach(x => assert.match(x, /^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, c.id));
      if (c.fest) assert.match(c.fest, /^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, c.id);
      // Pfad auf upload.wikimedia.org: die ersten zwei Zeichen des MD5 des Dateinamens (Leerzeichen als _)
      const md5 = crypto.createHash('md5').update(c.img.f.normalize('NFC').replace(/ /g, '_'), 'utf8').digest('hex');
      assert.equal(c.img.h, md5.slice(0, 2), `${c.id}: ${c.img.f}`);
      assert.ok(c.img.by || c.img.t, c.id);
    }
  }
  assert.equal(run(`postImg(POST.es.cards[0].img, 960)`), 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/El_Greco_View_of_Toledo.jpg/960px-El_Greco_View_of_Toledo.jpg');
  assert.equal(run(`postImg(POST.sv.cards[9].img)`), 'https://upload.wikimedia.org/wikipedia/commons/f/f7/Girl_from_Mora_Skiing_).jpg');
  assert.equal(run(`postCredit(POST.sv.cards[0].img)`), 'Eugène Jansson · Riddarfjärden, Stockholm');
  assert.equal(run(`postCredit(POST.es.cards[5].img)`), 'Darío de Regoyos · Museo Reina Sofía');
});

test('Karte: Rückseite zuerst mit Text, Marke, Stempel und Bildangabe; umgedreht das Bild', () => {
  const html = run(`(() => { S.postSide = {}; return postcardHtml('sv', postCard('sv', 'sv-lucia'), '2026-12-13', true); })()`);
  assert.match(html, /class="pcard arrive"/);
  assert.match(html, /<div class="pb" aria-hidden="false">/);
  assert.match(html, /<div class="pf" aria-hidden="true">/);
  assert.match(html, />GÖTEBORG<\/textPath>/);
  assert.match(html, />13\.12\.26<\/textPath>/);
  assert.match(html, />SVERIGE<\/text>/);
  assert.match(html, /<p class="psign" lang="sv">Kram, Elin<\/p>/);
  assert.match(html, /<p class="pcred">Lucia på Göteborgs barnsjukhus · 1910<\/p>/);
  assert.match(html, /data-a="lookup" data-w="lussekatter"/);
  assert.match(html, /src="https:\/\/upload\.wikimedia\.org\/wikipedia\/commons\/thumb\/7\/7d\/Lucia_at_childrens_hospital_1910\.jpg\/960px-Lucia_at_childrens_hospital_1910\.jpg" data-full="https:\/\/upload\.wikimedia\.org\/wikipedia\/commons\/7\/7d\/Lucia_at_childrens_hospital_1910\.jpg"/);
  const flipped = run(`(() => { S.postSide = { 'sv-lucia':'front' }; const h = postcardHtml('sv', postCard('sv', 'sv-lucia'), '2026-12-13', false); S.postSide = {}; return h; })()`);
  assert.match(flipped, /class="pcard flipped"/);
  // Lange Ortsnamen passen in den Stempel: kleinere Schrift
  assert.match(run(`postmarkSvg('San Sebastián', '2027-01-12')`), /<text font-size="5">/);
  assert.match(run(`postmarkSvg('Toledo', '2026-12-01')`), /<text font-size="6.6">/);
});

test('Rundenende und Üben: Karte nur, wenn Post kam; Album erst ab der ersten Karte', () => {
  const r = run(`(() => {
    DB = freshDB(); S.postSide = {}; S.postDe = {};
    const before = viewExtra().includes('data-r="post"');
    const id = postAfterDaily('es', '2026-12-31');
    const done = postDoneHtml({ lang:'es', post:id, stamped:false }), none = postDoneHtml({ lang:'es', post:null });
    S.lang = 'es'; const row = viewExtra();
    return { before, id, done, none, row };
  })()`);
  assert.equal(r.before, false);
  assert.equal(r.id, 'es-nochevieja');
  assert.match(r.done, /<h2 class="grp">Post von Marta<\/h2>/);
  assert.match(r.done, /data-a="postflip"/);
  assert.match(r.done, /data-a="postadd" data-id="es-nochevieja"/);
  assert.match(r.done, /Dicen que trae suerte para todo el año\./);
  assert.equal(r.none, '');
  assert.match(r.row, /Postkarten<\/span><span class="rd">1 Karte von Marta<\/span>/);
});

test('Album: neueste zuerst; Reise verbindet die Orte in der Reihenfolge der Ankunft, der letzte hervorgehoben', () => {
  const r = run(`(() => {
    DB = freshDB(); S.lang = 'sv'; S.postTab = 'cards'; S.ref = 'post';
    DB.post = { sv:{ n:0, got:[{ id:'sv-stockholm', d:'2026-11-29' }, { id:'sv-lucia', d:'2026-12-13' }, { id:'sv-kiruna', d:'2026-12-20' }] } };
    const cards = viewPost('extra'); S.postTab = 'map'; const map = viewPost('extra'); S.postTab = 'cards';
    return { cards, map };
  })()`);
  const order = [...r.cards.matchAll(/data-a="postopen" data-id="([\w-]+)"/g)].map(m => m[1]);
  assert.deepEqual(order, ['sv-kiruna', 'sv-lucia', 'sv-stockholm']);
  assert.match(r.cards, /3 Karten von Elin\./);
  assert.match(r.cards, /aria-label="Kiruna, 20\. Dezember"/);
  assert.equal((r.map.match(/class="proute"/g) || []).length, 2);
  assert.match(r.map, /aria-label="Reise: Stockholm, Göteborg, Kiruna"/);
  assert.match(r.map, /class="mpt pcur"/);
  assert.match(r.map, /class="mctx"/, 'Schweden hervorgehoben');
});
