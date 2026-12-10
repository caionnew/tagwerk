#!/usr/bin/env node
// Durchsicht des Wörterbuchs im Zusammenhang (seit 24.136.0): Jeder feste Text (Postkarten, Lesetexte, Teile der Reihen) Satz für
// Satz, jedes Wort mit dem, was das Wörterbuch beim Antippen zuerst zeigt: [H …] die Bedeutung hier (data/hier.js), [W …] eine
// Wendung aus dem Wörterbuch (phraseAt), sonst die erste Bedeutung des Eintrags. Zum Lesen: Passt die erste Angabe nicht, kommt eine
// Wendung in den Eintrag (wenn sie überall gilt) oder eine Zeile nach data/hier.js (wenn nur hier).
//   node tools/wortbedeutung.js es post          Postkarten
//   node tools/wortbedeutung.js sv text          Lesetexte
//   node tools/wortbedeutung.js es reihe         Teile der Reihen
//   node tools/wortbedeutung.js es text siesta   nur dieser Text
//   … --kurz                                     je Text nur das erste Vorkommen, und nur Wörter, die auch anderswo in der App
//                                                stehen (Satzbank, andere Texte, Karten): Wörter nur dieses Textes bekamen ihren
//                                                Eintrag mit ihm, dort steht die gemeinte Bedeutung schon zuerst
// Funktionswörter (STOP) bekommen keine Angabe, sie sind in jedem Text gleich.
const { loadApp } = require('../tests/helpers/load.js');
const app = loadApp();
const args = process.argv.slice(2).filter(a => a !== '--kurz'), SHORT = process.argv.includes('--kurz');
const [lang, kind, only] = args;
const POST = app.get('POST'), TEXTS = app.get('TEXTS'), lookupWord = app.get('lookupWord'), phraseAt = app.get('phraseAt'), hereAt = app.get('hereAt');
const STOP = {
  es:'el la los las un una unos unas y o de del al a en con por para que se me te nos le les lo su sus mi tu no es era fue ha he había hay muy más ya pero como si cuando yo él ella',
  sv:'och att det den de en ett i på av till med för som är var har hade inte jag du han hon vi man om så men från när sig sin sitt sina'
}[lang].split(' ');
const first = de => String(de).split(';')[0].slice(0, 46);
// Wo kommt ein Wort vor? Je Quelle (Satzbank, jeder Text, jede Karte) einmal gezählt
const tokens = app.get('tokens'), where = new Map();
function countSources(){
  const add = (src, s) => tokens(String(s)).forEach(w => { const k = w.toLowerCase(); if (!where.has(k)) where.set(k, new Set()); where.get(k).add(src); });
  app.get('BANK')[lang].filter(i => !i.own && !i.tat).forEach(i => add('bank', i.target));
  TEXTS[lang].forEach(t => add('t:' + t.id, t.body));
  app.run(`seriesList('${lang}').flatMap(s => s.parts.map((_, i) => partText(s, i)))`).forEach(t => add('t:' + t.id, t.body));
  POST[lang].story.concat(POST[lang].fests || []).forEach(c => add('p:' + c.id, [c.text, ...Object.values(c.s || {}), c.ex[0]].join(' ')));
}
if (SHORT) countSources();
function show(key, parts){
  const seen = new Set();
  for (const p of parts) {
    const toks = String(p).split(/\s+/).filter(Boolean);
    const out = toks.map((t, i) => {
      const core = app.run(`wordCore(${JSON.stringify(t)})`), w = core.toLowerCase();
      if (!/\p{L}/u.test(w) || STOP.includes(w)) return t;
      if (SHORT && (seen.has(w) || (where.get(w) || new Set()).size < 2)) return t;
      seen.add(w);
      const h = hereAt(key, core), ph = phraseAt(lang, toks, i), e = lookupWord(lang, w);
      return `${t}[${h ? 'H ' + h.slice(0, 46) : ph ? 'W ' + ph.text + ' = ' + ph.de.slice(0, 40) : e ? first(e.de) : '—'}]`;
    });
    console.log(out.join(' '));
  }
  console.log('');
}
if (kind === 'post') POST[lang].story.concat(POST[lang].fests || []).filter(c => !only || c.id === only).forEach(c => {
  console.log(`## ${c.id}`);
  show(`post:${c.id}`, [c.text.replace('{}', ''), ...Object.values(c.s || {}), c.ex[0]]);
});
const sents = body => String(body).replace(/\n+/g, ' ').split(/(?<=[.!?…»])\s+/);
if (kind === 'text') TEXTS[lang].filter(t => !only || t.id === only).forEach(t => { console.log(`## ${t.id}: ${t.title}`); show(`text:${lang}:${t.id}`, sents(t.body)); });
if (kind === 'reihe') app.run(`seriesList('${lang}').flatMap(s => s.parts.map((_, i) => partText(s, i)))`).filter(t => !only || t.id === only).forEach(t => { console.log(`## ${t.id}: ${t.title}`); show(`text:${lang}:${t.id}`, sents(t.body)); });
