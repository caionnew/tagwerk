// Wörterbuch im Zusammenhang (seit 24.136.0): Wendungen aus den Einträgen (phraseAt) und die Bedeutung an dieser Stelle je
// Postkarte und Lesetext (data/hier.js). Anlass: „patrona“ heißt allein Chefin oder Schutzheilige, in der Karte aus Tarifa aber
// Skipperin; ein Eintrag für alle Stellen kann nicht für jede die richtige Bedeutung zuerst nennen.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const lookupWord = app.get('lookupWord'), phraseAt = app.get('phraseAt'), hereAt = app.get('hereAt'), wordCore = app.get('wordCore');
const POST = app.get('POST'), TEXTS = app.get('TEXTS'), HERE_RAW = app.get('HERE_RAW'), tokens = app.get('tokens');
// Was das Wörterbuch beim Antippen von word im Satz zeigt: Wendung, Bedeutung hier, Eintrag
function tap(lang, key, sentence, word){
  const toks = sentence.split(' '), i = toks.findIndex(t => wordCore(t).toLowerCase() === word);
  assert.ok(i >= 0, `${word} in „${sentence}“`);
  const ph = phraseAt(lang, toks, i), e = lookupWord(lang, word);
  return { here:hereAt(key, word), phrase:ph ? `${ph.text} = ${ph.de}` : null, first:e ? String(e.de).split(';')[0] : null };
}

test('Ein Wort, drei Stellen: patrona als Skipperin, Schutzheilige und Chefin', () => {
  assert.match(tap('es', 'post:es-barcelona', 'me llamo Marta y soy patrona de barco.', 'patrona').phrase, /^patrona de barco = Skipperin/);
  const t = tap('es', 'post:es-tarifa', 'Su patrona me habló, mitad en alemán, mitad en español:', 'patrona');
  assert.equal(t.phrase, null); assert.match(t.here, /^Skipperin/);
  assert.match(tap('es', 'text:es:once', 'día de Santa Lucía, patrona de los ciegos, en plena guerra civil.', 'patrona').phrase, /Schutzheilige der Blinden/);
  // Ohne Zusammenhang die häufigste Bedeutung zuerst
  assert.match(tap('es', null, 'La patrona nos subió el sueldo.', 'patrona').first, /^Chefin/);
});

test('Wendungen aus den Einträgen: auch gebeugt, auch von einem Nachbarwort aus, nie über Satzzeichen', () => {
  assert.match(tap('es', null, 'Lo vi esta mañana, con un viento helado.', 'helado').phrase, /eisiger Wind/);
  assert.match(tap('es', null, 'No miró ni una vez la carta náutica.', 'carta').phrase, /^carta náutica = Seekarte/);
  // cuaderno de bitácora steht bei bitácora, gilt aber auch beim Antippen von cuaderno
  assert.match(tap('es', null, 'encontré el viejo cuaderno de bitácora del barco:', 'cuaderno').phrase, /Logbuch/);
  // pidió: gebeugt zu pedir
  assert.match(tap('es', null, 'Tomás pidió el alta voluntaria.', 'alta').phrase, /^pedir el alta voluntaria = .*entlassen/);
  assert.equal(tap('es', null, 'Escribió una carta, náutica la llamaba.', 'carta').phrase, null, 'Komma trennt');
  // Gleich lang: die Wendung mit mehr genau gleichen Wörtern (morse hat die Grundform morgon)
  assert.match(tap('sv', null, 'Klockan sex i morse vaknade jag av sång i korridoren:', 'morse').phrase, /^i morse = heute Morgen/);
  // Die längste gewinnt
  assert.match(tap('es', null, 'y no hay manera de pasar el Estrecho.', 'estrecho').phrase, /^pasar el Estrecho = die Meerenge durchfahren/);
});

test('Bedeutung hier geht vor; ohne Eintrag hier gilt der Eintrag', () => {
  assert.match(tap('es', 'post:es-cartagena', 'Esta tarde, mientras yo limpiaba la cubierta, Tomás bajó solo a tierra.', 'cubierta').here, /Deck/);
  assert.match(tap('es', 'post:es-peniscola', 'Cuando le pregunté, salió a cubierta.', 'cubierta').phrase, /an Deck/);
  assert.match(tap('es', 'post:es-tarifa', 'Sopla el levante, un viento del este que puede durar días,', 'levante').here, /Ostwind/);
  assert.match(tap('es', 'post:es-peniscola', 'Un temporal de levante nos tiene amarrados en el puerto.', 'levante').phrase, /Oststurm/);
  assert.match(tap('sv', 'post:sv-goteborg', 'I helgen hjälpte jag mormor att vårstäda vinden.', 'vinden').here, /Dachboden/);
  assert.match(tap('sv', 'post:sv-orebro', 'Ute var det äntligen vår, men jag satt inne vid mikrofilmsläsaren hela dagen.', 'vår').here, /Frühling/);
  // In einer anderen Karte heißt vår unser: kein Eintrag hier, der Eintrag nennt es zuerst
  const v = tap('sv', 'post:sv-jokkmokk2', 'Jag glömmer aldrig vår sommar.', 'vår');
  assert.equal(v.here, null); assert.match(v.first, /^unser/);
  assert.match(tap('sv', 'post:sv-kiruna', 'Där pensionatet låg finns bara en tom tomt.', 'tomt').here, /Grundstück/);
  assert.match(tap('sv', 'post:sv-f-julafton', 'Sedan kommer tomten och frågar om det finns några snälla barn här.', 'tomten').first, /Weihnachtsmann/);
});

test('Jede Zeile in data/hier.js: Ort gibt es, das Wort steht dort, die Bedeutung ist nicht leer', () => {
  const textOf = key => {
    const [kind, a, b] = key.split(':');
    if (kind === 'post') { const lang = a.slice(0, 2), c = POST[lang].story.concat(POST[lang].fests || []).find(x => x.id === a); return c && [c.text, ...Object.values(c.s || {}), c.ex[0]].join(' '); }
    if (/^dlg-/.test(b)) { const d = app.run(`dlgById('${a}', '${b.slice(4)}')`); return d && [app.get('dlgBody')(a, d), ...d.pick.flatMap(p => p.no.map(x => x[0])), ...d.q.flatMap(q => [q[3], ...q[4]])].join(' '); }
    const t = TEXTS[a].find(x => x.id === b) || app.run(`seriesPart('${a}', '${b}')`);
    // Fragen und Antworten in der Zielsprache gehören seit 26.12.49 dazu
    return t && [t.body, ...t.q.flatMap(q => [q[3] || '', ...(q[4] || [])])].join(' ');
  };
  for (const [key, raw] of Object.entries(HERE_RAW)) {
    const body = textOf(key); assert.ok(body, key);
    const words = new Set(tokens(body).flatMap(w => [wordCore(w), wordCore(w).toLowerCase()]));
    raw.split('\n').forEach(line => {
      const m = /^(\S+) = (.+)$/.exec(line); assert.ok(m, `${key}: ${line}`);
      assert.ok(words.has(m[1]), `${key}: ${m[1]} steht nicht im Text`);
    });
  }
});

test('Schwedische Anführungszeichen gehören nicht zum Wort (”Det var en sommar.”)', () => {
  assert.equal(wordCore('”Det'), 'Det'); assert.equal(wordCore('sommar.”'), 'sommar'); assert.equal(wordCore('»Hej»'), 'Hej');
  assert.equal(wordCore('«Mi'), 'Mi');
});

test('Kein Semikolon in Klammern: die erste Bedeutung reicht bis zum ersten ; (sonst zeigen Verbformen „Deutsch (Sprache“)', () => {
  const RAW = app.get('GLOSS_RAW'), bad = [];
  for (const lang of Object.keys(RAW)) RAW[lang].split('\n').forEach(line => {
    let depth = 0;
    for (const ch of line.split('|').slice(2).join('|')) {
      if (ch === '(') depth++; else if (ch === ')') depth = Math.max(0, depth - 1);
      else if (ch === ';' && depth) { bad.push(line); break; }
    }
  });
  assert.deepEqual(bad, []);
});

test('Großgeschrieben in data/hier.js gilt nur für das großgeschriebene Wort (Hans Holmér, aber hans teori)', () => {
  assert.match(hereAt('text:sv:palme-4', 'Hans'), /Vorname/);
  assert.equal(hereAt('text:sv:palme-4', 'hans'), null);
  assert.match(hereAt('text:sv:palme-4', 'Slår'), /zu/);
});
