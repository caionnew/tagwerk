// Dialoge (part_dialog.js, data/dialoge.js): Daten, Schwierigkeit, Hörstück im Tagwerk, Nachsprechen. Bedienung: tests/e2e/dialog.spec.js
const test = require('node:test'), assert = require('node:assert/strict'), { loadApp } = require('../helpers/load.js');
const app = loadApp(), run = app.run, D = app.get('DIALOGE'), line = app.get('dlgLine'), LANGS = ['sv', 'es'];
// Aufnahme nachstellen: q Tempo (1 normal), alle Zeilen gleich lang
const record = q => run(`globalThis.fetch = () => Promise.reject(new Error('x')); globalThis.Audio = function(){}; Audio.prototype.canPlayType = () => 'probably'; TON.list = {};
  for (const l of ['sv', 'es']) for (const d of DIALOGE[l]) { const n = d.s.length, secs = tonSyl(l, dlgBody(l, d)) / TON_NORM[l] / ${q}; TON.list[l + ':dlg-' + d.id] = { f:'x.ogg', h:hash(dlgRaw(d)), t:[...Array(n + 1).keys()].map(i => i * secs / n) }; }`);
test('Daten: zwei je Sprache, abwechselnd gesprochen, du zuletzt; zu jeder deiner Zeilen Auftrag und Übersetzung; Fragen mit Beleg', () => {
  for (const l of LANGS) {
    assert.ok(D[l].length >= 2); assert.equal(new Set(D[l].map(d => d.id)).size, D[l].length);
    for (const d of D[l]) {
      assert.match(d.id, /^[a-z]+$/); assert.equal(d.who.length, 2); assert.ok(d.s.length % 2 === 0 && d.s.length >= 8 && d.s.length <= 14, d.id); assert.ok(app.get('STYLE')[d.style] != null, d.id);
      const mine = d.s.map((_, i) => i).filter(i => i % 2).join(); assert.equal(Object.keys(d.cue).join(), mine, d.id); assert.equal(Object.keys(d.de).join(), mine, d.id);
      d.s.forEach((x, i) => { const P = line(l, d, i); assert.doesNotMatch(P.target + P.spoken, /[{}|~]/, x); assert.match(P.target, /[.?!]$/, x); assert.ok(P.target.split(' ').length <= 20, x); });
      assert.equal(d.pick.length, 3); for (const p of d.pick) { assert.ok(p.at % 2 === 1 && p.at > 1, d.id); assert.equal(p.no.length, 2); p.no.forEach(([t, why]) => { assert.match(t, /[.?!]$/); assert.ok(why.length > 20 && /[.“]$/.test(why), why); assert.notEqual(t, line(l, d, p.at).target); }); }
      assert.equal(d.q.length, 3); for (const q of d.q) { assert.equal(q[1].length, 3); assert.equal(q[4].length, 3); assert.ok(d.s.some((_, i) => line(l, d, i).target.includes(q[2])), q[2]); }
      const all = app.get('dlgBody')(l, d); for (const [t, de] of d.keep) { assert.ok(all.toLowerCase().includes(t.slice(0, -1).toLowerCase()), t); assert.ok(de.length > 5); }
      // Die Lage verrät keine Antwort
      for (const q of d.q) assert.ok(!d.sit.includes(q[1][0]), d.sit);
    }
  }
});
test('Jedes Wort lässt sich nachschlagen, auch in den falschen Antworten und den Fragen', () => {
  for (const l of LANGS) for (const d of D[l]) {
    const names = new Set(d.who.map(x => x.toLowerCase())), all = [d.title, app.get('dlgBody')(l, d), ...d.pick.flatMap(p => p.no.map(x => x[0])), ...d.q.flatMap(q => [q[3], ...q[4]])];
    const miss = [...new Set(all.flatMap(t => [...app.get('tokens')(t)]).filter(w => !/\d/.test(w) && !names.has(w.toLowerCase()) && !app.get('lookupWord')(l, w)))]; assert.deepEqual(miss, [], d.id);
  }
});
test('Ohne Aufnahme gibt es sie nicht; mit Aufnahme zählen Tempo, Sprechweise und die zweite Stimme', () => {
  assert.equal(run("dlgReady('sv')"), false); record(1); assert.equal(run("dlgReady('sv') && dlgReady('es')"), true);
  const v = (l, i) => Math.round(100 * run(`dlgDiff('${l}', DIALOGE.${l}[${i}]).v`)) / 100; assert.equal(v('sv', 0), 0.5); assert.equal(v('sv', 1), 0.25); assert.equal(v('es', 0), 0.75);
  record(1.2); assert.ok(v('sv', 0) > 0.9 && v('sv', 0) <= 1); assert.equal(run("hearCell(dlgDiff('es', DIALOGE.es[0]))"), '03', 'leicht, wie unter Freunden');
  run("DIALOGE.sv[0].s[0] += ' Hej!'"); assert.equal(run('dlgEntry(\'sv\', DIALOGE.sv[0])'), null, 'geänderter Text: keine Aufnahme'); run("DIALOGE.sv[0].s[0] = DIALOGE.sv[0].s[0].replace(' Hej!', '')");
});
test('Hörstück im Tagwerk: Dialoge stehen mit zur Wahl, einmal gehört nicht gleich wieder', () => {
  record(1); run("DB = freshDB(); DB.used.texts = {}; S.lang = 'sv'"); const pool = () => JSON.parse(run("JSON.stringify(hearPool('sv').map(t => t.id))")).filter(x => /^dlg-/.test(x));
  assert.deepEqual(pool().sort(), ['dlg-buss', 'dlg-stugan']); run("DB.ear = { sv:{ h:3.5, n:20 } }"); assert.equal(pool()[0], 'dlg-buss'); run("DB.ear.sv.h = 4.6"); assert.equal(pool()[0], 'dlg-stugan');
  run("DB.used.texts['sv:dlg-stugan'] = { r:2 }"); assert.equal(pool().length, 2, 'nur reagiert, noch nicht gehört');
  run("DB.used.texts['sv:dlg-stugan'] = { best:3, n:1, last:today() }"); assert.deepEqual(pool(), ['dlg-buss']); assert.equal(run("hearRes('sv', 'dlg-stugan').best"), 3);
  const html = run("hearRunHtml({ lang:'sv', kind:'daily', queue:[{ type:'hoer', t:'dlg-buss' }], idx:0, res:[] }, { type:'hoer', t:'dlg-buss' })"); assert.match(html, /Strax framme/); assert.match(html, /Danach kommen drei Fragen/);
  assert.match(run("hearDoneHtml({ lang:'sv', hoer:{ t:'dlg-buss', s:2, n:3 } })"), /data-a="dlgopen" data-id="buss"/);
});
test('Deine Zeilen zum Nachsprechen: Satz mit Übersetzung und Ausschnitt der Aufnahme, ohne Eintrag in der Wiederholung', () => {
  record(1); const it = "itemById('dlg-es-cena-3')"; assert.equal(run(`${it}.target`), 'Ya, si tienes razón. ¿A qué hora habéis quedado?'); assert.match(run(`${it}.de`), /verabredet/);
  assert.equal(run(`{ const c = clipOf(${it}), e = dlgEntry('es', DIALOGE.es[0]); c.a === e.t[3] && c.b === e.t[4] && shClip(${it}).e === e }`), true); assert.equal(run("itemById('dlg-es-cena-99')"), undefined); assert.equal(run("itemById('dlg-es-nix-1')"), undefined);
  assert.equal(run("clipOf(itemById('tal-es-0-2'))"), null, 'ohne deren Aufnahme');
});
