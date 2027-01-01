// Genau hinhören (seit 26.12.44): Satzpaare, die sich in einem Laut unterscheiden und etwas anderes heißen.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp(), talk = loadApp({ voices:true }), run = c => app.run(c);
const PAIRS = JSON.parse(run('JSON.stringify(PAIRS)')), KIND = JSON.parse(run('JSON.stringify(PAIR_KIND)'));
const words = s => s.toLowerCase().replace(/[.,!?¿¡]/g, '').split(' ');
const lev = (a, b) => { const d = Array.from({ length:a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };

test('Satzpaare: genug je Sprache, kein Satz doppelt, zwei verschiedene Bedeutungen, jede Art hat eine Zeile', () => {
  for (const lang of ['sv', 'es']) {
    const P = PAIRS[lang], all = P.flatMap(p => [p[1], p[3]]);
    assert.ok(P.length >= app.get('GEN_MEMORY') + 5, `${lang} ${P.length}`);
    assert.deepEqual(all.filter((t, i) => all.indexOf(t) !== i), [], lang);
    P.forEach(p => { assert.ok(p.length === 5 || p.length === 6, p[1]); assert.notEqual(p[2], p[4], p[1]); assert.ok(p[0] in KIND[lang], p[1]); p.slice(1, 5).forEach(t => assert.match(t, /^[¿¡A-ZÄÖÅÁÉ].*[.!?]$/, t)); });
    assert.deepEqual(Object.keys(KIND[lang]).filter(k => !P.some(p => p[0] === k)), [], `${lang}: ungenutzte Art`);
  }
});
test('Satzpaare: genau ein Unterschied, höchstens drei Buchstaben weit', () => {
  for (const lang of ['sv', 'es']) for (const [, a, , b] of PAIRS[lang]) {
    const A = words(a), B = words(b), diff = A.length === B.length ? A.filter((w, i) => w !== B[i]).length : 1;
    // „No sé nada“ und „No es nada“ klingen fast gleich, obwohl nur zwei Buchstaben tauschen
    assert.equal(diff, 1, `${a} | ${b}`); assert.ok(lev(A.join(' '), B.join(' ')) <= 3, `${a} | ${b}`);
  }
});
// Was gleich klingt, kann niemand hören: b und v, stummes h, ll und y; c, z und s fallen in weiten Teilen der spanischen Welt zusammen.
// Schwedisch: e und ä vor Doppelkonsonant (sett, sätt)
// Gleiche Konsonanten an der Wortgrenze verschmelzen: ¿Vienes solo? und ¿Viene solo? (gefunden mit tools/hoerprobe.py)
test('Satzpaare: kein Paar klingt gleich', () => {
  const es = t => words(t).join(' ').replace(/v/g, 'b').replace(/ll/g, 'y').replace(/c(?=[eiéí])|z/g, 's').replace(/qu/g, 'k').replace(/h/g, '').replace(/([^aeiouáéíóú\s])(?= \1)/g, '');
  const sv = t => words(t).join(' ').replace(/ä(?=(\w)\1)/g, 'e').replace(/\bhj|\blj|\bdj/g, 'j').replace(/\bg(?=[eiyäö])/g, 'j');
  assert.equal(es('¿Vienes solo?'), es('¿Viene solo?'));
  for (const [, a, , b] of PAIRS.es) assert.notEqual(es(a), es(b), a);
  for (const [, a, , b] of PAIRS.sv) assert.notEqual(sv(a), sv(b), a);
});
test('Aufgabe: beide Bedeutungen stehen da, mal so und mal so herum, der gehörte Satz ist die Lösung', () => {
  for (const lang of ['sv', 'es']) {
    const D = JSON.parse(run(`JSON.stringify(Array.from({ length:300 }, () => genPair('${lang}')))`)), first = D.filter(d => d.options[0].t === d.say).length;
    assert.ok(first > 100 && first < 200, `${lang} ${first}`);
    D.forEach(d => { assert.equal(d.options.length, 2); assert.ok(d.options.some(o => o.t === d.say && o.de === d.deLine) && d.options.some(o => o.t === d.other.t && o.de === d.other.de)); assert.deepEqual(d.answers, [d.say]); });
    // Dasselbe Paar kommt nicht noch einmal, nur weil der andere Satz klingt
    assert.equal(new Set(D.map(d => run(`genKey(${JSON.stringify(d)})`))).size <= PAIRS[lang].length, true);
  }
});
test('Unterschied kräftig: nur das Wort, das anders ist', () => {
  assert.equal(run(`pairMark('Jag hyr en båt.', 'Jag hör en båt.')`), 'Jag <b>hyr</b> en båt.');
  assert.equal(run(`pairMark('No sé nada.', 'No es nada.')`), 'No <b>sé</b> nada.');
});
test('Ohne Stimme nicht im Tagwerk, im Themenblatt mit Grund; mit Stimme reihum', () => {
  assert.equal(run(`genOk('pair_sv')`), false); assert.ok(!run(`formIds('sv')`).includes('pair_sv'));
  assert.match(run('GENS.pair_es.unavail'), /spanische Stimme/);
  assert.equal(talk.run(`genOk('pair_sv')`), true); assert.ok(talk.run(`formIds('sv')`).includes('pair_sv'));
});
test('Ablauf: gehört, angetippt, gewertet; „Ohne Ton“ macht daraus „Fehler finden“', () => {
  const start = kind => talk.run(`(() => { DB = freshDB(); S.lang = 'sv'; S.run = { kind:'${kind}', lang:'sv', queue:[{ type:'gen', gen:'pair_sv' }], idx:0, ok:0, bad:0, res:[] }; prepCur(); return S.run.queue[0].data.kind; })()`);
  assert.equal(start('daily'), 'pair');
  const ex = 'S.run.queue[S.run.idx]';
  assert.equal(talk.run(`selfPlays(S.run, ${ex})`), talk.run('DB.settings.autoplay') ? 'say' : '');
  assert.equal(talk.run(`S.run.kind = 'form', selfPlays(S.run, ${ex})`), 'say');
  const html = talk.run('viewRun()'), d = JSON.parse(talk.run(`JSON.stringify(${ex}.data)`));
  assert.match(html, /data-a="tplay"/); assert.ok(!html.replace(/data-(text|v)="[^"]*"/g, '').includes(d.say), 'der Satz steht vorher nirgends');
  talk.run(`choose(${JSON.stringify(d.other.t)})`);
  assert.equal(talk.run('S.run.cur.result'), 'bad'); assert.match(talk.run('viewRun()'), /class="prs"/);
  assert.equal(talk.run(`errType(${ex})`), 'hear');
  assert.equal(talk.run(`(() => { DB = freshDB(); S.run = { kind:'daily', lang:'sv', quiet:true, queue:[{ type:'gen', gen:'pair_sv' }], idx:0, ok:0, bad:0, res:[] }; prepCur(); return S.run.queue[0].data.kind; })()`), 'spot');
});

/* ----- Aufnahmen (seit 27.1.8) ----- */
// Verzeichnis mit Aufnahmen: ok je Stimme und Gruppe (Nummern der Paare), ohne Angabe alle
const withTon = (code, { lang = 'sv', ok = () => null, voices = true } = {}) => {
  const a = loadApp({ voices }); a.run("globalThis.Audio = class { canPlayType(){ return 'probably'; } }; globalThis.fetch = () => new Promise(() => {}); TON.list = {}; DB = freshDB(); S.lang = 'sv'");
  for (let v = 1; v <= 2; v++) for (let g = 0; g < Math.ceil(PAIRS[lang].length / 14); g++) { const o = ok(v, g), m = a.run(`parSize('${lang}', ${g})`);
    a.run(`TON.list[parKey('${lang}', ${v}, ${g})] = Object.assign({ f:'${lang}-par-${v}-${g + 1}.00000000.ogg', h:hash(parSents('${lang}', ${g}).join('\\n')), t:Array.from({ length:${2 * m + 1} }, (_, i) => i * 1.5) }, ${JSON.stringify(o === false ? {} : { ok:o || Array.from({ length:m }, (_, i) => i) })})`); }
  return code ? a.run(code) : a;
};
test('Dateien: jeder Satz genau einmal, die beiden eines Paars nie in der Nähe, mal der eine, mal der andere zuerst', () => {
  for (const lang of ['sv', 'es']) {
    const n = Math.ceil(PAIRS[lang].length / 14), all = []; let firstA = 0;
    for (let g = 0; g < n; g++) { const S = JSON.parse(run(`JSON.stringify(parSents('${lang}', ${g}))`)), m = run(`parSize('${lang}', ${g})`); assert.equal(S.length, 2 * m); all.push(...S);
      for (let k = 0; k < m; k++) { const i = g * 14 + k, [x, y] = [0, 1].map(side => run(`parPos('${lang}', ${i}, ${side})`)); assert.equal(S[x], PAIRS[lang][i][1]); assert.equal(S[y], PAIRS[lang][i][3]); assert.equal(Math.abs(x - y), m); assert.ok(m >= 7); firstA += x < y; } }
    assert.deepEqual(all.sort(), PAIRS[lang].flatMap(p => [p[1], p[3]]).sort()); assert.ok(Math.abs(firstA - PAIRS[lang].length / 2) <= n, `${lang} ${firstA}`);
  }
});
test('Nur Geprüftes klingt als Aufnahme: ohne Hörprobe, mit anderem Text oder nicht bestanden liest das Gerät', () => {
  const draw = a => JSON.parse(a.run("JSON.stringify(Array.from({ length:400 }, () => genPair('sv')))"));
  let a = withTon(); let D = draw(a); assert.ok(D.every(d => d.v === 1 || d.v === 2)); assert.ok(D.filter(d => d.v === 1).length > 130, 'beide Stimmen'); assert.ok(D.every(d => d.say === PAIRS.sv[d.i][d.side ? 3 : 1] && d.rep === `sv-paar-${d.i}`));
  a = withTon(null, { ok:() => false }); assert.equal(a.run("parReady('sv')"), false); assert.ok(draw(a).every(d => !('v' in d)));
  a = withTon(null, { ok:(v, g) => (v === 2 && g === 0 ? [3] : []) }); D = draw(a); assert.ok(D.some(d => d.v) && D.every(d => (d.rep === 'sv-paar-3' ? d.v === 2 : !d.v)));
  a.run("TON.list['sv:par-2-1'].h = 'anders'"); assert.equal(a.run("parReady('sv')"), false);
  // Ohne Stimme auf dem Gerät nur Paare mit Aufnahme
  a = withTon(null, { voices:false, ok:(v, g) => (v === 1 && g === 1 ? [0, 5] : []) }); assert.equal(a.run("genOk('pair_sv')"), true); assert.equal(a.run("genOk('pair_es')"), false); assert.deepEqual([...new Set(draw(a).map(d => d.i))].sort((x, y) => x - y), [14, 19]);
});
test('Aufgabe mit Aufnahme: Ausschnitt stimmt, beide Sätze zum Vergleichen in derselben Stimme; ist die Aufnahme weg, liest das Gerät', () => {
  const a = withTon(), r = c => a.run(c); r("globalThis.D0 = (() => { for (;;) { const d = genPair('sv'); if (d.i === 20 && d.side === 1) return d; } })()");
  const c = JSON.parse(r("JSON.stringify(clipOf(parSaid(D0, 'sv')))")), k = r("parPos('sv', 20, 1)"); assert.equal(c.k, k); assert.equal(c.a, k * 1.5); assert.equal(c.b, k * 1.5 + 1.5);
  const fb = r("pairFb(D0, 'sv', true)"); assert.equal((fb.match(/data-a="parsay"/g) || []).length, 2); assert.match(fb, /data-i="20" data-s="1" data-v="[12]"[\s\S]*data-i="20" data-s="0"/); assert.doesNotMatch(fb, /data-a="speak"/);
  r('TON.list = {}'); assert.equal(r("parSaid(D0, 'sv')"), null); assert.match(r("pairFb(D0, 'sv', true)"), /data-a="speak"/);
  // Eine Aufgabe aus einer älteren Fassung (offenes Tagwerk) kennt keine Aufnahme
  assert.equal(r("parSaid({ kind:'pair', say:'Jag hyr en båt.' }, 'sv')"), null);
});
test('„Sitzt“ zählt mit Aufnahmen neu, die alten Antworten bleiben; ohne Aufnahmen gilt wieder der alte Stand', () => {
  const a = withTon(), r = c => a.run(c), full = JSON.stringify(Array(20).fill(1)); r(`DB.gen.pair_sv = { ok:40, bad:1, recent:${full} }`);
  assert.equal(r("genDone('pair_sv')"), false); r(`DB.gen.pair_sv.rt = ${full}`); assert.equal(r("genDone('pair_sv')"), true);
  r('delete DB.gen.pair_sv.rt; TON.list = {}'); assert.equal(r("genDone('pair_sv')"), true); assert.equal(r('DB.gen.pair_sv.recent.length'), 20);
});
