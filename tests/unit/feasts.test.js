// Bewegliche Feste: Ostern nach der Gaußschen Osterformel, davon abgeleitete Termine.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const easter = app.get('easter'), fmt = app.get('fmt');
test('Ostersonntag 2025 bis 2030', () => {
  const want = { 2025:'2025-04-20', 2026:'2026-04-05', 2027:'2027-03-28', 2028:'2028-04-16', 2029:'2029-04-01', 2030:'2030-04-21' };
  for (const [y, d] of Object.entries(want)) assert.equal(fmt(easter(Number(y))), d, y);
});
test('jedes Fest hat in jedem Jahr einen gültigen Termin', () => {
  const EVENTS = app.get('EVENTS');
  for (const lang of ['sv', 'es']) for (const ev of EVENTS[lang]) for (const y of [2026, 2027, 2028]) {
    const dt = ev[1](y); assert.ok(dt instanceof Date && !isNaN(dt) && dt.getFullYear() === y, `${ev[0]} ${y}`);
  }
});
// Bis 26.12.6 hing die Karte am Tag selbst: Bei gerader Länge der Liste erschien die Hälfte nie (Land & Leute mit 20 und 22 Karten,
// sobald es alte Sätze zum Erinnern gab, spanische falsche Freunde immer)
test('Fundstück: jede Karte aus Land & Leute und jeder falsche Freund kommt dran, auch mit alten Sätzen zum Erinnern', () => {
  for (const lang of ['sv', 'es']) {
    const seen = app.run(`(() => { DB = freshDB(); buildBank(); const it = BANK.${lang}[0]; DB.st[it.id] = { ivl:200, last:'2026-01-01', due:'2027-01-01', n:9 };
      const k = new Set(), f = new Set(); let old = 0; for (let i = 0; i < 400; i++) { const x = fundstueck('${lang}', addDays('2027-01-07', i)); if (x.kind === 'kultur') k.add(x.e.id); else if (x.kind === 'friend') f.add(x.ff[0]); else if (x.kind === 'recall') old++; }
      return { k:k.size, f:f.size, old, K:KULTUR.${lang}.length, F:FALSE_FRIENDS.${lang}.length }; })()`);
    assert.equal(seen.k, seen.K, lang); assert.equal(seen.f, seen.F, lang); assert.ok(seen.old > 50, `${lang}: ${seen.old} Erinnerungen`);
  }
});
