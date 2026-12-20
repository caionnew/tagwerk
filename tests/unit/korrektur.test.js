// Falsche Korrekturen aus den Screenshots vom 5.12. (24.129.0): fehlende Alternativen (borde, talar, completamente, con gusto),
// Lücke mit der nächsten richtigen Füllung und benanntem en/ett, Fehlerart gegen die gezeigte Lösung, andere Wendung als Wortschatz,
// die eine andere Stelle beim Namen statt „Der Unterschied liegt woanders“. Dazu die Screenshots vom 7.12. (24.131.0): weitere
// Alternativen, „ya no“ statt „todavía no“, nur etwas zu viel, die Lösung mit dem richtigen geprüften Teil.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp({ voices:true });
app.run('buildBank()');
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const text = html => html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').replace(/ ([.,:])/g, '$1').trim();
const item = (lang, de) => app.get('BANK')[lang].find(i => i.de === de);
// Im Tagwerk beantworten; dazu, was die Statistik beim Thema bucht ([Aufgaben, Fehler]) und der Grund am Rundenende
const answer = (it, type, input, gaveUp = false) => run(`(() => { DB = freshDB(); const ex = { type:${JSON.stringify(type)}, id:${JSON.stringify(it.id)} };
  S.run = { kind:'daily', lang:${JSON.stringify(it.lang)}, queue:[ex], idx:0, ok:0, bad:0, res:[], combo:0, best:0 }; S.view = 'run';
  S.run.cur = { input:${JSON.stringify(input)}, state:'answer' }; if (${gaveUp}) giveUp(); else check(); const c = S.run.cur;
  const out = { result:c.result, best:c.best || null, kind:c.kind || null, refl:c.refl || null, sol:solShown(S.run.lang, ex, c), fb:feedbackHtml(S.run, ex, c), task:viewRun() };
  next(); const L = (DB.tlog[today()] || {})[${JSON.stringify(it.lang)}] || {}; out.topic = L['p:' + ${JSON.stringify(it.trap)}] || null;
  out.why = (S.run.res[0] || {}).why || null; return out; })()`);
const KAMM = item('sv', 'Man sollte nicht alle über einen Kamm scheren.');
const SCHWEDEN = item('sv', 'Obwohl sie schon lange in Schweden wohnt, spricht sie kaum Schwedisch.');
const TAGE = item('sv', 'Ich melde mich in ein paar Tagen, sobald ich mehr weiß.');
const GEBURTSTAG = item('es', 'Wir haben seinen Geburtstag völlig vergessen.');
const AUTO = item('es', 'Wenn du das Auto brauchst, leihe ich es dir gern.');

test('Screenshots vom 5.12.: borde, talar, completamente und con gusto gelten', () => {
  const ok = (it, v) => assert.equal(answer(it, 'free', v).result, 'ok', v);
  ok(KAMM, 'Man borde inte dra alla över en kam');
  ok(item('sv', 'Wer diese Medikamente nimmt, sollte auf Alkohol verzichten.'), 'Den som tar de här läkemedlen borde avstå från alkohol.');
  ok(item('sv', 'Sobald das neue Buchungssystem läuft, solltet ihr nicht länger als zehn Minuten warten müssen.'), 'Ni borde inte behöva vänta mer än tio minuter när det nya bokningssystemet är på plats.');
  // „länge“ vorgezogen und „talar“: zwei Änderungen direkt nebeneinander, die die Kombinationen nicht verbinden
  for (const v of ['Trots att hon länge har bott i Sverige talar hon knappt svenska', 'Fast hon har bott länge i Sverige talar hon nästan ingen svenska.', 'Hon talar knappt svenska trots att hon länge har bott i Sverige.']) ok(SCHWEDEN, v);
  for (const v of ['Se nos olvidó completamente su cumpleaños', 'Nos olvidamos totalmente de su cumpleaños.', 'Se nos olvidó del todo su cumpleaños.']) ok(GEBURTSTAG, v);
  for (const v of ['Si necesitas el carro te lo presto con gusto', 'Si necesitas el coche, te lo dejo con gusto.', 'Si te hace falta el coche, te lo presto con gusto.']) ok(AUTO, v);
});

test('Lücke: „om en par dagar“ zeigt „om ett par dagar“, nennt en/ett und die erste Füllung als „Auch richtig“', () => {
  const a = answer(TAGE, 'cloze', 'om en par dagar');
  assert.equal(a.result, 'bad');
  assert.equal(a.best, 'om ett par dagar');
  // In der Lücke: deine Antwort durchgestrichen, daneben die nächste richtige (vorher „om några dagar“)
  assert.match(a.task, /<s class="gapdone bad"[^>]*>om en par dagar<\/s> <span class="gapdone fix"/);
  assert.match(text(a.task), /Jag hör av mig om en par dagar om ett par dagar, så fort jag vet mer\./);
  assert.equal(a.sol, 'Jag hör av mig om ett par dagar, så fort jag vet mer.', 'vorgelesen wird, was dasteht');
  assert.match(text(a.fb), /Auch richtig: om några dagar/);
  assert.match(text(a.fb), /„par“ ist ein ett-Wort: ett par\. in \+ Zeitraum/);
  assert.equal(a.why, '„par“ ist ein ett-Wort: ett par.');
  // Weiß ich nicht: die erste Füllung, ohne „Auch richtig“
  const g = answer(TAGE, 'cloze', '', true);
  assert.equal(g.sol, 'Jag hör av mig om några dagar, så fort jag vet mer.');
  assert.doesNotMatch(text(g.fb), /Auch richtig/);
  // Nichts davon richtig: die erste Füllung
  const b = answer(TAGE, 'cloze', 'efter tre veckor');
  assert.equal(b.sol, 'Jag hör av mig om några dagar, så fort jag vet mer.');
  assert.doesNotMatch(text(b.fb), /Auch richtig|ett-Wort/);
});

test('en oder ett beim Namen: beim Übersetzen, mit Adjektiv dazwischen, nur mit Beleg für das Genus', () => {
  const a = answer(TAGE, 'free', 'Jag hör av mig om en par dagar, så fort jag vet mer');
  assert.equal(a.refl, '„par“ ist ein ett-Wort: ett par.');
  assert.match(text(a.fb), /så fort jag vet mer\. „par“ ist ein ett-Wort: ett par\./);
  const why = (x, y) => run(`svArtWhy(${JSON.stringify(x)}, ${JSON.stringify(y)})`);
  assert.equal(why('Vi köpte en stort hus', 'Vi köpte ett stort hus.'), '„hus“ ist ein ett-Wort: ett stort hus.');
  assert.equal(why('Det var ett bra idé', 'Det var en bra idé.'), '„idé“ ist ein en-Wort: en bra idé.');
  assert.equal(why('Jag har ett bil och en hus', 'Jag har en bil och ett hus.'), '', 'zwei Stellen: keine Zeile');
  assert.equal(why('Jag har den bil', 'Jag har en bil.'), '', 'nur en und ett');
  // Belegt ist ein Genus nur durch die Nomenlisten oder „(ett-Wort)“ bei einem deutschen Nomen; Pronomen und Adjektive nicht
  assert.deepEqual(run(`['par', 'bil', 'annat', 'något', 'det', 'stort'].map(svGenus)`), ['ett', 'en', null, null, null, null]);
});

test('Stimmt der geprüfte Teil, nennt die Rückmeldung die eine andere Stelle statt „Der Unterschied liegt woanders“', () => {
  const a = answer(KAMM, 'free', 'Man måste inte dra alla över en kam');
  assert.equal(a.result, 'bad');
  assert.match(text(a.fb), /Der knifflige Teil stimmt: „kam“\. Nur ein Wort ist anders: „måste“ statt „ska“\./);
  assert.equal(a.why, 'Der knifflige Teil stimmt: „kam“. Nur ein Wort ist anders: „måste“ statt „ska“.');
  // Zwei Stellen: seit 24.138.0 beide beim Namen (vorher „woanders“); ab drei weiter „woanders“
  assert.match(text(answer(KAMM, 'free', 'Man måste inte dra alla över en enda kam').fb), /Der knifflige Teil stimmt: „kam“\. Zwei Stellen sind anders: „måste“ statt „ska“ und „enda“ ist zu viel\./);
  assert.match(text(answer(KAMM, 'free', 'Man måste inte dra allihop över en enda kam').fb), /Der Unterschied liegt woanders\./);
  // Fehlt nur etwas oder ist nur etwas zu viel, ist das seit 24.131.0 auch eine Stelle (vorher null und „woanders“)
  assert.deepEqual(run(`[oneSpot('Man dra alla över en kam', 'Man ska inte dra alla över en kam.'), oneSpot('Vi ses i morgon bitti', 'Vi ses i morgon.')]`), [['', 'ska inte'], ['bitti', '']]);
  assert.deepEqual(run(`[spotSay(['', 'ska inte']), spotSay(['bitti', '']), spotSay(['måste', 'ska'])]`), ['Aber „ska inte“ fehlt.', 'Nur „bitti“ ist zu viel.', 'Nur ein Wort ist anders: „måste“ statt „ska“.']);
});

test('Andere Wendung ist Wortschatz: kein Fehler beim Thema, „eine Stelle ist anders“', () => {
  // „por las buenas“ statt „sin problema“: vorher Grammatik (wegen „por“) und ein Fehler bei den Objektpronomen
  const a = answer(AUTO, 'free', 'Si necesitas el coche, te lo dejo por las buenas');
  assert.equal(a.result, 'bad'); assert.equal(a.kind, 'vocab');
  assert.match(text(a.fb), /Die Grammatik passt, nur eine Stelle ist anders: „por las buenas“ statt „sin problema“\./);
  assert.deepEqual(a.topic, [1, 0]);
  assert.doesNotMatch(text(a.fb), /Thema:/, 'zählt nicht beim Thema, also keine Zeile dazu');
  assert.equal(a.why, 'Andere Wörter: „por las buenas“ statt „sin problema“');
  // Mit geprüftem Teil: in einem Satz
  const b = answer(GEBURTSTAG, 'free', 'Se nos olvidó a fondo su cumpleaños');
  assert.match(text(b.fb), /Der knifflige Teil stimmt: „Se nos olvidó“\. Nur eine Stelle ist anders: „a fondo“ statt „por completo“\./);
  // Nur ein Funktionswort anders: bleibt Grammatik
  const c = answer(AUTO, 'free', 'Si necesitas el coche, te lo dejo a gusto');
  assert.equal(c.kind, 'word'); assert.deepEqual(c.topic, [1, 1]);
});

test('Fehlerart gegen die gezeigte Lösung: fehlendes Wort statt Wortstellung', () => {
  // Vorher verglich die Einteilung mit der Fassung mit denselben Wörtern („… två veckor“ ohne i), nannte es Wortstellung, und die
  // Rückmeldung sagte „Der Unterschied liegt woanders“
  const a = answer(item('sv', 'Ich war zwei Wochen in Spanien.'), 'free', 'Jag var Spanien i två veckor');
  assert.equal(a.result, 'bad');
  assert.equal(a.best, 'Jag var i Spanien i två veckor.');
  assert.equal(a.kind, 'missing');
  assert.equal(a.why, 'Der knifflige Teil stimmt: „i två veckor“. Aber „i“ fehlt.');
});

test('Grenzen: Kauderwelsch ist keine andere Wendung, „gusto“ bleibt eine Form von gustar, „kommun“ keine von komma', () => {
  // „gusto“ steht seit „con gusto“ als Nomen im Wörterbuch; „Yo gusto el café“ bleibt trotzdem ein Grammatikfehler
  assert.equal(run(`mistake('Yo gusto el café', ['Me gusta el café.'], 'es', [], false, true).kind`), 'word');
  assert.deepEqual(run(`[sameWord('es', 'gusto', 'gusta'), sameWord('es', 'trabajo', 'trabaja'), sameWord('sv', 'kommun', 'komma'), sameWord('sv', 'regnet', 'regnar')]`), [true, true, false, false]);
  const a = answer(AUTO, 'free', 'zzz qqq');
  assert.equal(a.kind, 'word'); assert.deepEqual(a.topic, [1, 1]);
  assert.equal(run(`mistake('Si necesitas el coche, te lo dejo zzz qqq', ['Si necesitas el coche, te lo dejo sin problema.'], 'es', [], false, true).kind`), 'word', 'unbekannte Wörter: keine Wendung');
  // „i morgon“ zieht norm zusammen; getrennt ist es ein Stellungsfehler, keine andere Wendung
  assert.equal(run(`mistake('Tunneln invigs i äntligen morgon', ['Tunneln invigs äntligen i morgon.'], 'sv', [], false, true).kind`), 'order');
});

// Screenshots vom 7.12. (24.131.0)
const GEWUSST = item('sv', 'Hätte ich das früher gewusst, hätte ich anders gehandelt.');
const STELLE = item('sv', 'In zwei Wochen fange ich meine neue Stelle an.');
const BAD = item('sv', 'Das Bad ist oben, gleich neben dem Schlafzimmer.');
const HAARE = item('sv', 'Hast du bemerkt, dass sie sich die Haare hat schneiden lassen?');
const KRANK = item('es', 'Wenn du so weiterarbeitest, wirst du am Ende noch krank.');
const ZUG = item('es', 'Wenn ich früher aufgestanden wäre, hätte ich den Zug erwischt.');
const NACHRICHT = item('es', 'Ich hatte noch keine Zeit, deine Nachricht zu lesen.');
const WARTEN = item('es', 'Wir warteten schon eine Stunde, als der Zug endlich kam.');
const RADIO = item('es', 'Würde es dich stören, wenn ich das Radio anmache?');

test('Screenshots vom 7.12.: agerat, uppe strax, al final, más temprano mit cogido, enciendo und „Märkte … har klippt“ gelten', () => {
  const ok = (it, v) => assert.equal(answer(it, 'free', v).result, 'ok', v);
  // die Antworten aus den Screenshots
  ok(GEWUSST, 'Hade jag vetat det tidigare skulle jag ha agerat annorlunda');
  ok(BAD, 'Badrummet är uppe strax bredvid sovrummet');
  ok(KRANK, 'Si sigues trabajando así al final vas a ponerte enfermo');
  ok(ZUG, 'Si me hubiera levantado más temprano habría cogido el tren');
  ok(RADIO, 'Te molestaría si enciendo la radio');
  ok(HAARE, 'Märkte du att hon har klippt sig');
  // Verwandtes: handlat und agerat auch mit skulle ha, vetat om det; tillträda en tjänst; en trappa upp, alldeles bredvid
  ok(GEWUSST, 'Om jag hade vetat om det tidigare skulle jag ha handlat annorlunda');
  ok(GEWUSST, 'Jag hade agerat annorlunda om jag hade vetat det tidigare');
  ok(STELLE, 'Om två veckor tillträder jag min nya tjänst');
  ok(STELLE, 'Om två veckor börjar jag mitt nya arbete');
  ok(BAD, 'Badrummet är en trappa upp, alldeles bredvid sovrummet');
  ok(BAD, 'Badrummet ligger uppe, precis bredvid sovrummet');
  ok(HAARE, 'Lade du märke till att hon har klippt håret?');
  // al final mit jeder Wendung, das Futur, „Como sigas“ (Spanien)
  ok(KRANK, 'Si sigues trabajando así, al final te vas a poner enfermo');
  ok(KRANK, 'Si sigues trabajando así, acabarás enfermo');
  ok(KRANK, 'Como sigas trabajando así, al final te pondrás enfermo');
  // erwischen: auch pillar (Spanien, umgangssprachlich); más temprano mit hubiera und hubiese
  ok(ZUG, 'Si me hubiera levantado antes, habría pillado el tren');
  ok(ZUG, 'Si me hubiese levantado más temprano, hubiera cogido el tren');
  ok(NACHRICHT, 'Todavía no me ha dado tiempo a leer tu mensaje');
  ok(NACHRICHT, 'Aún no me ha dado tiempo de leer tu mensaje');
  ok(WARTEN, 'Ya llevábamos una hora esperando cuando por fin llegó el tren');
  ok(RADIO, '¿Te importaría si pongo la radio?');
  ok(RADIO, '¿Te molestaría que encendiera la radio?');
  ok(RADIO, '¿Te importaría si encendiera la radio?');
});

test('Screenshots vom 7.12.: was falsch bleibt, sagt genau, warum', () => {
  // „ya no“ heißt „nicht mehr“: zu Recht falsch, jetzt mit dem Grund
  const a = answer(NACHRICHT, 'free', 'Ya no he tenido tiempo de leer tu mensaje');
  assert.equal(a.result, 'bad');
  assert.match(text(a.fb), /Der knifflige Teil stimmt: „he tenido“\. Aber „ya no“ heißt „nicht mehr“; „noch nicht“ ist todavía no oder aún no\./);
  assert.equal(a.why, 'Der knifflige Teil stimmt: „he tenido“. Aber „ya no“ heißt „nicht mehr“; „noch nicht“ ist todavía no oder aún no.');
  assert.deepEqual(run(`[esYaNoWhy('Todavía no me llama', 'Ya no me llama.'), esYaNoWhy('No ha llegado todavía', 'Todavía no ha llegado.'), esYaNoWhy('Ya lo sé', 'Todavía no lo sé.')]`),
    ['„todavía no“ heißt „noch nicht“; „nicht mehr“ ist ya no.', '', '']);
  // „en ny“ statt „min nya“: eine Stelle, nicht nur die Form von ny (vorher „Der Unterschied liegt woanders“)
  const b = answer(STELLE, 'free', 'Om två veckor börjar jag en ny anställning');
  assert.equal(b.result, 'bad');
  assert.equal(b.best, 'Om två veckor börjar jag min nya anställning.');
  assert.match(text(b.fb), /Der knifflige Teil stimmt: „Om två veckor“\. Nur eine Stelle ist anders: „en ny“ statt „min nya“\./);
  // Imperfecto statt llevar + Gerundium bleibt falsch, mit der Regel
  const c = answer(WARTEN, 'free', 'Ya esperábamos una hora cuando venía el tren');
  assert.equal(c.result, 'bad'); assert.match(text(c.fb), /llevaba \+ Zeitraum \+ Gerundium/);
  // Perfekt im Hauptsatz, Plusquamperfekt im att-Satz passt nicht zusammen
  assert.equal(answer(HAARE, 'free', 'Har du märkt att hon hade klippt sig').result, 'bad');
  // Nur etwas zu viel: beim Namen genannt (vorher „Der Unterschied liegt woanders“), seit 24.138.0 mit seiner Bedeutung
  const d = answer(KRANK, 'free', 'Si sigues trabajando así al final vas a ponerte enfermo muy');
  assert.match(text(d.fb), /Der knifflige Teil stimmt: „ponerte“\. Nur „muy“ \(sehr\) ist zu viel\./);
  assert.equal(d.why, 'Der knifflige Teil stimmt: „ponerte“. Nur „muy“ (sehr) ist zu viel.');
});

test('Die Lösung behält den richtigen geprüften Teil: nicht „knifflig stimmt: „habría cogido““ und zugleich „„cogido“ statt „tomado““', () => {
  // Stand vor 24.131.0 nachgestellt: „más temprano“ nur zusammen mit tomado
  // (alts ist ein Getter auf eine feste Liste: in der Liste selbst ändern, danach zurück)
  const alts = ZUG.alts, saved = alts.slice();
  // (dazu ohne die späteren Fassungen mit „más pronto“, agarrado und alcanzado, 24.131.2)
  alts.splice(0, alts.length, ...saved.filter(x => !/más temprano, \S+ (cogido|pillado)|más pronto|agarrado|alcanzado/.test(x)));
  let a;
  try { a = answer(ZUG, 'free', 'Si me hubiera levantado más temprano habría cogido el tren'); } finally { alts.splice(0, alts.length, ...saved); }
  assert.equal(a.result, 'bad');
  assert.equal(a.best, 'Si me hubiera levantado antes, habría cogido el tren.', 'Lösung mit „habría cogido“ wie in der Antwort');
  assert.match(text(a.fb), /Der knifflige Teil stimmt: „habría cogido“\. Nur eine Stelle ist anders: „más temprano“ statt „antes“\./);
  assert.doesNotMatch(text(a.fb), /„cogido“ statt „tomado“/);
});

// Screenshots vom 9.12. (24.132.0): vier richtige Antworten galten als falsch oder wurden an einer richtigen Stelle angestrichen
const PREISE = item('sv', 'Die Preise sind stark gestiegen.');
const FLUGHAFEN = item('es', 'Der Bau des neuen Flughafens hat über eine Milliarde Euro gekostet.');
const ERKLAERT = item('es', 'Ich habe es ihm schon dreimal erklärt, und er versteht es immer noch nicht.');
const TRENNUNG = item('es', 'Nach der Trennung wurde er sehr misstrauisch.');
const WITWE = item('es', 'Sie wurde mit dreißig Witwe.');

test('Screenshots vom 9.12.: ökat starkt, aeropuerto nuevo, „el tren llegó“ und „todavía no lo entiende“ gelten', () => {
  const ok = (it, v) => assert.equal(answer(it, 'free', v).result, 'ok', v);
  // die Antworten aus den Screenshots
  ok(PREISE, 'Priserna har ökat starkt');
  ok(FLUGHAFEN, 'La construcción del aeropuerto nuevo costó más de mil millones de euros');
  // verbessert, nur an der Stelle, die falsch war
  ok(WARTEN, 'Ya llevábamos una hora esperando cuando al fin el tren llegó');
  ok(ERKLAERT, 'Ya se lo he explicado tres veces y todavía no lo entiende');
  // Verwandtes: stigit starkt, mit ha costado; Subjekt vor dem Verb mit jedem „endlich“; aún, Wortstellung, mit expliqué
  ok(PREISE, 'Priserna har stigit starkt.');
  ok(FLUGHAFEN, 'La construcción del aeropuerto nuevo ha costado más de mil millones de euros.');
  ok(WARTEN, 'Hacía una hora que esperábamos cuando el tren por fin llegó');
  ok(WARTEN, 'Llevábamos una hora esperando cuando llegó finalmente el tren.');
  ok(ERKLAERT, 'Se lo expliqué ya tres veces y aún no lo entiende');
  ok(ERKLAERT, 'Ya se lo expliqué tres veces y no lo entiende todavía.');
});

test('Screenshots vom 9.12.: was falsch bleibt, streicht nur den Fehler an und sagt, warum', () => {
  // „esperábamos una hora“ ist falsch, „el tren llegó“ nicht: Die Lösung hat deine Wortstellung
  const a = answer(WARTEN, 'free', 'Ya esperábamos una hora cuando al fin el tren llegó');
  assert.equal(a.result, 'bad');
  assert.equal(a.best, 'Ya llevábamos una hora esperando cuando al fin el tren llegó.');
  assert.match(text(a.fb), /llevaba \+ Zeitraum \+ Gerundium/);
  // „había“ ist falsch, „todavía no lo entiende“ nicht (vorher „„entenderlo“ statt „entiende““)
  const b = answer(ERKLAERT, 'free', 'Ya se lo había explicado tres veces y todavía no lo entiende');
  assert.equal(b.result, 'bad');
  assert.equal(b.best, 'Ya se lo he explicado tres veces y todavía no lo entiende.');
  assert.match(text(b.fb), /„he“ \([^)]*\) statt „había“/);
  assert.doesNotMatch(text(b.fb), /statt „entiende“/);
  // Präteritum statt Plusquamperfekt: Die Erklärung nennt die Zeitform, nicht nur „lägga märke till“
  const c = answer(HAARE, 'free', 'Märkte du att hon klippte sig');
  assert.equal(c.result, 'bad');
  assert.match(text(c.fb), /Der Haarschnitt war vorher: hade klippt oder har klippt, nicht klippte\./);
  // zu Recht falsch: sospechoso heißt verdächtig; „las treinta“ (años ist männlich)
  assert.equal(answer(TRENNUNG, 'free', 'Después de la separación se volvió muy sospechoso').result, 'bad');
  assert.equal(answer(WITWE, 'free', 'Se quedó viuda con las treinta').result, 'bad');
  // gått upp geht mit kraftigt, nicht mit starkt
  assert.equal(answer(PREISE, 'free', 'Priserna har gått upp starkt').result, 'bad');
});

const AUSFLUG = item('es', 'Auch wenn es morgen regnet, machen wir den Ausflug.');

test('Screenshots vom 10.12.: „con treinta“, „iremos a la excursión“ und „habría agarrado el tren“ gelten', () => {
  const ok = (it, v) => assert.equal(answer(it, 'free', v).result, 'ok', v);
  // die Antworten aus den Screenshots
  ok(WITWE, 'Se quedó viuda con treinta');
  ok(AUSFLUG, 'Aunque llueva mañana iremos a la excursión');
  ok(ZUG, 'Si me hubiera levantado más temprano habría agarrado el tren');
  // Verwandtes: a los treinta ohne años, enviudar, quedar ohne se; haremos und hacemos la excursión, umgestellt, incluso si
  // mit Indikativ; alcanzar, más pronto, hubiese
  ok(WITWE, 'Se quedó viuda a los treinta.');
  ok(WITWE, 'Enviudó a los treinta años.');
  ok(WITWE, 'Quedó viuda a los treinta años.');
  ok(AUSFLUG, 'Aunque llueva mañana, haremos la excursión.');
  ok(AUSFLUG, 'Hacemos la excursión aunque llueva mañana.');
  ok(AUSFLUG, 'Aunque mañana llueva, iremos de excursión.');
  ok(AUSFLUG, 'Incluso si llueve mañana, haremos la excursión.');
  ok(ZUG, 'Si me hubiera levantado antes, habría alcanzado el tren.');
  ok(ZUG, 'Si me hubiese levantado más pronto, hubiera agarrado el tren.');
  // Die Erklärung nennt agarrar und alcanzar
  assert.match(text(answer(ZUG, 'free', 'Si me hubiera levantado antes, habría perdido el tren').fb), /agarrar oder tomar; alcanzar überall/);
});

test('Screenshots vom 10.12.: was falsch bleibt', () => {
  const bad = (it, v) => assert.equal(answer(it, 'free', v).result, 'bad', v);
  // aunque mit Indikativ ist „obwohl es regnet“, si nie mit Subjuntivo Präsens, si nie mit Konditional
  bad(AUSFLUG, 'Aunque llueve mañana, haremos la excursión.');
  bad(AUSFLUG, 'Incluso si llueva mañana, haremos la excursión.');
  bad(ZUG, 'Si me habría levantado antes, habría agarrado el tren.');
  bad(WITWE, 'Se quedó viuda con las treinta');
});

test('Screenshot vom 10.12.: „se rio“ nach der Ortografía von 2010, auch im Wörterbuch', () => {
  const v = app.get('VERB_ES').find(x => x[3].startsWith('Er hat mir nicht nur nicht geholfen'));
  assert.equal(v[0], 'No solo no me ayudó, ___ se rio de mí.');
  // Kein Generator und kein Satz zeigt mehr die alte Schreibung einsilbiger Formen
  const old = /(^|[^\p{L}])(rió|rié|guión|crió|fió|lió|frió|guió|huí)(?![\p{L}])/u;
  assert.equal(app.get('VERB_ES').filter(x => old.test(x[0])).map(x => x[0]).join(' / '), '');
  assert.equal(['sv', 'es'].flatMap(l => app.get('BANK')[l]).filter(i => old.test(i.target)).map(i => i.target).join(' / '), '');
  assert.match(run(`lookupWord('es', 'rio').de`), /lachen/);
});

// Screenshots vom 12.12. (24.138.0): tala ut, tills, bergsjöar, deras und en sådan kall vinter gelten; was falsch bleibt, sagt
// genau, warum: området ist ein ett-Wort (die Lösung zeigte „Trakten … känd“), zwei Stellen statt „woanders“, „emellertid“ mit
// seiner Bedeutung; „har“ nicht gelb, weil „här“ ohne Akzente gleich aussieht.
const AUSSPRECHEN = item('sv', 'Ich bin froh, dass wir uns endlich ausgesprochen haben.');
const AUSSTELLUNG = item('sv', 'Die Ausstellung ist noch bis Ende März geöffnet.');
const GEGEND = item('sv', 'Die Gegend, in die sie gezogen sind, ist für ihre Bergseen bekannt.');
const VERHANDLUNG = item('sv', 'Wir können von ihrer langen Verhandlungserfahrung profitieren.');
const WINTER = item('sv', 'Seit ich hier wohne, habe ich keinen so kalten Winter erlebt.');
const PFLANZEN = item('sv', 'Solche Pflanzen sind inzwischen sehr selten geworden.');

test('Screenshots vom 12.12.: richtige Antworten, die als falsch galten', () => {
  const ok = (it, v, type = 'free') => assert.equal(answer(it, type, v).result, 'ok', v);
  ok(AUSSPRECHEN, 'Jag är glad att vi äntligen har talat ut');
  ok(AUSSPRECHEN, 'Jag är glad att vi äntligen talade ut.');
  ok(AUSSTELLUNG, 'Utställningen är öppen tills slutet av mars');
  ok(AUSSTELLUNG, 'tills slutet av mars', 'cloze');
  ok(AUSSTELLUNG, 'fram till slutet av mars', 'cloze');
  ok(GEGEND, 'Trakten dit de flyttade är känd för sina bergsjöar.');
  ok(GEGEND, 'Området dit de flyttade är känt för sina bergsjöar.');
  // ihrer: ihre (hennes) oder deren (deras), der Satz sagt nicht, wessen
  ok(VERHANDLUNG, 'Vi kan dra nytta av deras långa förhandlingserfarenhet');
  ok(VERHANDLUNG, 'Vi kan utnyttja deras långa erfarenhet av förhandlingar.');
  ok(WINTER, 'Sedan jag flyttade hit har jag inte upplevt en sådan kall vinter');
  // „Sedan jag bor här“ bleibt falsch (sedan nennt einen Zeitpunkt)
  assert.equal(answer(WINTER, 'free', 'Sedan jag bor här har jag inte upplevt en så kall vinter').result, 'bad');
});

test('Screenshots vom 12.12.: was falsch bleibt, sagt genau, warum', () => {
  // området … känd: Lösung mit området (vorher Trakten), der Fehler beim Namen
  const a = answer(GEGEND, 'free', 'Området dit de flyttade är känd för sina Bergsjöar');
  assert.equal(a.best, 'Området dit de flyttade är känt för sina bergsjöar.');
  assert.match(text(a.fb), /Der knifflige Teil stimmt: „dit“\. Aber „området“ ist ein ett-Wort: området … är känt\./);
  const b = answer(GEGEND, 'free', 'Trakten dit de flyttade är känt för sina Fjällsjöar');
  assert.match(text(b.fb), /Aber „trakten“ ist ein en-Wort: trakten … är känd\./);
  // Eine Stelle, und „har“ ist nicht gelb (bis 24.137 stand „har“ der Lösung bei „här“)
  const c = answer(WINTER, 'free', 'Sedan jag bor här har jag inte upplevt en sådan kall vinter');
  assert.match(text(c.fb), /Der knifflige Teil stimmt: „har jag inte upplevt“\. Nur eine Stelle ist anders: „bor här“ statt „flyttade hit“\./);
  assert.doesNotMatch(c.fb, /class="w-near"/);
  assert.equal(run(`diffHtml('Sedan jag flyttade hit har jag', 'Sedan jag bor här har jag', 'sv').html.match(/w-near/g)`), null);
  assert.match(run(`diffHtml('Jag är här', 'Jag ar har', 'sv').html`), /w-near[^>]*>är<.*w-near[^>]*>här</);
  // Zwei Stellen: beide beim Namen
  assert.deepEqual(run(`twoSpots('Sedan jag bor här har jag inte upplevt en sådan kall vinter', 'Sedan jag flyttade hit har jag inte upplevt en så kall vinter.')`), [['bor här', 'flyttade hit'], ['sådan', 'så']]);
  assert.equal(run(`spotSay([['bor här', 'flyttade hit'], ['', 'inte']])`), 'Zwei Stellen sind anders: „bor här“ statt „flyttade hit“ und „inte“ fehlt.');
  // Dasselbe Wort an anderer Stelle (seit 24.172.2; dein Foto vom 19.12.: „„saltó“ fehlt und „saltó“ ist zu viel“): kurzer Bereich als
  // eine Stelle, langer als „steht an anderer Stelle“, zwei Wörter in anderer Reihenfolge ebenso als Wortstellung
  const alarm = run(`twoSpots('Cuando la alarma saltó serían aproximadamente las cuatro', 'Cuando saltó la alarma, serían aproximadamente las cuatro.')`);
  assert.deepEqual(alarm, ['la alarma saltó', 'saltó la alarma']);
  assert.equal(run(`spotSay(${JSON.stringify(alarm)})`), 'Nur die Wortstellung ist anders: „la alarma saltó“ statt „saltó la alarma“.');
  const far = run(`twoSpots('Ayer saltó por fin en la casa de mis padres la alarma', 'Ayer por fin en la casa de mis padres saltó la alarma.')`);
  assert.deepEqual(far, [['saltó', ''], ['', 'saltó']]);
  assert.equal(run(`spotSay(${JSON.stringify(far)})`), 'Nur die Wortstellung ist anders: „saltó“ steht an anderer Stelle.');
  assert.equal(run(`spotSay([['', 'ya no'], ['ya no', '']])`), 'Nur die Wortstellung ist anders: „ya no“ steht an anderer Stelle.');
  assert.equal(run(`spotSay(['har äntligen', 'äntligen har'])`), 'Nur die Wortstellung ist anders: „har äntligen“ statt „äntligen har“.');
  // Andere Wörter bleiben „statt“, auch wenn ein Wort gleich ist
  assert.equal(run(`spotSay(['en ny', 'min nya'])`), 'Nur eine Stelle ist anders: „en ny“ statt „min nya“.');
  assert.equal(run(`spotSay([['saltó', ''], ['', 'sonó']])`), 'Zwei Stellen sind anders: „saltó“ ist zu viel und „sonó“ fehlt.');
  // talats: die Form beim Namen; die Stellung stimmte, das Thema (Wortstellung im Nebensatz) bekommt keinen Fehler
  const d = answer(AUSSPRECHEN, 'free', 'Jag är glad att vi äntligen har talats ut');
  assert.equal(d.best, 'Jag är glad att vi äntligen har talat ut.');
  assert.match(text(d.fb), /„talat“ \(gesprochen\) statt „talats“\./);
  assert.doesNotMatch(text(d.fb), /Thema:/);
  assert.deepEqual(d.topic, [1, 0]);
  // … mit falscher Stellung schon
  assert.deepEqual(answer(AUSSPRECHEN, 'free', 'Jag är glad att vi har äntligen talats ut').topic, [1, 1]);
  // Ein Wort zu viel mit seiner Bedeutung
  const e = answer(PFLANZEN, 'free', 'Sådana växter har blivit emellertid mycket sällsynta');
  assert.match(text(e.fb), /Nur „emellertid“ \(jedoch, allerdings\) ist zu viel\./);
  assert.equal(e.why, 'Der knifflige Teil stimmt: „sällsynta“. Nur „emellertid“ (jedoch, allerdings) ist zu viel.');
  // Zwei andere Wörter: „zwei Wörter sind anders“ (bis 24.137 „nur Wörter sind anders“)
  assert.match(text(answer(AUSSPRECHEN, 'free', 'Jag är lycklig att vi äntligen har snackat ut').fb), /Die Grammatik passt, nur zwei Wörter sind anders: „lycklig“ statt „glad“, „snackat“ statt „pratat“\./);
  // Die Erklärung nennt utnyttja, das die Lösung zeigt
  const f = answer(VERHANDLUNG, 'free', 'Vi kan profetera från hennes långa förhandlingserfarenhet');
  assert.equal(f.best, 'Vi kan utnyttja hennes långa förhandlingserfarenhet.');
  assert.match(text(f.fb), /Auch: ha nytta av, utnyttja\./);
});

test('Adjektiv nach är: t-Form und Genus des Subjekts, nur wenn sicher', () => {
  assert.deepEqual(run(`['känd', 'glad', 'förvånad', 'rädd', 'ny', 'vit', 'öppen', 'egen', 'ren', 'stor', 'svart', 'kall'].map(svTForm)`),
    ['känt', 'glatt', 'förvånat', 'rätt', 'nytt', 'vitt', 'öppet', 'eget', 'rent', 'stort', 'svart', 'kallt']);
  const why = (x, y) => run(`svAgreeWhy(${JSON.stringify(x)}, ${JSON.stringify(y)})`);
  assert.equal(why('Huset är stor', 'Huset är stort.'), '„huset“ ist ein ett-Wort: huset är stort.');
  assert.equal(why('Det nya huset är stor', 'Det nya huset är stort.'), '„huset“ ist ein ett-Wort: huset är stort.');
  // Das erste Nomen ist nicht das Subjekt (Genus passt nicht zur Lösung, oder ein Nebensatz dazwischen): keine Zeile
  assert.equal(why('Mannen sa att huset är stor', 'Mannen sa att huset är stort.'), '');
  assert.equal(why('Barnet sa att huset är stor', 'Barnet sa att huset är stort.'), '');
  // Kein Adjektiv nach är, oder ein anderes Wort: keine Zeile
  assert.equal(why('Huset har stor', 'Huset har stort.'), '');
  assert.equal(why('Huset är litet', 'Huset är stort.'), '');
});

// Screenshots vom 13.12. (24.154.0): „Sedan jag har bott här …“ bleibt falsch, die Erklärung sagt warum (sie nennt die andere Stelle);
// „världens slut“ bleibt falsch, die eine andere Stelle steht vor der Regel des Satzes; „inte åker tåg längre“ ist richtig
const WELT = item('sv', 'Das ist doch nicht das Ende der Welt.');
const TAG = item('sv', 'Kein Wunder, dass die Leute nicht mehr Zug fahren, wenn die Züge ständig Verspätung haben.');
test('Screenshots vom 13.12.: Erklärung zur anderen Stelle, die Stelle vor der Regel, „inte åker tåg längre“', () => {
  const w = answer(WINTER, 'free', 'Sedan jag har bott här har jag aldrig upplevt en så kall vinter.');
  assert.equal(w.result, 'bad');
  assert.match(text(w.fb), /Der knifflige Teil stimmt.*sedan nennt den Zeitpunkt, an dem es anfing/);
  const v = answer(WELT, 'free', 'Det är väl inte världens slut.');
  assert.equal(v.result, 'bad');
  assert.match(text(v.fb), /nur ein Wort ist anders: „slut“ statt „undergång“\..*det är inte hela världen = das ist nicht so schlimm/);
  assert.equal(text(v.fb).split('„slut“ statt').length, 2, 'die Stelle steht einmal da, nicht noch einmal als „Nur …“');
  assert.equal(answer(TAG, 'free', 'Inte konstigt att folk inte åker tåg längre när tågen hela tiden är försenade.').result, 'ok');
});

// Screenshots vom 15.12. (24.160.0): fehlende Alternativen (oroa dig inte, se echó a ladrar, salimos a la excursión) und die geübte
// Form unter der Lösung, wenn die nächste richtige Fassung sie umgeht („kolla“ statt „ta reda på“, „se alegraron“ statt
// „se pusieron contentos“); bis dahin sprach die Erklärung von einer Form, die im Lösungssatz fehlte.
const SORGE = item('sv', 'Keine Sorge, das macht nichts.');
const HUND = item('es', 'Plötzlich wurde der Hund aggressiv und fing an zu bellen.');
const LADEN = item('sv', 'Kannst du herausfinden, wann der Laden aufmacht?');
const SCHNEE = item('es', 'Die Kinder freuten sich sehr, als sie den Schnee sahen.');
test('Screenshots vom 15.12.: oroa dig inte, se echó a ladrar, rompió a ladrar und salimos a la excursión gelten; ingen oro und morder nicht', () => {
  for (const [it, v] of [[SORGE, 'Oroa dig inte, det gör ingenting'], [SORGE, 'Oroa dig inte, det gör inget.'], [HUND, 'De repente el perro se puso agresivo y se echó a ladrar'],
    [HUND, 'De repente el perro se puso agresivo y rompió a ladrar.'], [AUSFLUG, 'Aunque llueva mañana salimos a la excursión']]) assert.equal(answer(it, 'free', v).result, 'ok', v);
  assert.equal(answer(SORGE, 'free', 'Ingen oro det gör ingenting').result, 'bad');
  // morder (beißen) bleibt falsch; jetzt mit der einen Stelle statt „echó a morder“ statt „puso a ladrar“
  const h = answer(HUND, 'free', 'De repente el perro se puso agresivo y se echó a morder');
  assert.equal(h.result, 'bad');
  assert.match(text(h.fb), /Der knifflige Teil stimmt: „se puso“\. Nur ein Wort ist anders: „morder“ statt „ladrar“\./);
});
test('Geübte Form unter der Lösung: nur, wenn die nächste Fassung sie umgeht und die Erklärung von ihr spricht', () => {
  const l = answer(LADEN, 'free', 'Kan du hitta ut när affären öppnar');
  assert.equal(l.sol, 'Kan du kolla när affären öppnar?');
  assert.match(text(l.fb), /Mit der geübten Form: Kan du ta reda på när affären öppnar\?/);
  assert.match(l.fb, /<b><span data-a="lookup" data-w="ta">ta<\/span><\/b> <b><span data-a="lookup" data-w="reda">reda<\/span><\/b> <b><span data-a="lookup" data-w="på">på<\/span><\/b>/);
  const s = answer(SCHNEE, 'free', 'Los niños se alegraban mucho cuando vieron la nieve');
  assert.match(text(s.fb), /Mit der geübten Form: Los niños se pusieron muy contentos cuando vieron la nieve\./);
  // Mit der geübten Form schon in der nächsten Fassung, richtig, oder die Erklärung nennt die andere Fassung („flytta mötet geht auch“): keine Zeile
  assert.doesNotMatch(answer(LADEN, 'free', 'Kan du ta reda på när butiken öppnar idag').fb, /geübten Form/);
  assert.doesNotMatch(answer(LADEN, 'free', 'Kan du kolla när affären öppnar?').fb, /geübten Form/);
  assert.doesNotMatch(answer(item('sv', 'Wir müssen das Treffen auf nächste Woche verschieben.'), 'free', 'Vi måste flytta mötet till nästa veckan').fb, /geübten Form/);
  // Umgestellt, das Geübte steht aber da: keine Zeile
  assert.doesNotMatch(answer(item('sv', 'Ich habe den Film noch nie gesehen.'), 'free', 'Filmen har jag aldrig sett ännu').fb, /geübten Form/);
});

// Backup vom 18.12. (24.161.0): „Som tur var hade ingen märkt något“ dreimal für „hat … gemerkt“; die Rückmeldung nannte nur „har“
test('hade statt har und umgekehrt: Zeitform beim Namen, mit dem Supinum der Lösung', () => {
  const a = answer(item('sv', 'Zum Glück hat niemand etwas gemerkt.'), 'free', 'Som tur var hade ingen märkt något');
  assert.equal(a.result, 'bad');
  assert.equal(a.refl, '„hade“ ist Plusquamperfekt (hatte …), hier passt Perfekt: „har ingen märkt“.');
  assert.doesNotMatch(text(a.fb), /\(hat, habe\) statt „hade“/, 'statt der Bedeutung von har allein');
  const b = answer(item('sv', 'Sie war enttäuscht, als sie merkte, dass sich niemand auch nur an ihren Geburtstag erinnert hatte.'), 'free', 'Hon blev besviken när hon märkte att ingen ens har kommit ihåg hennes födelsedag');
  assert.equal(b.refl, '„har“ ist Perfekt (hat …), hier passt Plusquamperfekt: „hade kommit“.');
  // Anderes Wort anders: kein Satz zur Zeitform
  assert.equal(answer(item('sv', 'Zum Glück hat niemand etwas gemerkt.'), 'free', 'Som tur var har ingen sett något').refl, null);
});
// CI vom 18.12. (Firefox, Kurze Runde): „zzz qqq“ zu „gamla böcker“ galt in „Adjektiv und Nomen“ als „fast richtig“, weil beide Wörter
// anders waren und das wie ein anderes Wort bei richtiger Grammatik aussah. Seit 24.163.1 nur mit Wörtern des Wörterbuchs oder der
// richtigen Endung (snygga für fina).
test('Grammatik-Übungen: Unsinn ist falsch, ein anderes Wort mit richtiger Endung fast richtig', () => {
  const judge = (gen, lang, data, input) => run(`(() => { DB = freshDB(); const ex = { type:'gen', gen:'${gen}', data:${JSON.stringify(data)} };
    S.run = { kind:'quick', lang:'${lang}', queue:[ex], idx:0, ok:0, bad:0, res:[], combo:0, best:0 }; prepCur(); S.run.cur.input = ${JSON.stringify(input)};
    check(); if (S.run.cur.state !== 'done') check(); return S.run.cur.result; })()`);
  const np = { prompt:'alte Bücher', answers:['gamla böcker'], note:'Plural unbestimmt: Adjektiv auf -a, Substantiv im Plural (böcker).', label:'Übersetze ins Schwedische' };
  assert.equal(judge('np', 'sv', np, 'zzz qqq'), 'bad');
  assert.equal(judge('np', 'sv', np, 'gamla böcker'), 'ok');
  const fina = { prompt:'schöne Städte', answers:['fina städer', 'vackra städer'], note:'', label:'Übersetze ins Schwedische' };
  assert.equal(judge('np', 'sv', fina, 'snygga städer'), 'near');
  assert.equal(judge('np', 'sv', fina, 'zza qqq'), 'bad');
  for (const g of ['np', 'det_es']) for (let k = 0; k < 60; k++) {
    const d = run(`GENS['${g}'].make()`);
    assert.equal(judge(g, g === 'np' ? 'sv' : 'es', d, 'zzz qqq'), 'bad', JSON.stringify(d));
  }
});
