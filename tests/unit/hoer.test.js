// Hören aus einem Guss (part_hoer.js, tools/stufen.js, docs/HOEREN.md): Schwierigkeit aus Sprache und Vortrag, Hörstufe, Matrix, ein Tempo
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path'), { loadApp } = require('../helpers/load.js');
const app = loadApp(), run = app.run, S = app.get('STUFEN'), near = (a, b, d = 0.011) => assert.ok(Math.abs(a - b) < d, `${a} statt ${b}`);
test('Text: Handstufe als Anker, Merkmale entscheiden innerhalb', () => {
  const { stufen } = require('../../tools/stufen.js'), now = stufen(loadApp()), hand = { A2:2, B1:3, B2:4, C1:5 };
  // Etwas Spiel, damit neue Übungssätze die Datei nicht jedes Mal veralten lassen
  assert.equal(Object.keys(S).sort().join(), Object.keys(now).sort().join(), 'node tools/stufen.js --write'); for (const k in now) assert.ok(Math.abs(S[k] - now[k]) < 0.15, `${k}: node tools/stufen.js --write`);
  for (const l of ['sv', 'es']) for (const t of app.get('TEXTS')[l]) assert.equal(Math.floor(S[`${l}:${t.id}`]), hand[t.level], t.id);
  assert.deepEqual([2, 2.99, 3, 3.5, 4.2, 4.5, 5.1, 7].map(v => run(`levelName(${v})`)), ['A2', 'A2+', 'B1', 'B1+', 'B2', 'B2+', 'C1', 'C1']);
});
test('Vortrag: ein Fünftel langsamer eine halbe Stufe leichter, schneller schwerer; nur beim Hören und nur mit Aufnahme', () => {
  assert.equal(run("tonSyl('es', 'La guerra que quiero')"), 6); assert.equal(run("tonSyl('sv', 'Vi går ut nu')"), 4);
  const at = q => run(`(() => { const t = TEXTS.sv.find(x => x.id === 'vasaforhoret'); TON.list = { 'sv:vasaforhoret':{ h:hash(t.body), t:[0, tonSyl('sv', t.body) / ${q} / TON_NORM.sv] } }; return [textLevel('sv', t, true), textLevel('sv', t, false), textScore('sv', t.id, t.body, true)].join(); })()`).split(','), v = S['sv:vasaforhoret'];
  [[0.84, 'B1+', -0.4], [1, 'B2', 0], [1.16, 'B2+', 0.4], [0.4, 'B1+', -0.5], [2, 'B2+', 0.75]].forEach(([q, l, d]) => { const x = at(q); assert.deepEqual(x.slice(0, 2), [l, 'B2']); near(Number(x[2]), v + d); });
  run('TON.list = {}'); assert.equal(run("textLevel('sv', TEXTS.sv.find(x => x.id === 'vasaforhoret'), true)"), 'B2');
  // Schwerer Text ruhig und leichter Text schnell können gleich schwer sein, stehen aber in verschiedenen Feldern
  assert.equal(run("(() => { const a = { s:4.25, v:-0.4 }, b = { s:3.45, v:0.4 }; return [hearFor('es', a).toFixed(2), hearFor('es', b).toFixed(2), hearCell(a), hearCell(b)].join(); })()"), '3.85,3.85,10,02');
});
test('Hörstufe: findet Sprache und Vortrag getrennt; Stand des alten Hördiktats zählt weiter', () => {
  run("DB = freshDB(); DB.ear = { sv:{ l:4, p:[21, 19], w:{} } }"); assert.equal(run("hearLvl('sv')"), 4); run("hearNote('sv', { s:4, v:0 }, 1)"); assert.ok(run("DB.ear.sv.h") > 4); assert.equal(run("DB.ear.sv.l"), undefined); assert.equal(run("DB.ear.sv.p"), undefined);
  // Wer schnellen Vortrag schlechter versteht, als seine Stufe erwarten lässt: h stimmt, g steigt
  const learn = (H, G, n) => run(`(() => { DB.ear = { es:{ w:{} } }; let a = 5; const R = () => (a = (a * 1664525 + 1013904223) % 4294967296) / 4294967296;
    for (let i = 0; i < ${n}; i++) { const d = { s:2.8 + R() * 1.8, v:-0.4 + R() * 1.15 }; hearNote('es', d, hearP(${H} - d.s - d.v - ${G} * hearZ(d))); } return DB.ear.es.h + ',' + DB.ear.es.g; })()`).split(',').map(Number);
  let [h, g] = learn(3.6, 0, 200); near(h, 3.6, 0.1); near(g, 0, 0.1); [h, g] = learn(4.2, 0.6, 400); near(h, 4.2, 0.15); near(g, 0.6, 0.2); [h, g] = learn(3.4, -0.4, 400); near(h, 3.4, 0.15); near(g, -0.4, 0.2);
  // Geratenes zählt nicht: ein Drittel richtig bei drei Möglichkeiten ist nichts verstanden
  run("DB.ear = { es:{ h:4, n:50, w:{} } }; hearNote('es', { s:4.2, v:0 }, 1 / 3, 1 / 3)"); assert.ok(run('DB.ear.es.h') < 3.95); assert.equal(run("DB.ear.es.c['11'].join()"), '1,0');
});
test('Matrix: erst ab zwölf Antworten, nach rechts und unten schwerer, geübte Felder kräftig', () => {
  run("DB = freshDB(); DB.ear = { es:{ h:3.6, g:0.3, n:11, w:{}, c:{ '01':[5, 4.4] } } }"); assert.equal(run("hearMatrixHtml('es')"), ''); run('DB.ear.es.n = 40'); const h = run("hearMatrixHtml('es')");
  assert.match(h, /Hören: B1\+/); assert.match(h, /aus 40 Antworten/); const p = [...h.matchAll(/<span>(\d+)<\/span>/g)].map(m => Number(m[1])); assert.equal(p.length, 12);
  for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) { if (k) assert.ok(p[r * 4 + k] < p[r * 4 + k - 1]); if (r) assert.ok(p[r * 4 + k] < p[r * 4 - 4 + k]); } assert.equal((h.match(/hm-on/g) || []).length, 1);
});
test('Ein Tempo für die Stimme des Geräts: folgt der Hörstufe; kurze Sätze schneller, lange ruhiger; keine eigenen Zahlen in den Übungen', () => {
  run('DB = freshDB()'); const at = (h, f) => run(`(() => { DB.ear = { sv:{ h:${h}, n:20 } }; return ${f}; })()`);
  assert.deepEqual([2.2, 3, 4.5].map(h => at(h, "voiceRate('sv')")), [0.85, 0.9, 1]); assert.ok(at(3.4, "sentRate('sv', 4)") > at(3.4, "sentRate('sv', 9)")); assert.equal(at(5, "sentRate('sv', 5)"), 1.1); assert.equal(at(2.2, "sentRate('sv', 12)"), 0.85);
  // Sprache und Tempo ergeben zusammen die Hörstufe, solange das Tempo natürlich bleibt
  near(at(3.4, "(() => { const n = 6, d = sayDiff(n, sentRate('sv', n), 'klar'); return d.s + d.v; })()"), 3.4, 0.03);
  const dir = path.join(__dirname, '../../src/js'), own = fs.readdirSync(dir).filter(f => f !== 'part_hoer.js' && /playbackRate = [^;]*\? 0\.\d|speak\([^;\n]*, 0\.\d|sayThen\([^;\n]*, 0\.\d|data-rate="0\./.test(fs.readFileSync(path.join(dir, f), 'utf8'))); assert.deepEqual(own, []);
});
test('Nacherzählen: Die Geschichte passt zur Hörstufe, der Vortrag zählt mit; „Andere Geschichte“ kommt an allen vorbei', () => {
  run('DB = freshDB(); TON.list = {}'); const score = id => run(`textScore('es', 'nz-${id}', '', true)`), pick = h => { run(`DB.ear = { es:{ h:${h}, n:20 } }`); return score(run("tellNext('es')")); };
  const all = [...run('TELL.es.map(s => s.id)')].map(score).sort((a, b) => a - b); assert.equal(pick(3), all[0]); assert.equal(pick(5.4), all[11]); assert.ok(pick(4.3) >= all[4] && pick(4.3) <= all[7]);
  let id = run("tellNext('es')"); const seen = new Set([id]); for (let i = 0; i < 11; i++) { id = run(`tellNext('es', '${id}')`); seen.add(id); } assert.equal(seen.size, 12);
  run("DB.ear.es.h = 3; { const s = TELL.es.find(x => x.id === tellNext('es')), b = s.s.join(' '); globalThis.wasId = s.id; TON.list['es:nz-' + s.id] = { h:hash(b), t:[0, 5] }; }"); assert.notEqual(run("tellNext('es')"), run('globalThis.wasId'), 'rasend schnell gesprochen ist sie nicht mehr die leichteste');
});
test('Regie nach der Matrix: jeder offene Lesetext hat genau ein Tempo, jede Sprachstufe mehrere', () => {
  const { PLAN, PLAN_REIHEN, REGIE } = require('../../tools/regie.js'), done = 'vasaforhoret tvattstugan pomperipossa offentlighet hoahoa burken barplockarna algtestet lizarraga entierrotomate irulegi sevendepueblo'.split(' ');
  for (const l of ['sv', 'es']) {
    const all = Object.values(PLAN[l]).flat(); assert.equal(new Set(all).size, all.length); assert.deepEqual([...app.get('TEXTS')[l]].map(t => t.id).filter(id => !all.includes(id) && !done.includes(id)), []);
    assert.deepEqual(Object.values(PLAN_REIHEN[l]).flat().sort(), [...app.get('SERIES')[l]].map(s => s.id).sort(), 'jede Reihe hat ein Tempo');
    const lv = k => new Set(PLAN[l][k].map(id => Math.floor(S[`${l}:${id}`]))); assert.ok(lv('ruhig').size > 1 && lv('normal').size > 1); assert.ok(!Object.keys(REGIE).some(k => /, (?:slow|natural|fast).*, (?:slow|natural|fast) /.test(REGIE[k][1])));
  }
});
