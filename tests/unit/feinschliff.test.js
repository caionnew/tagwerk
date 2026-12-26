// Feinschliff vom 29.11. (24.111.0): kein Text, wo die Oberfläche für sich spricht; Thema in der Rückmeldung öffnet das
// Themenblatt; „Behalten“ erst mit Quote; Sprachen-Kachel allein in voller Breite.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp, ruleOf } = require('../helpers/load.js');
const app = loadApp();
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const text = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

test('Rückmeldung einer Grammatik-Aufgabe im Tagwerk: die Zeile „Regel“ öffnet das Themenblatt', () => {
  const fb = run(`(() => { DB = freshDB(); S.lang = 'sv'; const ex = { type:'gen', gen:'prep_sv', data:GENS.prep_sv.make() };
    S.run = { kind:'quick', lang:'sv', queue:[ex], idx:0, ok:0, bad:0, res:[], combo:0, best:0 }; S.view = 'run';
    S.run.cur = { input:'zzz qqq', state:'answer', hesitDone:true }; check(); return feedbackHtml(S.run, ex, S.run.cur); })()`);
  assert.deepEqual(ruleOf(fb), ['Regel', 'prep']); assert.match(fb, /<span class="fbr-t">Verben mit Präposition<\/span><\/button>$/, 'am Fuß der Karte');
  // Das Themenblatt öffnet sich in der Runde ohne „10 Aufgaben üben“
  run(`openTopic('sv', 'prep')`);
  assert.equal(run('S.pop.type'), 'topic');
  assert.doesNotMatch(run(`topicSheetHtml(S.pop)`), /10 Aufgaben üben/);
  run('S.pop = null; S.run = null; S.view = "home"');
});
test('„Behalten, letzte 30 Tage“ erst ab 10 Wiederholungen, ohne Platzhaltertext', () => {
  run(`DB = freshDB(); S.lang = 'sv'; S.ptab = 'sv'; S.view = 'progress'; DB.log = { [today()]: { sv:{ n:5, rev:4, revOk:3 } } };`);
  let h = text(run('viewProgress()'));
  assert.doesNotMatch(h, /Behalten, letzte 30 Tage|Noch keine Wiederholungen|Ab 10 gibt es/);
  run(`DB.log = { [today()]: { sv:{ n:20, rev:12, revOk:10 } } };`);
  h = text(run('viewProgress()'));
  assert.match(h, /Behalten, letzte 30 Tage 83 ?% .* 10 von 12 fälligen Sätzen beim ersten Versuch gewusst\./);
});
test('Sprachen im Überblick: Kachel allein in voller Breite, antippbar', () => {
  run(`DB = freshDB(); const id = BANK.sv[0].id; DB.st[id] = { s:3, d:5, ivl:3, last:today(), due:addDays(today(), 3), reps:1, ok:1, bad:0, alts:[] }; DB.log = { [today()]: { sv:{ n:5 } } }; S.ptab = 'all';`);
  const h = run('viewProgress()');
  assert.match(h, /<div class="langsums one"><button type="button" class="langsum" data-a="ptab" data-t="sv">/);
});
test('Land & Leute ohne Bedienhinweis', () => {
  run(`DB = freshDB(); S.lang = 'sv';`);
  const h = text(run(`viewKultur('home')`));
  assert.match(h, /Land &amp; Leute Alle 33 Ohne deutsches Wort \d+/);
  assert.doesNotMatch(h, /übernimmt/);
});
