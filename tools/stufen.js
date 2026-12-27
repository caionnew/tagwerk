/* Schwierigkeit je Text als Zahl (seit 26.12.56): 3 bis unter 4 ist B1, 4 bis unter 5 B2, ab 5 C1; die obere Hälfte heißt B1+, B2+.
   Anker ist die von Hand vergebene Stufe. Wo der Text innerhalb dieser Stufe liegt, sagen drei Merkmale, die mit den Handstufen
   zusammenhängen (docs/RESEARCH.md, „Stufe eines Textes“): Wörter je Satz, Anteil der Wörter, die in den Übungssätzen selten sind,
   und Wortlänge. Geschichten zum Nacherzählen haben keine Handstufe, ihre folgt aus denselben Merkmalen. Was Stimme und Tempo dazutun,
   rechnet die App aus der Aufnahme (textDiff in part_hoer.js).
   node tools/stufen.js zeigt alle, mit --write schreibt es src/data/stufen.js. Nach neuen oder geänderten Texten laufen lassen.
   --matrix <Ordner mit index.json der Aufnahmen> zählt die Felder aus Sprache und Vortrag. */
const fs = require('fs'), path = require('path'), OUT = path.join(__dirname, '../src/data/stufen.js');
const HAND = { A2:2, B1:3, B2:4, C1:5 }, mean = a => a.reduce((x, y) => x + y, 0) / a.length;
function stufen(app){
  const TEXTS = app.get('TEXTS'), SERIES = app.get('SERIES'), TELL = app.get('TELL'), TALK = app.get('DIALOGE'), split = app.get('textSentences'), look = app.get('lookupWord'), out = {};
  const words = b => JSON.parse(app.run(`JSON.stringify(wTokens(${JSON.stringify(b)}))`));
  const base = (l, w) => { const e = look(l, w); return ((e && e.l) || w).toLowerCase(); };
  const bank = JSON.parse(app.run("(() => { DB = freshDB(); buildBank(); return JSON.stringify({ sv:BANK.sv.map(i => i.target), es:BANK.es.map(i => i.target) }); })()"));
  for (const lang of ['sv', 'es']) {
    const freq = {}, names = app.get('properNames')(lang); bank[lang].forEach(t => words(t).forEach(w => { const k = base(lang, w); freq[k] = (freq[k] || 0) + 1; }));
    const feat = b => { const W = words(b).filter(w => !/\d/.test(w) && !names.has(w)); return [b.split(/\s+/).length / split(b).flat().length, W.filter(w => !(freq[base(lang, w)] >= 2)).length / W.length, mean(W.map(w => w.length))]; };
    const all = [...TEXTS[lang].map(t => [`${lang}:${t.id}`, t.body, HAND[t.level]]), ...SERIES[lang].flatMap(s => s.parts.map((p, i) => [`${lang}:${s.id}-${i + 1}`, p.body, HAND[s.level]])), ...TELL[lang].map(s => [`${lang}:nz-${s.id}`, s.s.join(' '), null]), ...TALK[lang].map(d => [`${lang}:dlg-${d.id}`, app.get('dlgBody')(lang, d), HAND[d.level]])].map(([k, b, h]) => ({ k, h, f:feat(b) }));
    // Mittel und Streuung an den Lesetexten; idx: Mittel der drei Merkmale in Standardabweichungen
    const ref = all.slice(0, TEXTS[lang].length), mid = [0, 1, 2].map(i => mean(ref.map(x => x.f[i]))), sd = mid.map((m, i) => Math.sqrt(mean(ref.map(x => (x.f[i] - m) ** 2))));
    all.forEach(x => { x.i = mean(x.f.map((v, i) => (v - mid[i]) / sd[i])); });
    const got = all.filter(x => x.h), mi = mean(got.map(x => x.i)), mh = mean(got.map(x => x.h)), slope = got.reduce((a, x) => a + (x.i - mi) * (x.h - mh), 0) / got.reduce((a, x) => a + (x.i - mi) ** 2, 0);
    all.forEach(x => { out[x.k] = Math.round((x.h ? x.h + 0.5 + Math.max(-0.45, Math.min(0.45, 0.3 * x.i)) : Math.max(3, Math.min(5.4, mh + slope * (x.i - mi) + 0.5))) * 100) / 100; });
  }
  return out;
}
const file = o => `/* Schwierigkeit je Text, erzeugt von tools/stufen.js (dort erklärt), nicht von Hand ändern. 3 bis unter 4 ist B1, 4 bis unter 5 B2, ab 5 C1. */\n/** @type {Record<string, number>} */\nconst STUFEN = {\n${Object.entries(o).map(([k, v]) => `  '${k}':${v}`).join(',\n')}\n};\n`;
/* Die Matrix aus Sprache und Vortrag: wie viele Aufnahmen in jedem Feld liegen, gemessen, dazu was die Regie noch vorhat */
function matrix(app, texte){
  const TEXTS = app.get('TEXTS'), SERIES = app.get('SERIES'), TELL = app.get('TELL'), TALK = app.get('DIALOGE'), S = app.get('STUFEN'), { PLAN, PLAN_REIHEN } = require('./regie.js'), rows = ['B1', 'B2', 'C1'], cols = ['ruhig', 'normal', 'schnell', 'Freunde'], out = [];
  for (const lang of ['sv', 'es']) {
    const m = rows.map(() => cols.map(() => [0, 0])), put = (k, body, more = 0) => { const e = texte[k], d = { s:S[k], v:0 }; if (!e) return false; d.v = more + app.get('paceShift')(app.get('tonTempo')(lang, body, e)); const c = app.get('hearCell')(d); m[c[0]][c[1]][0]++; return true; };
    const plan = (P, k, id) => { const c = ['ruhig', 'normal', 'schnell'].findIndex(x => P[lang][x].includes(id)); if (c >= 0) m[Math.min(2, Math.floor(S[k]) - 3)][c][1]++; };
    TEXTS[lang].forEach(t => { const k = `${lang}:${t.id}`; if (!put(k, t.body)) plan(PLAN, k, t.id); });
    SERIES[lang].forEach(s => s.parts.forEach((p, i) => { const k = `${lang}:${s.id}-${i + 1}`; if (!put(k, p.body)) plan(PLAN_REIHEN, k, s.id); })); TELL[lang].forEach(s => put(`${lang}:nz-${s.id}`, s.s.join(' ')));
    // Dialoge: Sprechweise und zweite Stimme zählen mit. Noch nicht aufgenommen: leichte wie unter Freunden, schwere ruhig geplant
    TALK[lang].forEach(d => { const k = `${lang}:dlg-${d.id}`; if (!put(k, app.get('dlgBody')(lang, d), (app.get('STYLE')[d.style] || 0) + app.get('DLG_TWO'))) m[Math.min(2, Math.floor(S[k]) - 3)][d.style === 'klar' ? 0 : 3][1]++; });
    out.push(`${lang.padEnd(4)}${cols.map(c => c.padStart(10)).join('')}`, ...rows.map((r, i) => r.padEnd(4) + m[i].map(([a, b]) => (b ? `${a} (+${b})` : String(a)).padStart(10)).join('')));
  }
  return out.join('\n');
}
module.exports = { stufen, matrix };
if (require.main === module) {
  const app = require('../tests/helpers/load.js').loadApp(), o = stufen(app), mi = process.argv.indexOf('--matrix');
  if (mi > 0) console.log(matrix(app, JSON.parse(fs.readFileSync(path.join(process.argv[mi + 1], 'index.json'), 'utf8')).texte));
  else if (process.argv.includes('--write')) { fs.writeFileSync(OUT, file(o)); console.log(`${Object.keys(o).length} Texte geschrieben`); } else for (const [k, v] of Object.entries(o)) console.log(String(v).padEnd(5), k);
}
