// Zeitform-Themen (26.12.21): Übt ein Satz Präteritum oder Perfekt, darf nur eins davon gelten, sonst prüft er nichts. Anlass: In
// „Jag har precis ätit“ galt seit 26.12.20 auch „Jag åt precis“, was stimmt, die Aufgabe aber wertlos macht; „Hast du deine Schlüssel
// gefunden?“ ließ im Spanischen schon immer beides zu. Solche Sätze brauchen eine Zeitangabe, die entscheidet, oder ein anderes Thema.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
app.run('buildBank()');
const BANK = app.get('BANK'), answersFor = app.get('answersFor'), clozeOf = app.get('clozeOf');
const TOPICS = { sv:['tempus'], es:['pasado', 'perfecto'] };
// Grobe Zeitform eines Satzes oder einer Lücke: Perfekt, Plusquamperfekt oder einfach (Präteritum, Indefinido, Imperfecto, Präsens)
const PART = '(?:\\s+\\p{L}+){0,2}?\\s+\\p{L}*(?:[aií]do|[aií]dos|cho|to|rto|sto)(?!\\p{L})';
const RE = { sv:[/(?<!\p{L})har(?!\p{L})/iu, /(?<!\p{L})hade(?!\p{L})/iu], es:[new RegExp(`(?<!\\p{L})(?:he|has|ha|hemos|habéis|han)${PART}`, 'iu'), new RegExp(`(?<!\\p{L})hab[ií]a[ns]?${PART}`, 'iu')] };
const form = (l, t) => RE[l].map((re, i) => re.test(t) ? 'PV'[i] : '').join('') || 'einfach';
// Bewusst zugelassen: Die Fassung ist gutes Schwedisch oder Spanisch und tauscht nicht die geübte Zeitform, sondern umgeht oder ergänzt sie.
const OK = {
  'När jag tittade på lägenheten var den redan uthyrd.':'geübt ist tittade; var uthyrd oder hade hyrts ut',
  'Sedan hon gick i pension reser hon mycket mer.':'geübt ist gick; reser oder har rest',
  'Jag läste ut boken förra veckan, men jag har fortfarande inte förstått slutet.':'geübt ist läste ut; förstår fortfarande inte',
  'Forskarna har länge misstänkt att sömnbrist påverkar minnet.':'mit sedan länge auch Präsens, sagt die Erklärung',
  '¿Qué hiciste el fin de semana?':'geübt ist Indefinido gegen Imperfecto; mit este fin de semana Perfecto',
  'Llevábamos dos horas esperando cuando nos dijeron que el vuelo estaba cancelado.':'geübt ist llevábamos; estaba cancelado oder se había cancelado',
  'Esperamos el autobús durante tres horas.':'geübt ist Indefinido gegen Imperfecto; heute auch Perfecto',
  'Todavía no he encontrado mis gafas.':'sigo sin encontrar umgeht die Zeitform',
  'Todavía no han arreglado la calefacción y ya estamos en noviembre.':'siguen sin arreglar umgeht die Zeitform',
  'Últimamente he dormido muy mal por el ruido de las obras.':'últimamente auch mit Präsens',
  'Esta mañana Lucía ha dado la presentación que preparó la semana pasada.':'geübt ist ha dado; preparó oder había preparado'
};

test('In den Zeitform-Themen gilt je Aufgabe nur eine Zeitform; Ausnahmen stehen mit Grund in der Liste', () => {
  const found = new Map();
  let n = 0;
  for (const l of ['sv', 'es']) for (const it of BANK[l].filter(i => TOPICS[l].includes(i.trap))) for (const nm of it.norms ? ['es', 'la'] : ['']) for (const type of ['free', 'cloze']) {
    if (type === 'cloze' && !it.gap) continue;
    const ex = { type, id:it.id }; if (nm) ex.norm = nm;
    const A = type === 'free' ? answersFor(ex) : clozeOf(ex).ok, K = new Set(A.map(a => form(l, a)));
    n++;
    if (K.size > 1) found.set(it.target, A.find(a => form(l, a) !== form(l, A[0])));
  }
  assert.ok(n > 400, 'zu wenige Aufgaben gelesen');
  assert.deepEqual([...found].filter(([t]) => !OK[t]).map(([t, a]) => `${t} ↔ ${a}`), [], 'beide Zeitformen gelten: Zeitangabe ergänzen oder anderes Thema (docs/CONTENT.md)');
  assert.deepEqual(Object.keys(OK).filter(t => !found.has(t)), [], 'Ausnahme nicht mehr nötig');
});

test('Die geschärften Sätze: mit der Zeitangabe gilt die andere Zeitform nicht', () => {
  const judge = (l, target, input, nm) => { const it = BANK[l].find(i => i.target === target); assert.ok(it, target); const ex = { type:'free', id:it.id }; if (nm) ex.norm = nm; return app.get('judgeX')(input, answersFor(ex), l, {}).res; };
  for (const [l, t, good, bad, nm] of [
    ['sv', 'Jag har redan tränat tre gånger den här veckan.', 'Den här veckan har jag redan tränat tre gånger', 'Jag tränade redan tre gånger den här veckan'],
    ['sv', 'Han har fortfarande inte svarat mig.', 'Han har inte svarat mig än', 'Han svarade fortfarande inte mig'],
    ['sv', 'Har du läst ut boken?', 'Har du redan läst ut boken?', 'Läste du ut boken?'],
    ['es', 'Hoy ya te lo he dicho tres veces.', 'Ya te lo he dicho tres veces hoy', 'Ya te lo dije tres veces hoy', 'es'],
    ['es', 'Hoy ya te lo he dicho tres veces.', 'Ya te lo dije tres veces hoy', 'Ya te lo he dicho tres veces hoy', 'la'],
    ['es', 'En aquella época no teníamos coche e íbamos a pie a todas partes.', 'En esa época no teníamos coche e íbamos andando a todas partes', 'En aquella época no tuvimos coche y fuimos a pie a todas partes']]) {
    assert.equal(judge(l, t, good, nm), 'ok', good); assert.equal(judge(l, t, bad, nm), 'bad', bad);
  }
});
