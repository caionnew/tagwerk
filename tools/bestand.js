#!/usr/bin/env node
// Bestand und Abwechslung: was es je Sprache gibt, wie viel davon schon geübt ist und wie viel Abwechslung die Übungen bringen.
//
//   node tools/bestand.js                 Bestand je Thema (Sätze je Stufe, Übungen), Generatoren mit ihrer Vielfalt
//   node tools/bestand.js <backup.json>   dazu: geübt und noch neu je Thema und Stufe, Sprosse der Leiter, ob das Thema für neue
//                                          Sätze erledigt ist und ob ein Satzpaket fällig ist, Übungsarten je Tag, Generatoren mit
//                                          deinen Zahlen
//
// Satzpaket fällig (Regel seit 26.12.2, docs/CONTENT.md): Das Thema ist nicht erledigt (topicsDone), und auf der Stufe seiner Sprosse
// und darüber sind weniger als 8 neue Sätze übrig (B1 ist in vielen Themen dünn; dort springt die Leiter auf A2 oder B2 aus).
//
// Liste fällig (Regel seit 26.12.28, docs/CONTENT.md): Die Übung sitzt nicht (genDone), und du hast schon mehr Aufgaben davon gelöst,
// als sie verschiedene hat. Dahinter, wie lange die neuen Sätze nach der Vorschau der App reichen (reviewPlan, ein Tagwerk an jedem Tag).
//
// Vielfalt eines Generators: verschiedene Aufgaben unter 400 gezogenen (Lösungssatz als Schlüssel) und wie oft die häufigste kam.
// Übungen je Thema: Generator des Themas, „Fehler finden“ (SPOT_CATS), Anteil an „Umbauen“ und am Zeitstrahl (je 2000 gezogen).
// Befunde daraus stehen mit Datum in docs/BEFUNDE.md.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const { loadApp } = require(path.join(ROOT, 'tests', 'helpers', 'load.js'));
const app = loadApp(), val = v => (v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v), run = c => val(app.run(c));
const backup = process.argv[2] ? JSON.parse(fs.readFileSync(process.argv[2], 'utf8')) : null;
if (backup) { app.get('adoptDB')(backup); app.get('buildBank')(); run('(DB.used || {}).looked = {}, 0'); }   // ohne nachgeschlagene Wörter: Sie kämen beim Ziehen immer zuerst
const pad = (s, n) => String(s).padEnd(n), lpad = (s, n) => String(s).padStart(n);
const pctOf = (k, n) => (n ? Math.round(100 * k / n) + ' %' : '–');

// Aufgaben eines Generators ziehen; Schlüssel ist der Lösungssatz (beim Genus Wort und Träger)
const keyOf = d => (d.kind === 'genus' ? `${d.word}|${d.carry || 'art'}|${d.answer}` : d.full || (d.answers || [])[0] || d.prompt || d.src || '');
function sample(g, n){
  const ks = run(`(() => { const out = []; for (let i = 0; i < ${n}; i++) { const d = GENS['${g}'].make(); if (d) out.push(d); } return out; })()`);
  return ks;
}
function variety(list){
  const c = new Map(); list.forEach(d => { const k = keyOf(d); c.set(k, (c.get(k) || 0) + 1); });
  const top = Math.max(0, ...c.values());
  return { n:list.length, distinct:c.size, top };
}

for (const lang of ['sv', 'es']) {
  const traps = run(`TRAPS.${lang}`), bank = run(`BANK.${lang}.filter(i => !i.own && !i.tat).map(i => ({ id:i.id, trap:i.trap, lvl:i.lvl, gap:!!i.gap, kind:i.kind, seen:!!stOf(i.id) }))`);
  const gens = Object.entries(run('Object.fromEntries(Object.entries(GENS).map(([k, g]) => [k, { lang:g.lang, form:!!g.form, daily:!!g.daily, label:g.label, trap:g.trap || null }]))')).filter(([, g]) => g.lang === lang);
  const spotCats = run(`Object.keys(SPOT_CATS.${lang})`);
  // Umbauen und Zeitstrahl: welche Themen die gezogenen Aufgaben treffen (Thema der Aufgabe oder einer Anpassung)
  const share = (g, n) => { const c = {}; sample(g, n).forEach(d => { const ts = new Set([d.trap].concat((d.parts || []).map(p => p.t)).filter(Boolean)); ts.forEach(t => { c[t] = (c[t] || 0) + 1; }); }); return c; };
  const tr = share(`trans_${lang}`, 2000), st = share(`strahl_${lang}`, 2000), sp = share(`spot_${lang}`, 2000);
  console.log(`\n=== ${lang === 'sv' ? 'Schwedisch' : 'Spanisch'} ===`);
  const texts = run(`TEXTS.${lang}.length`), kult = run(`KULTUR.${lang}.length`);
  const byL = l => bank.filter(i => i.lvl === l).length;
  console.log(`Satzbank ${bank.length} Sätze (A2 ${byL(1)}, B1 ${byL(2)}, B2 ${byL(3)}), ${traps.length} Themen; Lesetexte ${texts}; Land & Leute ${kult}`);
  if (backup) {
    const seen = bank.filter(i => i.seen).length, nw = l => bank.filter(i => !i.seen && i.lvl === l).length;
    let left = bank.length - seen, days = 0; const plan = run(`reviewPlan('${lang}', today(), 730).map(x => x.fresh)`); while (days < plan.length && left > 0) left -= plan[days++];
    console.log(`Geübt ${seen}, noch neu ${bank.length - seen} (A2 ${nw(1)}, B1 ${nw(2)}, B2 ${nw(3)}); reicht nach der Vorschau ${left > 0 ? 'über zwei Jahre' : `rund ${Math.round(days / 30.4)} Monate`}`);
  }
  const sx = run(`stairFor('${lang}')`), rungs = run('RUNGS'), top = rungs.length - 1, done = new Set(run(`[...topicsDone('${lang}')]`)), hist = run(`(DB.stair || {}).${lang} || {}`);
  const rungName = r => (r === top ? 'B2·1' : ['A2', 'B1', 'B2'][rungs[r].lvl - 1]);
  console.log('\n' + pad('Thema', 15) + lpad('Sätze', 6) + lpad('A2', 5) + lpad('B1', 5) + lpad('B2', 5) + (backup ? lpad('neu', 5) + lpad('neuB2', 7) + lpad('Sprosse', 9) + lpad('oben', 7) + '  ' + pad('Stand', 9) : '') + '  Übungen');
  for (const t of traps) {
    const it = bank.filter(i => i.trap === t.id), by = l => it.filter(i => i.lvl === l).length;
    const x = sx[t.id], h = String((hist[t.id] || {}).h || ''), atLvl = x ? it.filter(i => !i.seen && i.lvl >= rungs[x.r].lvl).length : 0;
    const state = !it.length ? '' : done.has(t.id) ? 'erledigt' : atLvl < 8 ? 'Paket' : '';
    const ex = [];
    if (t.gen) ex.push(`Generator ${t.gen}`);
    if (spotCats.includes(t.id)) ex.push(`Fehler finden ${pctOf(sp[t.id] || 0, 2000)}`);
    if (tr[t.id]) ex.push(`Umbauen ${pctOf(tr[t.id], 2000)}`);
    if (st[t.id]) ex.push(`Zeitstrahl ${pctOf(st[t.id], 2000)}`);
    if (it.length) ex.push(it.some(i => i.kind === 'order') ? 'Sätze: Kacheln, frei' : 'Sätze: Lücke, frei');
    const neu = it.filter(i => !i.seen);
    console.log(pad(t.id, 15) + lpad(it.length || '–', 6) + lpad(by(1) || '', 5) + lpad(by(2) || '', 5) + lpad(by(3) || '', 5)
      + (backup ? lpad(neu.length || '', 5) + lpad(neu.filter(i => i.lvl === 3).length || '', 7) + lpad(it.length && x ? rungName(x.r) + (x.measured ? '' : '?') : '', 9)
        + lpad(h ? `${h.split('1').length - 1}/${h.length}` : '', 7) + '  ' + pad(state, 9) : '') + '  ' + ex.join(', '));
  }
  if (backup) console.log('Sprosse: Stufe neuer Sätze (B2·1: B2 nach einer Lücke frei; ? = ungemessen, vom Stand der übrigen). oben: richtig/gemessen auf der obersten Sprosse.');
  console.log('\n' + pad('Generator', 13) + pad('Tagwerk', 9) + lpad('verschieden', 12) + lpad('häufigste', 10) + (backup ? lpad('deine', 8) + lpad('falsch', 8) + '  Stand' : ''));
  const G = backup && backup.gen || {};
  for (const [g, m] of gens) {
    const v = variety(sample(g, 400)), mine = G[g] || {};
    const where = m.daily ? 'täglich' : !m.form ? 'Tagesgen.' : 'Üben';
    console.log(pad(g, 13) + pad(where, 9) + lpad(`${v.distinct}/${v.n}`, 12) + lpad(v.top, 10)
      + (backup ? lpad((mine.ok || 0) + (mine.bad || 0) || '', 8) + lpad(mine.ok + mine.bad ? pctOf(mine.bad, mine.ok + mine.bad) : '', 8)
        + '  ' + (run(`genDone('${g}')`) ? 'sitzt' : (mine.ok || 0) + (mine.bad || 0) > v.distinct ? 'Liste' : '') : ''));
  }
  if (backup) {
    const days = Object.keys(backup.tlog || {}).sort(), tot = {}, bad = {}, on = {};
    days.forEach(d => { const x = (backup.tlog[d] || {})[lang] || {}; Object.keys(x).forEach(k => { if (!k.startsWith('t:') || !Array.isArray(x[k])) return; const t = k.slice(2); tot[t] = (tot[t] || 0) + x[k][0]; bad[t] = (bad[t] || 0) + x[k][1]; on[t] = (on[t] || 0) + 1; }); });
    const sum = Object.values(tot).reduce((a, b) => a + b, 0);
    console.log(`\nÜbungsarten (${days[0]} bis ${days[days.length - 1]}, ${days.length} Tage, ${sum} Aufgaben):`);
    Object.keys(tot).sort((a, b) => tot[b] - tot[a]).forEach(t => console.log(`  ${pad(t, 7)} ${lpad(tot[t], 5)}  ${lpad(pctOf(tot[t], sum), 5)}  ${lpad((tot[t] / days.length).toFixed(1), 5)} je Tag  an ${lpad(on[t], 2)} Tagen  falsch ${pctOf(bad[t], tot[t])}`));
  }
}
