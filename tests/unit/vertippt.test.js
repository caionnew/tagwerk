// Autokorrektur und Vertippen (seit 24.155.0): einmal zögern bei einem Wort, das nach Tastatur aussieht, und „Vertippt“ nach dem Prüfen.
// Screenshot vom 13.12.: „La corrupción del aeropuerto …“ statt „construcción“, die Antwort war gewusst.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp({ voices:true });
app.run('buildBank()');
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const text = html => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replace(/ ([.,:])/g, '$1').trim();
const item = (lang, de) => app.get('BANK')[lang].find(i => i.de === de);
const FLUG = item('es', 'Der Bau des neuen Flughafens hat über eine Milliarde Euro gekostet.');
// Antworten nacheinander prüfen, bis gewertet ist; danach optional „Vertippt“ oder „Meine ist auch richtig“
const play = (ex, lang, inputs, then = '') => run(`(() => { DB = freshDB(); const ex = ${JSON.stringify(ex)};
  S.run = { kind:'daily', lang:'${lang}', queue:[ex], idx:0, ok:0, bad:0, res:[], combo:3, best:3 }; S.view = 'run';
  S.run.cur = { input:'', state:'answer' }; const steps = [];
  for (const t of ${JSON.stringify(inputs)}) {
    S.run.cur.input = t; check(); const c = S.run.cur;
    steps.push({ state:c.state, result:c.result, hesit:c.hesit ? c.hesit.typed : null, view:viewRun() });
    if (c.state === 'done') break;
  }
  const c = S.run.cur, out = { steps, fb:c.state === 'done' ? feedbackHtml(S.run, ex, c) : '' };
  if ('${then}' === 'slip') slipped(); else if ('${then}' === 'accept') selfAccept();
  else if ('${then}' === 'help') { hesitHelped(); out.helped = { result:S.run.cur.result, fb:feedbackHtml(S.run, ex, S.run.cur) }; }
  out.after = { ok:S.run.ok, bad:S.run.bad, combo:S.run.combo, res:(S.run.res || [])[0] || null, alts:(DB.st[ex.id] || {}).alts || [], slips:(DB.used || {}).slips || null };
  return out; })()`);
const FREE = { type:'free', id:FLUG.id };
const WRONG = 'La corrupción del aeropuerto nuevo costó más de mil millones de euros';

test('Screenshot vom 13.12.: erst zögern, das Wort mit Bedeutung nennen, die Lösung nicht', () => {
  const r = play(FREE, 'es', [WRONG]);
  const s = r.steps[0];
  assert.equal(s.state, 'answer'); assert.equal(s.hesit, 'corrupción');
  assert.match(text(s.view), /„corrupción“ heißt „Korruption“\. So gemeint\?/);
  assert.match(text(s.view), /So prüfen/);
  assert.ok(!/construcción/.test(s.view), 'die Lösung bleibt verborgen');
});

test('Nach dem Zögern: geändert zählt als richtig, „Hinweis gebraucht“ als fast richtig; unverändert falsch und ohne „Vertippt“', () => {
  const fixed = play(FREE, 'es', [WRONG, WRONG.replace('corrupción', 'construcción')], 'help');
  assert.equal(fixed.steps[1].result, 'ok');
  assert.match(text(fixed.fb), /Nach dem Hinweis auf „corrupción“\. Hinweis gebraucht/);
  assert.equal(fixed.helped.result, 'near');
  assert.match(text(fixed.helped.fb), /Zählt als fast richtig, mit dem Hinweis auf „corrupción“/);
  assert.deepEqual(fixed.after.slips, { hes:1, fixed:1, same:0, slip:0, help:1 });
  const same = play(FREE, 'es', [WRONG, WRONG]);
  assert.equal(same.steps[1].result, 'bad');
  assert.ok(!/data-a="slip"/.test(same.fb), 'so gemeint: kein „Vertippt“ für dieses Wort');
  assert.equal(same.after.slips.same, 1);
});

test('Kein Zögern: gleiche Grundform, passende Bedeutung, geprüfter Teil, kurze Wörter, Lücken', () => {
  const sus = (ex, input, lang) => run(`slipSuspect(${JSON.stringify(ex)}, ${JSON.stringify(input)}, '${lang}')`);
  assert.ok(sus(FREE, WRONG, 'es'));
  assert.equal(sus(FREE, WRONG.replace('costó', 'cuesta'), 'es'), null, 'andere Form von costar');
  assert.equal(sus(FREE, WRONG.replace('corrupción', 'obra'), 'es'), null, 'obra heißt auch Bau');
  assert.equal(sus(FREE, 'La construcción del aeropuerto nuevo costó más de mil miles de euros', 'es'), null, 'im geprüften Teil');
  assert.equal(sus({ type:'cloze', id:FLUG.id }, 'mil miles', 'es'), null, 'Lücke');
  // Unbekannt im Wörterbuch (seit 24.156.0): zögern ohne Bedeutung; ein Tippfehler im selben Wort nicht
  assert.deepEqual(sus(FREE, WRONG.replace('corrupción', 'contratación'), 'es'), { typed:'contratación', mean:'' });
  assert.equal(sus(FREE, WRONG.replace('corrupción', 'construccón'), 'es'), null, 'gleicher Wortanfang: Tippfehler');
  assert.match(text(play(FREE, 'es', [WRONG.replace('corrupción', 'contratación')]).steps[0].view), /„contratación“: so gemeint\?/);
  assert.equal(run(`[meaningFits('Bau, Konstruktion', 'Der Bau des neuen Flughafens'), meaningFits('kosten', 'hat viel gekostet'), meaningFits('Korruption', 'Der Bau des neuen Flughafens')]`).join(), 'true,true,false');
});

test('„Vertippt“: eine Stelle anders; zählt als richtig, Serie läuft weiter, die Fassung kommt nicht zu den Lösungen', () => {
  // Ohne Zögern (d und e sind Nachbartasten, aber andere Endbuchstaben): „Vertippt“ nach dem Prüfen
  const r = play(FREE, 'es', ['La construcción del aeropuerto nuevo costó más de mil millones de dólares'], 'slip');
  assert.equal(r.steps[0].result, 'bad');
  assert.match(r.fb, /data-a="slip">Vertippt</);
  assert.deepEqual([r.after.ok, r.after.bad, r.after.combo], [1, 0, 4]);
  assert.ok(r.after.res.good && !r.after.res.near, 'richtig, nicht fast richtig');
  assert.deepEqual(r.after.alts, []);
  assert.equal(r.after.slips.slip, 1);
  // Seit 24.156.0 auch bei einer Form desselben Wortes, im geprüften Teil, mit anderem Anfang, beim benannten Fehler, in der Lücke;
  // nicht bei zwei Stellen und nicht nach „So gemeint“
  const offered = (ex, input, yes = true) => assert.equal(/data-a="slip"/.test(play(ex, 'es', [input, input]).fb), yes, input);
  offered(FREE, 'La obra del aeropuerto nuevo costó más de mil millones de dólares', false);
  offered(FREE, WRONG, false);
  offered(FREE, 'La construcción del aeropuerto nuevo costó más de mil millones de euro');
  offered(FREE, 'La construcción del aeropuerto nuevo costó más de mil miles de euros');
  offered(FREE, 'La construcción del aeropuerto nuevo costó más de mil millones de libras');
  const TENSA = item('es', 'Die Sitzung wurde angespannt, als das Thema Gehälter aufkam.');
  offered({ type:'free', id:TENSA.id }, 'La reunión se puso tenso cuando salió el tema de los sueldos');
  offered({ type:'cloze', id:FLUG.id }, 'mil miles');
});

test('„Meine ist auch richtig“ hält die Serie jetzt auch', () => {
  const r = play(FREE, 'es', ['El aeropuerto nuevo costó más de mil millones de euros'], 'accept');
  assert.deepEqual([r.after.ok, r.after.combo], [1, 4]);
});

test('Erzeugte Aufgabe: „Vertippt“ misst gegen die nächste richtige Fassung, nicht gegen die gezeigte Standardlösung', () => {
  const d = { prompt:'Morgens vergisst du oft die Schlüssel.', answers:['På morgonen glömmer du ofta nycklarna.', 'Du glömmer ofta nycklarna på morgonen.'], label:'x', note:'n', pos:['morgonen', '*', 'du', 'ofta'], posLabel:'p' };
  const r = play({ type:'gen', gen:'inte', data:d }, 'sv', ['Du gömmer ofta nycklarna på morgonen.', 'Du gömmer ofta nycklarna på morgonen.']);
  assert.equal(r.steps[0].hesit, 'gömmer', 'gömmer heißt versteckt');
  const s = play({ type:'gen', gen:'inte', data:d }, 'sv', ['Du glömmer ofta nyckarna på morgonen.'], 'slip');
  assert.ok(s.after.res.good && !s.after.res.near);
  assert.match(s.fb, /data-a="slip"/);
});
