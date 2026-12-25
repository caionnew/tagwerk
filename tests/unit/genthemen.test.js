// Genus, Uhrzeiten und Zahlen als eigene Themen (24.109.0): Ihre Aufgaben zählten schon vorher im Fehlermodell, jetzt haben sie
// ein Themenblatt, eine Zeile in „Themen“, „Thema üben“ und ihre Zeile am Rundenende.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const fresh = lang => app.run(`DB = freshDB(); DB.settings.lang = '${lang}'; S.lang = '${lang}'; S.run = null; S.pop = null;`);

for (const lang of ['sv', 'es']) test(`${lang}: Genus, Uhrzeiten und Zahlen sind Themen mit Generator, Regel und Beispielen`, () => {
  fresh(lang);
  for (const id of ['genus', 'zeit', 'zahl', 'datum']) {
    const tr = run(`trapMeta('${lang}', '${id}')`);
    assert.equal(tr.kind, 'gen'); assert.ok(tr.short && tr.rule, id);
    assert.ok(run(`!!GENS['${tr.gen}'] && GENS['${tr.gen}'].form && !GENS['${tr.gen}'].daily`), `${id}: eigene Übung, nicht zusätzlich im Tagwerk`);
    // Der Generator liefert nur Aufgaben dieses Themas
    assert.deepEqual([...new Set(run(`Array.from({ length:80 }, () => GENS['${tr.gen}'].make().trap)`))], [id]);
    // Thema üben: zehn Aufgaben aus diesem Generator
    run(`S.run = null; startRun('trap', { trap:'${id}' })`);
    assert.equal(run('S.run.queue.length'), 10);
    assert.deepEqual([...new Set(run('S.run.queue.map(ex => ex.gen)'))], [tr.gen]);
    // Themenblatt: drei Beispiele, bei Uhrzeiten und Zahlen mit Ziffern darunter
    run(`openTopic('${lang}', '${id}')`);
    const ex = run('S.pop.examples');
    assert.equal(ex.length, 3);
    assert.ok(ex.every(x => x.target && x.de), JSON.stringify(ex));
    if (id !== 'genus') assert.ok(ex.every(x => /\d|^[IVX]+$/.test(x.de)), JSON.stringify(ex));
  }
  // Im Tagwerk weiter gemischt wie bisher (time_*), nicht in den Wochenschwerpunkt
  assert.ok(run(`GENS.time_${lang}.daily`));
  assert.ok(!run(`focusCandidates('${lang}')`).some(id => ['genus', 'zeit', 'zahl', 'datum'].includes(id)));
});
test('Aufgaben aus dem Tagwerk (Uhrzeiten & Zahlen gemischt) landen am Rundenende beim jeweiligen Thema', () => {
  fresh('sv');
  const res = [{ gen:'time_sv', trap:'zeit', good:true, target:'Klockan är halv tre.' }, { gen:'time_sv', trap:'zahl', good:false, ans:'42', target:'Det kostar fyrtiotre kronor.' }];
  const t = run(`roundTopics({ lang:'sv', res:${JSON.stringify(res)} }).map(t => [t.key, t.label, t.bad])`);
  assert.deepEqual(t, [['zahl', 'Zahlen', 1], ['zeit', 'Uhrzeiten', 0]]);
});
test('Themenliste: Uhrzeiten mit Schätzung als Zeile, die das Themenblatt öffnet', () => {
  fresh('sv');
  app.run(`DB.tlog = { [today()]: { sv: { 'p:species':[20, 9], 'p:bisats':[30, 4], 'p:inversion':[30, 3], 'p:zeit':[20, 4], 'p:genus':[24, 6] } } };`);
  const h = run(`topicListHtml('sv')`);
  assert.match(h, /data-a="topic" data-t="zeit" data-z="1" class="mrow[^"]*" aria-label="Uhrzeiten: geschätzt/);
  assert.match(h, /data-a="topic" data-t="genus" data-z="1" class="mrow[^"]*" aria-label="en oder ett: geschätzt/);
  // Zahlen ohne Daten unter „Noch ohne Schätzung“
  assert.match(h, /Noch ohne Schätzung:.*data-t="zahl">Zahlen</);
  app.run('DB.tlog = {}');
});
