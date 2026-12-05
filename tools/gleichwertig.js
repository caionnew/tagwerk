#!/usr/bin/env node
// Kandidaten für Alternativen (seit 24.130.0): setzt in Zielsatz und eigenen Alternativen gleichwertige Wörter ein (Klassen unten,
// Verben in allen Formen) und listet die Fassungen, die die Prüfung ablehnt. Nichts davon gilt automatisch: Viele Klassen passen
// nur in manchen Sätzen („mycket“ heißt sehr oder viel, „luego“ später oder danach). Jede Zeile lesen, gute als Alternative in
// src/data/content.js aufnehmen, danach wie immer kombinationen.test.js.
//   node tools/gleichwertig.js sv            alle schwedischen Sätze
//   node tools/gleichwertig.js es tiempo     nur ein Thema (Schlüssel aus TRAPS)
// Bei der Durchsicht vom 5.12. kamen so 275 Alternativen dazu, aus 551 Vorschlägen. Klassen, aus denen fast nur Unsinn kam
// (bastante für muy, närapå, emellanåt, möjligen, endast für das abtönende bara), stehen nicht mehr hier.
const { loadApp } = require('../tests/helpers/load.js');

const CLASSES = {
  sv:g => {
    g(['mycket', 'väldigt']); g(['genast', 'direkt', 'med en gång', 'omedelbart']); g(['förmodligen', 'antagligen', 'troligen', 'troligtvis']);
    g(['naturligtvis', 'förstås', 'självklart']); g(['bara', 'endast']); g(['också', 'även']); g(['ungefär', 'omkring', 'cirka']);
    g(['snabbt', 'fort']); g(['långsamt', 'sakta']); g(['särskilt', 'speciellt']); g(['tyvärr', 'dessvärre']); g(['trots att', 'fast', 'även om']);
    g(['ändå', 'i alla fall']); g(['helt', 'fullständigt', 'totalt']); g(['eftersom', 'därför att']); g(['bör', 'borde']); g(['precis', 'just']);
    g(['plötsligt', 'helt plötsligt']); g(['äntligen', 'till slut']); g(['tillsammans', 'ihop']); g(['verkligen', 'faktiskt']);
    g(['läkare', 'doktor']); g(['läkaren', 'doktorn']); g(['läkarna', 'doktorerna']); g(['jobbet', 'arbetet']); g(['jobb', 'arbete']);
    g(['mormor', 'farmor']); g(['morfar', 'farfar']); g(['morföräldrar', 'farföräldrar']);
  },
  sv_verbs:[['tala', 1, 'prata', 1]],
  es:g => {
    g(['completamente', 'totalmente', 'por completo', 'del todo']); g(['enseguida', 'inmediatamente', 'de inmediato']); g(['quizás', 'quizá', 'tal vez']);
    g(['todavía', 'aún']); g(['por eso', 'por ello', 'por lo tanto']); g(['sin embargo', 'no obstante']); g(['aun así', 'de todas formas', 'de todos modos']);
    g(['aunque', 'a pesar de que']); g(['porque', 'ya que', 'puesto que']); g(['de repente', 'de pronto']); g(['por fin', 'al fin', 'finalmente']);
    g(['a menudo', 'con frecuencia', 'frecuentemente', 'muchas veces']); g(['después', 'luego', 'más tarde']); g(['después de', 'luego de', 'tras']);
    g(['especialmente', 'sobre todo', 'en especial']); g(['médico', 'doctor']); g(['médica', 'doctora']); g(['médicos', 'doctores']);
    g(['marido', 'esposo']); g(['me gustaría', 'quisiera']); g(['rápido', 'rápidamente', 'deprisa']); g(['despacio', 'lentamente']);
    g(['a veces', 'de vez en cuando']); g(['difícil', 'complicado']);
    // Lateinamerika: nur in diese Richtung (coger, piso und zumo heißen dort anderes oder gar nichts)
    g(['coche', 'carro', 'auto'], 1); g(['coches', 'carros', 'autos'], 1); g(['móvil', 'celular'], 1); g(['ordenador', 'computadora'], 1);
    g(['piso', 'apartamento', 'departamento'], 1); g(['zumo', 'jugo'], 1); g(['patatas', 'papas'], 1);
    g(['enfadado', 'enojado'], 1); g(['enfadada', 'enojada'], 1); g(['enfadados', 'enojados'], 1);
    g(['echo de menos', 'extraño'], 1); g(['echa de menos', 'extraña'], 1); g(['echamos de menos', 'extrañamos'], 1);
  },
  es_verbs:[['empezar', 'comenzar'], ['terminar', 'acabar'], ['volver', 'regresar'], ['entender', 'comprender'], ['usar', 'utilizar'],
    ['coger', 'tomar', 1], ['conducir', 'manejar', 1], ['aparcar', 'estacionar', 1], ['enfadar', 'enojar', 1]]
};

function candidates(lang, trap, app = loadApp()){
  const G = [];
  const g = (members, dir) => G.push({ members:members.map(m => m.split(' ')), dir:dir || 0, name:members[0] });
  CLASSES[lang](g);
  if (lang === 'es') {
    const ES_TENSES = app.get('ES_TENSES'), esConj = app.get('esConj');
    CLASSES.es_verbs.forEach(([a, b, dir]) => {
      const A = esConj(a), B = esConj(b), pair = (x, y) => { if (x && y && x !== y) G.push({ members:[[x], [y]], dir:dir || 0, name:a }); };
      pair(a, b); pair(A.part, B.part); pair(A.ger, B.ger);
      ES_TENSES.forEach(t => (A[t] || []).forEach((f, i) => pair(f, B[t] && B[t][i])));
      (A.impv || []).forEach((f, i) => pair(f, B.impv && B.impv[i]));
    });
  } else {
    const svConj = app.get('svConj');
    CLASSES.sv_verbs.forEach(([a, ga, b, gb]) => {
      const A = svConj(a, ga), B = svConj(b, gb), pair = (x, y) => { if (x && y && x !== y) G.push({ members:[[x], [y]], dir:0, name:a }); };
      pair(a, b); pair(A.pres, B.pres); pair(A.past[0], B.past[0]); pair(A.sup, B.sup); pair(A.pass[0], B.pass[0]);
    });
  }
  const run = code => app.run(code), wordCore = app.get('wordCore'), wordParts = app.get('wordParts');
  const items = run(`BANK[${JSON.stringify(lang)}].filter(i => !i.tat && !i.own${trap ? ` && i.trap === ${JSON.stringify(trap)}` : ''}).map(i => ({ id:i.id, de:i.de, trap:i.trap, own:[i.target].concat(i.alts.filter(a => !(i.made || []).includes(a))) }))`);
  const cap = (orig, w) => (/^\p{Lu}/u.test(wordCore(orig)) ? w[0].toUpperCase() + w.slice(1) : w);
  const out = [];
  items.forEach(it => {
    const seen = new Set();
    it.own.forEach(s => {
      const T = s.split(' '), K = T.map(t => wordCore(t).toLowerCase());
      G.forEach(gr => gr.members.forEach((m, mi) => {
        if (gr.dir && mi >= gr.dir) return;
        for (let i = 0; i + m.length <= K.length; i++) {
          if (!m.every((w, k) => K[i + k] === w)) continue;
          // nicht in Doppelformeln (día tras día)
          if (i > 0 && K[i - 1] && K[i - 1] === K[i + m.length]) continue;
          gr.members.forEach((o, oi) => {
            if (oi === mi) return;
            const rep = o.slice(); rep[0] = wordParts(T[i]).pre + cap(T[i], rep[0]); rep[rep.length - 1] += wordParts(T[i + m.length - 1]).post;
            const v = T.slice(0, i).concat(rep, T.slice(i + m.length)).join(' '), key = m.join(' ') + '>' + o.join(' ');
            // „de el“ und „a el“ gibt es nicht (del, al)
            if (seen.has(key) || (lang === 'es' && /(^|\s)(de|a) el(\s|$)/i.test(v))) return;
            const res = run(`(() => { const ex = { type:'free', id:${JSON.stringify(it.id)}, norm:'es' }; const j = judgeX(${JSON.stringify(v)}, answersFor(ex), ${JSON.stringify(lang)}, judgeOpts(ex)); return j && j.res; })()`);
            if (res !== 'ok') { seen.add(key); out.push({ de:it.de, trap:it.trap, from:m.join(' '), to:o.join(' '), v }); }
          });
        }
      }));
    });
  });
  return out;
}
module.exports = { candidates, CLASSES };

if (require.main === module) {
  const [lang, trap] = process.argv.slice(2);
  if (!['sv', 'es'].includes(lang)) { console.error('Aufruf: node tools/gleichwertig.js sv|es [Thema]'); process.exit(1); }
  const list = candidates(lang, trap);
  let last = '';
  list.forEach(c => { if (c.de !== last) { console.log(`\n${c.de}  [${c.trap}]`); last = c.de; } console.log(`  ${c.from} > ${c.to}: ${c.v}`); });
  console.error(`\n${list.length} Vorschläge in ${new Set(list.map(c => c.de)).size} Sätzen`);
}
