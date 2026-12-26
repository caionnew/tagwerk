// Durchsicht der Satzbank vom 5.12. (24.130.0): gleichwertige Wörter (Synonymklassen, von Hand ausgewählt), frei übersetzte
// Fassungen, Doppelschreibungen in norm, Verbformen im Schwedischen für sameWord.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
// Übersetzen aus der Satzbank wie im Tagwerk (ohne Norm-Abfrage: Spanien)
const judge = (lang, de, input) => run(`(() => { const it = BANK[${JSON.stringify(lang)}].find(i => i.de === ${JSON.stringify(de)});
  const ex = { type:'free', id:it.id, norm:'es' }; const j = judgeX(${JSON.stringify(input)}, answersFor(ex), ${JSON.stringify(lang)}, judgeOpts(ex)); return j && j.res; })()`);

test('Schwedisch: gleichwertige Wörter und freie Fassungen gelten', () => {
  const ok = (de, v) => assert.equal(judge('sv', de, v), 'ok', v);
  ok('Ich bleibe zu Hause, weil ich mich nicht gut fühle.', 'Jag stannar hemma därför att jag inte mår bra');
  ok('Obwohl wir uns lange nicht gesehen hatten, erkannte ich sie sofort.', 'Även om vi inte hade träffats på länge kände jag genast igen henne');
  ok('Die Ärztin meinte, dass ich wahrscheinlich nicht operiert werden muss.', 'Doktorn sa att jag troligtvis inte behöver opereras');
  ok('Wenn wir uns nicht beeilen, verpassen wir den letzten Bus.', 'Om vi inte skyndar oss missar vi sista bussen');
  ok('Worum geht es in dem Film?', 'Vad handlar filmen om?');
  ok('Die Türen werden geschlossen, wenn das Konzert beginnt.', 'När konserten startar stängs dörrarna');
  ok('Er hat mit dem Rauchen aufgehört, seit sein Vater einen Herzinfarkt hatte.', 'Han har slutat röka sedan hans pappa fick en hjärtinfarkt');
  ok('Als Kind verbrachte er jeden Sommer bei seinen Großeltern in Dalarna.', 'Som barn tillbringade han varje sommar hos sina farföräldrar i Dalarna');
  ok('Die Verhandlungen sind gescheitert.', 'Förhandlingarna har strandat');
  // Großmutter und Großvater: mütterlicher- wie väterlicherseits
  ok('Wo ist die Strickjacke, die Oma für dich gestrickt hat?', 'Var är koftan som farmor stickade åt dig?');
  ok('Bei uns zu Hause sprechen wir mit Oma immer noch Dialekt.', 'Hemma hos oss pratar vi fortfarande dialekt med mormor');
});

test('Schwedisch: was nicht passt, bleibt falsch', () => {
  // „väldigt“ heißt sehr, nicht viel; „endast“ nicht für das abtönende „bara“; „till slut“ ist nicht „endlich“ im Ausruf
  assert.equal(judge('sv', 'In Schweden trinkt man viel Kaffee.', 'I Sverige dricker man väldigt kaffe'), 'bad');
  assert.equal(judge('sv', 'Komm doch rein!', 'Kom endast in!'), 'bad');
  assert.equal(judge('sv', 'Das Auto ging mitten auf der Autobahn kaputt.', 'Bilen gick trasig mitt på motorvägen'), 'bad');
});

test('Spanisch: gleichwertige Wörter, Lateinamerika und ustedes', () => {
  const ok = (de, v) => assert.equal(judge('es', de, v), 'ok', v);
  ok('Er war müde, deshalb ging er früh ins Bett.', 'Estaba cansado, por ello se acostó temprano');
  ok('Seit die Bauarbeiten begonnen haben, haben wir keine Nacht gut geschlafen.', 'Desde que comenzaron las obras, no hemos dormido bien ni una noche');
  ok('Nach der Arbeit bin ich fix und fertig.', 'Luego del trabajo estoy hecho polvo');
  ok('Ich langweile mich.', 'Me aburro');
  ok('Wir treffen uns um acht vor dem Kino.', 'Quedamos a las ocho delante del cine');
  ok('Werd nicht wütend, es war nur ein Witz.', 'No te enfades, solo era una broma');
  ok('Ich suche eine Wohnung, die eine Terrasse hat und nicht zu teuer ist.', 'Busco un departamento que tenga terraza y que no sea demasiado caro');
  ok('Macht euch um mich keine Sorgen, ich kann gut auf mich selbst aufpassen.', 'No se preocupen por mí, sé cuidarme sola perfectamente');
  ok('Ihr solltet besser früh buchen, denn im August ist alles voll.', 'Les conviene reservar con antelación, porque en agosto se llena todo');
});

test('Spanisch: was nicht passt, bleibt falsch', () => {
  // „bastante“ ist ziemlich, nicht sehr; quisiera als Bitte hat keine Form auf -se
  assert.equal(judge('es', 'Sie ist sehr nett.', 'Es bastante simpática'), 'bad');
  assert.equal(judge('es', 'Ich würde euch gern begleiten, aber an dem Wochenende habe ich eine Hochzeit.', 'Quisiese acompañaros, pero ese fin de semana tengo una boda'), 'bad');
  // Zeitenfolge bleibt: „dass sie mich nicht eingeladen hatten“ ist Plusquamperfekt
  assert.equal(judge('es', 'Es hat mich überrascht, dass sie mich nicht eingeladen hatten.', 'Me sorprendió que no me invitaran'), 'bad');
});

test('Doppelschreibungen: i stället, över huvud taget, en seguida, sólo', () => {
  const j = (input, ans, lang) => run(`judgeX(${JSON.stringify(input)}, ${JSON.stringify([ans])}, ${JSON.stringify(lang)}, {}).res`);
  assert.equal(j('Han kom istället för henne', 'Han kom i stället för henne.', 'sv'), 'ok');
  assert.equal(j('Över huvud taget inte', 'Överhuvudtaget inte.', 'sv'), 'ok');
  assert.equal(j('Vuelvo en seguida', 'Vuelvo enseguida.', 'es'), 'ok');
  assert.equal(j('Sólo quiero dormir', 'Solo quiero dormir.', 'es'), 'ok');
  // aún (noch) und aun (sogar) bleiben verschieden
  assert.notEqual(j('Aun no ha llegado', 'Aún no ha llegado.', 'es'), 'ok');
});

test('Schwedische Verbformen kommen aus dem Wörterbuch (sameWord)', () => {
  assert.deepEqual(run(`[sameWord('sv', 'talade', 'talar'), sameWord('sv', 'avböjde', 'avböja'), sameWord('sv', 'kommun', 'komma')]`), [true, true, false]);
});

test('Screenshots vom 6.12.: „completamente oscuro“ und „Ya salimos“ gelten', () => {
  const ok = (de, v) => assert.equal(judge('es', de, v), 'ok', v);
  ok('Plötzlich wurde der Himmel ganz dunkel.', 'De repente el cielo se puso completamente oscuro');
  ok('Plötzlich wurde der Himmel ganz dunkel.', 'De pronto el cielo se oscureció por completo');
  ok('Als sie die Nachricht hörte, wurde sie ganz blass.', 'Al oír la noticia se puso muy pálida');
  ok('Dein Onkel ist nicht ganz dicht: Er hat sich ein Segelboot gekauft, ohne schwimmen zu können.', 'A tu tío le falta un tornillo; se ha comprado un velero sin saber nadar');
  // In der Lücke ist die Grundform ein Hinweis: Wie bei „había salido“ für irse gilt jede richtige Füllung
  assert.equal(run(`(() => { const it = BANK.es.find(i => i.de === 'Wir gehen jetzt.'); const ex = { type:'cloze', id:it.id }; return judgeX('salimos', answersFor(ex), 'es', judgeOpts(ex)).res; })()`), 'ok');
});

test('Letzten Winter, letztes Jahr: el último invierno, el pasado año, i fjol, förra sommaren', () => {
  assert.equal(judge('es', 'Meine Großmutter wurde letzten Winter krank.', 'Mi abuela se puso enferma el último invierno'), 'ok');
  assert.equal(judge('es', 'Meine Großmutter wurde letzten Winter krank.', 'Mi abuela se puso enferma el pasado invierno'), 'ok');
  // „el pasado …“ gilt überall (norm), „el último …“ nur bei Jahreszeiten, nicht beim Jahr (el último año = die letzten zwölf Monate)
  assert.equal(judge('es', 'Letztes Jahr sind wir nach Mexiko gereist.', 'El pasado año viajamos a México'), 'ok');
  assert.equal(judge('es', 'Letzte Woche habe ich meine Schlüssel verloren.', 'La pasada semana perdí las llaves'), 'ok');
  assert.equal(judge('es', 'Letztes Jahr sind wir nach Mexiko gereist.', 'El último año viajamos a México'), 'bad');
  assert.equal(judge('sv', 'Wir haben uns letzten Sommer kennengelernt.', 'Vi träffades förra sommaren'), 'ok');
  assert.equal(judge('sv', 'Die Firma hat letztes Jahr fast die Hälfte der Belegschaft entlassen.', 'Företaget sa upp nästan hälften av personalen i fjol'), 'ok');
  // Rückmeldung: zwei Änderungen um ein gleiches Wort herum sind eine Stelle
  assert.deepEqual(run(`oneSpot('Mi abuela se puso enferma el anterior invierno', 'Mi abuela se puso enferma el invierno pasado.')`), ['anterior invierno', 'invierno pasado']);
});

// Deine Fotos vom 19.12.: „Cuando la alarma saltó“ (Subjekt vor dem Verb, im Spanischen ebenso richtig) und „la construcción“ für
// die Bauarbeiten galten als falsch. Dazu dieselbe Stellung bei llegó la grúa und llegó la policía; „ninguna noche“, „ni una sola
// noche“ und „no hemos podido dormir“ gelten jetzt auch einzeln, nicht nur zusammen mit „empezaron las obras“.
test('Fotos vom 19.12.: „la alarma saltó“ und „la construcción“ gelten, Fehler bleiben Fehler', () => {
  const ok = (de, v) => assert.equal(judge('es', de, v), 'ok', v), bad = (de, v) => assert.notEqual(judge('es', de, v), 'ok', v);
  const ALARM = 'Als der Alarm losging, dürfte es ungefähr vier Uhr morgens gewesen sein.', BAU = 'Seit die Bauarbeiten begonnen haben, haben wir keine Nacht gut geschlafen.';
  ok(ALARM, 'Cuando la alarma saltó serían aproximadamente las cuatro de la mañana');
  ok(ALARM, 'Cuando la alarma sonó, serían más o menos las cuatro de la madrugada.');
  bad(ALARM, 'Cuando la alarma saltó, eran aproximadamente las cuatro de la mañana');
  bad(ALARM, 'Cuando la alarma sonaba, serían las cuatro de la madrugada');
  ok(BAU, 'Desde que empezó la construcción no hemos dormido bien ni una noche');
  ok(BAU, 'Desde que comenzó la construcción, no hemos dormido bien ninguna noche');
  ok(BAU, 'Desde que comenzó la obra, no hemos dormido bien ninguna noche');
  ok(BAU, 'Desde que la obra empezó, no hemos podido dormir bien ni una noche');
  bad(BAU, 'Desde que empezó la construcción, no dormimos bien ni una noche');
  ok('Als der Abschleppwagen kam, war der Fahrer wohl schon weg, denn das Auto war leer.', 'Cuando la grúa llegó, el conductor ya se habría ido, porque el carro estaba vacío.');
  ok('Als die Polizei kam, waren die Diebe gerade dabei, den Tresor auszuräumen.', 'Cuando la policía llegó, los ladrones estaban vaciando la caja fuerte.');
  bad('Als die Polizei kam, waren die Diebe gerade dabei, den Tresor auszuräumen.', 'Cuando la policía llegaba, los ladrones estaban vaciando la caja fuerte.');
});

// Backup vom 20.12.: 82 gespeicherte falsche freie Übersetzungen durchgesehen, 9 davon waren richtig (BEFUNDE.md). Die übrigen
// sind echte Fehler, meist Formen (Endung, Genus, Zeit) und Präpositionen; zwei davon bleiben hier als Gegenprobe.
test('Backup vom 20.12.: richtige Antworten gelten jetzt, Formfehler bleiben falsch', () => {
  const ok = (lang, de, v) => assert.equal(judge(lang, de, v), 'ok', v), bad = (lang, de, v) => assert.notEqual(judge(lang, de, v), 'ok', v);
  ok('es', 'Werd nicht wütend, es war nur ein Witz.', 'No te pongas furioso fue solo una broma');
  ok('es', 'Wir sollten öfter zusammen essen gehen.', 'Deberíamos salir a cenar más a menudo');
  ok('es', 'Würdest du mir das Salz reichen?', 'Me pasas la sal');
  ok('es', 'Am Ende habe ich mich für die kleinere Wohnung entschieden.', 'Al final he escogido el apartamento más pequeño');
  ok('sv', 'Die Partei will in der Atomkraftfrage immer noch nicht Stellung beziehen.', 'Partiet vill fortfarande inte ta ställning i atomkraftsfrågan');
  ok('sv', 'Er tut so, als ob er nichts davon gewusst hätte.', 'Han låtsas som om han inte visste om det');
  ok('sv', 'Ich melde mich in ein paar Tagen, sobald ich mehr weiß.', 'Jag hör av mig om några dagar så snart som jag vet mer');
  ok('sv', 'Du brauchst morgen nicht früh aufzustehen.', 'Du måste inte gå upp imorgon bitti');
  ok('sv', 'Vor über hundert Jahren gab es hier nur Wald.', 'För över hundra år sedan fanns här bara skog');
  bad('es', 'Die Blätter sind wegen der Hitze gelb geworden.', 'Las hojas se pusieron amarillo por el calor');
  bad('sv', 'Die neue Chefin stellt hohe Anforderungen an alle im Team.', 'Den nya chef ställer höga krav på alla i teamet');
});
