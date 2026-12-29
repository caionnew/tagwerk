// Autokorrektur und „Doch gewusst“: einmal zögern bei einem Wort, das nach Tastatur aussieht (seit 24.155.0), und nach jeder falschen
// Antwort „Doch gewusst“ (seit 24.162.0, vorher „Vertippt“ bei genau einer anderen Stelle). Screenshot vom 13.12.: „La corrupción del
// aeropuerto …“ statt „construcción“, die Antwort war gewusst. Wunsch vom 18.12.: immer sagen können „ich hatte doch recht“, auch bei
// abgeschnittenem Wort oder zu früh auf Prüfen; „Meine ist auch richtig“ weniger prominent.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp({ voices:true });
app.run('buildBank()');
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const text = html => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replace(/ ([.,:])/g, '$1').trim();
const item = (lang, de) => app.get('BANK')[lang].find(i => i.de === de);
const FLUG = item('es', 'Der Bau des neuen Flughafens hat über eine Milliarde Euro gekostet.');
// Antworten nacheinander prüfen, bis gewertet ist; danach optional „Doch gewusst“ (auch zweimal: zurücknehmen), „Meine ist auch richtig“
// (nach „Doch gewusst“) oder „Hinweis gebraucht“, dann „Weiter“
const play = (ex, lang, inputs, then = '') => run(`(() => { DB = freshDB(); const ex = ${JSON.stringify(ex)};
  S.run = { kind:'daily', lang:'${lang}', queue:[ex], idx:0, ok:0, bad:0, res:[], combo:3, best:3 }; S.view = 'run';
  S.run.cur = { input:'', state:'answer' }; const steps = [];
  for (const t of ${JSON.stringify(inputs)}) {
    S.run.cur.input = t; check(); const c = S.run.cur;
    steps.push({ state:c.state, result:c.result, hesit:c.hesit ? c.hesit.typed : null, view:viewRun() });
    if (c.state === 'done') break;
  }
  const c = S.run.cur, out = { steps, fb:c.state === 'done' ? feedbackHtml(S.run, ex, c) : '' };
  for (const step of '${then}'.split(',').filter(Boolean)) {
    if (step === 'knew') { knewToggle(); out.knew = { result:S.run.cur.result, view:viewRun(), combo:S.run.combo, best:S.run.best }; }
    else if (step === 'accept') selfAccept();
    else if (step === 'next') next();
    else if (step === 'help') { hesitHelped(); out.helped = { result:S.run.cur.result, fb:feedbackHtml(S.run, ex, S.run.cur) }; }
  }
  out.after = { ok:S.run.ok, bad:S.run.bad, combo:S.run.combo, res:(S.run.res || [])[0] || null, alts:(DB.st[ex.id] || {}).alts || [], slips:(DB.used || {}).slips || null };
  return out; })()`);
const FREE = { type:'free', id:FLUG.id };
const WRONG = 'La corrupción del aeropuerto nuevo costó más de mil millones de euros';

test('Screenshot vom 13.12.: erst zögern, das Wort mit Bedeutung nennen, die Lösung nicht', () => {
  const r = play(FREE, 'es', [WRONG]);
  const s = r.steps[0];
  assert.equal(s.state, 'answer'); assert.equal(s.hesit, 'corrupción');
  assert.match(text(s.view), /corrupción heißt „Korruption“\. So gemeint\?/);
  assert.match(text(s.view), /Trotzdem prüfen/);
  assert.ok(!/construcción/.test(s.view), 'die Lösung bleibt verborgen');
});

test('Nach dem Zögern: geändert zählt als richtig, „Hinweis gebraucht“ als fast richtig; unverändert falsch, „Doch gewusst“ bleibt', () => {
  const fixed = play(FREE, 'es', [WRONG, WRONG.replace('corrupción', 'construcción')], 'help');
  assert.equal(fixed.steps[1].result, 'ok');
  assert.match(text(fixed.fb), /Nach dem Hinweis auf corrupción\. Hinweis gebraucht/);
  assert.equal(fixed.helped.result, 'near');
  assert.match(text(fixed.helped.fb), /Zählt als fast richtig, mit dem Hinweis auf corrupción/);
  assert.deepEqual(fixed.after.slips, { hes:1, fixed:1, same:0, slip:0, help:1 });
  const same = play(FREE, 'es', [WRONG, WRONG]);
  assert.equal(same.steps[1].result, 'bad');
  assert.match(same.steps[1].view, /data-a="knew"/, 'auch nach „So gemeint“: Der Grund kann ein anderer sein');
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
  assert.match(text(play(FREE, 'es', [WRONG.replace('corrupción', 'contratación')]).steps[0].view), /contratación: so gemeint\?/);
  assert.equal(run(`[meaningFits('Bau, Konstruktion', 'Der Bau des neuen Flughafens'), meaningFits('kosten', 'hat viel gekostet'), meaningFits('Korruption', 'Der Bau des neuen Flughafens')]`).join(), 'true,true,false');
});

test('„Doch gewusst“: bleibt stehen, grün, zurücknehmbar; zählt bei „Weiter“ als richtig, Serie läuft, die Fassung kommt nicht zu den Lösungen', () => {
  const input = 'La construcción del aeropuerto nuevo costó más de mil millones de dólares';
  const r = play(FREE, 'es', [input], 'knew,next');
  assert.equal(r.steps[0].result, 'bad');
  assert.match(r.steps[0].view, /data-a="knew" aria-pressed="false">Doch gewusst</);
  assert.doesNotMatch(r.steps[0].view, /data-a="slip"|Vertippt|data-a="accept"/, '„Meine ist auch richtig“ erst nach „Doch gewusst“');
  // Gedrückt: Urteil grün, Lösung und Erklärung bleiben, Knopf gedrückt, „Meine ist auch richtig“ als Verweis; noch nicht gezählt
  assert.equal(r.knew.result, 'bad');
  assert.match(r.knew.view, /<span class="verdict v-ok">Doch gewusst<\/span>/);
  assert.match(r.knew.view, /data-a="knew" aria-pressed="true">✓ Doch gewusst</);
  assert.match(r.knew.view, /<button type="button" class="link" data-a="accept">Meine ist auch richtig<\/button>/);
  assert.match(text(r.knew.view), /dólares/, 'deine Antwort mit der Korrektur bleibt stehen');
  assert.equal(r.knew.combo, 4, 'die Serie läuft gleich weiter');
  assert.deepEqual([r.after.ok, r.after.bad, r.after.combo], [1, 0, 4]);
  assert.ok(r.after.res.good && !r.after.res.near, 'richtig, nicht fast richtig');
  assert.deepEqual(r.after.alts, []);
  assert.equal(r.after.slips.knew, 1); assert.equal(r.after.slips.slip, 1, 'genau eine Stelle anders: wie „Vertippt“ gezählt');
  // Zurückgenommen: wieder falsch, Serie bei null, Bestwert wie vorher, nichts gezählt
  const back = play(FREE, 'es', [input], 'knew,knew');
  assert.match(back.knew.view, /class="verdict v-bad">Falsch</);
  assert.match(back.knew.view, /aria-pressed="false">Doch gewusst</);
  assert.deepEqual([back.knew.combo, back.knew.best], [0, 3]);
  const backNext = play(FREE, 'es', [input], 'knew,knew,next');
  assert.deepEqual([backNext.after.ok, backNext.after.bad], [0, 1]);
  assert.equal((backNext.after.slips || {}).knew, undefined);
});

test('„Doch gewusst“ bei jeder falschen Antwort, auch bei mehreren Stellen, Auswahl und Lücke; nicht nach „Weiß ich nicht“', () => {
  const offered = (ex, input, lang = 'es') => assert.match(play(ex, lang, [input, input]).steps.pop().view, /data-a="knew"/, input);
  // Zwei Stellen, Wort abgeschnitten, zu früh geprüft: bis 24.161.0 ohne „Vertippt“
  offered(FREE, 'La obra del aeropuerto nuevo costó más de mil millones de dólares');
  offered(FREE, 'La construcción del aeropuerto nuevo costó más de mil mill');
  offered(FREE, 'La construcción del');
  offered({ type:'cloze', id:FLUG.id }, 'mil miles');
  const r = play(FREE, 'es', ['La construcción del aeropuerto nuevo costó más de mil millones de dólares'], 'knew,next');
  assert.equal(r.after.slips.slip, 1);
  const two = play(FREE, 'es', ['La obra del aeropuerto nuevo costó más de mil millones de dólares'], 'knew,next');
  assert.deepEqual([two.after.ok, two.after.slips.knew, two.after.slips.slip || 0], [1, 1, 0], 'zwei Stellen: gewusst, aber nicht als Vertippen gezählt');
  // Auswahl (Genus): verrutscht
  const g = run(`(() => { DB = freshDB(); const d = GENS.genus_sv.make(); const ex = { type:'gen', gen:'genus_sv', data:d };
    S.run = { kind:'quick', lang:'sv', queue:[ex], idx:0, ok:0, bad:0, res:[], combo:0, best:0 }; S.view = 'run'; S.run.cur = { input:'', state:'answer' };
    choose(d.options.find(o => o !== d.answer)); const v = viewRun(); knewToggle(); next(); return { v, ok:S.run.ok, gen:DB.gen.genus_sv }; })()`);
  assert.match(g.v, /data-a="knew"/); assert.doesNotMatch(g.v, /data-a="accept"/);
  assert.equal(g.ok, 1); assert.deepEqual([g.gen.ok, g.gen.bad], [1, 0]);
  // Weiß ich nicht: kein „Doch gewusst“
  const gave = run(`(() => { DB = freshDB(); const ex = ${JSON.stringify(FREE)}; S.run = { kind:'daily', lang:'es', queue:[ex], idx:0, ok:0, bad:0, res:[], combo:0, best:0 }; S.view = 'run';
    S.run.cur = { input:'', state:'answer' }; giveUp(); const v = viewRun(); knewToggle(); return { v, knew:!!S.run.cur.knew }; })()`);
  assert.doesNotMatch(gave.v, /data-a="knew"/); assert.equal(gave.knew, false);
});

test('„Doch gewusst“ übersteht den Neustart mitten in der Rückmeldung', () => {
  const v = run(`(() => { DB = freshDB(); const ex = ${JSON.stringify(FREE)};
    S.run = { kind:'daily', lang:'es', queue:[ex], idx:0, ok:0, bad:0, res:[], combo:0, best:0, secs:0 }; prepCur(); S.view = 'run';
    S.run.cur.input = 'La construcción del aeropuerto nuevo costó más de mil millones de dólares'; check(); knewToggle();
    DB = JSON.parse(JSON.stringify(DB)); runsFromDB(); resumeDaily(); const v = viewRun(); next(); return { v, ok:S.run.ok }; })()`);
  assert.match(v.v, /aria-pressed="true">✓ Doch gewusst</);
  assert.equal(v.ok, 1);
});

test('„Meine ist auch richtig“ (nach „Doch gewusst“) hält die Serie und kommt zu den Lösungen', () => {
  const r = play(FREE, 'es', ['El aeropuerto nuevo costó más de mil millones de euros'], 'knew,accept');
  assert.deepEqual([r.after.ok, r.after.combo], [1, 4]);
  assert.deepEqual(r.after.alts, ['El aeropuerto nuevo costó más de mil millones de euros']);
  assert.equal((r.after.slips || {}).knew, undefined, 'eine Lösung, kein Vertippen');
});

test('Erzeugte Aufgabe: die eine andere Stelle misst gegen die nächste richtige Fassung, nicht gegen die gezeigte Standardlösung', () => {
  const d = { prompt:'Morgens vergisst du oft die Schlüssel.', answers:['På morgonen glömmer du ofta nycklarna.', 'Du glömmer ofta nycklarna på morgonen.'], label:'x', note:'n', pos:['morgonen', '*', 'du', 'ofta'], posLabel:'p' };
  const r = play({ type:'gen', gen:'inte', data:d }, 'sv', ['Du gömmer ofta nycklarna på morgonen.', 'Du gömmer ofta nycklarna på morgonen.']);
  assert.equal(r.steps[0].hesit, 'gömmer', 'gömmer heißt versteckt');
  const s = play({ type:'gen', gen:'inte', data:d }, 'sv', ['Du glömmer ofta nyckarna på morgonen.'], 'knew,next');
  assert.ok(s.after.res.good && !s.after.res.near);
  assert.equal(s.after.slips.slip, 1);
});
test('„Meine ist auch richtig“ nur, wo es mehrere richtige Fassungen geben kann (bis 26.12.34 zwölf Browser-Tests)', () => {
  for (const [gen, shown] of [['serestar', false], ['porpara', false], ['conj', false], ['np', true], ['tempus', true], ['inte', true], ['trans_sv', true], ['spot_sv', false], ['genus_sv', false], ['det_es', true], ['verbind_sv', false], ['prep_es', false]])
    for (let k = 0; k < 6; k++) {
      const data = JSON.parse(app.run(`JSON.stringify(GENS['${gen}'].make())`)), can = app.run(`canAcceptMine({ type:'gen', gen:'${gen}', data:${JSON.stringify(data)} }, { result:'bad', input:'zzz' })`);
      assert.equal(can, shown && !data.gap, `${gen}: ${data.full}`);
    }
  assert.equal(app.run(`canAcceptMine({ type:'free' }, { result:'bad', input:'', gaveUp:true })`), false, 'nach „Weiß ich nicht“ nie');
});
test('Uhrzeit in Worten: „Meine ist auch richtig“ nach „Doch gewusst“, beim Hören (Zahl) nicht', () => {
  const write = { type:'gen', gen:'time_sv', data:{ kind:'time', mode:'write', clock:'8:15', answers:['kvart över åtta'], full:'Klockan är kvart över åtta.', note:'', label:'', trap:'zeit' } };
  const hear = { type:'gen', gen:'time_sv', data:{ kind:'time', mode:'hear', say:'Klockan är kvart över sju.', clock:'7:15', h:7, m:15, answers:['7:15'], full:'Klockan är kvart över sju.', note:'', label:'', trap:'zeit' } };
  const w = play(write, 'sv', ['zzz'], 'knew');
  assert.doesNotMatch(w.fb, /data-a="accept"/);
  assert.match(w.knew.view, /data-a="accept"/);
  const h = play(hear, 'sv', ['9:30'], 'knew');
  assert.match(h.knew.view, /data-a="knew"/);
  assert.doesNotMatch(h.knew.view, /data-a="accept"/);
});

test('Feste Auswahl (ser oder estar, por oder para, den/det/de): etwas ganz anderes fragt nach, statt falsch zu zählen', () => {
  // Screenshot vom 26.12.: „Pablo se ve muy guapo hoy“ galt als falsch, mit „man sieht“ als Bedeutung
  const gen = (make, re) => run(`(() => { for (let i = 0; i < 20000; i++) { const d = ${make}; if (${re}.test(d.prompt)) return { type:'gen', gen:'serestar', data:d }; } })()`);
  const PABLO = gen('genSerEstar()', '/guapo/'), r = play(PABLO, 'es', ['se ve', 'está'], 'next');
  assert.equal(r.steps[0].state, 'answer');
  assert.match(text(r.steps[0].view), /se ve ist auch richtig\. Zur Wahl stehen hier aber ser und estar\./);
  assert.equal(r.steps[1].result, 'ok'); assert.doesNotMatch(text(r.fb), /Hinweis/, 'ser oder estar war damit noch nicht verraten');
  assert.deepEqual([r.after.ok, r.after.bad], [1, 0]); assert.equal(r.after.slips, null, 'kein Fall von Autokorrektur');
  // Unverändert geprüft: gewertet, mit der passenden Bedeutung
  const kept = play(PABLO, 'es', ['se ve', 'se ve']);
  assert.equal(kept.steps[1].result, 'bad'); assert.match(text(kept.fb), /se ve sieht aus/);
  // Eine Form der Auswahl ist eine Antwort, auch falsch oder vertippt
  ['es', 'estaba', 'estás', 'sta', 'ha estado'].forEach(w => assert.equal(play(PABLO, 'es', [w]).steps[0].result, 'bad', w));
  const said = (ex, w, lang) => text(play(ex, lang, [w]).steps[0].view).match(/(?:\S+ ist auch richtig\. )?Zur Wahl stehen hier [^.]+\./);
  assert.equal(said(gen('genPorPara()', '/El tren/'), 'a', 'es')[0], 'a ist auch richtig. Zur Wahl stehen hier aber por und para.');
  assert.equal(said(gen('genDetSv()', '/^___ här/'), 'min', 'sv')[0], 'Zur Wahl stehen hier den, det und de.');
  // Ort eines Ereignisses: Auch das Futur ist ser
  assert.equal(play(gen('genSerEstar()', '/^La fiesta/'), 'es', ['será']).steps[0].result, 'ok');
});

test('„Doch gewusst“ auch nach „fast richtig“: zählt als richtig, ohne Zurücknehmen bleibt es fast richtig, die Serie bleibt', () => {
  const input = 'La construcion del aeropuerto nuevo costó más de mil millones de euros';
  const plain = play(FREE, 'es', [input], 'next');
  assert.equal(plain.steps[0].result, 'near');
  assert.match(plain.steps[0].view, /data-a="knew" aria-pressed="false"/);
  assert.ok(plain.after.res.near);
  const knew = play(FREE, 'es', [input], 'knew,next');
  assert.match(knew.knew.view, /<span class="verdict v-ok">Doch gewusst<\/span>/);
  assert.doesNotMatch(knew.knew.view, /data-a="accept"/);
  assert.ok(knew.after.res.good && !knew.after.res.near);
  assert.deepEqual([knew.after.ok, knew.after.combo, knew.after.slips.knew, knew.after.slips.knewNear], [1, 4, 1, 1]);
  const back = play(FREE, 'es', [input], 'knew,knew,next');
  assert.ok(back.after.res.near);
  assert.deepEqual([back.knew.combo, back.knew.best, back.after.combo], [4, 4, 4]);
});

test('Kein „Doch gewusst“, wo „fast richtig“ dein eigener Schritt war', () => {
  const can = c => run(`canKnow(${JSON.stringify(c)})`);
  assert.equal(can({ result:'near', why:{ kind:'accent' } }), true);
  assert.equal(can({ result:'near', why:{ kind:'pick' } }), false);
  assert.equal(can({ result:'near', why:{ kind:'hesit' } }), false);
  assert.equal(can({ result:'near', dk:{ re:false } }), false);
  assert.equal(can({ result:'ok' }), false);
});
