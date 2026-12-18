#!/usr/bin/env node
// Vorab-Prüfung Satz für Satz (IDEEN.md, Fahrplan 1): eigene Übersetzungen nur aus dem Deutschen, gewertet wie beim Üben.
//
//   node tools/vorab.js reihe <backup.json> [n]      die nächsten n (50) ungeprüften neuen Sätze je Sprache in deiner Reihenfolge
//                                                     → /tmp/tagwerk-vorab/next.json; zeigt die deutschen Sätze (ohne Lösung)
//   node tools/vorab.js pruefe <sv|es> <fassungen.json>   wertet { "<Nr>": [Fassungen] } wie beim Üben (frei übersetzt) und zeigt
//                                                     bei „falsch“ Zielsatz, Alternativen und die Rückmeldung
//   node tools/vorab.js eintragen <sv|es> <richtig.json>  trägt { "<Nr>": [Fassungen] } als Alternativen in content.js ein
//
// Reihenfolge: pickNew mit dem Stand aus dem Backup (Leiter je Thema), ohne Wochenthema (das nähme mit großem n das ganze Thema
// nach vorn), dazu vorn zwei Sätze des Wochenthemas. Geprüft gilt ein Satz, den eine frühere Vorab-Prüfung in content.js angefasst
// hat (Commits mit „Vorab-Prüfung“ in der Nachricht); Sätze, bei denen damals alle Fassungen galten, kommen so noch einmal, das
// schadet nicht. Danach: node tools/kombinationen.js --write und die neuen Kombinationen lesen, Wörterbuch (dictionary.test.js),
// Verbformen (node tools/verbformen.js --write).
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.join(__dirname, '..'), OUT = '/tmp/tagwerk-vorab', NEXT = path.join(OUT, 'next.json');
const { loadApp } = require(path.join(ROOT, 'tests', 'helpers', 'load.js'));
const [cmd, a1, a2, a3] = process.argv.slice(2);
const val = v => (v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v);

function reihe(backup, n){
  const app = loadApp();
  app.get('adoptDB')(JSON.parse(fs.readFileSync(backup, 'utf8')));
  app.get('buildBank')();
  const r = c => val(app.run(c));
  const commits = cp.execSync(`git -C ${ROOT} log --format=%h --grep=Vorab-Prüfung -- src/data/content.js`, { encoding:'utf8' }).split('\n').filter(Boolean);
  const touched = new Set();
  commits.forEach(c => cp.execSync(`git -C ${ROOT} show ${c} -- src/data/content.js`, { encoding:'utf8', maxBuffer:1 << 27 }).split('\n')
    .filter(l => l.startsWith('+') && !l.startsWith('+++')).forEach(l => { const p = l.slice(1).split('|').map(x => x.trim()); if (p.length >= 5) touched.add(p[1]); }));
  const focus = r('DB.focus') || {}, out = {};
  app.run(`DB.focus = { sv:{ trap:'zahl', week:mondayOf(today()) }, es:{ trap:'zahl', week:mondayOf(today()) } }`);
  for (const lang of ['sv', 'es']) {
    const ft = focus[lang] && focus[lang].trap;
    const order0 = r(`pickNew('${lang}', 3000).map(i => ({ id:i.id, de:i.de, t:i.target, trap:i.trap, lvl:itemLvl(i), own:!!i.own, tat:!!i.tat }))`).filter(x => !x.own && !x.tat);
    const head = order0.filter(x => x.trap === ft).slice(0, 2), order = head.concat(order0.filter(x => !head.includes(x)));
    const todo = order.map((x, k) => Object.assign(x, { rank:k + 1 })).filter(x => !touched.has(x.t)).slice(0, n);
    out[lang] = todo;
    console.log(`\n== ${lang}: ${order.length} neue Sätze offen, ${order.filter(x => touched.has(x.t)).length} schon geprüft; diese ${todo.length} bis Rang ${todo.length ? todo[todo.length - 1].rank : 0}`);
    todo.forEach((x, k) => console.log(`${k} ${x.trap} ${x.lvl} | ${x.de}`));
  }
  fs.mkdirSync(OUT, { recursive:true });
  fs.writeFileSync(NEXT, JSON.stringify(out, null, 1));
  console.log(`\ngeschrieben: ${NEXT} (${commits.length} frühere Durchgänge)`);
}
function pruefe(lang, file){
  const app = loadApp(); app.run('buildBank()');
  const next = JSON.parse(fs.readFileSync(NEXT, 'utf8'))[lang], V = JSON.parse(fs.readFileSync(file, 'utf8'));
  let n = 0, bad = 0;
  for (const k of Object.keys(V)) {
    const x = next[+k], it = val(app.run(`itemById(${JSON.stringify(x.id)})`));
    const res = V[k].map(v => ({ v, r:app.run(`rejudgeEntry(itemById(${JSON.stringify(x.id)}), { t:'f', i:${JSON.stringify(v)} })`) }));
    n += res.length; const b = res.filter(y => y.r !== 'ok'); bad += res.filter(y => y.r === 'bad').length;
    if (!b.length) continue;
    console.log(`\n#${k} [${x.trap}] ${x.de}\n  Ziel: ${it.target}${it.gap ? `   (Lücke: ${it.gap})` : ''}\n  Alt: ${(it.alts || []).slice(0, 14).join(' | ')}${(it.alts || []).length > 14 ? ` … (+${it.alts.length - 14})` : ''}`);
    b.forEach(y => {
      const fb = y.r === 'bad' ? app.run(`(() => { const ex = { type:'free', id:${JSON.stringify(x.id)} }; S.run = { kind:'quick', lang:'${lang}', queue:[ex], idx:0, ok:0, bad:0, res:[], combo:0, best:0 };
        S.run.cur = { input:${JSON.stringify(y.v)}, state:'answer', result:null }; check(); if (S.run.cur.state !== 'done') check();
        return feedbackHtml(S.run, ex, S.run.cur).replace(/<\\/p>/g, ' ').replace(/<[^>]+>/g, '').replace(/\\s+/g, ' ').trim().slice(0, 260); })()`) : '';
      console.log(`  ${y.r.padEnd(4)} ${y.v}${fb ? `\n        ↳ ${fb}` : ''}`);
    });
  }
  console.log(`\n${n} Fassungen, ${bad} als falsch`);
}
function eintragen(lang, file){
  const next = JSON.parse(fs.readFileSync(NEXT, 'utf8'))[lang], A = JSON.parse(fs.readFileSync(file, 'utf8'));
  const P = path.join(ROOT, 'src', 'data', 'content.js'), lines = fs.readFileSync(P, 'utf8').split('\n');
  let added = 0, items = 0;
  for (const k of Object.keys(A)) {
    const t = next[+k].t, idx = lines.findIndex(l => { const p = l.split('|').map(x => x.trim()); return p.length >= 5 && p[1] === t; });
    if (idx < 0) { console.log('nicht gefunden:', k, t); continue; }
    const p = lines[idx].split(' | '), cur = p[4].trim() ? p[4].split(';;').map(x => x.trim()).filter(Boolean) : [];
    const plain = cur.filter(x => !/^(falsch|nicht):/.test(x)), tagged = cur.filter(x => /^(falsch|nicht):/.test(x));
    const neu = A[k].filter(x => x !== t && !plain.includes(x));
    if (!neu.length) continue;
    p[4] = plain.concat(neu, tagged).join(';; ');
    lines[idx] = p.join(' | '); added += neu.length; items++;
  }
  fs.writeFileSync(P, lines.join('\n'));
  console.log(`${added} Alternativen in ${items} Sätzen`);
}
if (cmd === 'reihe' && a1) reihe(a1, +a2 || 50);
else if (cmd === 'pruefe' && a1 && a2) pruefe(a1, a2);
else if (cmd === 'eintragen' && a1 && a2) eintragen(a1, a2);
else { console.log('node tools/vorab.js reihe <backup.json> [n] | pruefe <sv|es> <fassungen.json> | eintragen <sv|es> <richtig.json>'); process.exitCode = a3 ? 1 : 0; }
