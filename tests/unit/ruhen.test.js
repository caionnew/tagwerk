// Ruhen (seit 24.135.0): Sätze über dem Stand ihres Themas, die bei Wiederholungen mindestens zweimal nicht saßen, kommen nicht
// mehr dran, bis die Leiter des Themas ihre Stufe wieder erreicht; dann beginnen sie neu mit Lücken. Dazu mindestens ein neuer
// Satz am Tag, damit die Leiter weiter misst.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp({ voices:true });
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const BANK = app.get('BANK');
const T = run('today()');
const text = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const B2 = BANK.es.filter(i => i.trap === 'cambio' && i.lvl === 3 && !i.own && !i.tat);
const B1 = BANK.es.filter(i => i.trap === 'cambio' && i.lvl === 2 && !i.own && !i.tat);
// Hartnäckig: zweimal bei Wiederholungen nicht gewusst, noch nicht gefestigt, heute fällig
const leech = (extra = {}) => JSON.stringify(Object.assign({ s:2, d:7, ivl:3, last:run('addDays(today(), -3)'), due:T, ok:2, bad:3, lapses:2, reps:2, alts:[] }, extra));
// Fortgeschritten, Thema cambio eine Sprosse unter dem Start (B1), ein B2-Satz hartnäckig
function setup(o = -1, st = {}){
  run(`(() => { DB = freshDB(); DB.settings.niveau = 'fort'; DB.stairBase = { sv:2, es:2 }; DB.stair = { es:{ cambio:{ o:${o}, k:0 } } }; DB.st['${B2[0].id}'] = ${leech(st)}; S.lang = 'es'; S.run = null; S.dailyRun = null; planMemo.es = null; return true; })()`);
}

test('Ein hartnäckiger B2-Satz ruht, solange neue Sätze seines Themas auf B1 kommen; nicht im Tagwerk, nicht in der Vorschau', () => {
  setup();
  assert.ok(run(`dueItems('es').some(i => i.id === '${B2[0].id}')`), 'vor dem Abgleich fällig');
  assert.deepEqual(run(`syncRest('es')`), { n:1, w:0 });
  assert.equal(run(`DB.st['${B2[0].id}'].rest`), T);
  assert.ok(!run(`dueItems('es').some(i => i.id === '${B2[0].id}')`));
  assert.ok(!run(`dailyPlan('es').queue.some(x => x.id === '${B2[0].id}')`));
  assert.equal(run(`reviewPlan('es', today(), 3)[0].n`), 0);
  // Kurze Runde und Thema üben nehmen ihn auch nicht
  run(`startRun('quick')`); assert.ok(!run(`S.run.queue.some(x => x.id === '${B2[0].id}')`));
  run(`startRun('trap', { trap:'cambio' })`); assert.ok(!run(`S.run.queue.some(x => x.id === '${B2[0].id}')`));
  // Ein zweiter Abgleich ändert nichts
  assert.deepEqual(run(`syncRest('es')`), { n:0, w:0 });
});

test('Kein Ruhen: auf der Stufe der Leiter, ein Fehler, gefestigt, eigene Sätze, oder das Thema hat keine neuen Sätze mehr', () => {
  setup(0); assert.deepEqual(run(`syncRest('es')`), { n:0, w:0 }, 'Leiter auf B2');
  setup(-1, { lapses:1 }); assert.deepEqual(run(`syncRest('es')`), { n:0, w:0 }, 'nur ein Fehler');
  setup(-1, { ivl:21 }); assert.deepEqual(run(`syncRest('es')`), { n:0, w:0 }, 'gefestigt');
  // B1-Satz bei Leiter auf B1: auf seiner Stufe
  setup(); run(`DB.st['${B1[0].id}'] = ${leech()}`);
  assert.deepEqual(run(`syncRest('es')`), { n:1, w:0 });
  assert.equal(run(`DB.st['${B1[0].id}'].rest`), undefined);
  // Ohne neue Sätze im Thema kann die Leiter nicht steigen: dann ruht nichts (und Ruhende wachen auf)
  setup(); run(`syncRest('es')`);
  run(`BANK.es.forEach(i => { if (i.trap === 'cambio' && !DB.st[i.id]) DB.st[i.id] = { s:30, d:5, ivl:30, last:today(), due:addDays(today(), 30), reps:3, lapses:0, ok:3, bad:0, alts:[] }; })`);
  assert.deepEqual(run(`syncRest('es')`), { n:0, w:1 });
  // Kommen neue Sätze des Themas schon auf B2 (auf der Sprosse B1 sind keine mehr übrig), ruht kein B2-Satz
  setup(); run(`BANK.es.forEach(i => { if (i.trap === 'cambio' && i.lvl < 3 && !DB.st[i.id]) DB.st[i.id] = { s:30, d:5, ivl:30, last:today(), due:addDays(today(), 30), reps:3, lapses:0, ok:3, bad:0, alts:[] }; })`);
  assert.deepEqual(run(`stairFor('es').cambio`), { r:1, lvl:3, measured:true });
  assert.deepEqual(run(`syncRest('es')`), { n:0, w:0 });
  // Eigene Sätze haben keine Stufe
  run(`(() => { DB = freshDB(); DB.settings.niveau = 'fort'; DB.stairBase = { sv:2, es:2 }; DB.stair = { es:{ cambio:{ o:-2, k:0 } } }; return true; })()`);
  assert.equal(run(`restOk({ own:true, trap:'cambio', lvl:3 }, ${leech()}, stairFor('es').cambio, true)`), false);
});

test('Steigt die Leiter wieder auf B2, wacht der Satz auf: neu mit Lücken, heute fällig, sein freier Versuch zählt nicht als erster', () => {
  setup(-1, { h0:{ s:3 }, h:[{ d:T, g:1, t:'f', i:'x' }], fp:1 });
  run(`syncRest('es')`);
  run(`DB.stair.es.cambio = { o:0, k:0 }`);
  assert.deepEqual(run(`syncRest('es')`), { n:0, w:1 });
  const st = run(`DB.st['${B2[0].id}']`);
  assert.equal(st.rest, undefined); assert.equal(st.reps, 0); assert.equal(st.rw, 1); assert.equal(st.due, T);
  assert.equal(st.h, undefined); assert.equal(st.h0, undefined); assert.equal(st.fp, undefined);
  assert.equal(st.lapses, 2, 'die Fehler bleiben gezählt');
  assert.equal(run(`stage(itemById('${B2[0].id}'))`), 'cloze');
  assert.ok(run(`dueItems('es').some(i => i.id === '${B2[0].id}')`));
  // Zwei richtige Lücken: morgen frei, aber ohne Marke für den ersten freien Versuch
  const answer = (type, ok) => run(`(() => { const it = itemById('${B2[0].id}'), ex = { type:'${type}', id:it.id };
    S.run = { kind:'daily', lang:'es', queue:[ex, { type:'gen', gen:'genus_es' }], idx:0, ok:0, bad:0, res:[], combo:0, best:0 }; S.view = 'run';
    prepCur(); S.run.cur.input = ${ok} ? ('${type}' === 'cloze' ? it.gap : it.target) : 'zzz'; S.run.cur.state = 'answer'; check(); next(); return DB.st[it.id]; })()`);
  answer('cloze', true);
  const s2 = answer('cloze', true);
  assert.equal(s2.reps, 2); assert.equal(s2.due, run('addDays(today(), 1)')); assert.equal(s2.fp, undefined); assert.equal(s2.rw, 1);
  const s3 = answer('free', true);
  assert.equal(s3.rw, undefined);
  assert.equal(run(`JSON.stringify(DB.ff || {})`), '{}', 'kein erster freier Versuch gezählt');
});

test('Am Ende einer Runde: Wer zum zweiten Mal nicht saß und über der Leiter liegt, ruht ab jetzt', () => {
  setup(-1, { lapses:1 });
  run(`S.run = { kind:'extra', lang:'es', res:[], ok:0, bad:0, wayBefore:null, queue:[], idx:0 }; DB.log[today()] = { es:{ n:1 } }; finishRun();`);
  assert.equal(run(`DB.st['${B2[0].id}'].rest`), undefined);
  run(`DB.st['${B2[0].id}'].lapses = 2; S.run = { kind:'extra', lang:'es', res:[], ok:0, bad:0, wayBefore:null, queue:[], idx:0 }; finishRun();`);
  assert.equal(run(`DB.st['${B2[0].id}'].rest`), T);
});

test('Backup einspielen gleicht ab; ältere Stände ohne Ruhen laden', () => {
  setup();
  const back = run('parseBackup(backupText())');
  run('applyBackup(' + JSON.stringify(back) + ')');
  assert.equal(run(`DB.st['${B2[0].id}'].rest`), T);
  assert.equal(run(`restCount('es')`), 1); assert.equal(run(`restCount('es', 'cambio')`), 1); assert.equal(run(`restCount('sv')`), 0);
});

test('Sichtbar: Themenblatt, „Wie du Fehler machst“ und „Behalten“ nennen ruhende Sätze', () => {
  setup(); run(`DB.st['${B2[1].id}'] = ${leech()}; syncRest('es')`);
  assert.match(text(run("topicNumbersHtml('es', 'cambio')")), /Neue Sätze kommen auf Stufe B1\. 2 Sätze der Stufe B2 ruhen, bis das Thema wieder so weit ist\./);
  setup(-2); run(`DB.st['${B1[0].id}'] = ${leech()}; syncRest('es')`);
  assert.match(text(run("topicNumbersHtml('es', 'cambio')")), /Neue Sätze kommen auf Stufe A2\. 2 Sätze der Stufen B1 und B2 ruhen, bis das Thema wieder dort ist\./);
  run(`delete DB.st['${B2[0].id}']; delete DB.st['${B2[1].id}']; syncRest('es')`);
  assert.match(text(run("topicNumbersHtml('es', 'cambio')")), /Ein Satz der Stufe B1 ruht, bis das Thema wieder so weit ist\./);
  run(`DB.st['${B2[0].id}'] = ${leech()}`);
  run(`DB.stair.es.cambio.o = -1; syncRest('es')`);
  assert.match(text(run("topicNumbersHtml('es', 'cambio')")), /Ein Satz der Stufe B2 ruht, bis das Thema wieder so weit ist\./);
  run(`S.errTab = 's'`);
  const e = text(run(`errorWaysHtml('es')`));
  assert.match(e, /Cambio[^·]*· ruht|· ruht/);
  assert.match(e, /„Ruht“: kommt wieder, wenn das Thema diese Stufe erreicht\./);
  run(`S.errTab = null`);
  // „Behalten“ (seit 24.141.0 ohne Absatz): eine Zeile, dass ruhende Sätze dort nicht mitzählen
  const rh = run(`retHtml('es', 0.74, 200, 148, 0.999)`).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  assert.match(rh, /Ein Satz über deinem Stand ruht gerade und zählt hier nicht mit\./);
  assert.doesNotMatch(rh, /Oft fallen|Meine ist auch richtig/);
});

test('Mindestens ein neuer Satz am Tag, auch bei großem Rückstand; ohne neue Sätze in der Länge keiner', () => {
  assert.equal(run('newToday(6, 0)'), 6); assert.equal(run('newToday(6, 9)'), 1); assert.equal(run('newToday(6, 40)'), 1);
  assert.equal(run('newToday(3, 40)'), 1); assert.equal(run('newToday(0, 0)'), 0);
});
