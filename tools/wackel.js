#!/usr/bin/env node
// Findet Tests, die nur manchmal scheitern: führt die Tests, die würfeln, vielfach mit festen Startwerten aus. Anlass (23.12.): Ein Test
// scheiterte in jedem 29. Lauf und hielt eine Veröffentlichung auf; dahinter steckte ein echter Fehler (transFor gab nach 60 Zügen auf).
// Aufruf: node tools/wackel.js [Datei …] [--s=20] (Sekunden je Datei; ohne Dateien alle Einheitstests, bei 9 s etwa zehn Minuten)
// Ausgabe je Datei: Runden und, was wie oft scheiterte. Scheitert ein Test in jeder Runde, setzt er nur seinen Zustand nicht zurück.
const Module = require('module'), path = require('path'), fs = require('fs'), os = require('os'), { spawn } = require('child_process');
const DIR = path.join(__dirname, '..', 'tests', 'unit'), args = process.argv.slice(2), secs = Number((args.find(a => a.startsWith('--s=')) || '--s=9').slice(4));
async function one(file){
  const tests = [], t = (name, o, fn) => { tests.push([name, fn || o]); }, load = Module._load;
  Object.assign(t, { test:t, before(){}, after(){}, beforeEach(){}, afterEach(){} });
  Module._load = function(r, ...a){ return r === 'node:test' ? t : load.call(this, r, ...a); };
  let calls = 0, st = 1;
  const seed = n => { st = Math.imul(n, 2654435761) | 0; };
  const rnd = () => { calls++; st = (st + 0x6D2B79F5) | 0; let x = Math.imul(st ^ st >>> 15, 1 | st); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
  Math.random = rnd;
  require(file);
  const ctx = { diagnostic(){}, skip(){}, test:(n, f) => f(ctx) }, fails = {};
  const run = async ([name, fn], n) => { calls = 0; seed(n); try { await fn(ctx); return null; } catch (e) { return `${name} (Startwert ${n}): ${String(e.message).replace(/\s+/g, ' ').slice(0, 160)}`; } finally { Math.random = rnd; } };
  const live = []; for (const x of tests) { await run(x, 1); if (calls) live.push(x); }
  const t0 = Date.now(); let rounds = 0;
  while (live.length && Date.now() - t0 < secs * 1000) { rounds++; for (let i = 0; i < live.length; i++) { const e = await run(live[i], rounds * 1000 + i); if (e) { const f = fails[live[i][0]] = fails[live[i][0]] || { n:0, e }; f.n++; } } }
  if (!live.length) return;
  console.log(`${path.basename(file)}: ${live.length} würfeln, ${rounds} Runden${Object.values(fails).map(f => `\n  ${f.n}-mal: ${f.e}`).join('')}`);
}
if (process.env.WACKEL) one(process.env.WACKEL);
else {
  const files = args.filter(a => !a.startsWith('--')).map(f => path.resolve(f)), list = files.length ? files : fs.readdirSync(DIR).filter(f => f.endsWith('.test.js') && !f.startsWith('lint')).map(f => path.join(DIR, f));
  const next = () => { const f = list.shift(); if (f) spawn(process.execPath, [__filename, `--s=${secs}`], { stdio:'inherit', env:Object.assign({}, process.env, { WACKEL:f }) }).on('exit', next); };
  for (let i = 0; i < Math.max(1, os.availableParallelism()); i++) next();
}
