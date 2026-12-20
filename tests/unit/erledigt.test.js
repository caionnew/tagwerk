// Für neue Sätze erledigt (26.12.2, Frage vom 20.12.: „irgendwann sollte ein Thema erledigt sein“): oberste Sprosse, von den letzten
// mindestens 8 Messungen dort 80 % richtig, nicht klar über dem Schnitt. Dann neue Sätze des Themas erst, wenn die anderen keine haben.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp({ voices:true });
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const BANK = app.get('BANK');
const reset = extra => run(`(() => { DB = freshDB(); DB.stairBase = { sv:2, es:2 }; ${extra || ''}; return true; })()`);
const done = lang => run(`[...topicsDone('${lang}')]`);
function first(lang, trap, lvl, ok){
  const it = BANK[lang].find(i => i.trap === trap && i.lvl === lvl && !i.own && !i.tat && !run(`!!DB.st['${i.id}']`));
  return run(`(() => { const ex = { type:'cloze', id:${JSON.stringify(it.id)} };
    S.run = { kind:'daily', lang:'${lang}', queue:[ex, { type:'gen', gen:'genus_${lang}' }], idx:0, ok:0, bad:0, res:[], combo:0, best:0 }; S.view = 'run';
    prepCur(); S.run.cur.input = ${JSON.stringify(ok ? it.gap : 'zzz')}; S.run.cur.state = 'answer'; check(); next(); return DB.stair; })()`);
}

test('Oberste Sprosse merkt die letzten zehn Ergebnisse; ein Fehler dort heißt eine Sprosse tiefer', () => {
  reset("DB.stair = { es:{ cambio:{ o:1, k:0 } } }");
  first('es', 'cambio', 3, true); first('es', 'cambio', 3, true);
  assert.equal(run('DB.stair.es.cambio.h'), '11');
  first('es', 'cambio', 3, false);
  assert.deepEqual(run('DB.stair.es.cambio'), { o:0, k:0, h:'110' });
  // Tiefer nicht mitgezählt
  first('es', 'cambio', 3, true);
  assert.equal(run('DB.stair.es.cambio.h'), '110');
  reset("DB.stair = { es:{ cambio:{ o:1, k:0, h:'1111111111' } } }");
  first('es', 'cambio', 3, true);
  assert.equal(run('DB.stair.es.cambio.h').length, 10);
});
test('Erledigt: oben, mindestens 8 Messungen mit 80 %, nicht klar über dem Schnitt', () => {
  const at = (h, o = 1) => { reset(`DB.stair = { es:{ cambio:{ o:${o}, k:0, h:'${h}' } } }`); return done('es').includes('cambio'); };
  assert.equal(at('11111111'), true);
  assert.equal(at('1111111'), false, 'erst ab 8');
  assert.equal(at('1101111011'), true, '8 von 10');
  assert.equal(at('1100111011'), false, '7 von 10');
  assert.equal(at('11111111', 0), false, 'nicht oben');
  // Klar über dem Schnitt (Wiederholungen gehen schief): wieder offen
  reset(`DB.stair = { es:{ cambio:{ o:1, k:0, h:'1111111111' } } }; const t = today(); DB.tlog = { [t]:{ es:{ 'p:cambio':[60, 30], 'p:reflexivo':[60, 3], 'p:pasado':[60, 3], 'p:perfecto':[60, 3], 'p:subjuntivo':[60, 3], 'p:porpara':[60, 3] } } }`);
  assert.ok(run(`clearSet('es').has('cambio')`));
  assert.ok(!done('es').includes('cambio'));
});
test('Neue Sätze: ein erledigtes Thema erst, wenn die anderen keine mehr haben; „Thema üben“ nimmt es weiter', () => {
  reset("DB.stair = { es:{ cambio:{ o:1, k:0, h:'1111111111' } } }");
  const picks = run(`Array.from({ length:20 }, () => pickNew('es', 6).map(i => i.trap)).flat()`);
  assert.ok(!picks.includes('cambio'), picks.join(' '));
  assert.ok(run(`pickNew('es', 10, 'cambio').length`) > 0, 'gezielt üben geht');
  // Alle anderen Sätze geübt: dann doch cambio
  run(`BANK.es.forEach(i => { if (i.trap !== 'cambio' && !i.own && !i.tat) DB.st[i.id] = { s:5, d:5, last:today(), ivl:5, due:addDays(today(), 5), reps:3, ok:3, bad:0, alts:[] }; })`);
  assert.ok(run(`pickNew('es', 4)`).every(i => i.trap === 'cambio'));
});
test('Themenblatt „Deine Zahlen“: erledigt statt der Stufe; oben vorher der Stand dort', () => {
  const txt = extra => { reset(extra); return run(`topicNumbersHtml('es', 'cambio', false)`).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '); };
  assert.match(txt("DB.stair = { es:{ cambio:{ o:1, k:0, h:'1101111111' } } }"), /Für neue Sätze erledigt: Auf der obersten Stufe waren 9 der letzten 10 ersten Versuche richtig\. Neue kommen erst wieder, wenn andere Themen keine mehr haben\./);
  assert.match(txt("DB.stair = { es:{ cambio:{ o:1, k:0, h:'1101' } } }"), /Neue Sätze kommen auf B2, frei übersetzt schon nach einer Lücke; erste Versuche dort: 3 von 4 richtig, erledigt ab 8 Versuchen mit mindestens 80\s%\./);
  // Oben genug richtig, aber bei den Wiederholungen klar über dem Schnitt: der Grund statt der Schwelle
  assert.match(txt(`DB.stair = { es:{ cambio:{ o:1, k:0, h:'1101111111' } } }; DB.tlog = { [today()]:{ es:{ 'p:cambio':[60, 30], 'p:reflexivo':[60, 3], 'p:pasado':[60, 3], 'p:perfecto':[60, 3], 'p:subjuntivo':[60, 3], 'p:porpara':[60, 3] } } }`),
    /erste Versuche dort: 9 von 10 richtig, aber bei den Wiederholungen liegt das Thema klar über deinem Fehlerschnitt\./);
  assert.doesNotMatch(txt(''), /erledigt/);
});
