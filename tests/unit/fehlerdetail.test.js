// Übungsart klappt auf (24.174.0), gebaut wie Wortart: worum es geht, letzte 30 Tage, Themen mit den meisten Fehlern und bei
// getippten Antworten die Art der Fehler. Erfasst je Tag als x:Übungsart|Thema [Aufgaben, Fehler] und f:Übungsart|Art (Anzahl).
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const rec = (lang, ex, c, good) => run(`(() => { DB = freshDB(); DB.tlog = {}; recordAnswer('${lang}', ${JSON.stringify(ex)}, ${JSON.stringify(c)}, ${good}); return DB.tlog[today()]['${lang}']; })()`);
const pick = L => Object.fromEntries(Object.entries(L).filter(([k]) => /^[xf]:/.test(k)));

test('Erfassung: Thema je Übungsart wie die Übungsart gewertet, Fehlerart nur beim Tippen, „Weiß ich nicht“ als eigene Art', () => {
  const it = run(`BANK.sv.find(i => i.target === 'Igår träffade jag en gammal vän.')`);
  // Übersetzung mit falscher Zeitform: Thema falsch, Art „word“
  assert.deepEqual(pick(rec('sv', { type:'free', id:it.id }, { input:'Igår har jag träffat en gammal vän' }, false)), { 'x:free|tempus':[1, 1], 'f:free|word':1 });
  // Weiß ich nicht
  assert.deepEqual(pick(rec('sv', { type:'free', id:it.id }, { input:'', gaveUp:true }, false)), { 'x:free|tempus':[1, 1], 'f:free|gave':1 });
  // Richtig: nur das Thema, keine Fehlerart
  assert.deepEqual(pick(rec('sv', { type:'cloze', id:it.id }, { input:it.gap }, true)), { 'x:gap|tempus':[1, 0] });
  // Wortkästchen: Thema ja, Fehlerart nein (gefragt ist die Reihenfolge)
  const b = run(`BANK.sv.find(i => i.trap === 'bisats').id`);
  assert.deepEqual(pick(rec('sv', { type:'tiles', id:b }, { input:'' }, false)), { 'x:tiles|bisats':[1, 1] });
  // Gesammelte Sätze ohne Thema
  run(`DB = freshDB(); DB.own.sv = [{ id:'own:1', de:'Hallo', target:'Hej' }]; buildBank();`);
  const O = pick(run(`(() => { DB.tlog = {}; recordAnswer('sv', { type:'free', id:'own:1' }, { input:'Hej då' }, false); return DB.tlog[today()].sv; })()`));
  assert.deepEqual(Object.keys(O).filter(k => k.startsWith('x:')), []);
  assert.equal(Object.keys(O).filter(k => k.startsWith('f:free|')).length, 1);
  run(`DB = freshDB(); buildBank();`);
});
test('Ältere Tage: x: und f: wandern nicht in die Wochensummen', () => {
  run(`DB = freshDB(); DB.tlog = { [addDays(today(), -130)]: { sv: { 't:free':[4, 1], 'x:free|tempus':[4, 1], 'f:free|word':1 } } }; pruneTlog();`);
  const W = run(`Object.values(DB.tweek)[0].sv`);
  assert.deepEqual(W, { 't:free':[4, 1] });
  run(`DB = freshDB();`);
});

const DAY = `{ 't:free':[40, 12], 't:gap':[60, 6], 't:tiles':[30, 2], 't:genus':[20, 4], 'x:free|tempus':[20, 7], 'x:free|bisats':[15, 4], 'x:free|tid':[5, 0],
  'x:tiles|bisats':[30, 2], 'x:genus|genus':[20, 4], 'f:free|word':6, 'f:free|order':3, 'f:free|gave':2, 'f:free|spell':1 }`;
test('Reiter Übungsart: jede Zeile klappt auf; Beschreibung, 30 Tage, Themen mit Fehlern, Art der Fehler', () => {
  run(`DB = freshDB(); S.lang = 'sv'; S.errTab = 't'; S.etOpen = null; DB.tlog = { [today()]: { sv: ${DAY} } };`);
  let h = run(`errorWaysHtml('sv')`);
  assert.equal((h.match(/data-a="etopen"/g) || []).length, 4);
  assert.doesNotMatch(h, /class="wcdet/);
  run(`S.etOpen = 'free'`);
  h = run(`errorWaysHtml('sv')`);
  assert.match(h, /class="mrow open" data-a="etopen" data-t="free" aria-expanded="true" aria-controls="etd-free"/);
  const d = h.match(/<div class="wcdet" id="etd-free">.*?<\/div>/)[0];
  assert.match(d, /^<div class="wcdet" id="etd-free"><p class="wccap">Den ganzen Satz übersetzen\.<\/p><p class="wct"><span class="wck">Letzte 30 Tage<\/span><span><b>12<\/b> von 40 falsch<\/span><\/p>/);
  // Themen nach Fehlern, ohne Thema ohne Fehler
  assert.deepEqual([...d.matchAll(/data-t="(\w+)">[^<]+<\/button><span>(\d+ von \d+)</g)].map(m => [m[1], m[2]]), [['tempus', '7 von 20'], ['bisats', '4 von 15']]);
  assert.match(d, /<p class="wcsub">Am häufigsten falsch in<\/p>/);
  // Art der Fehler, nach Anzahl
  assert.deepEqual([...d.matchAll(/<span class="wck">([^<]+)<\/span><span>(\d+)<\/span>/g)].map(m => [m[1], m[2]]),
    [['Form oder Funktionswort', '6'], ['Wortstellung', '3'], ['Weiß ich nicht', '2'], ['Tippfehler', '1']]);
  // Wortkästchen: keine Art der Fehler; ein einziges Thema als Verweis ohne zweite Zahl
  run(`S.etOpen = 'tiles'`);
  h = run(`errorWaysHtml('sv')`);
  const t = h.match(/<div class="wcdet[^"]*" id="etd-tiles">.*?<\/div>/)[0];
  assert.doesNotMatch(t, /Art der Fehler/);
  assert.match(t, /Alle Fehler im Thema <button type="button" class="link inl" data-a="topic" data-t="bisats">Wortstellung im Nebensatz<\/button>/);
  // Nur eine Zeile offen; der Reiter Wortart hat seinen eigenen Zustand
  assert.equal((h.match(/aria-expanded="true"/g) || []).length, 1);
  run(`S.errTab = null; S.etOpen = null; DB.tlog = {}`);
});
test('Tage vor 24.174.0 (ohne x: und f:): Beschreibung und die 30 Tage, sonst nichts', () => {
  run(`DB = freshDB(); S.lang = 'sv'; S.errTab = 't'; S.etOpen = 'gap'; DB.tlog = { [today()]: { sv: { 't:free':[40, 12], 't:gap':[60, 6], 't:tiles':[30, 2] } } };`);
  const h = run(`errorWaysHtml('sv')`);
  assert.match(h, /<div class="wcdet" id="etd-gap"><p class="wccap">Ein Wort oder eine Form im Satz ergänzen\.<\/p><p class="wct"><span class="wck">Letzte 30 Tage<\/span><span><b>6<\/b> von 60 falsch<\/span><\/p><\/div>/);
  run(`S.errTab = null; S.etOpen = null; DB.tlog = {}`);
});
test('Jede Übungsart und jede Wortart hat eine Beschreibung', () => {
  assert.deepEqual(Object.keys(run('ERR_TYPES')).filter(k => !run(`ERR_TYPE_DESC['${k}']`)), []);
  for (const lang of ['sv', 'es']) for (const k of Object.keys(run('WC_LABEL'))) assert.match(run(`wcDesc('${lang}', '${k}')`), /^[A-ZÄÖÜ].+\.$/, k);
});
