// Vorarbeit in Häppchen (part_pause.js): dasselbe Ergebnis wie am Stück, auch wenn mittendrin jemand fragt
const test = require('node:test'), assert = require('node:assert/strict'), crypto = require('crypto');
const { loadApp } = require('../helpers/load.js');
const hash = s => crypto.createHash('sha1').update(s).digest('hex');

test('Wörterbuch: am Stück, in Schritten und mit einer Frage mittendrin entsteht dasselbe', () => {
  const app = loadApp(), all = prep => { app.run(`buildGloss(); ${prep}`); return hash(app.run('JSON.stringify([GLOSS, GLOSS_VERBS])')); };
  const whole = all('glossForms()');
  assert.equal(all('{ const r = glossRun(); while (!r.step()); }'), whole);
  // Nach 50 Schritten schlägt jemand ein Wort nach: Der Rest kommt sofort, und die offenen Schritte tun nichts mehr
  app.run('buildGloss(); globalThis.R = glossRun(); for (let i = 0; i < 50; i++) R.step()');
  assert.equal(app.run('GLOSS_FORMS === GLOSS'), false);
  assert.match(app.run('lookupWord("es", "hablaremos").de'), /sprechen \(Futur/);
  assert.equal(app.run('GLOSS_FORMS === GLOSS && R.step()'), true);
  assert.equal(hash(app.run('JSON.stringify([GLOSS, GLOSS_VERBS])')), whole);
});
test('inSteps: fragt die Vorarbeit unterwegs nach sich selbst, läuft sie nicht doppelt; ein Fehler bleibt nicht hängen', () => {
  const app = loadApp();
  assert.deepEqual(app.run('(() => { const log = []; const r = inSteps(function* () { log.push(1); r.all(); yield; log.push(2); }); r.all(); r.all(); return JSON.stringify(log); })()'), '[1,2]');
  assert.equal(app.run('(() => { const r = inSteps(function* () { yield; throw new Error("kaputt"); }); let n = 0; for (let i = 0; i < 4; i++) try { r.all(); } catch (e) { n++; } return n; })()'), 1);
});
test('inRest: kommt auch voran, wenn der Browser keine freie Zeit meldet oder die Uhr steht; ein Fehler hält den Rest nicht für immer auf', () => {
  const app = loadApp(), G = app.run('globalThis'), wait = []; G.requestIdleCallback = f => wait.push(f); let t = 0;
  for (const tick of [0, 50]) {
    G.performance = { now:() => (t += tick) };
    app.run('globalThis.LOG = []; inRest([inSteps(function* () { LOG.push(1); yield; LOG.push(2); }), inSteps(function* () { LOG.push(3); })])');
    let n = 0; while (wait.length && n < 20) { wait.shift()({ didTimeout:false, timeRemaining:() => 0 }); n++; }
    assert.equal(app.run('LOG.join()'), '1,2,3'); assert.ok(tick ? n >= 3 : n === 1, `${n} Pausen`);
  }
  app.run('globalThis.LOG = []; inRest([inSteps(function* () { yield; throw new Error("kaputt"); }), inSteps(function* () { LOG.push("weiter"); })])');
  let errs = 0; for (let k = 0; wait.length && k < 20; k++) try { wait.shift()(); } catch (e) { errs++; }
  assert.deepEqual([errs, app.run('LOG.join()')], [1, 'weiter']);
});
test('Satzbank: die Sätze der App entstehen einmal, eigene kommen bei jedem Aufbau dazu; jeder Satz ist über seine Kennung zu finden', () => {
  const app = loadApp();
  assert.ok(app.run('(() => { const a = BANK.sv[5]; buildBank(); return BANK.sv[5] === a; })()'));
  assert.equal(app.run(`(() => { DB.own.sv = [{ id:'own:1', de:'Hallo', target:'Hej på dig' }]; buildBank(); const x = itemById('own:1'); DB.own.sv = []; buildBank(); return x.target + !!itemById('own:1'); })()`), 'Hej på digfalse');
  assert.ok(app.run('["sv", "es"].every(l => BANK[l].every(i => itemById(i.id).id === i.id && i.lvl >= 1 && i.lvl <= 3))'));
});
