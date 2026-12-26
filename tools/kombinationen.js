#!/usr/bin/env node
// Listet alle Fassungen, die die App aus den Alternativen der Satzbank erzeugt (Kombinationen und -se zu -ra), je Satz.
// tests/unit/kombinationen.test.js vergleicht sie mit der gelesenen Liste tests/fixtures/kombinationen.txt.
// Ändern sich Inhalte: neue Fassungen lesen, falsche mit „nicht: …“ in den Alternativen ausschließen, dann
//   node tools/kombinationen.js --write     (schreibt die Liste neu)
//   node tools/kombinationen.js             (zeigt sie, mit Zählung)
//   node tools/kombinationen.js --gekoppelt (Alternativen, die zwei unabhängige Stellen zugleich ändern, während eine allein nicht gilt)
const fs = require('fs'), path = require('path');
const { loadApp } = require('../tests/helpers/load.js');
const FILE = path.join(__dirname, '..', 'tests', 'fixtures', 'kombinationen.txt');

function listing(app = loadApp()){
  const BANK = app.get('BANK'), lines = [];
  ['sv', 'es'].forEach(lang => BANK[lang].filter(it => it.made && it.made.length).forEach(it => {
    lines.push(`# ${lang} ${it.trap} | ${it.target}`);
    it.made.forEach(s => lines.push(s));
  }));
  return lines.join('\n') + '\n';
}
// Verkoppelt: Eine Alternative weicht an zwei Stellen ab, mit mindestens drei gleichen Wörtern dazwischen, und eine der Stellen
// allein zählt als falsch („fueron traducidas … vive aislada“ gilt, „fueron traducidas … vive retirada“ nicht). Meist fehlt dann die
// einzelne Fassung; von Hand entscheiden, denn manches gehört zusammen (el salón … reservado).
function coupled(app = loadApp()){
  const BANK = app.get('BANK'), judgeX = app.get('judgeX'), answersFor = app.get('answersFor'), judgeOpts = app.get('judgeOpts'), otherNorm = app.get('otherNorm'), otherAnswers = app.get('otherAnswers'), out = [];
  const key = w => w.toLowerCase().replace(/[^\p{L}\p{N}-]/gu, '');
  const spots = (T, B) => {
    const a = T.map(key), b = B.map(key), D = Array.from({ length:a.length + 1 }, () => new Array(b.length + 1).fill(0)), S = [];
    for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) D[i][j] = a[i] === b[j] ? D[i + 1][j + 1] + 1 : Math.max(D[i + 1][j], D[i][j + 1]);
    for (let i = 0, j = 0, cur = null; i < a.length || j < b.length;) {
      if (i < a.length && j < b.length && a[i] === b[j]) { cur = null; i++; j++; continue; }
      if (!cur) S.push(cur = { i, x:[], y:[] });
      if (j >= b.length || (i < a.length && D[i + 1][j] >= D[i][j + 1])) cur.x.push(T[i++]); else cur.y.push(B[j++]);
    }
    return S;
  };
  ['sv', 'es'].forEach(lang => BANK[lang].forEach(it => {
    const ex = { type:'free', id:it.id, norm:'es' }, ans = answersFor(ex), T = it.target.split(' '), found = new Set();
    const bad = v => judgeX(v, ans, lang, judgeOpts(ex)).res === 'bad' && !(otherNorm(ex) && (judgeX(v, otherAnswers(ex), lang, judgeOpts(ex)) || {}).res !== 'bad');
    (it.alts || []).forEach(alt => {
      const S = spots(T, alt.split(' '));
      if (S.length !== 2 || S[1].i - S[0].i - S[0].x.length < 3 || S.some(s => !s.x.length || !s.y.length || s.x.length > 3 || s.y.length > 3)) return;
      if (S.some((s, q) => s.x.some(w => key(w).length > 2 && S[1 - q].y.some(z => key(z) === key(w))))) return; // nur verschoben
      S.map(s => [...T.slice(0, s.i), ...s.y, ...T.slice(s.i + s.x.length)].join(' ')).filter(bad).forEach(v => found.add(v));
    });
    if (found.size) out.push(`# ${lang} | ${it.target}`, ...found);
  }));
  return out;
}
module.exports = { listing, coupled, FILE };

if (require.main === module && process.argv.includes('--gekoppelt')) console.log(coupled().join('\n'));
else if (require.main === module) {
  const text = listing(), heads = text.split('\n').filter(l => l.startsWith('# '));
  const count = lang => ({ sentences:heads.filter(l => l.startsWith(`# ${lang} `)).length, made:0 });
  const n = { sv:count('sv'), es:count('es') };
  let lang = null;
  text.split('\n').filter(Boolean).forEach(l => { if (l.startsWith('# ')) lang = l.slice(2, 4); else n[lang].made++; });
  if (process.argv.includes('--write')) { fs.writeFileSync(FILE, text); console.log('geschrieben: ' + path.relative(process.cwd(), FILE)); }
  else process.stdout.write(text);
  console.error(`Schwedisch: ${n.sv.sentences} Sätze, ${n.sv.made} Fassungen; Spanisch: ${n.es.sentences} Sätze, ${n.es.made} Fassungen`);
}
