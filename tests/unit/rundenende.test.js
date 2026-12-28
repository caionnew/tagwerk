// Rundenende: Themen der Runde mit Fehler-Bündelung, Bonus „Eigener Satz“ (Ausdruck wählen, ohne Netz prüfen).
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const bank = app.get('BANK').sv;
const byTrap = t => bank.filter(i => i.trap === t);
const traps = [...new Set(bank.filter(i => i.gap).map(i => i.trap))];
const [ta, tb] = traps;
const val = code => JSON.parse(JSON.stringify(app.run(code))); // Werte aus der VM ohne fremde Prototypen
const run = res => { app.run(`S.run = { kind:'daily', lang:'sv', res:${JSON.stringify(res)}, ok:0, bad:0 }`); };
test('Themen: nach Thema gruppiert, Fehler zuerst, erzeugte Aufgaben nach Generator', () => {
  const [a1, a2, a3] = byTrap(ta), [b1] = byTrap(tb);
  run([{ id:b1.id, good:true }, { id:a1.id, good:false }, { id:a2.id, good:true, near:true }, { id:a3.id, good:false }, { gen:'genus_sv', good:true }]);
  const tps = val('roundTopics(S.run)');
  assert.equal(tps[0].key, ta);
  assert.deepEqual(tps[0].dots, ['bad', 'near', 'bad']);
  assert.equal(tps[0].bad, 2);
  assert.deepEqual(tps.map(t => t.key).slice(1).sort(), [tb, app.run(`(TRAPS.sv.find(t => t.gen === 'genus_sv') || { id:'genus_sv' }).id`)].sort());
});
test('Themen bei Gleichstand: die höhere geschätzte Fehlerquote zuerst', () => {
  const ids = traps.slice(0, 3), quote = { [ids[0]]:0.1, [ids[1]]:0.4, [ids[2]]:0.2 };
  run(ids.map(t => ({ id:byTrap(t)[0].id, good:true })));
  assert.deepEqual(val('roundTopics(S.run)').map(t => t.key), ids, 'ohne Schätzung wie in der Runde');
  assert.deepEqual(val(`roundTopics(S.run, t => (${JSON.stringify(quote)})[t.key])`).map(t => t.key), [ids[1], ids[2], ids[0]]);
});
test('Fehler bündeln: nur wenn ein Thema mit mindestens zwei Fehlern klar vorn liegt', () => {
  const [a1, a2] = byTrap(ta), [b1, b2] = byTrap(tb);
  run([{ id:a1.id, good:false }, { id:a2.id, good:false }, { id:b1.id, good:false }, { id:b2.id, good:true }]);
  let h = app.run('topicsHtml(S.run)');
  assert.match(h, /Die meisten Fehler: <b>/);
  assert.match(h, new RegExp(`data-a="trapgo" data-t="${ta}"`));
  run([{ id:a1.id, good:false }, { id:a2.id, good:false }, { id:b1.id, good:true }]);
  assert.match(app.run('topicsHtml(S.run)'), /Die meisten Fehler: <b>/);
  run([{ id:a1.id, good:false }, { id:a2.id, good:false }, { id:b1.id, good:false }, { id:b2.id, good:false }]);
  h = app.run('topicsHtml(S.run)');
  assert.doesNotMatch(h, /class="hint bundle"/, 'Gleichstand: kein Hinweis');
  assert.match(h, /Themen dieser Runde/);
  // Ein einziges Thema: die Fehler gleich offen statt einer Zeile zum Aufklappen, ohne Bündel-Hinweis; fehlerfrei und ohne
  // Schätzung (hier kein Protokoll) nichts, die Leiste sagt alles. Mit Schätzung: themen-runde.test.js
  run([{ id:a1.id, good:false }, { id:a2.id, good:false }]);
  h = app.run('topicsHtml(S.run)');
  assert.match(h, /Thema dieser Runde/); assert.doesNotMatch(h, /class="hint bundle"|trow/);
  assert.equal((h.match(/<li class="rk bad"/g) || []).length, 2);
  run([{ id:a1.id, good:true }, { id:a2.id, good:true }]);
  assert.equal(app.run('topicsHtml(S.run)'), '', 'ein Thema, alles richtig: keine Liste');
});
test('Themenliste (seit 26.12.20): alle Themen der Runde, die mit Fehlern zuerst, kein Link zu weiteren', () => {
  const all = [...new Set(bank.map(i => i.trap))].filter(t => byTrap(t).length >= 2 && app.run(`!!trapMeta('sv', ${JSON.stringify(t)})`)).slice(0, 8);
  assert.equal(all.length, 8);
  const keys = h => [...h.matchAll(/data-a="topicopen" data-k="([^"]+)"/g)].map(m => m[1]);
  // Zwei Themen mit Fehler, sechs ohne: Fehler zuerst, dann nach Zahl der Aufgaben
  run([...all.slice(2).map(t => ({ id:byTrap(t)[0].id, good:true })), { id:byTrap(all[5])[1].id, good:true }, { id:byTrap(all[0])[0].id, good:false }, { id:byTrap(all[1])[0].id, good:false }]);
  const h = app.run('topicsHtml(S.run)');
  assert.deepEqual(keys(h), [all[0], all[1], all[5], ...all.slice(2).filter(t => t !== all[5])]);
  assert.doesNotMatch(h, /topicsall|weitere Themen|Weniger zeigen/);
  // Ohne Schätzung (hier kein Protokoll) stehen rechts keine Zahlen und darunter keine Legende dazu
  assert.doesNotMatch(h, /mpct|rcols|Prozentpunkten/);
});
test('Bonus: Lücke als Ausdruck, sonst seltenes Inhaltswort; Gewusstes zuerst; keine Funktionswörter', () => {
  const gapItem = bank.find(i => i.gap && i.gap.split(' ').length >= 2);
  // Satz ohne Lücke, der ein Inhaltswort hat (manche bestehen nur aus Alltags- und Funktionswörtern)
  const plain = bank.find(i => { if (i.gap) return false; run([{ id:i.id, good:true }]); return app.run('bonusCands(S.run)').length === 1; });
  run([{ id:plain.id, good:false }, { id:gapItem.id, good:true }]);
  const c = val('bonusCands(S.run)');
  assert.equal(c[0].expr, gapItem.gap);
  assert.equal(c[0].hint, gapItem.hint);
  assert.equal(c[1].id, plain.id);
  assert.ok(c[1].expr.length >= 4 && plain.target.toLowerCase().includes(c[1].expr));
  assert.equal(app.run(`isFunc('sv', ${JSON.stringify(c[1].expr)})`), false);
  run([{ gen:'genus_sv', good:true }]);
  assert.deepEqual(val('bonusCands(S.run)'), [], 'nur erzeugte Aufgaben: kein Bonus');
});
test('Bonus prüfen: ganzer Satz, nicht der Übungssatz, Ausdruck auch in anderer Form', () => {
  const item = bank.find(i => i.target === 'Han har glömt sina nycklar.');
  assert.ok(item, 'Satz in der Satzbank');
  const chk = (t, expr) => app.run(`bonusCheck('sv', ${JSON.stringify(t)}, { expr:${JSON.stringify(expr)}, id:${JSON.stringify(item.id)} })`);
  assert.match(chk('Sina nycklar', 'sina').msg, /mindestens drei Wörter/);
  assert.match(chk('Han har glömt sina nycklar!', 'sina').msg, /fast der Satz aus der Übung/);
  assert.equal(chk('Hon har glömt sin väska hemma.', 'sina').ok, false, 'Funktionswort: genau diese Form');
  assert.equal(chk('Barnen letar efter sina skor.', 'sina').ok, true);
  assert.equal(chk('Jag glömmer alltid min telefon.', 'glömt').ok, true, 'Inhaltswort: andere Form zählt');
  assert.match(chk('Vi åker till stan imorgon.', 'glömt').msg, /‹glömt› kommt noch nicht vor/);
});

// Seit 26.12.33: Das Rundenende des Tagwerks lässt sich am selben Tag noch einmal öffnen (Leiste auf „Heute“)
test('Rundenende aufheben: nach dem Neustart dasselbe Ergebnis, nur heute, je Sprache; ohne die Aufgaben selbst', () => {
  const r = JSON.parse(app.run(`(() => { DB = freshDB(); S.lang = 'sv'; const ex = BANK.sv.filter(i => !i.own && !i.tat).slice(0, 12);
    const run = { kind:'daily', lang:'sv', queue:ex.map(i => ({ type:'free', id:i.id })), idx:12, ok:10, bad:2, secs:300, best:7, wayBefore:[], est0:{ [ex[0].trap]:0.3 },
      res:ex.map((i, k) => ({ good:k > 1, id:i.id, trap:i.trap, ty:'free', q:i.de, target:i.target, ans:k > 1 ? undefined : i.target.slice(4), ivl:k > 1 ? 30 : 1, pivl:9 })) };
    ex.forEach((i, k) => { DB.st[i.id] = { s:20, d:5, ivl:k > 1 ? 30 : 1, last:today(), due:addDays(today(), 9), reps:3, ok:3, bad:1, alts:[] }; });
    DB.done[today()] = true; DB.log[today()] = { sv:{ n:12, ok:10, secs:300 } }; S.run = run; run.finished = true; run.stamped = true;
    run.miles = wayEvents().done; run.crossed = { mature:crossedIn(run, MATURE), anchored:[] }; keepEnd(run); const a = viewRunDone();
    DB = JSON.parse(JSON.stringify(DB)); S.end = null; S.run = null; const back = tagEnd('sv'); S.run = back; const b = viewRunDone(), size = JSON.stringify(DB.tagEnd).length;
    DB.tagRes = { d:today(), sv:[10, 0, 2] }; const bar = tagResHtml('sv'), es = tagEnd('es'); DB.tagEnd.d = addDays(today(), -1); const old = tagEnd('sv'), plain = tagResHtml('sv'); S.run = null;
    return JSON.stringify({ gleich:a === b, len:a.length, size, queue:'queue' in DB.tagEnd.sv, bar, es, old, plain }); })()`));
  assert.ok(r.gleich, 'gleicher Inhalt'); assert.ok(r.len > 1000); assert.equal(r.queue, false); assert.ok(r.size < 12000, `${r.size} Zeichen`);
  assert.match(r.bar, /^<button type="button" class="tagres" data-a="tagend"/); assert.equal(r.es, null);
  assert.equal(r.old, null, 'gestern zählt nicht'); assert.doesNotMatch(r.plain, /<button/);
});
