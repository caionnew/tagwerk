// Uhrzeit und Preis hören im Tagwerk: Abspielen beim Erscheinen nur bei „Lösung vorlesen“, „Ohne Ton“ für den Rest der Runde.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp({ voices:true });
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const hear = (num, say) => `{ type:'gen', gen:'time_sv', data:{ kind:'time', mode:'hear', say:'${say}', num:${num}, answers:['${num}'], full:'${say}', note:'', label:'Hör zu und schreib den Preis als Zahl', trap:'zahl' } }`;
const clock = `{ type:'gen', gen:'time_sv', data:{ kind:'time', mode:'hear', say:'Klockan är kvart över sju.', clock:'7:15', h:7, m:15, answers:['7:15'], full:'Klockan är kvart över sju.', note:'', label:'Hör zu und schreib die Uhrzeit als Zahl', trap:'zeit' } }`;
const setup = autoplay => app.run(`DB.settings.autoplay = ${autoplay}; DB.run = null;
  S.run = { kind:'daily', lang:'sv', idx:0, ok:0, bad:0, res:[], missed:[], queue:[${hear(47, 'Det kostar fyrtiosju kronor.')}, ${clock}, { type:'dict', id:BANK.sv[0].id }, ${hear(63, 'Det kostar sextiotre kronor.')}], cur:{ state:'answer', result:null, intro:true } };`);

test('Spielt selbst ab: Hördiktat immer, Uhrzeit und Preis nur bei „Lösung vorlesen“, nie nach „Ohne Ton“', () => {
  setup(true);
  assert.deepEqual(run(`S.run.queue.map(ex => selfPlays(S.run, ex))`), ['say', 'say', 'item', 'say']);
  setup(false);
  assert.deepEqual(run(`S.run.queue.map(ex => selfPlays(S.run, ex))`), ['', '', 'item', '']);
  setup(true);
  app.run(`goQuiet(S.run)`);
  assert.deepEqual(run(`S.run.queue.map(ex => selfPlays(S.run, ex))`), ['', '', 'item', '']);
});
test('„Ohne Ton“: diese Aufgabe als Lesevariante mit derselben Zahl, die folgenden ebenso, auch über einen Neustart', () => {
  setup(true);
  app.run(`goQuiet(S.run)`);
  assert.deepEqual(run(`(({ mode, label, num, answers, say }) => ({ mode, label, num, answers, say }))(S.run.queue[0].data)`),
    { mode:'read', label:'Schreib den Preis als Zahl', num:47, answers:['47'], say:'Det kostar fyrtiosju kronor.' });
  assert.equal(run(`S.run.queue[1].data.mode`), 'hear');
  app.run(`S.run.idx = 1; prepCur()`);
  assert.deepEqual(run(`[S.run.queue[1].data.mode, S.run.queue[1].data.label, S.run.queue[1].data.answers[0]]`), ['read', 'Schreib die Uhrzeit als Zahl', '7:15']);
  assert.equal(run(`DB.run.quiet`), true);
  app.run(`restoreRun()`);
  assert.equal(run(`S.dailyRun.quiet`), true);
  // Ohne „Ohne Ton“ bleibt die Hörvariante
  setup(true);
  app.run(`S.run.idx = 3; prepCur()`);
  assert.equal(run(`S.run.queue[3].data.mode`), 'hear');
});
// 24.126.0: bei „Fortgeschritten“ war „z. B.“ im Platzhalter der einzige deutsche Rest der Aufgabe
test('Platzhalter der Zahlenfelder: „z. B.“ bis „Mittel“, bei „Fortgeschritten“ t.ex. und p. ej.', () => {
  const ph = (niv, lang, idx = 0) => { app.run(`DB.settings.niveau = '${niv}'`); setup(false); app.run(`S.run.lang = '${lang}'; S.run.idx = ${idx}; prepCur()`);
    return (run(`viewRun()`).match(/id="answer"[^>]*placeholder="([^"]*)"/) || [])[1]; };
  try {
    assert.equal(ph('mittel', 'sv'), 'z. B. 47');
    assert.equal(ph('grund', 'es'), 'z. B. 47');
    assert.equal(ph('fort', 'sv'), 't.ex. 47');
    assert.equal(ph('fort', 'sv', 1), 't.ex. 7.45');
    assert.equal(ph('fort', 'es'), 'p. ej. 47');
  } finally { app.run(`DB.settings.niveau = 'mittel'`); }
});
test('„Ohne Ton“: kein Vorlesen der Lösung mehr in dieser Runde; der Knopf steht nur vor dem Prüfen da', () => {
  setup(true);
  app.run(`globalThis.__said = []; speechSynthesis.speak = u => __said.push(u.text); speechSynthesis.cancel = () => {};`);
  app.run(`autoSpeak(S.run, S.run.queue[0])`);
  assert.equal(run(`__said.length`), 1);
  app.run(`goQuiet(S.run); autoSpeak(S.run, S.run.queue[0])`);
  assert.equal(run(`__said.length`), 1);
  setup(true);
  const html = run(`viewRun()`);
  assert.match(html, /data-a="tquiet"[^>]*>.*Ohne Ton<\/button>/);
  app.run(`S.run.cur = { state:'done', result:'ok', input:'47' }`);
  assert.doesNotMatch(run(`viewRun()`), /data-a="tquiet"/);
});
