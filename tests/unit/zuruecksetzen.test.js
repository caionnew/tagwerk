// Sprache zurücksetzen und wiederherstellen (seit 26.12.34): Nichts bleibt übrig, nichts von der anderen Sprache geht mit, und das
// Wiederherstellen ergibt genau den Stand von vorher.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const { richDB, yearsDB } = require('../e2e/helpers.js');
const app = loadApp();
const J = code => { const v = app.run(code); return v === undefined ? undefined : JSON.parse(JSON.stringify(v)); };
// Ein Stand mit allem, was es je Sprache gibt; leere Tage und Kästen zählen beim Vergleich nicht
const full = db => { const t = J('today()'), y = J('addDays(today(), -1)');
  Object.assign(db, { vf:{ sv:{ iau:'11' }, es:{ 'indef:stark':'01' } }, genus:{ sv:{ hus:{ ok:2, bad:1 } }, es:{ agua:{ ok:1, bad:3 } } }, pace:{ sv:{ gen:[5] }, es:{ gen:[7] } }, first:{ sv:{ '2026-12':{ 'prep:2':[1, 0] } }, es:{ '2026-12':{ 'ser:2':[2, 1] } } }, ff:{ sv:{ a:1 }, es:{ b:2 } },
    ear:{ sv:{ p:[1, 2] }, es:{ p:[3, 4] } }, stair:{ sv:{ prep:{ o:1, k:0 } }, es:{ ser:{ o:-1, k:1 } } }, rj:{ sv:{ x:1 }, es:{ x:2 } }, clear:{ sv:{ day:y, prev:[], cur:['prep'] }, es:{ day:y, prev:['ser'], cur:[] } }, focus:{ sv:{ trap:'prep', week:y }, es:{ trap:'ser', week:y } },
    tagRes:{ d:t, sv:[5, 0, 1], es:[4, 1, 0] }, tagEnd:{ d:t, sv:{ lang:'sv', res:[], ok:1, bad:0 }, es:{ lang:'es', res:[], ok:0, bad:1 } }, tweek:{ [y]:{ sv:{ prep:[1, 0] }, es:{ ser:[1, 1] } } },
    own:{ sv:[{ id:'sv:own:1', de:'a', target:'b' }], es:[{ id:'es:own:1', de:'c', target:'d' }] }, tat:{ sv:[{ id:'sv:tat:1', de:'a', target:'b' }], es:[] }, gen:{ np:{ ok:3, bad:1, recent:[1, 0] }, conj:{ ok:1, bad:1, recent:[0, 1] } },
    etap:[{ l:'es', k:'ser', d:y }, { l:'sv', k:'prep', d:y }, { l:'es', k:'por', d:t }], way:[{ d:y, k:'first' }, { d:y, k:'words', l:'sv', v:100 }, { d:y, k:'words', l:'es', v:100 }, { d:t, k:'tasks', v:500 }, { d:t, k:'mature', l:'es', v:50 }] });
  db.used = Object.assign({}, db.used, { looked:{ 'sv:vasaforhoret':{ skepp:y }, 'es:sol':{ luz:y } } }); return db; };
const tidy = o => { if (!o || typeof o !== 'object' || Array.isArray(o)) return o; const r = {}; Object.keys(o).sort().forEach(k => { const v = tidy(o[k]); if (v && typeof v === 'object' && !Array.isArray(v) && !Object.keys(v).length) return; if (v !== null) r[k] = v; }); return r; };

test('Herausnehmen und wieder einsetzen ergibt denselben Stand, auch mit Archiv aus Jahren', () => {
  for (const [name, db] of [['rich', full(richDB('sv'))], ['years', full(yearsDB('es'))]]) for (const lang of ['sv', 'es']) {
    const r = J(`(() => { const db = ${JSON.stringify(db)}, p = JSON.parse(JSON.stringify(langCut(db, '${lang}'))), cut = JSON.parse(JSON.stringify(db)); langPut(db, '${lang}', p); return { cut, back:db }; })()`);
    assert.deepEqual(tidy(r.back), tidy(JSON.parse(JSON.stringify(db))), `${name} ${lang}`);
    // Nichts von der Sprache bleibt, außer dem, was beiden gehört
    const left = []; (function walk(o, path){ if (!o || typeof o !== 'object') return; Object.keys(o).forEach(k => { const at = [...path, k]; if (k === lang || k.startsWith(lang + ':') || o[k] === lang && k === 'l') left.push(at.join('.')); else walk(o[k], at); }); })(r.cut, []);
    const ok = /^(own|tat|stairBase|doneLang|post|draft|settings|dayLang|tatFetch|texts|used\.(?!looked))/;
    assert.deepEqual(left.filter(x => !ok.test(x)), [], `${name} ${lang}`); assert.deepEqual([r.cut.own[lang], r.cut.tat[lang]], [[], []]);
    // Die andere Sprache ist unberührt
    const o = lang === 'sv' ? 'es' : 'sv', count = d => Object.keys(d.st).filter(k => k.startsWith(o + ':')).length; assert.equal(count(r.cut), count(db)); assert.deepEqual(r.cut.own[o], db.own[o]);
  }
});

test('Jedes Feld je Sprache steht in einer Liste oder bei den Ausnahmen: Ein neues fällt hier auf', () => {
  const src = require('node:fs').readdirSync(require('node:path').join(__dirname, '../../src/js')).filter(f => f !== 'part_reset.js').map(f => require('node:fs').readFileSync(require('node:path').join(__dirname, '../../src/js', f), 'utf8')).join('\n');
  const used = new Set([...src.matchAll(/DB\.([a-zA-Z]+)\[(?:lang|l|S\.lang|r\.lang|o\.lang)\]/g)].map(m => m[1]));
  const known = new Set(J('LANG_KEYED.concat(LANG_DAYS, LANG_LISTS)').concat(['stairBase', 'post', 'tatFetch', 'draft', 'doneLang']));
  assert.deepEqual([...used].filter(f => !known.has(f)), []); assert.ok(used.size > 10);
});

test('Zurücksetzen hebt sieben Tage auf, Wiederherstellen bringt alles zurück; abgelaufen ist weg', () => {
  const db = full(richDB('es')), n = Object.keys(db.st).filter(k => k.startsWith('es:')).length;
  app.run(`var MEM = {}; globalThis.localStorage = { getItem:k => (k in MEM ? MEM[k] : null), setItem:(k, v) => { if (globalThis.VOLL) throw new Error('voll'); MEM[k] = String(v); }, removeItem:k => { delete MEM[k]; }, key:i => Object.keys(MEM)[i], get length(){ return Object.keys(MEM).length; } };`);
  app.run(`applyBackup(${JSON.stringify(db)}); S.lang = 'es';`);
  const before = J('DB'), es = 'Object.keys(DB.st).filter(k => k.startsWith("es:")).length';
  assert.equal(J(`resetLang('es', true)`), true); assert.equal(J(es), 0); assert.equal(J(`keptRead().es.n`) > 0, true); assert.equal(J(`keptRead().es.d`), J('today()'));
  assert.match(J('resetRowsHtml()'), /data-a="resetback" data-l="es"[\s\S]*Noch 7 Tage möglich/); assert.doesNotMatch(J('resetRowsHtml()'), /data-a="resetback" data-l="sv"/);
  // Der Speicher zählt es zur App, nicht zu „anderen Seiten“
  assert.ok(J('STORE.kept') > 1000); assert.ok(J('STORE.other') < 100);
  // Noch einmal zurückgesetzt nach zwei Sätzen: Der große Stand bleibt
  app.run(`['a', 'b'].forEach(k => { DB.st['es:' + k] = { ok:1, bad:0, reps:1, ivl:1, due:today(), last:today() }; });`); assert.equal(J(`resetLang('es', true)`), true); assert.ok(J('keptRead().es.n') > 2);
  assert.equal(J(`restoreLang('es')`), true); assert.equal(J(es), n); assert.deepEqual(tidy(J('DB')), tidy(before)); assert.equal(J('keptRead().es'), undefined);
  assert.equal(J(`restoreLang('es')`), false);
  // Abgelaufen
  app.run(`resetLang('sv', true); { const k = JSON.parse(MEM[KEPT_KEY]); k.sv.d = addDays(today(), -6); MEM[KEPT_KEY] = JSON.stringify(k); }`); assert.match(J('resetRowsHtml()'), /Noch 1 Tag möglich/);
  app.run(`{ const k = JSON.parse(MEM[KEPT_KEY]); k.sv.d = addDays(today(), -7); MEM[KEPT_KEY] = JSON.stringify(k); } keptSweep();`); assert.equal(J('KEPT_KEY in MEM'), false); assert.equal(J(`restoreLang('sv')`), false);
});

test('Voller Speicher: nichts wird gelöscht, das Blatt sagt es; auf Wunsch trotzdem', () => {
  app.run(`applyBackup(${JSON.stringify(full(richDB('sv')))}); globalThis.VOLL = true;`); const n = J('Object.keys(DB.st).length');
  assert.equal(J(`resetLang('sv', true)`), false); assert.equal(J('Object.keys(DB.st).length'), n);
  assert.match(J(`resetSheetHtml({ type:'reset', lang:'sv', how:'weg', hard:true, ready:true })`), /kein Zurück/);
  assert.equal(J(`resetLang('sv', false)`), true); assert.ok(J('Object.keys(DB.st).length') < n);
  app.run('globalThis.VOLL = false');
});

test('Blatt: was verloren geht, in Zahlen; die Taste ist zuerst gesperrt; eine leere Sprache hat nichts zu löschen', () => {
  app.run(`applyBackup(${JSON.stringify(full(richDB('sv')))});`); const x = J(`langSum('sv')`), h = J(`resetSheetHtml({ type:'reset', lang:'sv', how:'weg', ready:false })`);
  assert.ok(x.n > 10 && x.days > 0); assert.match(h, new RegExp(`Geübte Sätze</th><td>${J(`fmtN(${x.n})`)}</td>`)); assert.match(h, /Spanisch bleibt, wie es ist/); assert.match(h, /data-a="export"/); assert.match(h, /data-a="resetgo" disabled/);
  app.run('DB = freshDB()'); const e = J(`resetSheetHtml({ type:'reset', lang:'es', how:'weg', ready:true })`); assert.match(e, /noch nichts gespeichert/); assert.doesNotMatch(e, /resetgo/);
});
