// Abwechslung neuer Sätze gegenüber einem Git-Stand: node tools/vielfalt.js [ref, Vorgabe origin/main]
// Misst für jede Sprache die hinzugekommenen Sätze der Satzbank, je Stufe: Anteil neuer Inhaltswörter (Grundformen, die die Satzbank
// vorher nicht hatte), Länge, häufige Satzanfänge, erste Person vorn. Erst bauen (node tools/build.js), dann messen.
//
// Maßstab für den Wortschatz der B2-Sätze sind seit 26.12.15 die Lesetexte und Reihen der App, genauso gezählt und gegen dieselbe
// Satzbank: So abwechslungsreich wie ein Lesetext, nicht mehr. Vorher galt fest „mindestens 40 % neue Inhaltswörter“. Ein fester
// Anteil wächst nicht mit: Je größer die Satzbank, desto weniger Wörter eines natürlichen Textes sind ihr neu (rund 13 Punkte weniger
// je Verdopplung, BEFUNDE.md „Regel zu neuen Wörtern“), und die 40 % lagen zuletzt über dem, was die Lesetexte selbst bringen.
// Der Maßstab wird bei jedem Lauf neu gerechnet und sinkt mit der Satzbank von selbst.
// Weiter gilt für B2-Sätze: im Schnitt mindestens 9 Wörter, kein Zwei-Wort-Anfang öfter als dreimal.
'use strict';
const { execSync } = require('child_process');
const path = require('path');
const { loadApp } = require('../tests/helpers/load.js');
const ref = process.argv[2] || 'origin/main';
const root = path.join(__dirname, '..');
const contentAt = src => new Function(`${src}\nreturn CONTENT;`)();
const targets = (C, lang) => Object.values(C[lang]).flatMap(block => block.split('\n').filter(l => l.includes('|') && !l.trim().startsWith('/*')).map(l => l.split('|')[1].trim()));
const before = contentAt(execSync(`git show ${ref}:src/data/content.js`, { cwd:root, encoding:'utf8' }));
const app = loadApp(), BANK = app.get('BANK'), tokens = app.get('tokens'), lookupWord = app.get('lookupWord'), isFunc = app.get('isFunc');
const lemma = (lang, w) => { const e = lookupWord(lang, w); return ((e && e.l) || w).toLowerCase(); };
// Hilfsverben und Kopula sind Grammatik, kein Wortschatz, auch in Formen, die isFunc nicht kennt (habría, estaríamos, blivit)
const AUX = { sv:new Set(['ha', 'vara', 'bli']), es:new Set(['haber', 'ser', 'estar']) };
// Inhaltswörter als Grundformen. Eigennamen (großgeschrieben, nicht am Satzanfang) zählen nicht: Sie sind kein Wortschatz und stehen
// in Lesetexten viel öfter als in Übungssätzen (8 und 15 % der Inhaltswörter gegen 1 und 2 %), das verzerrte den Vergleich.
const content = (lang, text) => String(text).split(/(?<=[.!?…:])\s+|\n+/).flatMap(sent => tokens(sent)
  .filter((w, i) => /[a-zà-ÿ]/i.test(w) && !/^\d+$/.test(w) && !isFunc(lang, w.toLowerCase()) && (i === 0 || w[0] === w[0].toLowerCase()))
  .map(w => lemma(lang, w.toLowerCase())).filter(l => !AUX[lang].has(l)));
const pct = x => `${Math.round(x * 100)} %`, num = x => x.toFixed(1).replace('.', ',');
const LEVELS = { 1:'A2', 2:'B1', 3:'B2' };
for (const lang of ['sv', 'es']) {
  const old = new Set(targets(before, lang)), added = BANK[lang].filter(i => !i.tat && !i.own && !old.has(i.target));
  if (!added.length) { console.log(`${lang}: keine neuen Sätze`); continue; }
  const known = new Set([...old].flatMap(s => content(lang, s)));
  const share = list => { const words = list.flatMap(i => content(lang, i.target)), fresh = words.filter(w => !known.has(w)); return { share:words.length ? fresh.length / words.length : 0, forms:new Set(fresh).size }; };
  const len = list => list.reduce((a, i) => a + i.target.split(/\s+/).length, 0) / list.length;
  // Maßstab: Lesetexte und Reihen, gegen die Satzbank vor dem Paket
  const texts = JSON.parse(JSON.stringify(app.run(`allTexts('${lang}').map(t => t.body || t.text || (t.paras || []).join(' ') || '')`))).map(b => content(lang, String(b).replace(/<[^>]+>/g, ' ')));
  const tw = texts.flat(), goal = tw.filter(w => !known.has(w)).length / tw.length;
  const by = {}; added.forEach(i => { const k = LEVELS[i.lvl] || '?'; (by[k] = by[k] || []).push(i); });
  console.log(`${lang}: ${added.length} neue Sätze (${Object.keys(by).sort().map(k => `${k} ${by[k].length}`).join(', ')}), Satzbank vorher ${known.size} Grundformen`);
  Object.keys(by).sort().forEach(k => { const s = share(by[k]); console.log(`  ${k}: ${pct(s.share)} neue Inhaltswörter (${s.forms} neue Grundformen), im Schnitt ${num(len(by[k]))} Wörter`); });
  const b2 = by.B2 || [];
  if (!b2.length) { console.log('  Keine B2-Sätze: Die Ziele gelten für B2, ein neues Thema beginnt unten mit Grundwortschatz.'); continue; }
  const s = share(b2), l = len(b2);
  console.log(`  Maßstab: Lesetexte und Reihen (${texts.length} Texte) bringen gegen dieselbe Satzbank ${pct(goal)} neue Inhaltswörter.`);
  const op = {}; b2.forEach(i => { const k = i.target.split(/\s+/).slice(0, 2).join(' ').toLowerCase().replace(/[,.¿¡]/g, ''); op[k] = (op[k] || 0) + 1; });
  const many = Object.entries(op).filter(([, n]) => n > 3);
  const first = b2.filter(i => (lang === 'sv' ? /^jag\b/i : /^(yo|me)\b/i).test(i.target)).length;
  console.log(`  B2: erste Person vorn ${first}` + (many.length ? `, häufige Anfänge: ${many.map(x => x.join(' ×')).join(', ')}` : ''));
  // Hilfe zum Nacharbeiten: Sätze, die der Satzbank kein Wort hinzufügen
  const none = b2.filter(i => content(lang, i.target).every(w => known.has(w)));
  if (none.length) console.log(`  Ohne neue Grundform (${none.length}): ${none.slice(0, 8).map(i => `‹${i.target}›`).join(' ')}${none.length > 8 ? ' …' : ''}`);
  const miss = [Math.round(s.share * 100) < Math.round(goal * 100) && `weniger neue Inhaltswörter als die Lesetexte (${pct(s.share)} gegen ${pct(goal)})`,
    l < 9 && 'im Schnitt unter 9 Wörtern', many.length && 'ein Satzanfang öfter als dreimal'].filter(Boolean);
  console.log(miss.length ? `  Ziel verfehlt: ${miss.join('; ')}` : '  Ziele erreicht.');
}
