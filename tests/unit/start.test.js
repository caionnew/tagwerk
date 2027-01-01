// Schneller Start (26.12.23): Vor dem ersten Bild entstehen die rund 32.000 Verbformen des Wörterbuchs nicht. Das war schon einmal so
// gedacht; seit 24.106.0 zählte der Tagesstand beim Start den Wortschatz und erzeugte sie doch, ein Viertel der Startzeit, unbemerkt.
// Darum laufen hier die echten Startzeilen aus part_events.js bis zum ersten Bild, mit einem Stand, in dem es etwas zu zählen gibt.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const { loadApp, SRC } = require('../helpers/load.js');
const EV = fs.readFileSync(path.join(SRC, 'js/part_events.js'), 'utf8');
const between = (a, b) => { const i = EV.indexOf(a), j = EV.indexOf(b, i); assert.ok(i > 0 && j > i, `Startzeilen nicht gefunden: ${a}`); return EV.slice(i, j); };

test('Bis zum ersten Bild entstehen keine Verbformen; der Tagesstand kommt danach', () => {
  const app = loadApp();
  app.run(`(() => { const t = today(); BANK.sv.concat(BANK.es).filter((x, i) => i % 5 === 0).forEach((x, i) => { DB.st[x.id] = { s:20, d:5, reps:4, ivl:i % 3 ? 30 : 5, due:addDays(t, i % 9 - 3), last:addDays(t, -6), c:addDays(t, -40) }; });
    for (let k = 1; k < 30; k++) DB.log[addDays(t, -k)] = { sv:{ n:20, ok:15, secs:600 }, es:{ n:10, ok:8, secs:300 } }; })()`);
  const early = between('// Sprache des Tages erst nach dem Aufbau der Satzbank', '// Den Browser bitten') + between('restoreRun();', 'syncThemeColor();');
  assert.match(early, /persistWay\(\)/); assert.match(early, /compactSnaps\(\)/);
  app.run(early);
  assert.match(app.run('viewHome()'), /data-a="daily"/);
  assert.equal(app.run('GLOSS_FORMS === GLOSS'), false, 'Etwas vor dem ersten Bild schlägt ein Wort nach (lookupWord, glossForms)');
  assert.equal(app.run('!!(DB.snap && DB.snap[today()])'), false);
  // Danach, in Häppchen: Verbformen, Fassungen, deutsche Wörter und zuletzt der Tagesstand mit Wortschatz. Nach jedem ist Platz für einen Tipp
  const wait = []; app.run('globalThis').requestIdleCallback = f => wait.push(f); app.run('globalThis').setTimeout = f => wait.push(f);
  app.run('globalThis').performance = { now:() => performance.now(), getEntriesByName:() => [{ startTime:812.4 }] }; app.run('DB.used = { start:Array.from({ length:30 }, () => ["27.1.0", 900]) }');
  app.run(between('function startTook(', 'setTimeout(() => { refill'));
  let n = 0; while (wait.length) { wait.shift()(); n++; }
  assert.deepEqual(JSON.parse(app.run('JSON.stringify([DB.used.start.length, DB.used.start[29][1], DB.used.start[0][1]])')), [30, 812, 900], 'Startzeit dieses Geräts, höchstens 30');
  assert.ok(n > 10, `${n} Häppchen`); assert.ok(app.run('BANK_SPOTS_SV && BANK_SPOTS_ES && DE_WORDS && RA_FORMS'), 'In der Runde bleibt nichts zu bauen');
  assert.ok(app.run('DB.snap[today()].sv.w') > 100); assert.equal(app.run('GLOSS_FORMS === GLOSS'), true);
});
