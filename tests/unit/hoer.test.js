// Hören aus einem Guss (part_hoer.js, tools/stufen.js, docs/HOEREN.md): Schwierigkeit aus Sprache und Vortrag, Hörstufe, Anzeige, ein Tempo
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
  // Schwerer Text ruhig und leichter Text schnell sind gleich schwer, im Hintergrund aber unterscheidbar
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
test('„Hören“ in Fortschritt: eine Zeile nach der fertigen Stufe, erst ab zwölf Antworten; Text und Vortrag stehen nirgends getrennt', () => {
  run("DB = freshDB(); DB.ear = { es:{ h:3.6, g:0.1, n:11, w:{}, s:{ 3:5 } } }"); assert.equal(run("hearLevelsHtml('es')"), ''); run('DB.ear.es.n = 40'); const h = run("hearLevelsHtml('es')");
  assert.match(h, /Hören: B1\+/); assert.match(h, /aus 40 Antworten/); assert.deepEqual([...h.matchAll(/<th scope="col">([^<]+)/g)].map(m => m[1]), ['A2+', 'B1', 'B1+', 'B2', 'B2+', 'C1']);
  const p = [...h.matchAll(/">(\d+)<\/td>/g)].map(m => Number(m[1])); assert.equal(p.length, 6); p.forEach((x, k) => k && assert.ok(x < p[k - 1])); assert.equal((h.match(/<td class="on"/g) || []).length, 1); assert.doesNotMatch(h, /ruhig|schnell|Freunde/i);
  // Dieselbe Stufe auf zwei Wegen zählt an derselben Stelle, im Hintergrund bleibt der Unterschied erhalten
  run("DB.ear = { sv:{ h:3.8, n:20, w:{} } }; hearNote('sv', { s:4.2, v:-0.4 }, 1); hearNote('sv', { s:3.5, v:0.4 }, 1); hearNote('sv', { s:2.2, v:-0.3 }, 1)"); assert.equal(run('JSON.stringify(DB.ear.sv.s)'), '{"1":1,"3":2}'); assert.deepEqual([...run('Object.keys(DB.ear.sv.c)')].sort(), ['00', '02', '10']);
});
test('Schneller Vortrag: ein Satz nur, wenn er spürbar mehr kostet als üblich und genug davon dabei war', () => {
  const at = (g, n, l = 'es') => run(`(() => { DB = freshDB(); DB.ear = { ${l}:{ h:3.7, g:${g}, n:64, w:{}, c:{ '01':[40, 36], '02':[${n - 1}, 5], '03':[1, 1] } } }; return hearLevelsHtml('${l}'); })()`);
  const m = at(0.4, 12).match(/Schnelles Spanisch kostet dich mehr als üblich: Auf B1\+ verstehst du dann eher (\d+)\s% als (\d+)\s%/); assert.ok(m); assert.ok(Number(m[2]) - Number(m[1]) >= 5); assert.match(at(0.4, 12, 'sv'), /Schnelles Schwedisch/);
  for (const [g, n] of [[0.4, 9], [0.1, 40], [-0.4, 40]]) assert.doesNotMatch(at(g, n), /kostet dich mehr/, `${g} ${n}`);
});
test('Bestand der Aufnahmen: gezählt nach der fertigen Stufe, dazu Geplantes und ob das Tempo getroffen ist', () => {
  const { bestand } = require('../../tools/stufen.js'), t = app.get('TEXTS').sv.find(x => x.id === 'vargen'), secs = q => run(`tonSyl('sv', TEXTS.sv.find(x => x.id === 'vargen').body) / TON_NORM.sv / ${q}`), row = q => bestand(app, q ? { 'sv:vargen':{ t:[0, secs(q)] } } : {}).split('\n')[1];
  assert.ok(t); assert.match(row(0), /noch nichts$/); assert.match(row(1.16), /1 von 1$/, 'schnell verlangt, schnell gelesen'); assert.match(row(1), /0 von 1$/); assert.equal((row(1).match(/(?<![+\d])1 \(\+/g) || []).length, 1);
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
test('Regie: jeder offene Lesetext hat genau ein Tempo, jede Sprachstufe mehrere', () => {
  const { PLAN, PLAN_REIHEN, REGIE } = require('../../tools/regie.js'), done = 'vasaforhoret tvattstugan pomperipossa offentlighet hoahoa burken barplockarna algtestet lizarraga entierrotomate irulegi sevendepueblo'.split(' ');
  for (const l of ['sv', 'es']) {
    const all = Object.values(PLAN[l]).flat(); assert.equal(new Set(all).size, all.length); assert.deepEqual([...app.get('TEXTS')[l]].map(t => t.id).filter(id => !all.includes(id) && !done.includes(id)), []);
    assert.deepEqual(Object.values(PLAN_REIHEN[l]).flat().sort(), [...app.get('SERIES')[l]].map(s => s.id).sort(), 'jede Reihe hat ein Tempo');
    const lv = k => new Set(PLAN[l][k].map(id => Math.floor(S[`${l}:${id}`]))); assert.ok(lv('ruhig').size > 1 && lv('normal').size > 1); assert.ok(!Object.keys(REGIE).some(k => /, (?:slow|natural|fast).*, (?:slow|natural|fast) /.test(REGIE[k][1])));
  }
});
// ----- Im Tagwerk -----
// Alles geübt, zwei Lesetexte und die ersten zwei Teile einer Reihe aufgenommen, normales Tempo
const setup = (more = '') => run(`(() => { globalThis.Audio = class { canPlayType(){ return 'probably'; } play(){ return Promise.resolve(); } pause(){} }; globalThis.fetch = () => Promise.reject(new Error('offline')); DB = freshDB(); S.run = null; S.lang = 'sv'; ['sv', 'es'].forEach(l => BANK[l].slice(0, 60).forEach((i, k) => { DB.st[i.id] = { ok:2, bad:0, alts:[], s:9, d:5, ivl:9, last:addDays(today(), -3), due:addDays(today(), k % 7 - 2), reps:4 }; }));
  TON.list = {}; const rec = (l, id, b) => { TON.list[l + ':' + id] = { f:id + '.ogg', h:hash(b), t:[0, tonSyl(l, b) / TON_NORM[l]] }; };
  ['vasaforhoret', 'burken'].forEach(id => rec('sv', id, TEXTS.sv.find(t => t.id === id).body)); ['lizarraga'].forEach(id => rec('es', id, TEXTS.es.find(t => t.id === id).body)); { const s = SERIES.sv.find(x => x.id === 'hvad'); [0, 1].forEach(i => rec('sv', 'hvad-' + (i + 1), s.parts[i].body)); } ${more} })()`);
test('Hörstück im Tagwerk: alle zwei Tage, die Sprachen wechseln sich ab, nur mit Aufnahme; die Übungsformen und das Diktat machen Platz', () => {
  setup(); assert.equal(run("hearDue('sv')"), true); assert.equal(run("hearDue('es')"), true);
  const P = l => JSON.parse(run(`JSON.stringify((() => { const p = dailyPlan('${l}'); return { types:p.queue.map(x => x.type), forms:p.queue.filter(x => x.type === 'gen' && GENS[x.gen].daily).length, n:p.genN, lab:p.genLabels }; })())`));
  let p = P('sv'); assert.equal(p.types.at(-1), 'hoer'); assert.equal(p.types.filter(t => t === 'hoer').length, 1); assert.ok(!p.types.includes('dict')); assert.equal(p.forms, 0); assert.equal(p.lab[0], 'Zuhören');
  // Auf „Heute“: ein Feld je Aufgabe, das letzte als Strich, darunter was es ist
  const home = () => { const h = run('viewHome()'); return [(h.match(/<i class="seg t-/g) || []).length, (h.match(/t-gen long/g) || []).length, /Zum Schluss: zuhören/.test(h)]; };
  assert.deepEqual(home(), [p.types.length, 1, true]);
  run("DB.ear = { sv:{ w:{}, z:today() } }"); assert.equal(run("hearDue('sv')"), false); assert.equal(run("hearDue('es')"), false, 'heute schon Schwedisch'); p = P('sv'); assert.ok(!p.types.includes('hoer')); assert.ok(p.forms > 0); assert.deepEqual(home(), [p.types.length, 0, false]);
  run("DB.ear = { sv:{ w:{}, z:addDays(today(), -1) }, es:{ w:{}, z:addDays(today(), -2) } }"); assert.equal(run("hearDue('sv')"), false); assert.equal(run("hearDue('es')"), true);
  run("DB.ear = { sv:{ w:{}, z:addDays(today(), -2) }, es:{ w:{}, z:today() } }"); assert.equal(run("hearDue('sv')"), false); run("DB.ear.sv.z = addDays(today(), -3)"); assert.equal(run("hearDue('sv')"), true);
  run('DB.ear = {}; TON.list = {}'); assert.equal(run("hearDue('sv')"), false, 'ohne Aufnahmen bleibt es beim Diktat');
});
test('Auswahl: was zur Hörstufe passt, eine begonnene Reihe zuerst, nichts zweimal; ist alles gehört, das am längsten Vergangene', () => {
  setup(); const pool = () => [...run("hearPool('sv').map(t => t.id)")]; run('DB.ear = { sv:{ h:3, n:20, w:{} } }'); assert.equal(pool()[0], 'burken'); assert.ok(!pool().includes('hvad-2'), 'nur der nächste Teil');
  run('DB.ear.sv.h = 4.2'); assert.equal(pool()[0], 'vasaforhoret'); run("DB.used.texts = { 'sv:hvad-1':{ best:3, n:1, last:addDays(today(), -4), heard:true } }; DB.ear.sv.h = 3.4"); assert.equal(pool()[0], 'hvad-2'); assert.ok(!pool().includes('hvad-1'));
  run("['burken', 'vasaforhoret', 'hvad-1', 'hvad-2'].forEach((id, i) => { DB.used.texts['sv:' + id] = { best:3, n:1, last:addDays(today(), -[90, 70, 5, 5][i]), heard:true }; })"); assert.deepEqual(pool(), ['burken', 'vasaforhoret']);
});
test('Auf Dauer: ein langer Teil hält seine Reihe nicht auf; fertige Reihen kommen nach einem halben Jahr von vorn, Teil für Teil', () => {
  const pool = () => [...run("hearPool('sv').map(t => t.id)")], at = o => run(`Object.entries(${JSON.stringify(o)}).forEach(([k, d]) => { DB.used.texts['sv:' + k] = { best:3, n:1, last:addDays(today(), -d), heard:true }; })`);
  // Eine Reihe mit vier Teilen, alle aufgenommen; Teil 2 dauert drei Minuten, ein Lesetext ebenso
  setup("SERIES.sv.find(x => x.id === 'hvad').parts.forEach((p, i) => rec('sv', 'hvad-' + (i + 1), p.body)); TON.list['sv:hvad-2'].t[1] = 180; TON.list['sv:burken'].t[1] = 180; DB.used.texts = {};");
  at({ 'hvad-1':2 }); assert.equal(pool()[0], 'hvad-2'); assert.ok(!pool().includes('burken'), 'einzelne Texte bis zweieinhalb Minuten');
  at({ vasaforhoret:70, 'hvad-1':185, 'hvad-2':183, 'hvad-3':181, 'hvad-4':179 }); assert.deepEqual(pool(), ['vasaforhoret'], 'noch kein halbes Jahr');
  at({ 'hvad-1':186, 'hvad-2':184, 'hvad-3':182, 'hvad-4':180 }); assert.deepEqual(pool(), ['hvad-1', 'vasaforhoret']);
  at({ 'hvad-1':2 }); assert.deepEqual(pool(), ['hvad-2', 'vasaforhoret']); at({ 'hvad-1':4, 'hvad-2':2 }); assert.equal(pool()[0], 'hvad-3'); at({ 'hvad-3':1 }); assert.equal(pool()[0], 'hvad-4');
  at({ 'hvad-1':6, 'hvad-2':4, 'hvad-3':2, 'hvad-4':0 }); assert.deepEqual(pool(), ['vasaforhoret'], 'wieder durch');
  at({ 'hvad-1':300, 'hvad-2':298, 'hvad-3':10, 'hvad-4':294 }); assert.deepEqual(pool(), ['vasaforhoret'], 'ein einzelner Teil nachgelesen fängt nichts an');
});
test('Ablauf: bleibt die letzte Aufgabe, führt in den Leser und zurück, zählt nicht als Aufgabe; „Heute nicht“ und „Ohne Ton“ beenden das Tagwerk ohne sie', () => {
  const start = () => { setup(); run("DB.ear = { sv:{ h:3, n:20, w:{} } }; document.querySelector = () => null; startRun('daily'); S.run.queue = S.run.queue.slice(0, 1).concat(S.run.queue.filter(x => x.type === 'hoer')); S.run.idx = 0;"); };
  start(); assert.equal(run('S.run.queue[1].t'), 'burken'); run("S.run.queue.push({ type:'free', id:S.run.queue[0].id, requeue:true }); runStep(S.run)"); assert.equal(run('S.run.queue[S.run.idx].type'), 'free', 'erst der zweite Versuch'); assert.equal(run('S.run.queue.at(-1).type'), 'hoer');
  run('runStep(S.run)'); const h = run('viewRun()'); assert.match(h, /Zum Schluss: zuhören/); assert.match(h, /Burken under taket/); assert.match(h, /B1/); assert.match(h, /data-a="hoergo"/); assert.doesNotMatch(h, /Trysil/, 'verrät nichts vom Text');
  run("openText('sv', 'burken', 'listen', 'run'); { const T = S.text, t = textById('sv', 'burken'); T.quiz = true; t.q.forEach((_, k) => readCmd('tpick', { dataset:{ k:String(k), i:k ? '0' : '1' } })); T.qi = t.q.length; }");
  const t = run('viewText()'); assert.match(t, /data-a="hoerdone">Weiter/); assert.doesNotMatch(t, /tnexttext/); assert.match(run("(S.view = 'run', viewRun())"), /Gehört, 2 von 3 Fragen richtig/);
  const n = run('S.run.ok + S.run.bad'); run('hearLeave(S.run, false)'); assert.equal(run('S.view'), 'runDone'); assert.equal(run('S.run.ok + S.run.bad'), n); assert.equal(run('DB.ear.sv.z'), run('today()')); assert.match(run('viewRunDone()'), /Zugehört.*2 von 3 Fragen richtig/s); assert.equal(run('DB.done[today()]'), true);
  assert.equal(run("DB.tagEnd.sv.hoer.t"), 'burken');
  // Von der Auswertung in den Text und zurück (die Tasten selbst: tests/e2e/zuhoeren.spec.js)
  assert.match(run('viewRunDone()'), /data-a="textopen" data-id="burken" data-back="runDone"/); run("openText('sv', 'burken', 'read', 'runDone')"); const v = run('viewText()'); assert.match(v, /data-a="tab" data-v="runDone"/); assert.match(v, /Zuhören/); assert.match(v, /Trysil/); assert.doesNotMatch(v, /data-v="texts"/);
  start(); run('runStep(S.run); hearLeave(S.run, true)'); assert.equal(run('S.view'), 'runDone'); assert.equal(run('DB.ear.sv.z'), undefined, 'morgen wieder'); assert.doesNotMatch(run('viewRunDone()'), /Zugehört/);
  start(); run('S.run.quiet = true; runStep(S.run)'); assert.equal(run('S.view'), 'runDone');
});
