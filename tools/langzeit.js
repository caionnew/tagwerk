#!/usr/bin/env node
/* Spielt viele Tagwerke mit laufender Uhr durch und zählt, was jede Sprache bekommt (seit 26.12.76). Findet, was sich gegenseitig ausschließt
   (zwei Dinge im Zweitagestakt), was hängen bleibt (ein zu langer Teil einer Reihe) und wann etwas zu Ende ist. Kein Test, nur bei Bedarf:
   nach allem Neuen, das im Tagwerk drankommt.
     node tools/langzeit.js [Tage 365] [Anteil ausgelassener Tage 0] [backup.json]
   Alle Aufnahmen gelten als vorhanden, im geplanten Tempo. Geübte Sätze kommen nach drei bis 60 Tagen wieder (ohne FSRS), Übungen klappen zu 85 %. */
process.env.TZ = 'Europe/Berlin';
const Real = Date; let ahead = 0;
globalThis.Date = class Date extends Real { constructor(...a){ if (a.length) super(...a); else super(Real.now() + ahead); } static now(){ return Real.now() + ahead; } };
const fs = require('fs'), { loadApp } = require('../tests/helpers/load.js'), { PLAN, PLAN_REIHEN } = require('./regie.js');
const [days = '365', skip = '0', backup] = process.argv.slice(2), LANG = ['sv', 'es'], PACE = { ruhig:0.84, normal:1, schnell:1.16 };
const app = loadApp({ voices:true }), run = app.run, val = c => JSON.parse(run(`JSON.stringify(${c})`));
if (backup) app.get('adoptDB')(JSON.parse(fs.readFileSync(backup, 'utf8'))); else run("DB = freshDB(); ['sv', 'es'].forEach(l => BANK[l].slice(0, 60).forEach((i, k) => { DB.st[i.id] = { ok:2, bad:0, alts:[], s:9, d:5, ivl:9, last:addDays(today(), -3), due:addDays(today(), k % 9), reps:4 }; }))");
run('buildBank()');
run("globalThis.Audio = class { canPlayType(){ return 'probably'; } play(){ return Promise.resolve(); } pause(){} }; globalThis.fetch = () => Promise.reject(new Error('offline'))");
const pace = {}; [PLAN, PLAN_REIHEN].forEach(p => LANG.forEach(l => Object.keys(p[l]).forEach(k => p[l][k].forEach(id => { pace[`${l}:${id}`] = PACE[k]; }))));
run(`TON.list = {}; { const P = ${JSON.stringify(pace)}, put = (k, body, t) => { TON.list[k] = { f:'x', h:hash(body), t }; }, row = n => Array.from({ length:n + 1 }, (_, i) => i * 8);
  ['sv', 'es'].forEach(l => { allTexts(l).forEach(t => put(l + ':' + t.id, t.body, [0, tonSyl(l, t.body) / (P[l + ':' + (t.series || t.id)] || 1) / TON_NORM[l]]));
    DIALOGE[l].forEach(d => put(l + ':dlg-' + d.id, dlgRaw(d), row(d.s.length))); ALLTAG[l].forEach((x, p) => [false, true].forEach(c => put(talKey(l, p, c), talText(l, p, c), row(x.length)))); }); }`);
let seed = 11; const rnd = () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296;
const got = { sv:{}, es:{} }, heard = { sv:[], es:[] };
const add = (l, k, d) => { const x = got[l][k] = got[l][k] || { n:0, last:-1, gap:0 }; x.n++; x.gap = Math.max(x.gap, d - x.last); x.last = d; };
for (let d = 0; d < Number(days); d++, ahead += 864e5) {
  if (rnd() < Number(skip)) continue;
  for (const l of d % 3 ? LANG : ['es', 'sv']) for (const x of val(`(() => { const q = dailyPlan('${l}').queue; dictFill('${l}', q); hearFill('${l}', q); return q; })()`)) {
    if (x.type === 'hoer') { const k = `${l}:${x.t}`; heard[l].push([d, x.t, val(`!!(DB.used.texts || {})['${k}']`)]); run(`(DB.used.texts = DB.used.texts || {})['${k}'] = { best:3, n:1, last:today(), heard:true }; earLog('${l}').z = today()`); add(l, 'Hörstück', d); }
    else if (x.type === 'dict') add(l, /^tal-/.test(x.id) ? 'Diktat Alltag' : 'Diktat Satz', d);
    else if (x.gen) { add(l, x.gen, d); run(`{ const g = DB.gen['${x.gen}'] = DB.gen['${x.gen}'] || {}; g.recent = (g.recent || []).concat(${rnd() < 0.85 ? 1 : 0}).slice(-20); g.d = today(); }`); }
    else if (x.id) { add(l, val(`!!DB.st['${x.id}']`) ? 'Sätze' : 'Sätze neu', d); run(`DB.st['${x.id}'] = Object.assign({ ok:2, bad:0, alts:[], s:9, d:5, ivl:9, reps:4 }, DB.st['${x.id}'], { last:today(), due:addDays(today(), ${3 + Math.floor(rnd() * 58)}) })`); }
  }
}
for (const l of LANG) {
  const h = heard[l], neu = h.filter(x => !x[2]), alt = h.filter(x => x[2]), left = val(`allTexts('${l}').map(t => t.id)`).filter(id => !h.some(x => x[1] === id) && !val(`!!(DB.used.texts || {})['${l}:${id}']`));
  console.log(`\n=== ${l} ===\n${Object.entries(got[l]).sort((a, b) => b[1].n - a[1].n).map(([k, x]) => `${k.padEnd(14)} ${String(x.n).padStart(5)}   längste Pause ${x.gap} Tage`).join('\n')}`);
  console.log(`Neues zum Hören: ${neu.length} Stücke${neu.length ? `, zuletzt an Tag ${neu[neu.length - 1][0]}` : ''}; nie gehört: ${left.length ? left.join(', ') : 'nichts'}\nDanach: ${alt.map(x => `${x[0]} ${x[1]}`).join(', ') || 'noch nichts'}`);
}
