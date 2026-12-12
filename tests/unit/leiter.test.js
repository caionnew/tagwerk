// Leiter je Thema (seit 24.133.0): Stufe neuer Sätze je Thema nach dem ersten Kontakt. Sprossen A2, B1, B2 (je zwei Lücken),
// oben B2 mit einer Lücke; ein Fehler eine tiefer, drei Treffer in Folge eine höher; Start aus dem Niveau.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp({ voices:true });
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const BANK = app.get('BANK');
const T = run('today()'), MONTH = T.slice(0, 7);
const reset = (niv = 'fort', extra = '') => run(`(() => { DB = freshDB(); DB.settings.niveau = '${niv}'; ${extra}; return true; })()`);
const rung = (lang, trap) => run(`stairFor('${lang}')['${trap}']`);
// Erster Kontakt mit einem neuen Satz eines Themas auf einer Stufe, als Lücke im Tagwerk, richtig oder falsch
function first(lang, trap, lvl, ok){
  const it = BANK[lang].find(i => i.trap === trap && i.lvl === lvl && !i.own && !i.tat && !run(`!!DB.st['${i.id}']`));
  assert.ok(it, `${lang} ${trap} Stufe ${lvl}`);
  return run(`(() => { const ex = { type:'cloze', id:${JSON.stringify(it.id)} };
    S.run = { kind:'daily', lang:'${lang}', queue:[ex, { type:'gen', gen:'genus_${lang}' }], idx:0, ok:0, bad:0, res:[], combo:0, best:0 }; S.view = 'run';
    prepCur(); S.run.cur.input = ${JSON.stringify(ok ? it.gap : 'zzz')}; S.run.cur.state = 'answer'; check(); const result = S.run.cur.result; next();
    return { id:${JSON.stringify(it.id)}, result, st:DB.st[${JSON.stringify(it.id)}], stair:DB.stair || null, stage:stage(itemById(${JSON.stringify(it.id)})) }; })()`);
}

test('Start aus dem Niveau: Grundlagen A2, Mittel B1, Fortgeschritten B2; ohne B1 im Thema gilt A2', () => {
  reset('grund'); assert.deepEqual(rung('es', 'cambio'), { r:0, lvl:1 });
  reset('mittel'); assert.deepEqual(rung('es', 'cambio'), { r:1, lvl:2 });
  reset('fort'); assert.deepEqual(rung('es', 'cambio'), { r:2, lvl:3 });
  // partikel hat kein B1: bei „Mittel“ die nächste vorhandene Stufe, bei gleichem Abstand die leichtere
  reset('mittel'); assert.deepEqual(rung('sv', 'partikel'), { r:1, lvl:1 });
});

test('Ein Fehler beim ersten Kontakt: eine Sprosse tiefer; drei Treffer in Folge: eine höher', () => {
  reset('fort');
  const a = first('es', 'cambio', 3, false);
  assert.equal(a.result, 'bad');
  assert.deepEqual(a.stair, { es:{ cambio:{ o:-1, k:0 } } });
  assert.deepEqual(rung('es', 'cambio'), { r:1, lvl:2 });
  // Jetzt zählen nur B1-Sätze: zwei Treffer reichen nicht, der dritte hebt zurück auf B2
  first('es', 'cambio', 2, true); first('es', 'cambio', 2, true);
  assert.deepEqual(rung('es', 'cambio'), { r:1, lvl:2 });
  first('es', 'cambio', 2, true);
  assert.deepEqual(rung('es', 'cambio'), { r:2, lvl:3 });
  assert.deepEqual(run('DB.stair.es.cambio'), { o:0, k:0 });
});

test('Ein Satz einer anderen Stufe zählt nicht für die Sprosse', () => {
  reset('fort');
  first('es', 'cambio', 2, false);
  assert.equal(run('DB.stair'), undefined);
  assert.deepEqual(rung('es', 'cambio'), { r:2, lvl:3 });
});

test('Unten und oben bleibt die Leiter stehen; gespeichert ist der Abstand zur Start-Sprosse des Niveaus', () => {
  reset('grund');
  first('es', 'cambio', 1, false);
  assert.deepEqual(rung('es', 'cambio'), { r:0, lvl:1 });
  reset('fort', "DB.stair = { es:{ cambio:{ o:1, k:2 } } }");
  assert.deepEqual(rung('es', 'cambio'), { r:3, lvl:3 });
  first('es', 'cambio', 3, true);
  assert.deepEqual(run('DB.stair.es.cambio'), { o:1, k:0 }, 'oberste Sprosse: bleibt, Zähler von vorn');
  // Der Abstand o zählt ab der Start-Sprosse: dasselbe o liegt bei „Mittel“ eine Sprosse tiefer. Ein Wechsel über die Einstellungen
  // rechnet o seit 24.135.0 um (setNiveau, niveau.test.js); hier nur, was gespeichert ist
  reset('fort', "DB.stair = { es:{ cambio:{ o:-1, k:0 } } }");
  assert.equal(rung('es', 'cambio').r, 1);
  run("DB.settings.niveau = 'mittel'");
  assert.equal(rung('es', 'cambio').r, 0);
  assert.equal(rung('es', 'reflexivo').r, 1);
});

test('Oberste Sprosse: eine Lücke reicht, morgen die erste freie Übersetzung, und sie wird als erste gezählt', () => {
  reset('fort', "DB.stair = { es:{ cambio:{ o:1, k:0 } } }");
  const a = first('es', 'cambio', 3, true);
  assert.equal(a.st.c, 1);
  assert.equal(a.st.reps, 1);
  assert.equal(a.stage, 'free');
  assert.equal(a.st.due, run('addDays(today(), 1)'));
  assert.equal(a.st.fp, 1);
  // Erster freier Versuch am nächsten Tag
  const it = run(`itemById('${a.id}')`);
  run(`DB.st['${a.id}'].last = addDays(today(), -1); DB.st['${a.id}'].due = today();`);
  const ff = run(`(() => { const ex = { type:'free', id:'${a.id}' };
    S.run = { kind:'daily', lang:'es', queue:[ex], idx:0, ok:0, bad:0, res:[], combo:0, best:0 }; S.view = 'run';
    prepCur(); S.run.cur.input = ${JSON.stringify(it.target)}; S.run.cur.state = 'answer'; check(); next(); return DB.ff; })()`);
  assert.deepEqual(ff, { es:{ [MONTH]:{ 1:[1, 0] } } });
  // Unterhalb der obersten Sprosse bleiben es zwei Lücken
  reset('fort');
  const b = first('es', 'cambio', 3, true);
  assert.equal(b.st.c, undefined);
  assert.equal(b.stage, 'cloze');
});

test('Neue Sätze nach der Sprosse: erst die Stufe, dann die Nachbarn, zwei Stufen daneben erst zuletzt', () => {
  reset('fort', "DB.stair = { es:{ cambio:{ o:-2, k:0 } } }");
  const got = run("pickNew('es', 12, 'cambio').map(i => i.lvl)");
  assert.deepEqual(got.slice(0, 8), [1, 1, 1, 1, 1, 1, 1, 1], got.join(' '));
  assert.ok(got.slice(8).every(l => l === 2), got.join(' '));
  // Im Tagwerk: das Thema auf A2, die anderen auf B2
  const day = run("pickNew('es', 30).map(i => i.trap + ':' + i.lvl)");
  assert.ok(day.filter(x => x.startsWith('cambio:')).every(x => x === 'cambio:1'), day.join(' '));
  assert.ok(day.filter(x => !x.startsWith('cambio:')).every(x => x.endsWith(':3')), day.join(' '));
});

test('Ohne Eintrag beginnen bei „Fortgeschritten“ Themen klar über Schnitt eine Sprosse tiefer; der erste Schritt übernimmt das', () => {
  reset('fort', `DB.tlog = { '${T}':{ es:{ 'p:cambio':[10, 7], 'p:reflexivo':[20, 1], 'p:pasado':[20, 1], 'p:perfecto':[20, 2] } } }`);
  assert.deepEqual(run("[...clearSet('es')]"), ['cambio']);
  assert.deepEqual(rung('es', 'cambio'), { r:1, lvl:2 });
  // Ein Treffer auf B1: Eintrag mit dem Abstand von der Start-Sprosse, die Sprosse bleibt
  first('es', 'cambio', 2, true);
  assert.deepEqual(run('DB.stair.es.cambio'), { o:-1, k:1 });
});

test('Themenblatt nennt die Stufe neuer Sätze; Einstellungen sagen, dass sie sich je Thema anpassen', () => {
  const text = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  reset('fort', "DB.stair = { es:{ cambio:{ o:-1, k:0 }, reflexivo:{ o:1, k:0 } } }");
  assert.match(text(run("topicNumbersHtml('es', 'cambio')")), /Neue Sätze kommen auf B1\./);
  assert.match(text(run("topicNumbersHtml('es', 'reflexivo')")), /Neue Sätze kommen auf B2, frei übersetzt schon nach einer Lücke\./);
  assert.match(text(run("topicNumbersHtml('es', 'pasado')")), /Neue Sätze kommen auf B2\./);
  run("S.view = 'settings'");
  assert.match(text(run('viewSettings()')), /Je Thema werden neue Sätze danach leichter oder schwerer, je nachdem, wie sie dir beim ersten Mal gelingen\. Ein Wechsel lässt jedes Thema auf seiner Stufe\./);
});

test('Vorschau: Ein Satz auf der obersten Sprosse ist nach seiner einen Lücke morgen frei wieder da, sonst nicht', () => {
  reset('fort');
  const it = BANK.es.find(i => i.trap === 'cambio' && i.lvl === 3);
  // Ohne neue Sätze: Die Vorschau würfelt mit dem Datum als Startwert, und neue Sätze, die am ersten Tag schiefgehen, kommen am
  // zweiten wieder. Mit ihnen hing das Ergebnis am Tag (am 12.12.2026 rundete „morgen“ auf 2 statt 1). Alle übrigen Sätze sind
  // darum gesehen und erst 2099 fällig.
  run(`BANK.es.forEach(i => { if (i.id !== '${it.id}') DB.st[i.id] = { ok:3, bad:0, alts:[], s:400, d:5, ivl:400, last:'2026-01-01', due:'2099-01-01', reps:3 }; })`);
  const plan = c => { run(`DB.st['${it.id}'] = Object.assign({ ok:0, bad:1, alts:[], s:10, d:5, ivl:1, last:addDays(today(), -1), due:today(), reps:0 }, ${JSON.stringify(c)}); DB.settings.size = 'kurz'; planMemo.es = null;`); return run("reviewPlan('es', today(), 3)"); };
  const top = plan({ c:1 }), low = plan({});
  assert.equal(top[0].n, 1); assert.equal(low[0].n, 1);
  assert.equal(top[1].n, 1, 'eine Lücke: morgen frei');
  assert.equal(low[1].n, 0, 'zwei Lücken: nach der ersten nicht morgen');
});

test('Backup: die Leiter kommt mit, ältere Stände ohne sie laden', () => {
  reset('fort', "DB.stair = { sv:{ tid:{ o:-1, k:2 } }, es:{ cambio:{ o:1, k:0 } } }");
  const back = run('parseBackup(backupText())');
  run('applyBackup(' + JSON.stringify(back) + ')');
  assert.deepEqual(run('DB.stair'), { sv:{ tid:{ o:-1, k:2 } }, es:{ cambio:{ o:1, k:0 } } });
  assert.equal(rung('sv', 'tid').r, 1);
  const old = JSON.parse(JSON.stringify(back)); delete old.stair;
  run('applyBackup(' + JSON.stringify(old) + ')');
  assert.equal(run('DB.stair'), undefined);
  assert.equal(rung('sv', 'tid').r, 2);
});
