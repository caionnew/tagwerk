#!/usr/bin/env node
// Tempo messen (seit 27.1.14): erstes Bild, wie lange die App danach nicht antwortet, und die Wege in einer Runde. Chromium mit vierfach
// gebremstem Prozessor, etwa ein Mittelklasse-Handy; die Zahlen taugen zum Vergleichen zweier Stände auf demselben Rechner, nicht für sich.
// Dreimal rutschte ein Hänger unbemerkt herein (Verbformen vor dem ersten Bild, Raster der Fassungen): Nach Änderungen am Start, an
// Generatoren oder an der Prüfung einmal laufen lassen. Auffällig ist, was über 200 ms am Stück rechnet; --profil nennt dazu die Funktionen.
//   node tools/tempo.js [--vs origin/main] [--jahre] [--backup datei.json] [--profil]
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process'), { chromium } = require('@playwright/test');
const { richDB, jahreDB } = require('../tests/e2e/helpers.js');
const ROOT = path.join(__dirname, '..'), arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; }, has = n => process.argv.includes(n);
const mid = v => v.slice().sort((a, b) => a - b)[v.length >> 1], DROSSEL = 4, SLOW = Number(process.env.SLOW) || 200;
// Funktionen eines Profils nach Gesamtzeit, ohne Browser und Leerlauf
function tops(p){
  const N = new Map(p.nodes.map(n => [n.id, n])), self = {}, tot = {}; p.samples.forEach((s, i) => { self[s] = (self[s] || 0) + p.timeDeltas[i] / 1000; });
  const walk = (id, on) => { const n = N.get(id), f = n.callFrame.functionName; let t = self[id] || 0; const first = f && !on.has(f), next = first ? new Set(on).add(f) : on; for (const k of n.children || []) t += walk(k, next); if (first) tot[f] = (tot[f] || 0) + t; return t; };
  walk(p.nodes[0].id, new Set()); return Object.entries(tot).filter(([f]) => !/^\(|^evaluate$|^click$/.test(f)).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([f, t]) => `${f} ${Math.round(t)}`).join(', ');
}
async function measure(browser, dist, seed){
  const url = 'file://' + path.join(dist, 'index.html'), open = async () => {
    const cx = await browser.newContext({ viewport:{ width:411, height:860 }, deviceScaleFactor:2, colorScheme:'dark' }), page = await cx.newPage(), cdp = await cx.newCDPSession(page);
    await page.addInitScript(s => { if (!localStorage.getItem('tagwerk-offline-v1')) localStorage.setItem('tagwerk-offline-v1', s); window.__lang = []; new PerformanceObserver(l => l.getEntries().forEach(e => window.__lang.push([e.startTime, e.duration]))).observe({ type:'longtask', buffered:true }); }, seed);
    await page.goto(url); await cdp.send('Emulation.setCPUThrottlingRate', { rate:DROSSEL }); return { cx, page, cdp };
  };
  const first = [], block = [];
  for (let i = 0; i < 5; i++) { const { cx, page } = await open(); await page.reload(); await page.waitForTimeout(6000);
    const r = await page.evaluate(() => { const f = performance.getEntriesByName('first-contentful-paint')[0]; return { f:f.startTime, max:Math.max(0, ...window.__lang.filter(x => x[0] > f.startTime).map(x => x[1])) }; }); first.push(r.f); block.push(r.max); await cx.close(); }
  const { cx, page, cdp } = await open(), T = {}; await page.waitForTimeout(4000); await cdp.send('Profiler.enable');
  const act = async (name, sel) => { const el = page.locator(sel).first(); if (!await el.count() || !await el.isVisible()) return false; if (has('--profil')) await cdp.send('Profiler.start');
    const ms = await el.evaluate(e => new Promise(ok => { const t = performance.now(); e.click(); requestAnimationFrame(() => window.scheduler.postTask(() => ok(performance.now() - t), { priority:'user-blocking' })); })); (T[name] = T[name] || []).push(ms);
    if (has('--profil')) { const { profile } = await cdp.send('Profiler.stop'); if (ms > SLOW) console.log(`  ${name} ${Math.round(ms)} ms: ${tops(profile)}`); } await page.waitForTimeout(250); return true; };
  for (const v of ['extra', 'progress', 'home']) await act(`Reiter ${v}`, `#tabs [data-v="${v}"]`);
  await act('Tagwerk starten', '[data-a="daily"]');
  for (let i = 0; i < 20; i++) {
    const input = page.locator('textarea, input[type=text]').first(); if (await input.count() && await input.isVisible() && await input.isEnabled()) await input.fill('jag vet inte vad det är');
    await act('Prüfen', '[data-a="check"]:not([disabled])') || await act('Prüfen', '[data-a="giveup"]') || await act('Auswahl', '[data-a="pick"], .opt'); await act('Weiter', '[data-a="next"]');
  }
  await cx.close(); return { first:mid(first), block:mid(block), T };
}
function buildRef(ref){
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tagwerk-tempo-')); execFileSync('git', ['worktree', 'add', '--detach', '-q', tmp, ref], { cwd:ROOT });
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'tagwerk-tempo-dist-'));
  try { fs.symlinkSync(path.join(ROOT, 'node_modules'), path.join(tmp, 'node_modules')); execFileSync(process.execPath, ['tools/build.js'], { cwd:tmp, stdio:'ignore' }); fs.cpSync(path.join(tmp, 'dist'), out, { recursive:true }); }
  finally { execFileSync('git', ['worktree', 'remove', '--force', tmp], { cwd:ROOT }); }
  return out;
}
(async () => {
  execFileSync(process.execPath, ['tools/build.js'], { cwd:ROOT, stdio:'ignore' });
  const file = arg('--backup'), raw = file ? JSON.parse(fs.readFileSync(file, 'utf8')) : null, seed = JSON.stringify(raw ? raw.db || raw.data || raw : has('--jahre') ? jahreDB('sv') : richDB('sv'));
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath:process.env.CHROMIUM_PATH } : {}), ref = arg('--vs'), old = ref ? buildRef(ref) : null, cols = [];
  if (old) { cols.push([ref, await measure(browser, old, seed)]); fs.rmSync(old, { recursive:true, force:true }); }
  cols.push(['jetzt', await measure(browser, path.join(ROOT, 'dist'), seed)]); await browser.close();
  const rows = [['Erstes Bild', r => r.first], ['Danach am längsten ohne Antwort', r => r.block], ...Object.keys(cols[cols.length - 1][1].T).flatMap(n => { const t = r => r.T[n] || [NaN]; return t(cols[cols.length - 1][1]).length > 2 ? [[`${n}, Median`, r => mid(t(r))], [`${n}, längstes`, r => Math.max(...t(r))]] : [[n, r => t(r)[0]]]; })];
  console.log(`Millisekunden, ${DROSSEL}-fach gebremst, Stand ${Math.round(seed.length / 1024)} KB`.padEnd(54) + cols.map(c => c[0].padStart(12)).join(''));
  rows.forEach(([n, f]) => console.log(n.padEnd(54) + cols.map(c => String(Math.round(f(c[1]))).padStart(12)).join('')));
})();
