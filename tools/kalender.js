#!/usr/bin/env node
// Findet Tests, die an einem anderen Tag scheitern (seit 26.12.26): alle Einheitstests mit gestellter Uhr. Anlass (25.12.): Zwei Tests
// hatten den 24.12. fest eingetragen und wären ab Mitternacht rot gewesen; rote Einheitstests halten die Veröffentlichung auf. Der erste
// Durchlauf fand drei weitere, die im Januar gekippt wären.
// Aufruf: node tools/kalender.js [Datei …] [--am=2027-01-01] (ohne Tag sechs heikle: morgen, Monatsanfang, Neujahr, in 40 Tagen, der Tag der
// nächsten Sommerzeit, in einem halben Jahr; jeder gut eine Minute). Die Browser-Tests laufen mit der echten Uhr und sind nicht dabei.
const path = require('path'), { spawnSync } = require('child_process');
if (process.env.KALENDER_MS) {
  // Als --require in jedem Testprozess: Date läuft um eine feste Spanne versetzt weiter
  const off = Number(process.env.KALENDER_MS), Real = Date;
  globalThis.Date = class extends Real { constructor(...a){ if (a.length) super(...a); else super(Real.now() + off); } static now(){ return Real.now() + off; } };
} else if (require.main === module) {
  const args = process.argv.slice(2), at = args.filter(a => a.startsWith('--am=')).map(a => a.slice(5)), files = args.filter(a => !a.startsWith('--'));
  const now = new Date(), Y = now.getFullYear(), day = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, plus = n => day(new Date(Y, now.getMonth(), now.getDate() + n));
  // Letzter Sonntag im März
  const spring = y => { const d = new Date(y, 2, 31); d.setDate(31 - d.getDay()); return d; }, sp = spring(Y) > now ? spring(Y) : spring(Y + 1);
  const days = at.length ? at : [...new Set([plus(1), day(new Date(Y, now.getMonth() + 1, 1)), `${Y + 1}-01-01`, plus(40), day(sp), plus(182)])].sort();
  let bad = 0;
  for (const d of days) {
    // Kurz nach Mitternacht in Deutschland, da ist in UTC noch der Vortag
    const env = Object.assign({}, process.env, { TZ:'Europe/Berlin', KALENDER_MS:String(new Date(`${d}T00:30:00+01:00`).getTime() - Date.now()), NODE_OPTIONS:`--require ${__filename}` });
    const out = spawnSync(process.execPath, [path.join(__dirname, 'unit.js'), ...files], { env, encoding:'utf8', maxBuffer:1 << 28 }).stdout, fails = out.split('\n').filter(l => /^not ok/.test(l)), n = (out.match(/^# pass (\d+)/m) || [])[1];
    bad += fails.length || (n ? 0 : 1);
    console.log(`${d}: ${n ? `${n} grün` : 'lief nicht'}${fails.length ? `, ${fails.length} rot\n  ${fails.map(f => f.replace(/^not ok \d+ - /, '')).join('\n  ')}` : ''}`);
  }
  process.exit(bad ? 1 : 0);
}
