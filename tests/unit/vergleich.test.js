// Rückmeldung neu (26.12.6): Vergleich der Stellen statt Sätzen darüber, Regel zum Fehler statt zum Satz, zielsprachige Wörter in
// Erklärungen ausgezeichnet. Fälle aus den Screenshots vom 22. und 23.12.; dazu alle typischen Fehler der Satzbank.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp, cmpRows, ruleOf } = require('../helpers/load.js');
const app = loadApp({ voices:true });
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const text = html => html.replace(/<span class="tlw"[^>]*>(.*?)<\/span>/g, '$1').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').replace(/ ([.,:])/g, '$1').trim();
const answer = (lang, type, target, input) => run(`(() => { DB = freshDB(); const it = BANK.${lang}.find(i => i.target === ${JSON.stringify(target)}), ex = { type:'${type}', id:it.id };
  S.run = { kind:'daily', lang:'${lang}', queue:[ex], idx:0, ok:0, bad:0, res:[], combo:0, best:0 }; S.view = 'run'; S.run.cur = { input:${JSON.stringify(input)}, state:'answer', hesitDone:true }; check(); const c = S.run.cur;
  const out = { result:c.result, best:c.best, fb:feedbackHtml(S.run, ex, c), next:'' }; next(); out.res = S.run.res[0]; out.end = roundTaskHtml(out.res, '${lang}'); out.topic = (DB.tlog[today()].${lang})['p:' + it.trap]; return out; })()`);
const DEBATT = 'Hennes debattartikel väckte stor uppmärksamhet i hela landet.', GEIGE = 'Det tar tid att lära sig att spela fiol ordentligt.', BAD = 'Kommunen har stängt simhallen, vilket upprör många barnfamiljer.';
const FREUND = 'Hon är ledsen eftersom hennes pojkvän inte har ringt henne.', MOTE = 'Alla är här, så nu sätter vi igång med årsmötet.', SKULD = 'Skulderna var ett ämne som man aldrig pratade om i familjen.', FEHLER = 'Alla gör misstag ibland, det är inget att skämmas för.';

test('Screenshots vom 22. und 23.12.: idiomatische Fassungen gelten, was so niemand sagt, bleibt falsch', () => {
  for (const [t, v] of [[FREUND, 'Hon är ledsen eftersom hennes pojkvän inte ringde henne'], [FREUND, 'Hon är ledsen för att hennes pojkvän inte ringde henne'], [FEHLER, 'Alla gör misstag ibland, det behöver man inte skämmas för'],
    [SKULD, 'Skulderna var ett ämne som det aldrig talades om i familjen'], [MOTE, 'Alla är här, så nu startar vi årsmötet'], ['Min svärfar gick i pension förra året och seglar nu i skärgården.', 'Min svärfar gick i pension förra året och seglar numera i skärgården']])
    assert.equal(answer('sv', 'free', t, v).result, 'ok', v);
  for (const [t, v] of [[BAD, 'Kommunen stängde simhallen vilket upprör många familjer'], [GEIGE, 'Det tar tid att lära sig spela fiol rätt'], [MOTE, 'Alla är här alltså börjar vi med årsmötet'], [SKULD, 'Skulderna var ett tema som det aldrig talades om i familjen'],
    [FEHLER, 'Alla gör misstag ibland det behövs inte skämmas för'], [DEBATT, 'Sin debattartikel väckte stor uppmärksamhet i hela landet'], ['Min svärfar gick i pension förra året och seglar nu i skärgården.', 'Min svärfar gick i pension förra året och seglar nu igenom skärgården'],
    ['Vi letar efter en lägenhet där det också finns plats för ett piano.', 'Vi söker en lägenhet där det finns till och med plats för ett piano']]) assert.equal(answer('sv', 'free', t, v).result, 'bad', v);
});

test('Vergleich und Regel: was dasteht, was es heißt oder welche Form es ist, und die Regel zum Fehler', () => {
  const cases = [
    [BAD, 'Kommunen stängde simhallen vilket upprör många familjer', ['− stängde: Präteritum', '+ har stängt: Perfekt'], ['Regel', 'tempus']],
    [DEBATT, 'Sin debattartikel väckte stor uppmärksamhet i hela landet', ['− Sin: sein, ihr (eigener, en-Wort)', '+ Hennes: ihr, ihre (von ihr)'], ['Regel', 'sin']],
    [GEIGE, 'Det tar tid att lära sig spelar fiol rätt', ['− spelar: Präsens', '+ spela: Grundform', '− rätt: richtig', '+ ordentligt: ordentlich, gründlich'], ['Thema', 'kollok']],
    [MOTE, 'Alla är här alltså börjar vi med årsmötet', ['− alltså', '+ så: heißt beides „also“', '+ nu: fehlt (jetzt)', '− med: zu viel'], ['Regel', 'kollok']],
    [SKULD, 'Skulderna var ett tema som det aldrig talades om i familjen', ['− tema: Motto, Leitmotiv', '+ ämne: Thema'], ['Thema', 'relativ']],
    [FEHLER, 'Alla gör misstag ibland det behövs inte skämmas för', ['− behövs: Passiv', '+ behöver: Präsens', '+ man: fehlt'], ['Regel', 'passiv']],
    ['Vi letar efter en lägenhet där det också finns plats för ett piano.', 'Vi söker en lägenhet där det finns till och med plats för ett piano', ['− till och med: sogar', '+ också: auch'], ['Thema', 'relativ']]];
  for (const [t, v, rows, rule] of cases) {
    const a = answer('sv', 'free', t, v);
    assert.deepEqual(cmpRows(a.fb), rows, v); assert.deepEqual(ruleOf(a.fb), rule, v);
    assert.doesNotMatch(text(a.fb), /kniffl|woanders|ist anders|sind anders|statt „|Die Grammatik/, 'keine Sätze über das, was man schon sieht');
    // Rot ist nur, was von dir falsch war: In der Lösung ist das Richtige markiert, nicht als Fehler unterstrichen
    assert.match(a.fb, /class="w-miss"/);
  }
});

test('Fotos vom 25.12.: „imorgon“ ist kein Fehler, die Erklärung findet auch die Grundform, vier Fassungen gelten', () => {
  const T = 'Jag håller tummarna för dig inför intervjun på reklambyrån i morgon.', a = answer('sv', 'free', T, 'Jag håller tummarna för din anställningsintervju hos annonsagenturen imorgon');
  assert.equal(a.result, 'bad'); assert.deepEqual(cmpRows(a.fb), ['− annonsagenturen', '+ reklambyrån'], 'nicht „annonsagenturen imorgon → reklambyrån i morgon“');
  assert.match(text(a.fb), /Agenturen heißen meist byrå: reklambyrå/, 'im Satz steht reklambyrån, in der Erklärung reklambyrå');
  assert.deepEqual(run(`[diffWords('Jag kommer i morgon.'), diffWords('Hon är i Dalarna i dag')]`), [['Jag', 'kommer', 'i morgon.'], ['Hon', 'är', 'i', 'Dalarna', 'i dag']]);
  for (const [t, v] of [[T, 'Jag håller tummarna för din jobbintervju på reklambyrån imorgon'], [SKULD, 'Skulderna var ett ämne som familjen aldrig pratade om'], ['Varje anställd får sitt eget skrivbord.', 'Alla medarbetare får sitt eget skrivbord'],
    ['Min svärfar gick i pension förra året och seglar nu i skärgården.', 'Min svärfar gick i pension förra året och nu seglar han i skärgården']]) assert.equal(answer('sv', 'free', t, v).result, 'ok', v);
  assert.match(text(answer('es', 'free', 'Todavía no he tenido tiempo de leer tu mensaje.', 'Aún no tenía tiempo por leer tu mensaje').fb), /tiempo de oder tiempo para \+ Infinitiv/);
});

test('Erklärung nur, wo sie die Stelle trifft: vom Satz die Sätze mit deinem Wort, sonst nichts', () => {
  const t = text(answer('sv', 'free', DEBATT, 'Sin debattartikel väckte stor uppmärksamhet i hela landet').fb);
  assert.match(t, /Der Beitrag ist das Subjekt, darum hennes und nicht sin\./); assert.doesNotMatch(t, /Aufmerksamkeit erregen/, 'väcka uppmärksamhet stimmte');
  assert.match(text(answer('sv', 'free', GEIGE, 'Det tar tid att lära sig spela fiol rätt').fb), /rätt heißt „ohne Fehler“/);
  // „…“ ist kein Satzende, „Auch …“ nimmt den Satz davor mit
  assert.match(text(answer('sv', 'free', FEHLER, 'Alla gör misstag ibland det behövs inte skämmas för').fb), /fehlt man dafür muss man sich nicht … = det behöver man inte …; behövs heißt „wird gebraucht“\./);
  // Mit der geübten Form darunter gehört ihre Erklärung dazu
  assert.match(text(answer('sv', 'free', 'Kan du ta reda på när affären öppnar?', 'Kan du hitta ut när affären öppnar').fb), /Mit der geübten Form: Kan du ta reda på när affären öppnar\? Feste Verbindung: ta reda på = herausfinden/);
  assert.deepEqual(run(`[pairLabels('es', { m:'sueldo', w:'sueldos' }), pairLabels('es', { m:'los', w:'las' })]`), [['Singular', 'Plural'], ['männlich, Plural', 'weiblich, Plural']]);
  // Geprüfter Teil falsch: die ganze Erklärung
  assert.match(text(answer('sv', 'cloze', 'Kan du duka bordet medan jag gör klart såsen?', 'täcka').fb), /^Falsch täcka bedecken, zudecken duka decken \(den Tisch\) duka bordet = den Tisch decken\. täcka heißt zudecken; abräumen heißt duka av\. Regel Feste Verbindungen$/);
});

test('Rundenende: ein Satz mit gestrichen und grün, Grund, zweiter Versuch, Regel nur bei anderem Thema', () => {
  const a = answer('sv', 'free', DEBATT, 'Sin debattartikel väckte stor uppmärksamhet i hela landet');
  assert.match(a.end, /<s class="w-extra">Sin<\/s> <span class="w-fix"[^>]*>Hennes<\/span> <span data-a="lookup"[^>]*>debattartikel/);
  assert.equal((text(a.end).match(/debattartikel/g) || []).length, 1, 'der Satz steht einmal da');
  assert.match(a.end, /Regel: <button type="button" class="link inl" data-a="topic" data-t="sin">/);
  assert.equal(a.res.off, 1); assert.deepEqual(a.topic, [1, 0], 'zählt weiter nicht gegen „Feste Verbindungen“');
  const b = answer('sv', 'cloze', 'Kan du duka bordet medan jag gör klart såsen?', 'täcka');
  assert.match(b.end, /Kan du <s class="w-extra">täcka<\/s> <b class="w-fix">duka<\/b> bordet medan jag gör klart såsen\?/);
  assert.doesNotMatch(b.end, /Regel:/, 'das Thema steht schon darüber');
  // Bleibt vom Satz kaum etwas stehen, stehen beide untereinander
  assert.match(run(`mergedHtml('Hon vill inte', ${JSON.stringify(DEBATT)}, 'sv')`), /^<s class="w-extra">Hon vill inte<\/s><br>/);
  // Nur ein Akzent anders: nichts gestrichen, das Wort gelb
  assert.match(run(`mergedHtml('pa flera år', 'på flera år', 'sv')`), /^<span class="w-near"[^>]*>p<b>å<\/b><\/span> <span data-a/);
});

test('Jeder typische Fehler der Satzbank bekommt einen Vergleich oder eine Erklärung und den Weg zu einer Regel', () => {
  for (const lang of ['sv', 'es']) {
    const r = run(`(() => { const out = []; BANK['${lang}'].forEach(it => (it.wrong || []).forEach(w => { DB = freshDB(); const ex = { type:'free', id:it.id }; S.run = { kind:'daily', lang:'${lang}', queue:[ex], idx:0, ok:0, bad:0, res:[], combo:0, best:0 };
      S.run.cur = { input:w, state:'answer', hesitDone:true }; check(); const F = fixInfo('${lang}', ex, S.run.cur); out.push([it.trap, w, F.rows.length, F.why, F.topic, F.rows.flat().map(x => x[2]).join('|')]); })); return out; })()`);
    assert.ok(r.length > 100);
    const none = r.filter(x => !x[2] && !x[3]);
    assert.ok(none.length <= 2, none.map(x => x[1]).join('\n'));
    assert.deepEqual(r.filter(x => !x[4]).map(x => x[1]), []);
    // Beschriftungen kurz genug für eine Zeile, ohne Wendungen aus dem Wörterbuch
    assert.deepEqual(r.filter(x => x[5].split('|').some(d => d.length > 48)).map(x => x[5]), []);
    // Zielsprachige Auszeichnung und Klammern immer geschlossen, auch mit „?“ in der Klammer
    assert.deepEqual(r.filter(x => x[3].split('(').length !== x[3].split(')').length).map(x => x[3]), []);
    assert.deepEqual(r.filter(x => (x[3].match(/‹/g) || []).length !== (x[3].match(/›/g) || []).length).map(x => x[3]), []);
  }
});

test('Wörter der Zielsprache in Erklärungen: erkannt ohne eigene Auszeichnung, Deutsch und Begriffe bleiben', () => {
  const mark = (lang, t, own = '') => run(`noteMark('${lang}', ${JSON.stringify(t)}, ${JSON.stringify(own)})`);
  assert.equal(mark('sv', 'Nach „efter jobbet“ vorn: går jag. „ofta“ steht nach dem Subjekt.', 'Efter jobbet går jag ofta till gymmet.'), 'Nach ‹efter jobbet› vorn: ‹går jag›. ‹ofta› steht nach dem Subjekt.');
  assert.equal(mark('sv', 'duka bordet = den Tisch decken. täcka heißt zudecken; abräumen heißt duka av.', 'Kan du duka bordet?'), '‹duka bordet› = den Tisch decken. ‹täcka› heißt zudecken; abräumen heißt ‹duka av›.');
  assert.equal(mark('es', 'Zweck (um … zu): para + Infinitiv.', 'Estudio para aprender.'), 'Zweck (um … zu): ‹para› + Infinitiv.');
  assert.equal(mark('es', 'Kollege = compañero. Bei „was“ steht qué.', 'Mi compañero.'), 'Kollege = ‹compañero›. Bei „was“ steht ‹qué›.');
  assert.equal(mark('sv', 'schon ‹markiert› bleibt', ''), 'schon ‹markiert› bleibt');
  // In der Satzbank nie ein Fachbegriff als Fremdwort
  for (const lang of ['sv', 'es']) assert.deepEqual(run(`BANK['${lang}'].filter(i => i.note).flatMap(i => [...noteMark('${lang}', noteOf(i), itemText(i)).matchAll(/‹([^‹›]+)›/g)].map(m => m[1])).filter(x => /Subjekt|Präteritum|Subjuntivo|Indefinido|Imperfecto|Verb|heißt/.test(x))`), []);
});

test('Tastatur: Abstand nur mit offener Tastatur gemerkt, Vorgriff erst, wenn sie zuletzt von selbst kam', () => {
  const out = run(`(() => { window.innerWidth = 412; window.innerHeight = 860; kbMeasure(); const a = kbOpen(); window.innerHeight = 805; kbMeasure(); const b = kbOpen(); window.innerHeight = 540; kbMeasure(); const c = kbOpen();
    window.innerWidth = 860; window.innerHeight = 412; kbMeasure(); const d = kbOpen(); return [a, b, c, KB.h, d]; })()`);
  assert.deepEqual(out, [false, false, true, 0, false], 'Adressleiste zählt nicht, Drehen beginnt neu');
  assert.match(run(`(() => { const ex = {}; S.hold = { ex, h:42 }; const s = kbSpacer(ex) + kbSpacer({}); S.hold = null; return s; })()`), /^<div class="ex-sp" style="--hold:42px" data-hold="1" aria-hidden="true"><\/div><div class="ex-sp" aria-hidden="true"><\/div>$/);
});

test('Vergleich mit Pfeil (26.12.22): was zusammengehört, steht zusammen; nur, was sich unterscheidet', () => {
  const sp = (l, i, b) => run(`diffRows('${l}', diffSpots('${l}', ${JSON.stringify(i)}, ${JSON.stringify(b)}), true).map(g => g.map(r => r.slice(1)))`);
  // Zusammengesetzte Zeit gegen ein anderes Verb, auch andersherum
  assert.deepEqual(sp('sv', 'Hon är nu i pension', 'Hon har nu gått i pension'), [[['är', 'sein, Präsens'], ['har … gått', 'gehen, Perfekt']]]);
  assert.deepEqual(sp('sv', 'Hon har nu gått i pension', 'Hon är nu i pension'), [[['har … gått', 'gehen, Perfekt'], ['är', 'sein, Präsens']]]);
  // Ein verschobenes Wort mit seinen Nachbarn: wo es stand, wo es hingehört
  assert.deepEqual(sp('sv', 'Hon säger att hon har varit här med sina barn ofta', 'Hon säger att hon ofta har varit här med sina barn'), [[['barn ofta', ''], ['hon ofta har', 'andere Stelle']]]);
  const lab = (l, m, w, B, at) => run(`pairLabels('${l}', ${JSON.stringify({ m, w, B:B && B.split(' '), I:B && B.split(' '), at, in:at })})`);
  // Adjektive: womit die Form steht; Adverb nur, wo es eins sein kann; nicht bei Nomen (lagen, laget) und nicht, wo die Bedeutung hilft
  assert.deepEqual(lab('sv', 'hög', 'höga'), ['en-Wort', 'Plural, bestimmte Form']); assert.deepEqual(lab('sv', 'tidig', 'tidigt', 'Det blir mörkt tidigt', 3), ['en-Wort', 'ett-Wort oder Adverb']);
  assert.deepEqual(lab('sv', 'känd', 'känt', 'Området är känt för sina bergsjöar', 2), ['en-Wort', 'ett-Wort']); assert.deepEqual(lab('sv', 'svart', 'svarta'), ['Singular', 'Plural, bestimmte Form']);
  assert.deepEqual(lab('sv', 'lagen', 'laget'), ['das Gesetz', 'die Mannschaft']); assert.deepEqual(lab('sv', 'lång', 'långt'), ['lang', 'weit (Adverb)']);
  assert.deepEqual(lab('sv', 'hotell', 'hotellet'), ['Hotel', 'das Hotel']); assert.deepEqual(lab('sv', 'sin', 'sitt'), ['eigener, en-Wort', 'eigenes, ett-Wort']); assert.deepEqual(lab('sv', 'min', 'mina'), ['en-Wort', 'Plural']);
  assert.deepEqual(lab('sv', 'någon', 'något', 'Som tur var märkte ingen något', 5), ['jemand', 'etwas']); assert.deepEqual(lab('sv', 'någon', 'något', 'Har du något problem', 2), ['en-Wort', 'ett-Wort']);
  // Zeitangaben, Fristen, „werden“
  assert.deepEqual(lab('sv', 'I', 'Om', 'Om två veckor börjar jag', 0), ['Dauer', 'von jetzt an']); assert.equal(lab('sv', 'i', 'om', 'Hon talar om kriget', 2), null);
  assert.deepEqual(lab('sv', 'I vinter', 'På vintern'), ['dieses Jahr', 'jedes Jahr']); assert.deepEqual(lab('es', 'hasta', 'para'), ['bis dahin durchgehend', 'spätestens bis']);
  assert.deepEqual(lab('es', 'se puso', 'se hizo'), ['kurz: Gefühl, Aussehen', 'allmählich: Beruf, Zeit']); assert.deepEqual(lab('es', 'día', 'mañana'), ['Tag', 'Morgen']);
  assert.deepEqual(lab('sv', 'även', 'också'), ['', 'heißt beides „auch“']);
});

test('Aufbau: leeres Feld für Fehlendes und Überzähliges, lange Wörter untereinander, ältere Zeilen aus einem laufenden Tagwerk lesbar', () => {
  const html = g => run(`diffRowsHtml(${JSON.stringify(g)}, 'sv')`);
  assert.match(html([[['w', 'ibland', 'fehlt (manchmal)']]]), /^<dl class="cmp"><div class="cm"><dt class="slot"><\/dt><dd>fehlt<\/dd><\/div><div class="cw"><dt class="w-fix" lang="sv">.*ibland.*<\/dt><dd>manchmal<\/dd><\/div><\/dl>$/);
  assert.match(html([[['m', 'med', 'zu viel']]]), /<dt class="w-extra" lang="sv">med<\/dt><\/div><div class="cw"><dt class="slot"><\/dt><dd>zu viel<\/dd>/);
  assert.match(html([[['m', 'Uniavslut', ''], ['w', 'universitetsexamen', '']]]), /<div class="cm long">.*<div class="cw long">/); assert.doesNotMatch(html([[['m', 'är', 'a'], ['w', 'har … gått', 'b']]]), /long/);
  assert.match(html([[['w', 'llegues', 'fehlt ((wenn) du ankommst)']]]), /<dd>\(wenn\) du ankommst<\/dd>/);
  // „andere Stelle“ aus einem Tagwerk, das 26.12.21 begonnen hat
  assert.match(html([[['w', 'inte', 'andere Stelle']]]), /inte.*<dd>andere Stelle<\/dd>/);
  // Etwas ganz anderes statt des Satzes: kein Paar, das die Lösung wiederholt
  assert.deepEqual(run(`diffRows('sv', diffSpots('sv', 'zzz qqq', 'Hon har nu gått i pension'), true)`), []);
});
test('Welche Bedeutung gemeint ist, sagt der deutsche Satz: spät statt Nachmittag, seit statt dann', () => {
  const rows = (lang, target, typed) => run(`(() => { DB = freshDB(); const ex = { type:'free', id:BANK['${lang}'].find(i => i.target === ${JSON.stringify(target)}).id }; S.run = { kind:'daily', lang:'${lang}', queue:[ex], idx:0, ok:0, bad:0, res:[], combo:0, best:0 };
    S.run.cur = { input:${JSON.stringify(typed)}, state:'answer', hesitDone:true }; check(); const F = fixInfo('${lang}', ex, S.run.cur); return { r:F.rows.flat().map(x => x.slice(1).join(': ')), why:F.why }; })()`);
  const h = rows('es', '¿Qué hora será?', 'Qué tarde será');
  assert.deepEqual(h.r, ['tarde: spät', 'hora: wie spät (qué hora)']); assert.match(h.why, /Nach der Uhrzeit fragst du mit/);
  assert.ok(rows('sv', 'Hon har forskat om havsströmmar på universitetet sedan 2018.', 'Hon har forskat om havsströmmar på universitetet från 2018.').r.includes('sedan: seit'));
});
test('Schwedisch zusammen oder getrennt: Doppelformen sind gleich, reine Schreibfehler fast richtig mit Erklärung', () => {
  const J = (typed, sol) => JSON.parse(JSON.stringify(app.get('judgeX')(typed, [].concat(sol), 'sv', {})));
  for (const [a, b] of [['Ifjol åkte vi till Norge', 'I fjol åkte vi till Norge.'], ['Han kom iförrgår', 'Han kom i förrgår.'], ['Framförallt skogen', 'Framför allt skogen.'], ['Nu för tiden jobbar hon', 'Nuförtiden jobbar hon.'], ['Vi sätter i gång', 'Vi sätter igång.']]) { assert.equal(J(a, b).res, 'ok', a); assert.equal(J(b, a).res, 'ok', b); }
  assert.deepEqual(J('Vi bodde till sammans i fem år', ['Vi levde ihop i fem år.', 'Vi bodde tillsammans i fem år.']), { res:'near', why:{ kind:'soft', text:'Zusammengeschrieben: ‹tillsammans›.' } });
  assert.equal(J('Vi kom försent', 'Vi kom för sent.').why.text, 'Getrennt geschrieben: ‹för sent›.'); assert.equal(J('Vi bodde till sammans i sex år', 'Vi bodde tillsammans i fem år.').res, 'bad');
  // Steht die Doppelform neben einem echten Fehler, ist nur der durchgestrichen
  assert.equal(app.get('mineHtml')('Ifjol vi åkte till Norge', 'I fjol åkte vi till Norge.', 'sv'), 'Ifjol <span class="w-extra">vi</span> åkte till Norge');
});
test('„A mí me molesta“ gilt wie „Me molesta“, nur bei Verben wie gustar und zur richtigen Person; ‹timma› wie ‹timme›', () => {
  const j = (lang, t, i) => app.run(`rejudgeEntry(BANK.${lang}.find(x => x.target === ${JSON.stringify(t)}), { t:'f', i:${JSON.stringify(i)} })`);
  for (const [t, i] of [['Me duele la cabeza.', 'A mí me duele la cabeza.'], ['¿Te gustan las fotos?', '¿A ti te gustan las fotos?'], ['Nos quedan solo dos días de vacaciones.', 'A nosotros nos quedan solo dos días de vacaciones.'], ['Me da igual.', 'A mí me da igual.']]) assert.equal(j('es', t, i), 'ok', i);
  for (const [t, i] of [['Me duele la cabeza.', 'A ti me duele la cabeza.'], ['Me alegro de que estés mejor.', 'A mí me alegro de que estés mejor.'], ['Me quedé dormido en el sofá.', 'A mí me quedé dormido en el sofá.']]) assert.equal(j('es', t, i), 'bad', i);
  assert.equal(j('sv', 'Vi är där om en timme.', 'Vi är framme om en timma.'), 'ok');
});
