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
  // Nur noch eine offen: jeden dritten Tag, dazwischen keine (seit 26.12.29)
  state('sv', Object.assign(all('sv', [20, 0, 6]), { tempus:[12, 8, 1] })); assert.equal(gen('sv'), null);
  state('sv', Object.assign(all('sv', [20, 0, 6]), { tempus:[12, 8, 3] })); assert.equal(gen('sv'), 'tempus');
  // Alles sitzt: keine, bis eine Kontrolle ansteht
  state('es', all('es', [20, 0, 3])); assert.equal(gen('es'), null);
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
    try { for (let r = 0; r < 20; r++) { DB.gen = {}; for (OFF = 0; OFF < 180; OFF++) { const g = dayGen('sv'); if (!g) continue; const s = DB.gen[g] = DB.gen[g] || { ok:0, bad:0 }; n[g] = (n[g] || 0) + 1; for (let k = 0; k < 3; k++) s.recent = (s.recent || []).concat(rnd() < p[g] ? 1 : 0).slice(-50); s.d = today(); } } } finally { Date = RD0; }
    return Object.fromEntries(Object.entries(n).map(([g, x]) => [g, x / 20])); })()`);
  assert.deepEqual(Object.keys(turns).sort(), run(`genIds('sv')`).sort(), 'keine bleibt liegen');
  assert.ok(turns.tempus > 25 && turns.inte > 25, JSON.stringify(turns)); assert.ok(turns.prep_sv < 14 && turns.verbind_sv < 14, JSON.stringify(turns));
});

// Zahl der Übungen (seit 26.12.29): Formen mit Tagen seit dem letzten Mal, alle übrigen Übungen sitzen seit fünf Tagen
const FORMS = ['spot_sv', 'trans_sv', 'time_sv'], SIT = [20, 0, 5], OPEN = [12, 8, 5];
const load = (spec, { size = 'normal', voice = false } = {}) => {
  const a = voice ? talk : app, ids = run(`genIds('sv')`).filter(g => !FORMS.includes(g));
  const gens = Object.assign(Object.fromEntries(ids.map(g => [g, SIT])), Object.fromEntries(FORMS.map(g => [g, SIT])), { pair_sv:[20, 0, 1] }, spec);
  return JSON.parse(a.run(`(() => { DB = freshDB(); S.lang = 'sv'; DB.settings.size = '${size}'; DB.gen = {}; Object.entries(${JSON.stringify(gens)}).forEach(([g, [ok, bad, ago]]) => { DB.gen[g] = { ok, bad, recent:Array(bad).fill(0).concat(Array(ok).fill(1)), d:addDays(today(), -ago) }; });
    // Uhrzeit, Zahl und Datum haben genug Antworten; 30 Sätze fällig aus vielen Themen
    DB.tlog = { [addDays(today(), -9)]:{ sv:{ 'p:zeit':[20, 0], 'p:zahl':[20, 0], 'p:datum':[20, 0] } } }; DB.focus = { sv:{ trap:'kollok', week:mondayOf(today()) } };
    const per = {}; BANK.sv.filter(i => (per[i.trap] = (per[i.trap] || 0) + 1) <= 3).slice(0, 30).forEach(i => { DB.st[i.id] = { reps:4, s:9, d:5, ivl:9, due:today(), last:addDays(today(), -9) }; });
    const D = planDrills('sv'), p = dailyPlan('sv'), plan = reviewPlan('sv', today(), 2); return JSON.stringify({ gens:D.drills.map(x => x.gen || x.type), free:D.free, due:p.due, genN:p.genN, plan:[plan[0].n, plan[0].wait, plan[0].fresh], fresh:p.fresh }); })()`));
};
const talk = loadApp({ voices:true });
test('Zahl der Übungen: offen sechs wie bisher; was sitzt, fällt aus oder kommt jeden dritten Tag; freie Plätze an wartende Sätze', () => {
  // Alles offen: drei der Übung des Tages, drei Formen
  let r = load({ tempus:OPEN, spot_sv:OPEN, trans_sv:OPEN, time_sv:OPEN });
  assert.deepEqual(r.gens.slice(0, 3), ['tempus', 'tempus', 'tempus']); assert.deepEqual(r.gens.slice(3).sort(), [...FORMS].sort()); assert.deepEqual([r.free, r.due, r.genN], [0, 20, 6]);
  // Mit Stimme: eine Form macht dem Diktat Platz
  r = load({ tempus:OPEN, spot_sv:OPEN, trans_sv:OPEN, time_sv:OPEN }, { voice:true });
  assert.equal(r.gens.filter(g => g === 'dict').length, 1); assert.equal(r.gens.length, 6);
  // Keine Übung des Tages nötig, „Umbauen“ und die Uhrzeiten sitzen und waren gestern dran: ein Diktat und „Fehler finden“
  r = load({ spot_sv:OPEN, trans_sv:[20, 0, 1], time_sv:[20, 0, 1] }, { voice:true });
  assert.deepEqual(r.gens, ['spot_sv', 'dict']); assert.deepEqual([r.free, r.due, r.genN], [4, 24, 2]);
  // Alles sitzt und war gestern dran: zwei bleiben, ohne Stimme zwei Formen
  r = load({ spot_sv:[20, 0, 1], trans_sv:[20, 0, 2], time_sv:[20, 0, 1] }, { voice:true }); assert.deepEqual(r.gens, ['trans_sv', 'dict'], 'die am längsten her ist');
  r = load({ spot_sv:[20, 0, 1], trans_sv:[20, 0, 2], time_sv:[20, 0, 1] }); assert.equal(r.gens.length, 2); assert.equal(r.gens[0], 'trans_sv'); assert.equal(r.free, 4);
  // Jeden dritten Tag wieder
  r = load({ spot_sv:OPEN, trans_sv:[20, 0, 3], time_sv:[20, 0, 1] }, { voice:true }); assert.deepEqual(r.gens.slice().sort(), ['dict', 'spot_sv', 'trans_sv']);
  // „Genau hinhören“ (26.12.44) reiht sich ein, nur mit Stimme und ohne dass es mehr werden. Jeden fünften Tag weicht die zweitbeste (formOut)
  const bleibt = run('Math.floor(Date.now() / 86400000) % 5') ? 'trans_sv' : 'spot_sv';
  r = load({ tempus:OPEN, spot_sv:[12, 8, 1], trans_sv:[12, 8, 2], time_sv:[20, 0, 1], pair_sv:[12, 8, 3] }, { voice:true }); assert.deepEqual(r.gens, ['tempus', 'tempus', 'tempus', 'pair_sv', bleibt, 'dict']);
  r = load({ tempus:OPEN, spot_sv:OPEN, trans_sv:OPEN, time_sv:OPEN, pair_sv:[12, 8, 9] }); assert.ok(!r.gens.includes('pair_sv')); assert.equal(r.gens.length, 6);
  // Kontrolle nach vier Wochen
  r = load({ np:[20, 0, 28], spot_sv:[20, 0, 1], trans_sv:[20, 0, 1], time_sv:[20, 0, 1] }, { voice:true }); assert.deepEqual(r.gens, ['np', 'np', 'np', 'dict']);
});
test('Zahl der Übungen: Vorschau und Tagwerk rechnen gleich; Kurz und Lang ebenso; ein neuer Teil hält die Uhrzeiten im Tagwerk', () => {
  for (const size of ['kurz', 'normal', 'lang']) for (const voice of [false, true]) for (const spec of [{ tempus:OPEN, spot_sv:OPEN, trans_sv:OPEN, time_sv:OPEN }, { spot_sv:OPEN, trans_sv:[20, 0, 1] }, { spot_sv:[20, 0, 1], trans_sv:[20, 0, 1], time_sv:[20, 0, 1] }]) {
    const r = load(spec, { size, voice }), full = { kurz:[4, 10], normal:[6, 20], lang:[8, 35] }[size];
    assert.equal(r.gens.length + r.free, full[0], `${size} ${voice} ${r.gens}`); assert.ok(r.gens.length >= 2);
    assert.equal(r.due, Math.min(30, full[1] + r.free)); assert.deepEqual(r.plan, [r.due, 30 - r.due, r.fresh], `${size} ${voice}`);
    if (spec.tempus) assert.equal(r.free, 0, `${size} ${voice}: alles offen`);
  }
  // Datum ohne Antworten: Die Uhrzeiten sitzen, bleiben aber täglich dabei
  assert.equal(run(`(() => { DB = freshDB(); DB.gen = { time_sv:{ recent:Array(20).fill(1), d:addDays(today(), -1) } }; return planDrills('sv').drills.some(x => x.gen === 'time_sv'); })()`), true);
});
test('Der Begriff „Sitzt“ nennt die Zahlen der Regel; Grammatik-Training zählt, wie viele sitzen', () => {
  const [txt, ex] = run(`TERMS.find(t => t.k === 'sitzt').app`), C = run('[GEN_SURE, GEN_WIN, GEN_MIN, GEN_KEEP, GEN_GAP]');
  assert.deepEqual(C, [0.9, 20, 15, 28, 3]); assert.match(txt, /mindestens 90 % der letzten 20 Antworten richtig waren, frühestens nach 15/); assert.match(txt, /alle vier Wochen zur Kontrolle/); assert.match(txt, /jeden dritten Tag/);
  assert.match(ex, /19 von 20 richtig: sitzt\. 12 von 12 richtig: noch offen, es fehlen drei Antworten\./);
  state('es', { conj:[19, 1, 2], det_es:[12, 0, 2] }); const n = run(`genIds('es').length`);
  assert.match(run('viewPickGen()'), new RegExp(`1 von ${n} Übungen <button type="button" class="term" data-a="term" data-k="sitzt">sitzt</button>\\.`));
  state('es', { det_es:[12, 0, 2] }); assert.doesNotMatch(run('viewPickGen()'), /data-k="sitzt"/);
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
