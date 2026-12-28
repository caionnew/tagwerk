#!/usr/bin/env node
// Was in einem Satz gilt und in einem anderen fehlt (seit 26.12.25). Lernt die Paare aus der Satzbank selbst: Gilt für „müde“ einmal
// cansado und tener sueño, müsste das meist auch dort gelten, wo der andere Satz nur cansado kennt. gleichwertig.js setzt dagegen
// feste Listen ein und sieht solche Paare nicht. Nichts gilt automatisch: jede Zeile lesen, passende Fassungen von Hand eintragen.
//   node tools/quer.js sv|es            alle Lücken, nach Paar geordnet
//   node tools/quer.js es müde          nur Sätze mit diesem deutschen Wort
const { loadApp } = require('../tests/helpers/load.js');

function gaps(lang, only, app = loadApp()){
  app.run('buildBank()');
  const raw = app.run(`JSON.stringify((() => { const L = ${JSON.stringify(lang)}, lem = w => lemmaOf(L, w) || deacc(w);
    const small = w => isFunc(L, w) || PREPS[L].has(w) || ALSO_SMALL[L].has(w) || ALSO_SMALL[L].has(deacc(w)) || ALSO_ART[L].has(w);
    const split = t => diffWords(t).map(w => wordCore(w).toLowerCase()).filter(Boolean);
    const gloss = Object.create(null), G = l => gloss[l] || (gloss[l] = (e => (e ? String(e.de).toLowerCase() : ''))(lookupWord(L, l)));
    return BANK[L].filter(i => !i.tat && !i.own).map(i => { const made = new Set(i.made || []), own = [i.target].concat(i.alts.filter(a => !made.has(a)));
      return { de:i.de, trap:i.trap, target:i.target, T:split(i.target), forms:own.map(t => { const W = split(t); return { t, W, l:W.map(lem), s:W.map(small) }; }), all:[i.target].concat(i.alts).map(t => ' ' + split(t).map(lem).join(' ') + ' '), g:Object.fromEntries(own.flatMap(split).map(w => [lem(w), G(lem(w)) || G(w)])) }; }); })())`);
  const items = JSON.parse(raw);
  // Deutsche Inhaltswörter grob auf den Stamm gekürzt; das Paar gehört zu dem Wort, das im Wörterbuch bei einem der Teile steht
  const STOP = new Set('ich du er sie es wir ihr der die das den dem ein eine einen einem einer und oder aber nicht kein keine mit ohne für von vom zum zur auf aus bei beim ins im in an am um zu so sehr hat habe haben hatte ist sind war waren wird werden wurde wenn dass weil als wie was wer noch schon mir dir mich dich sich ihn ihm uns euch mein meine dein seine ihre unser'.split(' '));
  const stem = w => { w = w.replace(/^ge(?=.{4})/, ''); return w.replace(/(?:en|er|es|em|et|st|te|ten|e|n|t|s)$/, '').slice(0, 7); };
  const deW = s => new Set(s.toLowerCase().split(/[^a-zäöüß]+/).filter(w => w.length > 2 && !STOP.has(w)).map(stem).filter(w => w.length > 2));
  items.forEach(i => { i.D = deW(i.de); });
  const pairs = new Map();
  items.forEach(it => {
    const base = it.forms[0];
    it.forms.slice(1).forEach(f => {
      let a = 0, z = 0; const n = base.l.length, m = f.l.length;
      while (a < n && a < m && base.l[a] === f.l[a]) a++;
      while (z < n - a && z < m - a && base.l[n - 1 - z] === f.l[m - 1 - z]) z++;
      const A = base.l.slice(a, n - z), B = f.l.slice(a, m - z);
      if (!A.length || !B.length || A.length > 3 || B.length > 3) return;
      if (base.s.slice(a, n - z).every(Boolean) || f.s.slice(a, m - z).every(Boolean)) return;
      const own = [...it.D].filter(d => A.concat(B).some(l => [...deW(it.g[l] || '')].some(x => x === d || (x.length > 4 && d.startsWith(x)) || (d.length > 4 && x.startsWith(d)))));
      if (!own.length) return;
      for (const [x, y] of [[A, B], [B, A]]) { const k = x.join(' ') + ' > ' + y.join(' '); if (!pairs.has(k)) pairs.set(k, { x:x.join(' '), y:y.join(' '), de:new Set(), from:[] }); const p = pairs.get(k); own.forEach(d => p.de.add(d)); p.from.push(it.target + ' / ' + f.t); }
    });
  });
  const out = [];
  pairs.forEach(p => items.forEach(it => {
    if (!it.forms.some(f => (' ' + f.l.join(' ') + ' ').includes(' ' + p.x + ' ')) || it.all.some(t => t.includes(' ' + p.y + ' '))) return;
    const hit = [...p.de].filter(d => it.D.has(d));
    if (!hit.length || (only && !it.de.toLowerCase().includes(only.toLowerCase()))) return;
    out.push({ x:p.x, y:p.y, word:hit.join(', '), n:p.from.length, from:p.from[0], de:it.de, target:it.target, trap:it.trap });
  }));
  return out;
}
module.exports = { gaps };

if (require.main === module) {
  const [lang, only] = process.argv.slice(2);
  if (!['sv', 'es'].includes(lang)) { console.error('Aufruf: node tools/quer.js sv|es [deutsches Wort]'); process.exit(1); }
  const L = gaps(lang, only).sort((a, b) => b.n - a.n || (a.x + a.y).localeCompare(b.x + b.y)); let last = '';
  L.forEach(g => { const k = `${g.x} > ${g.y}`; if (k !== last) { console.log(`\n${k}   (${g.word}; ${g.n}×, z. B. ${g.from})`); last = k; } console.log(`  [${g.trap}] ${g.de} ⇒ ${g.target}`); });
  console.error(`\n${L.length} Lücken, ${new Set(L.map(g => g.x + g.y)).size} Paare, ${new Set(L.map(g => g.target)).size} Sätze`);
}
