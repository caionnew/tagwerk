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
test('Satzpaare: kein Paar klingt gleich', () => {
  const es = t => words(t).join(' ').replace(/v/g, 'b').replace(/ll/g, 'y').replace(/c(?=[eiéí])|z/g, 's').replace(/qu/g, 'k').replace(/h/g, '');
  const sv = t => words(t).join(' ').replace(/ä(?=(\w)\1)/g, 'e').replace(/\bhj|\blj|\bdj/g, 'j').replace(/\bg(?=[eiyäö])/g, 'j');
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
