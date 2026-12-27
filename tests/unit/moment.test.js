// Zum Moment (seit 26.12.30): Land & Leute nach Uhrzeit, Datum, Sonne und Mond, Himmelsblatt, zwölf Trauben an Silvester.
// Feste Daten sind hier unbedenklich: Alle Prüfungen bekommen ihren Zeitpunkt und fangen mit leerem Lernstand an.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const moment = (lang, when, kw = {}) => run(`(() => { DB = freshDB(); DB.used.kw = ${JSON.stringify(kw)}; const m = kulturMoment('${lang}', new Date(${when})); return m && { id:m.e.id, why:m.why }; })()`);
// Uhr der App stellen, danach zurück
const at = (when, code) => run(`(() => { const RD = Date, T = +new RD(${when}); Date = class extends RD { constructor(...a){ if (a.length) super(...a); else super(T); } static now(){ return T; } }; try { ${code} } finally { Date = RD; } })()`);

test('Regeln und Bilder gehören zu Karten, die es gibt; jedes Bild hat eine Beschreibung; der Grund bleibt kurz', () => {
  const r = run(`(() => { const ids = [...KULTUR.sv, ...KULTUR.es].map(e => e.id), why = new Set();
    for (let d = 0; d < 366; d += 1) for (const h of [2, 7, 9.2, 11, 13.5, 15, 16.5, 18, 21, 23]) for (const l of ['sv', 'es']) { const c = momentNow(l, new Date(2027, 0, 1 + d, Math.floor(h), h % 1 * 60)); KULTUR[l].forEach(e => { const w = KULTUR_WANN[e.id] && KULTUR_WANN[e.id][1](c); if (w) why.add(w + '|' + e.id); }); }
    return { fremd:Object.keys(KULTUR_WANN).concat(Object.keys(BILDER)).filter(id => !ids.includes(id)), ohne:Object.keys(BILDER).filter(id => !BILD_DESC[id] || !KULTUR_WANN[id]), n:[Object.keys(BILDER).filter(id => KULTUR.sv.some(e => e.id === id)).length, Object.keys(BILDER).filter(id => KULTUR.es.some(e => e.id === id)).length],
      why:[...why], nie:Object.keys(KULTUR_WANN).filter(id => ![...why].some(w => w.endsWith('|' + id))) }; })()`);
  assert.deepEqual(r.fremd, []); assert.deepEqual(r.ohne, []); assert.deepEqual(r.n, [6, 6]);
  assert.deepEqual(r.nie, [], 'jede Regel trifft übers Jahr zu');
  r.why.forEach(w => assert.ok(w.split('|')[0].length <= 34 && !/[.!]$/.test(w.split('|')[0]), w));
});

// Alles, was die Szenen auf der Leinwand tun, wird hier nur mitgezählt; so fallen Tippfehler in jeder Ebene auf, ohne Browser
test('Bilder: jede Ebene zeichnet mit den Druckfarben beider Fassungen, ohne kaputte Zahlen, und lässt die Leinwand zurück, wie sie war', () => {
  const r = run(`(() => { const log = { n:0, bad:[], leer:[] }; globalThis.Path2D = class { constructor(d){ if (/NaN|undefined|Infinity/.test(String(d))) log.bad.push(String(d).slice(0, 60)); } };
    const ctx = () => { let tief = 0; const prop = {}; return new Proxy({}, { get:(t, k) => k === 'tief' ? tief : k in prop ? prop[k] : (...a) => { log.n++; if (k === 'save') tief++; if (k === 'restore') tief--; if (a.some(v => typeof v === 'number' && !Number.isFinite(v))) log.bad.push(String(k)); }, set:(t, k, v) => { prop[k] = v; if (v === undefined || /undefined|NaN/.test(String(v))) log.bad.push(String(k)); return true; } }); };
    for (const id of Object.keys(BILDER)) for (const art of ['light', 'dark']) { const C = Object.assign({ art, serif:'serif' }, BILD_INK[art]), B = BILDER[id];
      for (const [k, arg] of [['hinten', 0], ['hinten', 7.3], ['grund', undefined], ['grund', { lit:0.7, a:200 }], ['vorn', 0], ['vorn', 5.95], ['davor', undefined]]) { if (!B[k]) continue; const x = ctx(), vor = log.n; B[k](bildStift(x), C, arg); if (x.tief) log.bad.push(id + ' ' + k + ' save ohne restore'); if (k === 'grund' && log.n - vor < 200) log.leer.push(id); } }
    return { bad:log.bad, leer:log.leer, inks:[Object.keys(BILD_INK.light).sort().join(), Object.keys(BILD_INK.dark).sort().join()], grund:Object.keys(BILDER).every(id => BILDER[id].grund) }; })()`);
  assert.deepEqual(r.bad, []); assert.deepEqual(r.leer, []); assert.equal(r.inks[0], r.inks[1]); assert.ok(r.grund);
  // Papier ist die Karte: dieselben Farben wie --surface
  const css = require('node:fs').readFileSync(require('node:path').join(__dirname, '../../src/style.css'), 'utf8'), surf = [...css.matchAll(/--surface:(#[0-9A-F]{6})/gi)].map(m => m[1].toUpperCase());
  assert.equal(run('BILD_INK.light.papier').toUpperCase(), surf[0]); assert.equal(run('BILD_INK.dark.papier').toUpperCase(), surf[1]);
});

test('Vorlagen: Pfade sauber und im Bild, Lichtnetz vollständig, jede gehört zu einem Bild und wird gebraucht', () => {
  const V = app.get('BILD_VORLAGE'), code = require('node:fs').readFileSync(require('node:path').join(__dirname, '../../src/data/bilder.js'), 'utf8');
  for (const [id, v] of Object.entries(V)) {
    assert.ok(app.get('BILDER')[id], id); const druck = !!v.f.zug;
    if (druck) assert.ok(code.includes(`bDruck(p, C, BILD_VORLAGE.${id})`), id);
    for (const [k, d] of Object.entries(v.f)) { assert.match(d, /^(M\d+ \d+l[-\d ]+z)+$/, `${id} ${k}`); assert.ok(druck ? k === 'zug' || app.get('BILD_INK').light[k] && v.t[k] : code.includes('F.' + k), `${id}: ${k} wird nicht gezeichnet`); for (const [, x, y] of d.matchAll(/M(\d+) (\d+)l/g)) assert.ok(x <= 1280 && y <= 640, `${id} ${k}`); }
    // Ganzes erzeugtes Bild (bDruck): je Farbe erst die Farben der Punkte, dann ein Zeichen je Platz im Raster
    if (druck) for (const [k, s] of Object.entries(v.t)) { const T = s.split(' '), z = T.pop(); let n = 0, max = 0; for (const [, a, b] of z.matchAll(/([0-9A-Z])([a-z]*)/g)) { n += b ? [...b].reduce((q, c) => q * 26 + c.charCodeAt(0) - 97, 0) : 1; max = Math.max(max, parseInt(a, 36)); } assert.equal(n, 190 * 109, `${id} ${k}`); assert.ok(max <= T.length * 7 && v.f[k] && T.every(c => app.get('BILD_INK').light[c]), `${id} ${k}`); }
    else for (const [k, s] of Object.entries(v.t)) { let n = 0; for (const [, , z] of s.matchAll(/(\d)([a-z]*)/g)) n += z ? [...z].reduce((a, c) => a * 26 + c.charCodeAt(0) - 97, 0) : 1; const kasten = { 'friolero fein':[206, 42, 82, 90, 1], 'friolero paar':[8, 46, 140, 84, 1], 'sobremesa fein':[42, 58, 150, 92, 1], 'sobremesa kellner':[228, 34, 44, 100, 1] }[`${id} ${k}`] || []; assert.equal(n, kasten.length ? kasten[2] * kasten[3] : 12800, `${id} ${k}`); const f = app.get('bNetz')(s, ...kasten), w = [f(40, 90), f(200, 130), f(0, 0), f(320, 160)]; assert.ok(w.every(x => x >= 0 && x <= 1), `${id} ${k}: ${w}`); }
  }
});

test('Passt zum Augenblick: Merienda am Nachmittag, Mond über Stockholm bei Vollmond, sonst nicht', () => {
  assert.deepEqual(moment('es', '2027, 3, 13, 17, 30'), { id:'merendar', why:'Zeit für die Merienda' });
  assert.equal(moment('es', '2027, 3, 13, 11, 0'), null);
  // Vollmond am 24.12.2026, Neumond am 7.1.2027
  const late = "new Date(Date.UTC(2026, 11, 23, 21))", dark = "new Date(Date.UTC(2027, 0, 7, 21))";
  assert.equal(moment('sv', late).id, 'mangata');
  assert.notEqual((moment('sv', dark) || {}).id, 'mangata');
});

test('Dieselbe Karte als Moment erst nach sechs Wochen wieder; was heute schon kam, bleibt stehen', () => {
  const w = '2027, 3, 13, 17, 30';
  assert.notEqual((moment('es', w, { merendar:'2027-03-10' }) || {}).id, 'merendar');
  assert.equal(moment('es', w, { merendar:'2027-03-01' }).id, 'merendar');
  // Am selben Abend, die Zeit ist vorbei: dieselbe Karte, ohne Grund
  assert.deepEqual(moment('es', '2027, 3, 13, 23, 0', { merendar:'2027-04-13' }), { id:'merendar', why:'' });
});

test('Ein Jahr lang jeden Abend: jede Karte kommt dran, nie dieselbe an zwei Tagen hintereinander', () => {
  for (const lang of ['sv', 'es']) for (const h of [8, 15, 19, 21]) {
    const r = run(`(() => { DB = freshDB(); const kw = DB.used.kw = {}, seen = new Set(); let last = '', twice = [], hits = 0;
      for (let i = 0; i < 400; i++) { const now = new Date(2027, 0, 1 + i, ${h}, 10), t = fmt(now), f = fundstueck('${lang}', t, now); if (f.kind !== 'kultur') continue;
        if (f.hit) { kw[f.e.id] = t; hits++; } if (f.e.id === last.split('|')[0] && dayDiff(t, last.split('|')[1]) < 2) twice.push(t + ' ' + f.e.id); last = f.e.id + '|' + t; seen.add(f.e.id); }
      return { nie:KULTUR.${lang}.filter(e => !seen.has(e.id)).map(e => e.id), twice, hits, n:Object.keys(kw).length }; })()`);
    assert.deepEqual(r.nie, [], `${lang} um ${h} Uhr`); assert.deepEqual(r.twice, [], `${lang} um ${h} Uhr`);
    assert.ok(r.hits >= 12, `${lang} um ${h} Uhr nur ${r.hits} passende`); assert.ok(r.n <= 34, 'höchstens eine Zeile je Karte');
  }
});

// Vergleichswerte aus dem Kalender: Stockholm und Madrid zur Sonnenwende
test('Auf- und Untergang auf wenige Minuten, Tageslänge und Mondphase', () => {
  const near = (got, want) => { const m = s => { const [h, x] = s.split(/[.:]/).map(Number); return h * 60 + x; }; assert.ok(Math.abs(m(got) - m(want)) <= 4, `${got} statt ${want}`); };
  const day = (ds, lang) => run(`(() => { const s = sunDay('${ds}', '${lang}'); return { up:skyClock(s.up, '${lang}'), down:skyClock(s.down, '${lang}'), min:s.min }; })()`);
  let s = day('2026-12-21', 'sv'); near(s.up, '8.43'); near(s.down, '14.48');
  s = day('2027-06-21', 'sv'); near(s.up, '3.31'); near(s.down, '22.08');
  s = day('2027-06-21', 'es'); near(s.up, '6:45'); near(s.down, '21:48'); assert.ok(Math.abs(s.min - 903) <= 4);
  const ph = d => run(`moonPhase(Date.UTC(${d})).k`);
  assert.equal(ph('2026, 11, 24, 1'), 2); assert.equal(ph('2026, 11, 30, 20'), 3); assert.equal(ph('2027, 0, 7, 20'), 0); assert.equal(ph('2027, 0, 14, 20'), 1);
  // Der Mond geht erst auf, dann unter
  for (let d = 0; d < 30; d++) { const m = run(`moonSpan(Date.UTC(2027, 0, ${1 + d}, 18), 'sv')`); assert.ok(m.up && m.down && m.up < m.down, String(d)); }
});

test('Himmelsblatt: Angaben in der Sprache, jedes Wort nachschlagbar, keine Sätze', () => {
  for (const lang of ['sv', 'es']) {
    const h = run(`(() => { DB = freshDB(); return skySheetHtml({ type:'himmel', lang:'${lang}' }); })()`);
    const words = [...h.matchAll(/data-w="([^"]+)"/g)].map(m => m[1]);
    assert.ok(words.length > 12); assert.deepEqual(words.filter(w => !run(`!!lookupWord('${lang}', ${JSON.stringify(w)})`)), []);
    assert.equal((h.match(/<tr>/g) || []).length, 7); assert.doesNotMatch(h, /class="pop-t"/); assert.doesNotMatch(h, /NaN|undefined/);
  }
});

test('Trauben: nur Silvester bis in die Nacht und nur auf Spanisch, sonst das Fundstück', () => {
  const find = (lang, when) => at(when, `DB = freshDB(); S.lang = '${lang}'; return findHtml('${lang}');`);
  assert.match(find('es', '2026, 11, 31, 18, 0'), /data-a="uvas"/); assert.match(find('es', '2027, 0, 1, 1, 0'), /data-a="uvas"/);
  assert.doesNotMatch(find('es', '2027, 0, 1, 5, 0'), /data-a="uvas"/); assert.doesNotMatch(find('es', '2026, 11, 30, 18, 0'), /data-a="uvas"/);
  assert.doesNotMatch(find('sv', '2026, 11, 31, 18, 0'), /data-a="uvas"/);
});

test('Trauben: zwölf Monate, zwölf verschiedene Wünsche, bekannte Wörter zuerst; danach gemerkt', () => {
  const r = at('2027, 0, 1, 0, 5', `DB = freshDB(); S.lang = 'es'; const w = uvaWords(uvasYear()).map(u => u[0]);
    S.pop = { type:'uvas', lang:'es', eat:[] }; for (const i of [3, 3, 0, 1, 2, 4, 5, 6, 7, 8, 9, 10]) uvaEat(i);
    const vor = { n:S.pop.eat.length, uvas:DB.used.uvas || 0 }; uvaEat(11); return { w, vor, nach:DB.used.uvas, html:uvasSheetHtml(S.pop), again:uvaWords(uvasYear()).map(u => u[0]) };`);
  assert.equal(new Set(r.w).size, 12); assert.deepEqual(r.w, r.again, 'dieselben Wünsche beim zweiten Öffnen');
  assert.deepEqual(r.vor, { n:11, uvas:0 }); assert.equal(r.nach, 2026, 'nach Mitternacht zählt noch das alte Jahr');
  assert.match(r.html, /¡<\/span>Feliz/); assert.match(r.html, /enero[\s\S]*diciembre/); assert.match(r.html, /data-a="textopen" data-id="uvas"/);
  assert.ok(run(`!!textById('es', 'uvas')`), 'Lesetext vorhanden');
  // Wörter aus geübten Sätzen stehen vorn
  const known = run(`(() => { DB = freshDB(); const it = BANK.es.find(i => /\\bplaya\\b/.test(i.target)); DB.st[it.id] = { s:20, d:5, ivl:10, last:today(), due:addDays(today(), 9), reps:3, ok:3, bad:0, alts:[] }; return uvaWords(2026).map(u => u[0]); })()`);
  assert.ok(known.includes('playa'));
  assert.deepEqual(run(`UVAS.flatMap(u => u[0].split(' ')).filter(w => !lookupWord('es', w))`), []);
});
