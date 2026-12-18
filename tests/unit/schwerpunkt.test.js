// Schwerpunkt der Woche (24.163.0): mehr Gewicht im Tagwerk bei gleicher Zahl Aufgaben, und sichtbar nach dem Tagwerk.
// Wunsch vom 18.12.: „Ich will nicht mehr Aufgaben, nur wenn dann Zusammenstellung.“ Vorher nahm er nur bis zu einem Drittel der
// neuen Sätze; seit der Rückstand die neuen bremst (newToday), war das ein Satz am Tag.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
run('buildBank()');
// nf Sätze im Thema ft und no Sätze aus anderen Themen fällig (verschieden lange überfällig); Schwerpunkt der Woche: focus
const setup = (ft, nf, no, focus) => run(`(() => { DB = freshDB(); S.lang = 'sv'; const t = today();
  const st = (i, k) => { DB.st[i.id] = { s:5, d:5, ivl:5, last:addDays(t, -6 - k), due:addDays(t, -1 - (k % 4)), reps:3, ok:3, bad:0, alts:[] }; };
  BANK.sv.filter(i => i.trap === '${ft}').slice(0, ${nf}).forEach(st);
  // Andere Themen je höchstens drei Sätze, damit ihr Viertel nie greift
  const per = {}; BANK.sv.filter(i => i.trap && i.trap !== '${ft}' && i.trap !== 'eigene' && (per[i.trap] = (per[i.trap] || 0) + 1) <= 3).slice(0, ${no}).forEach(st);
  DB.focus = { sv:{ trap:'${focus}', week:mondayOf(t) } };
})()`);
// Auswahl wie ohne Schwerpunkt (so zählt pickDue)
const plain = max => run(`(() => { const t = today(); return pickFrom(dueItems('sv'), ${max}, i => taskTopic({ id:i.id }), i => dayDiff(t, stOf(i.id).due)).map(i => i.trap); })()`);
const topicCount = (list, ft) => list.filter(t => t === ft).length;

test('Wiederholungen: gleiche Zahl, der Schwerpunkt bekommt bis zu einem Drittel statt einem Viertel, seine Sätze zuerst', () => {
  // Rückstand: 12 fällige im Schwerpunkt, 40 andere, Platz für 20
  setup('kollok', 12, 40, 'kollok');
  const without = plain(20), withF = run(`pickDue('sv', 20).map(i => i.trap)`);
  assert.equal(withF.length, without.length);
  assert.equal(withF.length, 20);
  assert.ok(topicCount(without, 'kollok') <= 5, 'ohne Schwerpunkt höchstens ein Viertel');
  assert.equal(topicCount(withF, 'kollok'), 7, 'mit Schwerpunkt ein Drittel von 20');
  // Ohne Rückstand bleibt die Zahl auch dann gleich, wenn das Viertel Sätze des Schwerpunkts zurückhielte
  setup('kollok', 9, 4, 'kollok');
  const a = plain(20).length;
  assert.ok(topicCount(plain(20), 'kollok') < 7);
  assert.equal(run(`pickDue('sv', 20).length`), a);
  assert.equal(topicCount(run(`pickDue('sv', 20).map(i => i.trap)`), 'kollok'), Math.min(7, a));
});
test('Vorschau und Tagwerk zählen gleich: Der erste Tag der Vorschau ist die Zahl im Tagwerk', () => {
  setup('kollok', 12, 40, 'kollok');
  assert.equal(run(`reviewPlan('sv', today(), 1)[0].n`), run(`pickDue('sv', size().maxRev).length`));
});
test('Tagwerk: gleich viele Aufgaben; „Fehler finden“ und „Umbauen“ fragen nach dem Schwerpunkt, seine eigene Übung ist die des Tages', () => {
  const plan = () => run(`(() => { S.dailyPlanCache = null; const p = dailyPlan('sv'); return { n:p.queue.length, gen:p.gen, drills:p.queue.filter(x => x.type === 'gen').map(x => x.gen + (x.focus ? ':' + x.focus : '')) }; })()`);
  // Schwerpunkt Feste Verbindungen (ohne eigene Übung, nichts davon fällig): Generator des Tages wie immer
  setup('tempus', 6, 20, 'kollok');
  const a = plan();
  assert.equal(a.gen, run(`dayGen('sv')`));
  setup('tempus', 6, 20, 'tempus');
  const b = plan();
  assert.equal(b.n, a.n);
  assert.equal(b.drills.length, a.drills.length);
  assert.equal(b.gen, 'tempus');
  assert.ok(b.drills.includes('spot_sv:tempus') && b.drills.includes('trans_sv:tempus'), b.drills.join());
});
test('makeFresh mit Schwerpunkt: Aufgabe aus dem Thema, sonst wie immer', () => {
  run(`DB = freshDB();`);
  for (let k = 0; k < 5; k++) {
    assert.equal(run(`makeFresh('spot_es', 'perfecto').trap`), 'perfecto');
    const d = run(`makeFresh('trans_es', 'perfecto')`);
    assert.ok(d.trap === 'perfecto' || d.parts.some(p => p.t === 'perfecto'));
  }
  // „Umbauen“ hat nichts zu festen Verbindungen: eine gewöhnliche Aufgabe
  assert.equal(run(`makeFresh('trans_sv', 'kollok').kind`), 'trans');
});
test('Heute nach dem Tagwerk: Schwerpunkt mit den Aufgaben seit Montag, antippen übt das Thema', () => {
  run(`(() => { DB = freshDB(); DB.st = {}; S.lang = 'sv'; S.run = null; S.dailyRun = null; const t = today(); DB.focus = { sv:{ trap:'kollok', week:mondayOf(t) } };
    DB.done = { [t]:true }; DB.doneLang = { [t]:{ sv:true } }; DB.log = { [t]:{ sv:{ n:27, secs:900 } } };
    DB.tlog = { [t]:{ sv:{ 'p:kollok':[4, 1] } } }; if (mondayOf(t) !== t) DB.tlog[mondayOf(t)] = { sv:{ 'p:kollok':[9, 1] } }; })()`);
  const h = run('viewHome()'), mon = run('mondayOf(today()) !== today()');
  const n = mon ? 13 : 4, k = mon ? 2 : 1;
  assert.match(h, new RegExp(`<button type="button" class="row" data-a="trapgo" data-l="sv" data-t="kollok"><span class="txt"><span class="rt">Schwerpunkt der Woche: Feste Verbindungen</span><span class="rd">Diese Woche ${n} Aufgaben, ${k} falsch\\. 10 weitere üben</span>`));
  assert.ok(h.indexOf('data-t="kollok"') < h.indexOf('<span class="rt">Weiter üben</span>'));
  // Vor dem Tagwerk wie bisher die Zeile mit „Ändern“, keine Zeile in der Liste
  run(`DB.done = {}; DB.doneLang = {};`);
  assert.doesNotMatch(run('viewHome()'), /data-a="trapgo" data-l="sv"/);
});
test('Rundenende und Themenliste: Kennzeichen am Schwerpunkt, am Rundenende auch, wenn das Thema sonst zugeklappt wäre', () => {
  const tops = run(`TRAPS.sv.filter(t => t.kind !== 'gen' && BANK.sv.some(i => i.trap === t.id)).slice(0, 8).map(t => t.id)`);
  const ft = tops[7];
  const html = run(`(() => { DB = freshDB(); S.lang = 'sv'; DB.focus = { sv:{ trap:'${ft}', week:mondayOf(today()) } }; S.topicsAll = false; S.topicOpen = null;
    const res = ${JSON.stringify(tops)}.map(tr => ({ id:BANK.sv.find(i => i.trap === tr).id, good:true }));
    S.run = { kind:'daily', lang:'sv', queue:[], idx:0, ok:8, bad:0, res, combo:0, best:0, stamped:true }; S.view = 'runDone'; return topicsHtml(S.run); })()`);
  const row = html.split('<button type="button" class="row trow').find(x => x.includes(`data-k="${ft}"`)) || '';
  assert.match(row, /<span class="rt">[^<]+ <span class="mfocus">Schwerpunkt<\/span><\/span>/);
  assert.equal((html.match(/class="mfocus"/g) || []).length, 1);
  assert.equal((html.match(/class="row trow/g) || []).length, 6, 'fünf Zeilen und der Schwerpunkt');
  assert.match(html, /und 2 weitere Themen ohne Fehler/);
  // Themenliste in Fortschritt: am Thema, im Vorlesetext genannt
  run(`(() => { DB.tlog = { [today()]: { sv: Object.fromEntries(${JSON.stringify(tops)}.map(t => ['p:' + t, [20, 3]])) } }; })()`);
  const list = run(`topicListHtml('sv')`);
  assert.ok(list.includes(`<span class="mfocus">Schwerpunkt</span>`));
  assert.match(list, /, Schwerpunkt der Woche"/);
  // Themenblatt: Kopf „Thema · Schwerpunkt der Woche“
  run(`openTopic('sv', '${ft}')`);
  assert.match(run('topicSheetHtml(S.pop)'), /<p class="find-k">Thema · Schwerpunkt der Woche<\/p>/);
});
