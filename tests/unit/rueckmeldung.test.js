// Rückmeldung nach dem Prüfen (24.77): Fälle aus den Screenshots vom 25.11. Gleichwertige Wörter beim Übersetzen, Formfehler ohne
// doppelte Bedeutung, zweiter Versuch prüft den Fehler, LanguageTool ohne Fund neutral, Lücken ohne wiederholten Satz,
// beantwortete Aufgabe im offenen Tagwerk gespeichert.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp, cmpRows, ruleOf } = require('../helpers/load.js');
// Mit Stimme: Der Knopf zum Vorlesen gehört zur Rückmeldung
const app = loadApp({ voices:true });
app.run('buildBank()');
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const text = html => html.replace(/<span class="tlw"[^>]*>(.*?)<\/span>/g, '$1').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').replace(/ ([.,:])/g, '$1').trim();
const item = (lang, target) => app.get('BANK')[lang].find(i => i.target === target);
const SITZUNG = item('es', 'La reunión se puso tensa cuando salió el tema de los sueldos.');
const JAHRE = item('sv', 'Jag har inte sett dig på flera år!');
// Eine Aufgabe beantworten (kind wie im Tagwerk oder eine andere Runde); danach Weiter, die nächste Aufgabe ist der zweite Versuch
const answer = (it, type, input, kind = 'quick') => run(`(() => { DB = freshDB(); const ex = { type:${JSON.stringify(type)}, id:${JSON.stringify(it.id)} };
  S.run = { kind:${JSON.stringify(kind)}, lang:${JSON.stringify(it.lang)}, queue:[ex], idx:0, ok:0, bad:0, res:[], combo:0, best:0 }; S.view = 'run';
  S.run.cur = { input:${JSON.stringify(input)}, state:'answer' }; check(); const c = S.run.cur;
  const out = { result:c.result, best:c.best || null, keyOk:c.keyOk || null, fb:feedbackHtml(S.run, ex, c), task:viewRun() };
  next(); const again = S.run.queue[S.run.idx]; out.again = again ? again.type : null; return out; })()`);

test('Fall aus dem Screenshot: „sesión“ und „surgió“ gelten, nur „tenso“ ist falsch', () => {
  const a = answer(SITZUNG, 'free', 'La sesión se puso tenso cuando surgió el tema de los sueldos');
  assert.equal(a.result, 'bad');
  assert.equal(a.best, 'La sesión se puso tensa cuando surgió el tema de los sueldos.', 'Lösung in deinen Wörtern');
  // In der Lösung markiert ist nur noch tensa (vorher auch reunión und salió)
  assert.deepEqual([...a.fb.matchAll(/class="w-(?:near|miss)"[^>]*>([^<]+)</g)].map(m => m[1]), ['tensa']);
  for (const v of ['La sesión se puso tensa cuando surgió el tema de los sueldos.', 'La reunión se puso tensa cuando surgió el tema de los salarios.', 'La sesión se puso tensa cuando salió el tema de los salarios.'])
    assert.equal(answer(SITZUNG, 'free', v).result, 'ok', v);
});

test('Formfehler: der Vergleich nennt die Form, die anders ist (Geschlecht, Zahl, Zeit), nicht zweimal dieselbe Bedeutung', () => {
  const a = answer(SITZUNG, 'free', 'La sesión se puso tenso cuando surgió el tema de los sueldos');
  assert.deepEqual(cmpRows(a.fb), ['− tenso: männlich', '+ tensa: weiblich']); assert.deepEqual(ruleOf(a.fb), ['Regel', 'concord']);
  assert.doesNotMatch(text(a.fb), /angespannt|kniffl/);
  const labels = (lang, m, w) => run(`pairLabels('${lang}', { m:'${m}', w:'${w}' })`);
  assert.deepEqual([labels('es', 'pálido', 'pálidas'), labels('es', 'hablo', 'habla'), labels('es', 'tiene', 'tenga')], [['männlich', 'weiblich, Plural'], ['yo', 'él, ella, usted'], ['Indikativ', 'Subjuntivo']]);
  assert.deepEqual([labels('sv', 'stor', 'stort'), labels('sv', 'arbeta', 'arbetar'), labels('sv', 'ringde', 'har ringt')], [['en-Wort', 'ett-Wort oder Adverb'], ['Grundform', 'Präsens'], ['Präteritum', 'Perfekt']]);
  assert.deepEqual(run(`[esGenderNum('tenso', 'tensas'), esGenderNum('casa', 'caso') && 1, esGenderNum('este', 'esta')]`), [['männliche Form', 'weiblicher Plural'], 1, null]);
});

test('Zweiter Versuch: Stimmte die Lücke schon, kommt der ganze Satz noch einmal; sonst wie bisher die Lücke', () => {
  // Fehler woanders: Die Lücke („se puso“) prüfte nichts, „tensa“ stünde schon da
  assert.equal(answer(SITZUNG, 'free', 'La sesión se puso tenso cuando surgió el tema de los sueldos').again, 'free');
  // Fehler in der Lücke selbst
  assert.equal(answer(SITZUNG, 'free', 'La reunión se volvió tensa cuando salió el tema de los sueldos').again, 'cloze');
  // Lücke falsch beantwortet
  assert.equal(answer(SITZUNG, 'cloze', 'se volvió').again, 'cloze');
  // Aufgegeben: Lücke
  const g = run(`(() => { DB = freshDB(); const ex = { type:'free', id:${JSON.stringify(SITZUNG.id)} }; S.run = { kind:'quick', lang:'es', queue:[ex], idx:0, ok:0, bad:0, res:[], combo:0, best:0 };
    S.run.cur = { input:'', state:'answer' }; giveUp(); next(); return S.run.queue[S.run.idx].type; })()`);
  assert.equal(g, 'cloze');
  // Der zweite Versuch zählt nicht als eigene Aufgabe und wird nicht ein drittes Mal angehängt
  const two = run(`(() => { S.run.cur = { input:'zzz', state:'answer' }; check(); next(); return { n:S.run.queue.length, res:S.run.res.length }; })()`);
  assert.deepEqual(two, { n:2, res:1 });
});

test('LanguageTool ohne Fund: neutral statt grün, mit Quelle', () => {
  const fb = run(`(() => { DB = freshDB(); const ex = { type:'free', id:${JSON.stringify(SITZUNG.id)} }; S.run = { kind:'quick', lang:'es', queue:[ex], idx:0, ok:0, bad:0, res:[], combo:0, best:0 };
    S.run.cur = { input:'La sesión se puso tenso cuando surgió el tema de los sueldos', state:'answer' }; check(); S.run.cur.lt = []; return feedbackHtml(S.run, ex, S.run.cur); })()`);
  assert.doesNotMatch(fb, /lt-ok|Keine Fehler gefunden/);
  assert.match(text(fb), /Geprüft von LanguageTool: nichts gefunden\./);
  assert.doesNotMatch(text(fb), /LanguageTool hat nichts gefunden/);
});

test('Lücke: Der Satz steht nach dem Prüfen nur oben (antippbar), in der Rückmeldung nur der Knopf zum Vorlesen', () => {
  for (const [input, result] of [['på flera år', 'ok'], ['i flera år', 'bad']]) {
    const a = answer(JAHRE, 'cloze', input);
    assert.equal(a.result, result);
    assert.doesNotMatch(a.fb, /class="sol"/, 'kein wiederholter Satz');
    assert.match(a.fb, /<div class="vrow"><div class="vrow-l">.*<\/div><button[^>]*data-a="speak"[^>]*data-text="Jag har inte sett dig på flera år!"/);
    // Oben: jedes Wort nachschlagbar, auch die Lösung in der Lücke; die falsche Antwort nicht
    const cloze = a.task.match(/<p class="cloze"[^>]*>(.*?)<\/p>/)[1];
    assert.deepEqual([...cloze.matchAll(/data-w="([^"]+)"/g)].map(m => m[1]), ['Jag', 'har', 'inte', 'sett', 'dig', 'på', 'flera', 'år']);
    assert.equal(cloze.replace(/<[^>]+>/g, '').replace(/\s+/g, ' '), result === 'ok' ? 'Jag har inte sett dig på flera år!' : 'Jag har inte sett dig i flera år på flera år!');
  }
  // Vor dem Prüfen: Eingabefeld, keine Links im Satz
  const before = run(`(() => { S.run = { kind:'quick', lang:'sv', queue:[{ type:'cloze', id:${JSON.stringify(JAHRE.id)} }], idx:0, ok:0, bad:0, res:[] }; prepCur(); return viewRun(); })()`);
  assert.doesNotMatch(before.match(/<p class="cloze"[^>]*>(.*?)<\/p>/s)[1], /data-a="lookup"/);
  // Übersetzen: der Lösungssatz bleibt in der Rückmeldung (oben steht deine Antwort)
  assert.match(answer(SITZUNG, 'free', 'zzz').fb, /class="sol"/);
});

test('Pause nach der Antwort: Die Rückmeldung wird mit dem Tagwerk gespeichert und kommt nach einem Neustart zurück', () => {
  const t = run('today()');
  run(`(() => { DB = freshDB(); const ex = { type:'cloze', id:${JSON.stringify(JAHRE.id)} }, ex2 = { type:'cloze', id:${JSON.stringify(SITZUNG.id)} };
    S.run = { kind:'daily', lang:'sv', queue:[ex, ex2], idx:0, ok:0, bad:0, res:[], combo:0, best:0, secs:0 }; S.view = 'run'; prepCur();
    S.run.shownAt = Date.now() - 7000; S.run.cur.input = 'på flera år'; check(); })()`);
  const saved = run('DB.run');
  assert.equal(saved.idx, 0);
  assert.equal(saved.cur.state, 'done');
  assert.equal(saved.cur.result, 'ok');
  assert.equal(saved.cur.input, 'på flera år');
  assert.equal(saved.cur.took, 7, 'Bedenkzeit bis zur Antwort');
  assert.equal(saved.cur.enter, false);
  // Gezählt ist noch nichts: erst mit „Weiter“
  assert.equal(run(`DB.st[${JSON.stringify(JAHRE.id)}]`), undefined);
  assert.equal(run(`(DB.log[${JSON.stringify(t)}] || {}).sv`), undefined);
  // Neustart: aus dem Speicher, „Fortsetzen“ zeigt die Rückmeldung statt derselben Frage
  run(`DB = JSON.parse(JSON.stringify(DB)); runsFromDB(); resumeDaily();`);
  assert.equal(run('S.run.cur.state'), 'done');
  assert.match(text(run('viewRun()')), /Richtig/);
  run('next()');
  assert.equal(run('S.run.idx'), 1);
  assert.deepEqual(run(`[DB.log[${JSON.stringify(t)}].sv.n, DB.log[${JSON.stringify(t)}].sv.secs, DB.st[${JSON.stringify(JAHRE.id)}].ok]`), [1, 7, 1], 'einmal gezählt, mit der Zeit bis zur Antwort');
  assert.equal(run('DB.run.cur'), undefined, 'die nächste Aufgabe ist noch offen');
});

test('Gespeicherte Rückmeldung: falsche Antwort mit „Doch gewusst“ und „Meine ist auch richtig“ nach dem Neustart, LanguageTool unterwegs, alte und kaputte Stände', () => {
  run(`(() => { DB = freshDB(); const ex = { type:'free', id:${JSON.stringify(SITZUNG.id)} };
    S.run = { kind:'daily', lang:'es', queue:[ex, { type:'cloze', id:${JSON.stringify(JAHRE.id)} }], idx:0, ok:0, bad:0, res:[], combo:0, best:0, secs:0 }; prepCur();
    S.run.cur.input = 'La sesión se puso tenso cuando surgió el tema de los sueldos'; check(); S.run.cur.lt = 'loading'; persistRun(); })()`);
  assert.equal(run('DB.run.cur.result'), 'bad');
  assert.equal(run('"lt" in DB.run.cur'), false, 'eine laufende Prüfung wird nicht gespeichert');
  run('DB = JSON.parse(JSON.stringify(DB)); runsFromDB(); resumeDaily();');
  const v = run('viewRun()');
  assert.match(v, /data-a="knew"/);
  assert.match(v, /data-a="ltfree"/, 'LanguageTool lässt sich neu starten');
  // „Meine ist auch richtig“ seit 24.162.0 erst nach „Doch gewusst“
  run('knewToggle()');
  assert.match(run('viewRun()'), /data-a="accept"/);
  run('selfAccept()');
  assert.deepEqual(run(`DB.st[${JSON.stringify(SITZUNG.id)}].alts`), ['La sesión se puso tenso cuando surgió el tema de los sueldos']);
  assert.equal(run('S.run.ok'), 1);
  // Ohne cur (Stand vor 24.77) oder mit unvollständigem: dieselbe Aufgabe neu, wie bisher
  for (const cur of [undefined, { state:'answer', input:'x' }, { state:'done' }, 'kaputt']) {
    run(`DB.run = { date:today(), lang:'sv', queue:[{ type:'cloze', id:${JSON.stringify(JAHRE.id)} }], idx:0, ok:0, bad:0, res:[], cur:${JSON.stringify(cur === undefined ? null : cur)} }; runsFromDB();`);
    assert.equal(run('S.dailyRun.cur'), null, JSON.stringify(cur));
  }
});

// 26.11., Screenshot „te acostumbras“ (Thema üben, richtig): Die Karte war darunter leer, oben stand deine Fassung, vorgelesen wurde
// die Hauptlösung. Seit 24.78: „Auch richtig“ mit der Hauptlösung, vorgelesen wird, was oben steht.
const COSTUMBRE = item('es', 'Con el tiempo te acostumbrarás al ritmo de la ciudad.');
const speakTexts = fb => [...fb.matchAll(/data-a="speak" data-lang="\w+" data-text="([^"]*)"/g)].map(m => m[1]);
test('Lücke richtig mit einer Alternative: „Auch richtig“ mit der Hauptlösung, vorgelesen wird deine Fassung', () => {
  const a = answer(COSTUMBRE, 'cloze', 'te acostumbras', 'trap');
  assert.equal(a.result, 'ok');
  assert.match(a.task, /<span class="gapdone ok" lang="es">.*acostumbras/);
  // Dahinter seit 26.12.19 eine weitere Füllung, die etwas Neues bringt
  assert.match(text(a.fb), /^Richtig Auch richtig: te acostumbrarás, te habitúas$/);
  assert.match(a.fb, /<p class="legend also">Auch richtig: <span lang="es"><span data-a="lookup" data-w="te">te<\/span> <span data-a="lookup" data-w="acostumbrarás">acostumbrarás<\/span><\/span>, /);
  assert.deepEqual(speakTexts(a.fb), ['Con el tiempo te acostumbras al ritmo de la ciudad.']);
  // Mit der Hauptlösung (auch klein oder mit Satzzeichen) steht sie nicht noch einmal da, vorgelesen wird der Satz der Satzbank
  for (const input of ['te acostumbrarás', 'Te acostumbrarás.']) {
    const b = answer(COSTUMBRE, 'cloze', input, 'trap');
    assert.equal(b.result, 'ok', input);
    assert.match(text(b.fb), /^Richtig Auch richtig: te habitúas, te vas a acostumbrar$/, input);
    assert.deepEqual(speakTexts(b.fb), [COSTUMBRE.target], input);
  }
  // Falsch oder fast richtig: wie bisher, die Lösung steht oben in der Lücke
  for (const x of ['te acostumbre', 'te acostumbraras']) assert.doesNotMatch(text(answer(COSTUMBRE, 'cloze', x, 'trap').fb), /Auch richtig: te acostumbra/);
  // Übersetzen: Die Hauptlösung steht ohnehin als Lösungssatz da
  const f = answer(COSTUMBRE, 'free', 'Con el tiempo te acostumbras al ritmo de la ciudad.', 'trap');
  assert.equal(f.result, 'ok'); assert.doesNotMatch(f.fb, /Auch richtig: /); assert.match(f.fb, /class="sol"/);
});

// 29.11., Screenshot „quedan en las cajas“: „cajas“ (Falsche Freunde) stimmte, falsch war „quedan“ statt „están“. Die Rückmeldung sagte
// „Der knifflige Teil stimmt“, die Statistik buchte den Fehler trotzdem beim Thema, weil „están“ ein Funktionswort ist. Seit 24.113.1
// zählt er außerhalb des Themas, und die Zeile „Thema:“ fehlt.
const UMZUG = item('es', 'Después de la mudanza, los libros siguen en las cajas.');
const POCO = item('es', 'Pienso a menudo en mi época en Sevilla.');
const scored = (it, input) => run(`(() => { DB = freshDB(); const ex = { type:'free', id:${JSON.stringify(it.id)} };
  S.run = { kind:'daily', lang:'es', queue:[ex], idx:0, ok:0, bad:0, res:[], combo:0, best:0 }; S.view = 'run';
  S.run.cur = { input:${JSON.stringify(input)}, state:'answer' }; check(); const c = S.run.cur;
  const out = { result:c.result, kind:c.kind || null, keyOk:c.keyOk || null, fb:feedbackHtml(S.run, ex, c) };
  next(); const L = DB.tlog[today()].es; out.topic = L['p:' + ${JSON.stringify(it.trap)}]; out.off = !!S.run.res[0].off; return out; })()`);
test('Geprüfter Teil richtig, Fehler daneben: Rückmeldung und Statistik sagen dasselbe', () => {
  const a = scored(UMZUG, 'Después de la mudanza los libros todavía quedan en las cajas');
  assert.equal(a.result, 'bad'); assert.equal(a.kind, 'word');
  assert.deepEqual(cmpRows(a.fb), ['− quedan: bleiben übrig', '+ están: sein (Zustand, Ort)']);
  assert.deepEqual(ruleOf(a.fb), ['Thema', 'falsos'], '„Thema“, nicht „Regel“: Der Fehler gehört nicht dazu');
  assert.deepEqual(a.topic, [1, 0], 'Falsche Freunde ohne Fehler');
  assert.ok(a.off, 'im Rundenende: Fehler außerhalb des Themas');
  // Das falsche Wort selbst ist der Fehler des Themas
  const b = scored(UMZUG, 'Después de la mudanza los libros todavía están en los cartones');
  assert.equal(b.keyOk, null); assert.deepEqual(b.topic, [1, 1]); assert.ok(!b.off);
  assert.deepEqual(ruleOf(b.fb), ['Regel', 'falsos']);
});
test('Geprüfter Teil zählt erst, wenn er so oft dasteht wie in der Lösung', () => {
  // „en“ steht in der Lösung zweimal; das „en“ aus „en Sevilla“ trifft die Lücke nicht
  const a = scored(POCO, 'Pienso a menudo de mi época en Sevilla');
  assert.equal(a.result, 'bad'); assert.equal(a.keyOk, null);
  assert.deepEqual(a.topic, [1, 1]);
  const b = scored(POCO, 'Pienso a menudo en mi casa en Sevilla');
  assert.equal(b.keyOk, 'en');
  assert.equal(run(`seqCount(['a', 'en', 'b', 'en'], ['en'])`), 2);
  assert.equal(run(`seqCount(['se', 'puso', 'se', 'puso'], ['se', 'puso'])`), 2);
});
test('Erzeugte Aufgabe: Stimmt die Zeitform, belastet ein anderer Fehler das Thema nicht', () => {
  const k = run(`(() => { DB = freshDB(); const ex = { type:'gen', gen:'tempus', data:{ prompt:'x', answers:['Jag har bott här i tre år.'], key:['har', 'bott'], keyLabel:'Die Zeitform stimmt' } };
    const a = recordAnswer('sv', ex, { input:'Jag har bott där i tre år', keyOk:'Die Zeitform stimmt' }, false);
    const b = recordAnswer('sv', ex, { input:'Jag bodde här i tre år' }, false);
    return [a.topicOk, b.topicOk]; })()`);
  assert.deepEqual(k, [true, false]);
});

// Screenshots vom 2.12.: auch richtige Fassungen, eine Rückmeldung statt zwei, Thema des Fehlers
test('Auch richtig: guay, salir oder irse für „gehen“, por favor an jeder Stelle', () => {
  const cases = [['Sería genial verte.', 'Sería guay verte'], ['Sería genial verte.', 'Estaría guay verte'], ['Sería mejor ir mañana.', 'Sería mejor salir mañana'],
    ['Sería mejor ir mañana.', 'Sería mejor irse mañana'], ['¿Me diría qué hora es, por favor?', '¿Me diría, por favor, qué hora es?'],
    ['¿Me diría qué hora es, por favor?', 'Por favor, ¿podría decirme qué hora es?'], ['Firma aquí, por favor.', 'Por favor, firma aquí.']];
  for (const [t, v] of cases) assert.equal(answer(item('es', t), 'free', v).result, 'ok', v);
  // Ohne Kommas und mit „que“ statt „qué“: fast richtig wegen des Akzents, nicht falsch wegen der Stellung
  const a = answer(item('es', '¿Me diría qué hora es, por favor?'), 'free', 'Me diría por favor que hora es');
  assert.equal(a.result, 'near'); assert.equal(a.best, '¿Me diría, por favor, qué hora es?');
});

test('Geprüfter Teil richtig, nur ein Wort anders: die beiden Bedeutungen, ohne Sätze darum herum', () => {
  const a = answer(item('es', 'Sería mejor ir mañana.'), 'free', 'Sería mejor volver mañana');
  assert.equal(a.result, 'bad');
  assert.deepEqual(cmpRows(a.fb), ['− volver: zurückkommen', '+ ir: gehen, fahren']);
  assert.doesNotMatch(text(a.fb), /Grammatik|woanders|kniffl|anders/);
});

test('„Ayer he visitado“: Thema Perfecto oder Indefinido, die Erklärung nennt he visitado', () => {
  const it = item('es', 'Ayer visité a mi abuela.');
  assert.equal(it.trap, 'perfecto');
  const t = text(answer(it, 'free', 'Ayer he visitado a mi abuela').fb);
  assert.match(t, /he visitado Perfecto visité Indefinido .*nicht he visitado.* Regel Perfecto oder Indefinido$/);
});

// 24.126.0: Tinte beim Prüfen, nur in der ersten Ansicht nach dem Prüfen (wie das Einblenden der Rückmeldung)
test('Tinte: Die Aufgabe trägt „ink“ direkt nach dem Prüfen, nicht davor und nicht beim nächsten Zeichnen', () => {
  const it = item('sv', 'Jag har inte sett dig på flera år!');
  const sec = () => (run(`viewRun()`).match(/<section class="ex[^"]*">/) || [''])[0];
  run(`(() => { DB = freshDB(); S.run = { kind:'quick', lang:'sv', queue:[{ type:'cloze', id:${JSON.stringify(it.id)} }], idx:0, ok:0, bad:0, res:[], combo:0, best:0 }; S.view = 'run'; prepCur(); })()`);
  assert.equal(sec(), '<section class="ex">');
  run(`S.run.cur.input = 'i flera år'; check()`);
  assert.equal(sec(), '<section class="ex done ink">');
  assert.match(run(`viewRun()`), /<s class="gapdone bad"[^>]*>i flera år<\/s> <span class="gapdone fix"/);
  run(`S.run.cur.enter = false`);
  assert.equal(sec(), '<section class="ex done">');
});

// Screenshots vom 3.12.: Perfekt ohne feste Zeitangabe, „under kvällens lopp“, „länge“ im trots att-Satz
// Wortkästchen in der gegebenen Reihenfolge legen und prüfen
const tiles = (it, words) => run(`(() => { DB = freshDB(); const w = ${JSON.stringify(words.split(' '))};
  const ex = { type:'tiles', id:${JSON.stringify(it.id)}, pool:w.map((t, i) => ({ i, t })), picked:w.map((_, i) => i) };
  S.run = { kind:'quick', lang:'sv', queue:[ex], idx:0, ok:0, bad:0, res:[], combo:0, best:0 }; S.view = 'run';
  S.run.cur = { input:'', state:'answer' }; check(); return { result:S.run.cur.result, fb:feedbackHtml(S.run, ex, S.run.cur) }; })()`);

test('„Zum Glück hat niemand etwas gemerkt“: har märkt gilt wie märkte; bei „hade“ nennt die Rückmeldung hade, nicht märkt', () => {
  const it = item('sv', 'Som tur var märkte ingen något.');
  for (const v of ['Som tur var har ingen märkt någonting', 'Som tur var har ingen märkt något', 'Lyckligtvis har ingen märkt något', 'Ingen har märkt något, som tur var']) assert.equal(answer(it, 'free', v).result, 'ok', v);
  // „hade märkt“ ist Plusquamperfekt (hatte gemerkt): falsch, aber wegen hade. Bis 24.124 hieß es „„märkte“ statt „märkt““.
  const a = answer(it, 'free', 'Som tur var hade ingen märkt någonting');
  assert.equal(a.result, 'bad'); assert.equal(a.best, 'Som tur var har ingen märkt någonting.');
  // Seit 24.161.0 mit der Zeitform beim Namen (Backup vom 18.12.: dreimal dieselbe Antwort)
  assert.deepEqual(cmpRows(a.fb), ['− hade: Plusquamperfekt', '+ har: Perfekt']);
});

test('Lücke „Im Laufe des Abends“: under kvällens lopp gilt wie under kvällens gång', () => {
  const it = item('sv', 'Under kvällens gång blev stämningen bättre.');
  for (const v of ['under kvällens lopp', 'Under kvällens lopp']) assert.equal(answer(it, 'cloze', v).result, 'ok', v);
  assert.equal(answer(it, 'free', 'Stämningen blev bättre under kvällens lopp').result, 'ok');
  assert.equal(answer(it, 'cloze', 'under kvällens tid').result, 'bad');
});

test('Wortkästchen „Obwohl sie schon lange …“: länge vor har oder nach bott gilt, dazwischen nicht, und die Erklärung sagt das', () => {
  const it = item('sv', 'Trots att hon har bott i Sverige länge pratar hon knappt svenska.');
  for (const w of ['trots att hon länge har bott i Sverige pratar hon knappt svenska', 'trots att hon har bott länge i Sverige pratar hon knappt svenska',
    'trots att hon har bott i Sverige länge pratar hon knappt svenska']) assert.equal(tiles(it, w).result, 'ok', w);
  const a = tiles(it, 'trots att hon har länge bott i Sverige pratar hon knappt svenska');
  assert.equal(a.result, 'bad');
  assert.match(text(a.fb), /länge vor har \(länge har bott\) oder nach bott/);
});

test('Deutsches Perfekt ohne feste Zeitangabe: auch das schwedische Perfekt; mit Zeitangabe nur das Präteritum', () => {
  const ok = [['Då slog vi två flugor i en smäll.', 'Därmed har vi slagit två flugor i en smäll'], ['Trakten dit de flyttade är känd för sina fjällsjöar.', 'Trakten dit de har flyttat är känd för sina fjällsjöar'],
    ['Allt som vi bråkade om verkar löjligt i dag.', 'Allt vi har grälat om känns löjligt i dag'], ['Min farmor lärde sig att hantera surfplattan på bara tre veckor.', 'Min mormor har lärt sig hantera surfplattan på bara tre veckor'],
    ['På verkstaden bytte de olja.', 'På verkstaden har de bytt oljan'], ['På hotellet bad jag om en extra kudde.', 'Jag har bett om en extra kudde på hotellet'],
    ['Hon tog emot erbjudandet utan att tänka efter särskilt länge.', 'Hon har tackat ja till erbjudandet utan att fundera särskilt länge'],
    ['Vi flyttade eftersom vi inte längre kunde betala hyran.', 'Vi har flyttat för att vi inte kunde betala hyran längre']];
  for (const [t, v] of ok) assert.equal(answer(item('sv', t), 'free', v).result, 'ok', v);
  const bad = [['Igår träffade jag en gammal vän.', 'Igår har jag träffat en gammal vän'], ['Vi träffades 2019.', 'Vi har träffats 2019'],
    ['I slutet av filmen grät nästan alla i salongen.', 'I slutet av filmen har nästan alla gråtit i salongen']];
  for (const [t, v] of bad) assert.equal(answer(item('sv', t), 'free', v).result, 'bad', v);
});

// Screenshots vom 3.12. abends (24.126.1): drei richtige spanische Übersetzungen fehlten
test('Spanisch: „Tengo sueño“ für „Ich bin müde“, „¿Te molestaría …?“, „… de que estaba en el tren equivocado“; ohne „de“ bleibt es falsch', () => {
  const es = t => item('es', t);
  assert.equal(answer(es('Estoy cansado.'), 'free', 'Tengo sueño').result, 'ok');
  assert.equal(answer(es('¿Te importaría cerrar la ventana?'), 'free', 'Te molestaría cerrar la ventana').result, 'ok');
  const tren = es('Me di cuenta demasiado tarde de que me había equivocado de tren.');
  for (const v of ['Me di cuenta demasiado tarde de que estaba en el tren equivocado', 'Me di cuenta demasiado tarde de que iba en el tren equivocado']) assert.equal(answer(tren, 'free', v).result, 'ok', v);
  // Queísmo: „darse cuenta que“ ohne de gilt nicht; die nächste Lösung ist die mit „estaba“, nicht mehr „me había equivocado de tren“
  const a = answer(tren, 'free', 'Me di cuenta demasiado tarde que estaba en el tren equivocado');
  assert.equal(a.result, 'bad'); assert.equal(a.best, 'Me di cuenta demasiado tarde de que estaba en el tren equivocado.');
  assert.deepEqual(cmpRows(a.fb), ['+ de: fehlt']);
});

// Screenshot vom 4.12. (24.128.1): „Es aparente que el proyecto no está bien planeado“. Falsch war nur „aparente“ (im Sinn von
// „offensichtlich“ eine Lehnbedeutung von engl. apparent), die Rückmeldung nannte aber „planificado statt planeado“.
test('ser/estar: „planeado“ und „Está claro que“ gelten, bei „Es aparente que …“ nennt die Rückmeldung „aparente“', () => {
  const p = item('es', 'Es evidente que el proyecto no está bien planificado.');
  for (const v of ['Es evidente que el proyecto no está bien planeado', 'Está claro que el proyecto no está bien planificado', 'Es claro que el proyecto no está bien planeado'])
    assert.equal(answer(p, 'free', v).result, 'ok', v);
  const a = answer(p, 'free', 'Es aparente que el proyecto no está bien planeado.');
  assert.equal(a.result, 'bad');
  assert.deepEqual([...a.fb.matchAll(/class="w-miss"[^>]*>([^<]+)</g)].map(m => m[1]), ['evidente']);
  assert.doesNotMatch(text(a.fb).split('Auch richtig')[0], /planificado/);
});

// Verglichen wird mit der Lösung, der die Antwort am nächsten ist, gezählt als Mehrfachmenge: Vorher gewann „A eso de la medianoche …
// por completo“ mit seinen vielen „de“, „la“ und „a“, und es hieß „Der Unterschied liegt woanders“.
test('Redewendung „aus dem Ruder laufen“: Fassungen beider Sprachen; fehlt „completamente“, sagt die Rückmeldung das', () => {
  const es = item('es', 'Hacia medianoche, la fiesta se nos fue completamente de las manos y los vecinos llamaron a la policía.');
  const sv = item('sv', 'Runt midnatt spårade festen ur helt och grannarna ringde polisen.');
  assert.deepEqual([es.trap, sv.trap], ['idiom', 'idiom']);
  for (const v of ['Hacia medianoche la fiesta se nos fue totalmente de las manos y los vecinos llamaron a la policía', 'A eso de la medianoche, la fiesta se nos escapó completamente de las manos y los vecinos llamaron a la policía'])
    assert.equal(answer(es, 'free', v).result, 'ok', v);
  for (const v of ['Runt midnatt gick festen helt överstyr och grannarna ringde polisen', 'Framåt midnatt spårade festen helt ur och grannarna ringde efter polisen', 'Runt midnatt urartade festen helt och grannarna ringde polisen'])
    assert.equal(answer(sv, 'free', v).result, 'ok', v);
  const a = answer(es, 'free', 'Hacia medianoche la fiesta se nos fue de las manos y los vecinos llamaron a la policía');
  assert.equal(a.result, 'bad');
  assert.deepEqual(cmpRows(a.fb), ['+ completamente: fehlt (völlig, vollständig)']);
  assert.deepEqual(run(`mistake('Hacia medianoche la fiesta se nos fue de las manos', ['Hacia medianoche, la fiesta se nos fue completamente de las manos.', 'A eso de la medianoche, la fiesta se nos fue de las manos por completo.'], 'es')`), { kind:'missing', words:['completamente'] });
});

// Screenshot vom 4.12. abends (24.128.3): „Vi behöver flytta mötet till nästa vecka“ galt als falsch. müssen = måste oder behöver,
// als Regel für jeden übersetzten schwedischen Satz (svNeed in answersFor), nicht als Fassung je Satz.
test('Schwedisch: „behöver“ für „müssen“ gilt wie „måste“, nicht bei Vermutung, Verneinung und „musste“', () => {
  const sv = t => item('sv', t);
  const m = sv('Vi måste skjuta upp mötet till nästa vecka.');
  for (const v of ['Vi behöver flytta mötet till nästa vecka', 'Vi behöver skjuta upp mötet till nästa vecka']) assert.equal(answer(m, 'free', v).result, 'ok', v);
  for (const [t, v] of [['Dörren måste stängas.', 'Dörren behöver stängas'], ['Jag måste gå nu.', 'Nu behöver jag gå'],
    ['Varje deltagare måste ta med sin egen sovsäck.', 'Alla deltagare behöver ta med sina egna sovsäckar']]) assert.equal(answer(sv(t), 'free', v).result, 'ok', v);
  // Lücke im Thema Modalverben: dort als Lückenfassung
  assert.equal(answer(sv('Jag måste gå nu.'), 'cloze', 'behöver').result, 'ok');
  // Vermutung bleibt måste
  assert.equal(answer(sv('Han måste ha tappat mobilen, för han svarar varken på sms eller samtal.'), 'free', 'Han behöver ha tappat mobilen, för han svarar varken på sms eller samtal').result, 'bad');
  assert.deepEqual(run(`[svNeed('Det måste vara han.', 'Das muss er sein.'), svNeed('Vi måste inte gå.', 'Wir müssen nicht gehen.'), svNeed('Vi måste gå.', 'Wir mussten gehen.'), svNeed('Vi måste nog inte vänta.', 'Wir müssen wohl nicht warten.'), svNeed('Måste vi gå?', 'Müssen wir gehen?')]`), [[], [], [], [], ['Behöver vi gå?']]);
  // Ein anderer Fehler daneben: Die Lösung nimmt „behöver“ wie getippt, angestrichen ist nur der Fehler
  const a = answer(m, 'free', 'Vi behöver flytta mötet till nästa veckan');
  assert.equal(a.result, 'bad');
  assert.equal(a.best, 'Vi behöver flytta mötet till nästa vecka.');
  assert.doesNotMatch(text(a.fb).split('Auch richtig')[0], /måste/);
});

// Bildschirmfotos vom 27.12.
test('Alter wie im Deutschen mit „med“: vid gilt, med wird erklärt; kläderna ist möglich, aber nicht das Übliche', () => {
  const alter = item('sv', 'Han tog körkort först när han var trettio, efter fyra misslyckade uppkörningar.');
  assert.equal(answer(alter, 'free', 'Han tog körkort först vid trettio, efter fyra misslyckade uppkörningar').result, 'ok');
  const a = answer(alter, 'free', 'Han tog körkort först med trettio efter fyra misslyckade uppkörningar');
  assert.equal(a.result, 'bad'); assert.match(a.best, /först vid trettio,/); assert.match(text(a.fb), /Beim Alter steht vid, nicht med: vid trettio oder när … var trettio/);
  const why = (i, b) => run(`svAgeWhy(${JSON.stringify(i)}, ${JSON.stringify(b)})`);
  assert.equal(why('Han bor med trettio andra', 'Han bor med trettio andra personer'), ''); assert.equal(why('Han kom med tio vänner', 'Han kom vid tio med vänner'), '', 'kein Alter'); assert.match(why('Hon flyttade med sjutton år', 'Hon flyttade när hon var sjutton'), /„vid sjutton“/);
  const lisa = item('sv', 'Lisa lånar ofta sin systers kläder.'), b = answer(lisa, 'free', 'Lisa lånar ofta kläderna av sin syster');
  assert.equal(b.result, 'near'); assert.match(text(b.fb), /kläderna meint bestimmte Kleider/); assert.doesNotMatch(text(b.fb), /Subjekt/); assert.equal(b.again, null);
  assert.equal(run(`rejudgeEntry(itemById(${JSON.stringify(lisa.id)}), { t:'f', i:'Lisa lånar ofta kläderna av sin syster' })`), 'near');
  assert.equal(answer(lisa, 'free', 'Lisa lånar ofta kläder av hennes syster').result, 'bad');
  assert.ok(!lisa.alts.some(x => /kläderna/.test(x)), 'kein Muster unter „Auch richtig“');
});
test('Nur die Form war falsch: Die Erklärung handelt davon und nicht von etwas, das stimmte', () => {
  const frage = item('sv', 'Han frågar om jag också vill komma.'), a = answer(frage, 'free', 'Han frågar om jag också vill kommer');
  assert.equal(a.result, 'bad'); assert.doesNotMatch(text(a.fb), /Im Nebensatz steht/); assert.match(text(a.fb), /kommer/);
  // Nennt sie die richtige Form für sich, bleibt sie stehen
  const tarde = item('es', 'Estoy harto de que siempre llegues tarde.'), b = answer(tarde, 'free', 'Estoy harto de que siempre llegas tarde'); assert.match(text(b.fb), /folgt der Subjuntivo: llegues/);
});
