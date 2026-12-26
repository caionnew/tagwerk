// Richtige Antworten werden erkannt: Schreibvarianten, Zahlen, Synonyme, Tippfehler.
// Und umgekehrt: echte Grammatikfehler bleiben Fehler, auch wenn nur ein Buchstabe anders ist.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const judgeX = app.get('judgeX'), BANK = app.get('BANK'), GENS = app.get('GENS'), judgeOpts = app.get('judgeOpts');
const res = (input, answers, lang, opt) => (judgeX(input, answers, lang, opt) || {}).res;

test('Satzbank: jede Zielfassung und jede Alternative wird erkannt, auch klein, ohne Satzzeichen, mit Leerzeichen', () => {
  const bad = [];
  for (const lang of ['sv', 'es']) for (const it of BANK[lang]) {
    const answers = [it.target].concat(it.alts);
    // Jede Fassung gilt unter allen Lösungen; Kleinschreibung, ohne Satzzeichen und mit Leerzeichen gegen die eigene Fassung
    // (gegen alle Lösungen geprüft wuchs die Zeit mit dem Quadrat der Alternativen: 7 s, seit 24.169.1 so)
    for (const a of answers) {
      if (res(a, answers, lang) !== 'ok') bad.push(`${lang}: ${a}`);
      for (const v of [a.toLowerCase(), a.replace(/[.!?¡¿,]/g, ''), '  ' + a.replace(/ /g, '  ') + ' ']) if (res(v, [a], lang) !== 'ok') bad.push(`${lang}: ${v}`);
    }
  }
  assert.deepEqual(bad, []);
});
test('Schwedisch: i dag/idag, Ziffern, arbeta/jobba, mej/mig, sen/sedan gelten als gleich', () => {
  const cases = [
    ['Jag jobbar inte i dag.', 'Idag jobbar jag inte.', false],
    ['Idag arbetar jag inte.', 'Idag jobbar jag inte.', true],
    ['Klockan 8 börjar kursen.', 'Klockan åtta börjar kursen.', true],
    ['Kan du ringa mej?', 'Kan du ringa mig?', true],
    ['Vi träffades för tre år sen.', 'Vi träffades för tre år sedan.', true],
    ['Han har jobbat här i 2 år.', 'Han har arbetat här i två år.', true]
  ];
  for (const [input, answer, ok] of cases) assert.equal(res(input, [answer], 'sv') === 'ok', ok, input);
});
// Vorab-Prüfung vom 13.12.: „i 40 år“ galt nicht für „i fyrtio år“, nur Zahlen bis 20 waren gleichwertig
test('Zahlen über 20 als Ziffer oder Wort: Zehner, schwedisch jede Zahl bis 99, spanisch bis 29, hundert und tausend', () => {
  const sv = [['Mina föräldrar har varit gifta i 40 år.', 'Mina föräldrar har varit gifta i fyrtio år.'], ['Boken har översatts till över 30 språk.', 'Boken har översatts till över trettio språk.'],
    ['Hon är 45 år.', 'Hon är fyrtiofem år.'], ['Han fyller 21 i morgon.', 'Han fyller tjugoett i morgon.'], ['Det tog 100 år.', 'Det tog hundra år.'], ['Det kostar 1000 kronor.', 'Det kostar tusen kronor.']];
  for (const [a, b] of sv) { assert.equal(res(a, [b], 'sv'), 'ok', a); assert.equal(res(b, [a], 'sv'), 'ok', b); }
  const es = [['Llevan 40 años casados.', 'Llevan cuarenta años casados.'], ['Tiene 25 años.', 'Tiene veinticinco años.'], ['Lo he dicho 100 veces.', 'Lo he dicho cien veces.'], ['Había 1000 personas.', 'Había mil personas.']];
  for (const [a, b] of es) { assert.equal(res(a, [b], 'es'), 'ok', a); assert.equal(res(b, [a], 'es'), 'ok', b); }
  // Andere Zahl bleibt falsch; „en“ und „una“ bleiben Artikel
  assert.equal(res('Mina föräldrar har varit gifta i 50 år.', ['Mina föräldrar har varit gifta i fyrtio år.'], 'sv'), 'bad');
  assert.equal(res('Jag har 1 bil.', ['Jag har en bil.'], 'sv'), 'bad');
  assert.equal(res('Tiene 35 años.', ['Tiene treinta y cinco años.'], 'es'), 'bad', 'drei Wörter: nicht gleichgesetzt');
});
test('Spanisch: Ziffern und fehlendes Subjektpronomen', () => {
  assert.equal(res('Tengo 2 hermanos.', ['Tengo dos hermanos.'], 'es'), 'ok');
  assert.equal(res('Yo tengo dos hermanos.', ['Tengo dos hermanos.'], 'es'), 'ok');
  assert.equal(res('Tengo dos hermanos', ['Tengo dos hermanos.'], 'es'), 'ok');
});
test('Tippfehler: vertauscht, Nachbartaste, Doppelbuchstabe zählen als „fast richtig“ mit Hinweis', () => {
  const cases = [
    ['Han promenrear ofta i skogen.', 'Han promenerar ofta i skogen.'],
    ['Han promwnerar ofta i skogen.', 'Han promenerar ofta i skogen.'],
    ['Vi ser inte skilnaden.', 'Vi ser inte skillnaden.'],
    ['Paketet levererras i morgon.', 'Paketet levereras i morgon.'],
    ['Necesito el infirme para el lunes.', 'Necesito el informe para el lunes.']
  ];
  for (const [input, answer] of cases) {
    const lang = /necesito/i.test(answer) ? 'es' : 'sv';
    const j = judgeX(input, [answer], lang);
    assert.equal(j.res, 'near', input);
    assert.equal(j.why.kind, 'typo', input);
  }
});
test('Kein Tippfehler, sondern Fehler: Endungen, Stammwechsel, zwei Fehler, geschützte Wörter', () => {
  const cases = [
    ['sv', 'Det stora huset är gammalt.', 'Det stort huset är gammalt.'],
    ['sv', 'Igår läste jag boken.', 'Igår läst jag boken.'],
    ['es', 'Pienso mucho en ti.', 'Penso mucho en ti.'],
    ['es', 'Quiero que viajes en verano.', 'Quiero que viajas en verano.'],
    ['sv', 'Han promenerar ofta i skogen.', 'Han promenrear oftaa i skogen.'],
    ['sv', 'Vi tittade på filmen.', 'Vi tittadr på filmen.']
  ];
  for (const [lang, answer, input] of cases) assert.equal(res(input, [answer], lang), 'bad', input);
  // geschütztes Wort: das Lückenwort bzw. Schlüsselwort der Aufgabe
  assert.equal(res('Jag har pluggat svenska sedan mrs.', ['Jag har pluggat svenska sedan mars.'], 'sv', { protect:['mars'] }), 'bad');
  assert.equal(res('Igår trfäade jag en gammal vän.', ['Igår träffade jag en gammal vän.'], 'sv', { protect:['träffade'] }), 'bad');
});
test('Uhrzeit ausschreiben und Lückenwörter: keine Ziffern, keine Tippfehler-Kulanz', () => {
  const time = { type:'gen', gen:'time_sv', data:{ kind:'time', mode:'write', answers:['kvart över åtta'] } };
  assert.equal(res('kvart över 8', time.data.answers, 'sv', judgeOpts(time)), 'bad');
  const gap = { type:'gen', gen:'conj', data:{ gap:true, answers:['hablamos'] } };
  assert.equal(res('hablamso', gap.data.answers, 'es', judgeOpts(gap)), 'bad');
});
test('Erzeugte Aufgaben: die Musterlösung und alle Alternativen werden immer erkannt (je 80)', () => {
  const bad = [];
  for (const g of Object.keys(GENS)) for (let k = 0; k < 80; k++) {
    const d = GENS[g].make();
    if (!d || !d.answers || d.kind === 'spot' || d.kind === 'genus') continue;
    const ex = { type:'gen', gen:g, data:d };
    for (const a of d.answers) if (res(a, d.answers, GENS[g].lang, judgeOpts(ex)) !== 'ok') bad.push(`${g}: ${a}`);
  }
  assert.deepEqual([...new Set(bad)].slice(0, 10), []);
});
test('Lösungsanzeige: „imorgon“ getippt markiert „i morgon“ nicht als falsch, und umgekehrt', () => {
  const d = (t, y) => app.run(`diffHtml(${JSON.stringify(t)}, ${JSON.stringify(y)}, 'sv')`);
  const a = d('Det kommer att regna i morgon.', 'Det kommer att regna imorgon');
  assert.doesNotMatch(a.html, /w-miss|w-near/);
  assert.equal(a.score, 1);
  const b = d('Jag vet att han inte kommer idag.', 'Jag vet att han inte kommer i dag');
  assert.doesNotMatch(b.html, /w-miss|w-near/);
  assert.match(d('Det kommer att regna i morgon.', 'Det kommer att snöa imorgon').html, /w-miss[^>]*>regna</);
  assert.equal(app.run(`judgeX('Det kommer att regna imorgon', ['Det kommer att regna i morgon.'], 'sv').res`), 'ok');
});
test('Übersetzen: „har“ darf im schwedischen Nebensatz fehlen, nicht im Hauptsatz und nicht im Diktat', () => {
  const item = BANK.sv.find(i => i.target === 'Han påstår att han aldrig har fått mejlet.');
  const opt = judgeOpts({ type:'free', id:item.id });
  const answers = [item.target].concat(item.alts);
  assert.equal(res('Han påstår att han aldrig fått mejlet.', answers, 'sv', opt), 'ok');
  assert.equal(res('Han påstår att han aldrig fått mailet.', answers, 'sv', opt), 'ok', 'mail = mejl');
  assert.equal(res('Han påstår att han aldrig fått mejlet.', answers, 'sv'), 'bad', 'Diktat: so schreiben, wie es klingt');
  assert.equal(res('Vad hänt?', ['Vad har hänt?'], 'sv', { de:'Was ist passiert?' }), 'bad', 'Fragewort vorn: Hauptsatz');
  assert.equal(res('När jag kom hem hon ätit.', ['När jag kom hem hade hon ätit.'], 'sv', { de:'x' }), 'bad');
  assert.equal(res('Vet du om restaurangen öppet idag?', ['Vet du om restaurangen har öppet idag?'], 'sv', { de:'x' }), 'bad', 'öppet ist kein Supinum');
  // Auch ein Supinum im Passiv (seit 24.144.2; das Wörterbuch nennt es „(Passiv, Supinum)“)
  assert.equal(res('Hon påpekade att avtalet faktiskt aldrig godkänts av styrelsen.', ['Hon påpekade att avtalet faktiskt aldrig hade godkänts av styrelsen.'], 'sv', { de:'x' }), 'ok');
  assert.equal(res('Boken översatts till trettio språk.', ['Boken har översatts till trettio språk.'], 'sv', { de:'x' }), 'bad', 'Hauptsatz: har bleibt');
  const fast = BANK.sv.find(i => i.target.startsWith('Fast vi inte hade setts'));
  assert.equal(res('Fast vi inte setts på länge kände jag igen henne direkt.', [fast.target].concat(fast.alts), 'sv', judgeOpts({ type:'free', id:fast.id })), 'ok');
});
test('Übersetzen: betontes Subjektpronomen im Spanischen ist richtig, wenn der deutsche Satz dieselbe Person nennt', () => {
  const item = BANK.es.find(i => i.target === 'Creo que tiene razón.');
  const opt = judgeOpts({ type:'free', id:item.id }), answers = [item.target].concat(item.alts);
  assert.equal(res('Creo que él tiene razón.', answers, 'es', opt), 'ok');
  assert.equal(res('Creo que ella tiene razón.', answers, 'es', opt), 'bad', 'der deutsche Satz sagt „er“');
  const q = BANK.es.find(i => i.target === 'Quiero que vengas.');
  assert.equal(res('Quiero que tú vengas.', [q.target], 'es', judgeOpts({ type:'free', id:q.id })), 'ok');
  assert.equal(res('Quiero que tú vengas.', [q.target], 'es'), 'bad', 'ohne deutschen Satz (Diktat) nicht');
});
test('Mutter, Vater: mor und mamma, far und pappa, madre und mamá gelten gleich; die Lösung steht in deinem Wort', () => {
  const ownWords = app.get('ownWords');
  const cases = [
    ['Anna ringer sin mor.', 'Anna ringer sin mamma.', 'sv', true],
    ['Anna ringer till sin mor.', 'Anna ringer till sin mamma.', 'sv', true],
    ['Min far jobbar i Malmö.', 'Min pappa jobbar i Malmö.', 'sv', true],
    ['Det är min mors bil.', 'Det är min mammas bil.', 'sv', true],
    ['Anna ringer hennes mor.', 'Anna ringer sin mamma.', 'sv', false],
    ['Le regalo flores a mi madre.', 'Le regalo flores a mi mamá.', 'es', true],
    ['A mi padre no le gusta el fútbol.', 'A mi papá no le gusta el fútbol.', 'es', true],
    ['Mis papás viven en Sevilla.', 'Mis padres viven en Sevilla.', 'es', false]
  ];
  for (const [input, answer, lang, ok] of cases) assert.equal(res(input, [answer], lang) === 'ok', ok, input);
  assert.equal(ownWords('sv', 'Anna ringer hennes mor', 'Anna ringer sin mamma.'), 'Anna ringer sin mor.');
  assert.equal(ownWords('sv', 'Mammas bil', 'Det är min mors bil.'), 'Det är min mammas bil.');
  assert.equal(ownWords('es', 'a mi mamá', 'He comprado este libro para mi madre.'), 'He comprado este libro para mi mamá.');
  assert.equal(ownWords('es', 'mi padre', 'Mamá y papá.'), 'Mamá y padre.');
});
test('spazieren gehen: ta oder gå en promenad gilt wie promenera, in jeder Zeit; Stellung von Verb und „aldrig“ bleibt geprüft', () => {
  const it = BANK.sv.find(i => i.target === 'Efter maten tar vi en promenad.'), A = [it.target].concat(it.alts);
  const cases = [
    ['Efter maten promenerar vi', A, true],
    ['Vi promenerar efter maten.', A, true],
    ['Efter maten vi promenerar', A, false],
    ['Jag tar aldrig en promenad i skogen', ['Jag promenerar aldrig i skogen.'], true],
    ['Jag går aldrig på promenad i skogen.', ['Jag promenerar aldrig i skogen.'], true],
    ['Jag tar en promenad aldrig i skogen', ['Jag promenerar aldrig i skogen.'], false],
    ['att jag aldrig tar en promenad i skogen', ['att jag aldrig promenerar i skogen'], true],
    ['att jag tar aldrig en promenad i skogen', ['att jag aldrig promenerar i skogen'], false],
    ['I går tog vi en promenad.', ['I går promenerade vi.'], true],
    ['Vi har gått en promenad.', ['Vi har promenerat.'], true],
    ['Vi tar en promenad om det inte regnar.', ['Vi promenerar om det inte regnar.'], true]
  ];
  for (const [input, answers, ok] of cases) assert.equal(res(input, answers, 'sv') === 'ok', ok, input);
});
test('Satzbank: „Den här filmen“ für „Den Film“ (Fall aus dem Screenshot)', () => {
  const it = BANK.sv.find(i => i.target === 'Den filmen har jag redan sett.');
  assert.equal(res('Den här filmen har jag redan sett', [it.target].concat(it.alts), 'sv'), 'ok');
  assert.equal(res('Den här filmen jag har redan sett', [it.target].concat(it.alts), 'sv') === 'ok', false);
});
// Gespeicherte falsche Antworten aus dem Backup vom 13.12. (alle 29 neu gewertet): Die echten Fehler bleiben Fehler,
// die richtigen Nachbarfassungen gelten seit 24.144.3.
test('Echte Antworten vom 13.12.: Fehler bleiben Fehler, richtige Nachbarn gelten', () => {
  const judge = (lang, target, input) => { const it = BANK[lang].find(i => i.target === target); return res(input, [it.target].concat(it.alts), lang, judgeOpts({ type:'free', id:it.id })); };
  const bad = [
    ['sv', 'Mest saknar jag de långa sommarkvällarna.', 'Mest saknar jag de länge sommarkvällarna'],
    ['sv', 'Lagen antogs efter en lång debatt.', 'Läget antogs efter en lång debatt'],
    ['sv', 'Jag undrar om han verkligen har förstått vad det handlar om.', 'Jag undrar om han har verkligen förstått vad det handlar om'],
    ['sv', 'Du behöver inte gå upp tidigt i morgon.', 'Du behöver inte stå upp tidigt imorgon'],
    ['sv', 'Kan du ta reda på när affären öppnar?', 'Kan du hitta ut när affären öppna'],
    ['es', 'Si me hubieras avisado, te habría recogido en la estación.', 'Si me hubieras avisado te habría recogido a la estación'],
    ['es', 'El informe tiene que estar listo para el viernes.', 'El informe tiene que estar listo hasta el viernes'],
    ['es', 'Las hojas se han puesto amarillas por el calor.', 'Las hojas se pusieron amarillo por el calor'],
    ['es', 'Mi abuela se puso enferma el invierno pasado.', 'Mi abuela se puso enferma en invierno pasado']
  ];
  for (const [lang, t, v] of bad) assert.equal(judge(lang, t, v), 'bad', v);
  const ok = [
    ['sv', 'Säg till om du ändå inte kan komma.', 'Säg till mig ifall du ändå inte kan komma.'],
    ['sv', 'Han låtsas som om han inte hade vetat något om det.', 'Han låtsas som om han inte hade vetat om det.'],
    // Bis 24.172.2 hier unter den Fehlern; gilt seit 24.172.3 wie „inte hade vetat om det“ und „inte visste något om det“ (Backup vom 20.12.)
    ['sv', 'Han låtsas som om han inte hade vetat något om det.', 'Han låtsas som om han inte visste om det'],
    ['es', 'Cuando por fin encontré las llaves, el tren ya se había ido.', 'Cuando al final encontré las llaves, el tren ya se había ido.'],
    ['es', 'Mi abuela se puso enferma el invierno pasado.', 'Mi abuela se puso enferma en el invierno pasado.'],
    ['es', 'Después de la discusión se quedó callada el resto de la noche.', 'Después de la pelea se quedó callada el resto de la noche.']
  ];
  for (const [lang, t, v] of ok) assert.equal(judge(lang, t, v), 'ok', v);
});
// Bildschirmfoto vom 24.12.: „Me di cuenta que tenía sueño“ galt an zwei Stellen als falsch. Falsch ist nur das fehlende de; müde heißt
// auch tener sueño, bei „Estoy cansado“ galt es schon. Gefunden mit tools/quer.js: was in einem Satz gilt und in einem anderen fehlt
test('müde: tener sueño gilt in jedem Satz, das de vor que bleibt nötig', () => {
  const judge = (lang, target, input) => { const it = BANK[lang].find(i => i.target === target); assert.ok(it, target); return res(input, [it.target].concat(it.alts), lang, judgeOpts({ type:'free', id:it.id })); };
  for (const [lang, t, v, want] of [
    ['es', 'Me di cuenta de que estaba cansado.', 'Me di cuenta de que tenía sueño', 'ok'], ['es', 'Me di cuenta de que estaba cansado.', 'Me di cuenta que tenía sueño', 'bad'],
    ['es', 'Estaba cansado, así que se acostó temprano.', 'Tenía sueño, así que se acostó pronto', 'ok'], ['es', 'Sé que estás cansado.', 'Sé que tienes sueño', 'ok'],
    ['es', 'Me da igual.', 'Me da lo mismo', 'ok'], ['es', 'Esta mañana me he levantado temprano.', 'Esta mañana me he levantado pronto', 'ok'],
    ['es', 'La película es aburrida.', 'La peli es aburrida', 'ok'], ['es', 'No te pongas furioso, solo era una broma.', 'No te pongas furioso, solamente era una broma', 'ok'],
    ['sv', 'Företaget måste informera sina kunder om dataläckan.', 'Firman måste informera sina kunder om dataläckan', 'ok'],
    // 26.12.: „novelista“ fehlte, und „fueron traducidas“ galt nur zusammen mit „aislada“
    ['es', 'La autora, cuyas novelas se han traducido a treinta idiomas, vive retirada en el campo.', 'La novelista cuyas novelas fueron traducidas a treinta idiomas vive aislada en el campo', 'ok'],
    ['es', 'La autora, cuyas novelas se han traducido a treinta idiomas, vive retirada en el campo.', 'La autora cuyas novelas fueron traducidas a treinta idiomas vive retirada en el campo', 'ok'],
    ['es', 'La autora, cuyas novelas se han traducido a treinta idiomas, vive retirada en el campo.', 'La novelista cuyas novelas fueron traducidas a treinta idiomas vive aislado en el campo', 'bad'],
    ['sv', 'Räkningen måste betalas senast på fredag.', 'Fakturan måste betalas senast på fredag', 'ok']]) assert.equal(judge(lang, t, v), want, v);
});
