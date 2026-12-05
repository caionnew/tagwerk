// Falsche Korrekturen aus den Screenshots vom 5.12. (24.129.0): fehlende Alternativen (borde, talar, completamente, con gusto),
// Lücke mit der nächsten richtigen Füllung und benanntem en/ett, Fehlerart gegen die gezeigte Lösung, andere Wendung als Wortschatz,
// die eine andere Stelle beim Namen statt „Der Unterschied liegt woanders“.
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
  // Mehr als eine Stelle: weiter „woanders“
  assert.match(text(answer(KAMM, 'free', 'Man måste inte dra alla över en enda kam').fb), /Der Unterschied liegt woanders\./);
  assert.deepEqual(run(`[oneSpot('Man dra alla över en kam', 'Man ska inte dra alla över en kam.'), oneSpot('Vi ses i morgon bitti', 'Vi ses i morgon.')]`), [null, null], 'fehlt nur etwas oder ist etwas zu viel: keine Stelle');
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
