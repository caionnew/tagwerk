// Übung des Tages nach Bedarf (seit 26.12.28): Was sitzt, kommt nur noch zur Kontrolle, die Tage bekommen die schwächeren Übungen;
// keine Aufgabe wiederholt sich, bevor eine Übung sitzen kann. Dazu das Tagwerk an einem Tag, an dem nichts fällig ist.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
// Lernstand mit Antworten je Übung: [richtig, falsch, Tage seit dem letzten Mal]; ältere Stände haben keinen Tag (null)
const state = (lang, spec) => app.run(`DB = freshDB(); S.lang = '${lang}'; DB.settings.lang = '${lang}'; DB.gen = {};
  Object.entries(${JSON.stringify(spec)}).forEach(([g, [ok, bad, ago]]) => { DB.gen[g] = { ok, bad, recent:Array(bad).fill(0).concat(Array(ok).fill(1)) }; if (ago != null) DB.gen[g].d = addDays(today(), -ago); });`);
const all = (lang, v) => Object.fromEntries(run(`(() => { DB = freshDB(); return genIds('${lang}'); })()`).map(g => [g, v]));
const gen = lang => run(`dayGen('${lang}')`);

test('Sitzt: 90 % der letzten 20 Antworten, frühestens nach 15; ein Ausrutscher ist erlaubt, drei von 20 nicht', () => {
  const done = recent => run(`(() => { DB = freshDB(); DB.gen = { inte:{ recent:${JSON.stringify(recent)} } }; return genDone('inte'); })()`), ok = n => Array(n).fill(1), bad = n => Array(n).fill(0);
  assert.equal(done(ok(14)), false); assert.equal(done(ok(15)), true);
  assert.equal(done([...bad(1), ...ok(14)]), true); assert.equal(done([...bad(2), ...ok(13)]), false);
  assert.equal(done([...bad(2), ...ok(18)]), true); assert.equal(done([...bad(3), ...ok(17)]), false);
  assert.equal(done([...bad(20), ...ok(20)]), true, 'Älteres zählt nicht mehr');
  assert.equal(run(`(() => { DB = freshDB(); return genDone('inte'); })()`), false);
});

test('Ohne Antworten reihum: an aufeinanderfolgenden Tagen jede Übung einmal', () => {
  for (const lang of ['sv', 'es']) {
    app.run(`DB = freshDB(); var OFF = 0, RD = Date; Date = class extends RD { constructor(...a){ if (a.length) super(...a); else super(RD.now() + OFF * 864e5); } static now(){ return RD.now() + OFF * 864e5; } };`);
    const ids = run(`genIds('${lang}')`), seen = run(`Array.from({ length:${ids.length} }, (x, i) => { OFF = i; return dayGen('${lang}'); })`);
    app.run('Date = RD;');
    assert.deepEqual([...seen].sort(), [...ids].sort());
  }
});

test('Offene Übungen: Wartezeit mal Fehlerquote; keine öfter als jeden dritten Tag; Sitzendes erst nach vier Wochen', () => {
  // Gleich lange her: die mit den meisten Fehlern
  state('sv', Object.assign(all('sv', [9, 1, 9]), { tempus:[12, 8, 9] })); assert.equal(gen('sv'), 'tempus');
  // Gestern dran: eine andere, auch wenn sie leichter fällt
  state('sv', Object.assign(all('sv', [9, 1, 9]), { tempus:[12, 8, 1] })); assert.notEqual(gen('sv'), 'tempus');
  // Sitzt seit 27 Tagen: noch nicht; nach 28 Tagen Kontrolle, vor allem anderen
  state('sv', Object.assign(all('sv', [12, 8, 5]), { np:[20, 0, 27] })); assert.notEqual(gen('sv'), 'np');
  state('sv', Object.assign(all('sv', [12, 8, 5]), { np:[20, 0, 28] })); assert.equal(gen('sv'), 'np');
  // Ein Fehler in der Kontrolle zu viel, und die Übung ist wieder offen
  state('sv', { np:[18, 2, 28] }); assert.equal(run(`genDone('np')`), true); app.run(`DB.gen.np.recent = DB.gen.np.recent.slice(2).concat(0, 0, 0)`); assert.equal(run(`genDone('np')`), false);
  // Nur noch eine offen: nicht jeden Tag dieselbe, dazwischen die am längsten nicht gefragte
  state('sv', Object.assign(all('sv', [20, 0, 6]), { tempus:[12, 8, 1], inte:[20, 0, 11] })); assert.equal(gen('sv'), 'inte');
  // Alles sitzt: die am längsten vergangene
  state('es', Object.assign(all('es', [20, 0, 3]), { conj:[20, 0, 9] })); assert.equal(gen('es'), 'conj');
});

test('Älterer Lernstand ohne Tag je Übung: Neues und Schwaches zuerst, Sitzendes einmal zur Kontrolle; die Antwort trägt den Tag ein', () => {
  state('sv', { plural_sv:[20, 0, null], tempus:[12, 8, null] }); assert.equal(gen('sv'), 'plural_sv');
  state('sv', Object.assign(all('sv', [9, 1, null]), { tempus:[12, 8, null] })); assert.equal(gen('sv'), 'tempus');
  app.run(`S.run = { kind:'gen', gen:'tempus', lang:'sv', queue:[{ type:'gen', gen:'tempus' }], idx:0, ok:0, bad:0, res:[], missed:[], secs:0, endless:true }; prepCur(); S.run.cur = { state:'answer', input:S.run.queue[0].data.answers[0] }; check(); next();`);
  assert.equal(run(`DB.gen.tempus.d === today()`), true);
  assert.notEqual(gen('sv'), 'tempus');
});

test('Über ein halbes Jahr: schwache Übungen etwa jeden fünften Tag, starke selten, jede kommt vor', () => {
  const p = { tempus:0.6, inte:0.6, np:0.75, verb_sv:0.75, plural_sv:0.8, strahl_sv:0.9, verbind_sv:0.95, prep_sv:0.97 };
  const turns = run(`(() => { DB = freshDB(); DB.gen = {}; const p = ${JSON.stringify(p)}, n = {}; const rnd = rng32(5); let OFF = 0; const RD0 = Date;
    Date = class extends RD0 { constructor(...x){ if (x.length) super(...x); else super(RD0.now() + OFF * 864e5); } static now(){ return RD0.now() + OFF * 864e5; } };
    try { for (let r = 0; r < 20; r++) { DB.gen = {}; for (OFF = 0; OFF < 180; OFF++) { const g = dayGen('sv'), s = DB.gen[g] = DB.gen[g] || { ok:0, bad:0 }; n[g] = (n[g] || 0) + 1; for (let k = 0; k < 3; k++) s.recent = (s.recent || []).concat(rnd() < p[g] ? 1 : 0).slice(-50); s.d = today(); } } } finally { Date = RD0; }
    return Object.fromEntries(Object.entries(n).map(([g, x]) => [g, x / 20])); })()`);
  assert.deepEqual(Object.keys(turns).sort(), run(`genIds('sv')`).sort(), 'keine bleibt liegen');
  assert.ok(turns.tempus > 25 && turns.inte > 25, JSON.stringify(turns)); assert.ok(turns.prep_sv < 14 && turns.verbind_sv < 14, JSON.stringify(turns));
});

test('Schwerpunkt der Woche: seine eigene Übung nur, solange sie nicht sitzt', () => {
  const g = (ok, bad) => { state('es', { porpara:[ok, bad, 1] }); return run(`(() => { DB.focus = { es:{ trap:'porpara', week:mondayOf(today()) } }; return [focusTrap('es'), focusGen('es')]; })()`); };
  assert.deepEqual(g(10, 6), ['porpara', 'porpara']); assert.deepEqual(g(20, 0), ['porpara', null]);
});

test('Keine Aufgabe wiederholt sich, bevor 40 andere dran waren; ist alles gemerkt, kommt die am längsten vergangene', () => {
  for (const g of ['perifrasis', 'cambio_es', 'verbind_sv', 'prep_es']) {
    const same = run(`(() => { DB = freshDB(); S.lang = GENS['${g}'].lang; const ks = Array.from({ length:40 }, () => genKey(makeFresh('${g}'))); return ks.length - new Set(ks).size; })()`);
    assert.equal(same, 0, g);
  }
  // Eine Übung mit nur fünf Aufgaben: immer reihum
  const five = run(`(() => { DB = freshDB(); GENS.klein = { lang:'sv', make:() => ({ full:'Satz ' + Math.floor(Math.random() * 5) }) }; const ks = Array.from({ length:25 }, () => makeFresh('klein').full); delete GENS.klein; return ks; })()`);
  for (let i = 5; i < five.length; i++) assert.equal(five[i], five[i - 5], five.join());
  assert.ok(run(`(() => { DB = freshDB(); for (let i = 0; i < 60; i++) makeFresh('np'); return JSON.stringify(DB.used.genRecent.np).length; })()`) < 450, 'Speicher je Übung');
});

test('Grammatik-Training: Was sitzt, steht dabei', () => {
  state('es', { conj:[19, 1, 2], det_es:[12, 8, 2] });
  assert.equal(run(`genStatText('conj')`), 'Sitzt, zuletzt 95\u00a0% richtig (letzte 20)'); assert.equal(run(`genStatText('det_es')`), 'Zuletzt 60\u00a0% richtig (letzte 20)');
});

test('Nichts fällig: sechs neue Sätze und sechs Übungen; ist alles eingeführt, bleiben die Übungen; leer ist das Tagwerk nie', () => {
  for (const lang of ['sv', 'es']) {
    const plan = rest => run(`(() => { DB = freshDB(); S.lang = '${lang}'; const later = addDays(today(), 9); BANK.${lang}.forEach((i, k) => { if (${rest} || k < 40) DB.st[i.id] = { reps:4, s:60, d:5, ivl:60, due:later, last:addDays(today(), -51) }; }); const p = dailyPlan('${lang}'); return [p.due, p.fresh, p.genN, p.queue.length]; })()`);
    assert.deepEqual(plan(false), [0, 6, 6, 12]); assert.deepEqual(plan(true), [0, 0, 6, 6]);
  }
});
