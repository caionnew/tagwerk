// Gemeinsame Hilfen für die Browser-Tests: App-Adresse, Startprofile, Fehlererfassung, Aufgaben beantworten.
const path = require('path'), fs = require('fs');
const base = require('@playwright/test');
// TAG=2027-02-01 stellt alle Browser-Tests auf diesen Tag, hier und auf der Seite; Uhrzeit wie jetzt. Die Uhr läuft normal weiter. Muss vor
// der App-Hilfe stehen (tests/helpers/load.js), die Date weiterreicht. Tests mit eigener Uhr (page.clock) behalten ihre
const shiftDate = off => { if (globalThis.Date.tag || globalThis.__pwClock) return; const R = Date; globalThis.Date = class Date extends R { constructor(...a){ if (a.length) super(...a); else super(R.now() + off); } static now(){ return R.now() + off; } }; globalThis.Date.tag = true; };
const DAY_OFF = process.env.TAG ? (t => { const [y, m, d] = process.env.TAG.split('-').map(Number), x = new Date(t); x.setFullYear(y, m - 1, d); return x.getTime() - t.getTime(); })(new Date()) : 0;
if (DAY_OFF) shiftDate(DAY_OFF);
const APP = 'http://127.0.0.1:4173/'; // tools/serve.js, gestartet von playwright.config.js
const KEY = 'tagwerk-offline-v1';
// Gleiche Kennung wie in der App: Sprache + djb2-Hash des Zielsatzes
const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); };
function bankItems(lang, n){
  const src = fs.readFileSync(path.join(__dirname, '..', '..', 'src', 'data', 'content.js'), 'utf8');
  const part = lang === 'sv' ? src.slice(0, src.indexOf('es: {')) : src.slice(src.indexOf('es: {'));
  return part.split('\n').map(l => l.split('|').map(x => x.trim())).filter(p => p.length >= 5 && !p[0].startsWith('/*')).map(p => ({ id:`${lang}:${hash(p[1])}`, target:p[1] })).slice(0, n);
}
// Datum als JJJJ-MM-TT nach Ortszeit wie today() in der App, k Tage vor from (Vorgabe: jetzt)
const dayStr = (k = 0, from = new Date()) => { const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() - k); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const bankIds = (lang, n) => bankItems(lang, n).map(x => x.id);
const freshDB = lang => ({ v:3, settings:{ size:'normal', lang, refill:false }, st:{}, own:{ sv:[], es:[] }, tat:{ sv:[], es:[] }, log:{}, done:{}, gen:{}, run:null, used:{ intro:true, lookup:true } });
// Sechs Wochen Nutzung: Übungstage, Lernzeit, Fehlerquellen, Uhrzeiten, 90 geübte Sätze; mit fester Uhr deren Tag mitgeben (`t`),
// sonst passt der Stand nur an dem Tag, an dem der Test geschrieben wurde
function richDB(lang, t = new Date()){
  const ds = k => dayStr(k, t);
  const db = freshDB(lang); db.tlog = {};
  for (let k = 40; k >= 1; k--) {
    if (k % 6 === 0) continue;
    db.done[ds(k)] = true; db.log[ds(k)] = { [lang]:{ n:14, secs:420 + (k % 5) * 60, fresh:k % 3 ? 2 : 0, mat:k % 4 ? 0 : 1 } };
    db.tlog[ds(k)] = { h:{ [k % 3 ? 7 : 21]:10 }, [lang]:{ 'p:inversion':[3, k % 2], 'p:bisats':[3, k % 3 ? 1 : 0], 'p:species':[2, k % 2], 'p:tempus':[2, 0], 't:free':[4, k % 2], 'w:verb':[4, k % 2], 'w:prep':[3, k % 3 ? 0 : 1], 'w:art':[3, 0], 'w:form':[2, k % 2], 'y:verb|tempus':[2, k % 2], 'y:prep|tid':[3, k % 3 ? 0 : 1], 'y:form|species':[2, k % 2], 't:tiles':[4, 0], 't:gap':[3, k % 4 ? 0 : 1], 'x:free|tempus':[2, k % 2], 'x:free|bisats':[2, 0], 'x:tiles|inversion':[4, 0], 'x:gap|species':[3, k % 4 ? 0 : 1], 'f:free|word':k % 4 === 1 ? 1 : 0, 'f:free|order':k % 4 === 3 ? 1 : 0, 'f:gap|word':k % 4 ? 0 : 1, 'e:order':k % 2, 'e:word':k % 3 ? 0 : 1, 'e:spell':k % 7 ? 0 : 1 } };
  }
  bankIds(lang, 90).forEach((id, i) => { db.st[id] = { s:10 + i, d:4, ivl:i % 3 === 0 ? 30 : 6, last:ds(2), due:ds(-3), reps:3, ok:3, bad:0, alts:[] }; });
  return db;
}
// Verlauf (24.106.0): Tagesstände zu richDB, Wörter in gefestigten Sätzen die letzten 8 Tage, Behaltensdauer die letzten 20
function verlaufDB(lang){
  const db = richDB(lang), t = new Date();
  const ds = k => dayStr(k, t);
  db.snap = {};
  for (let k = 40; k >= 1; k--) {
    if (!db.log[ds(k)]) continue;
    const f = (40 - k) / 40;
    db.log[ds(k)][lang].mc = Math.round(30 * f);
    db.snap[ds(k)] = { [lang]:{ n:20 + Math.round(60 * f), m:Math.round(30 * f), k:15 + Math.round(55 * f), w:80 + Math.round(300 * f) } };
    if (k <= 8) db.snap[ds(k)][lang].wf = 60 + Math.round(40 * f);
    if (k <= 20) db.snap[ds(k)][lang].sp = [2 + Math.round(4 * f), 6 + Math.round(10 * f), 14 + Math.round(16 * f)];
  }
  return db;
}
// Zehn Wochen Protokoll: dieselben Muster wie richDB, nur weiter zurück, damit die Veränderungspfeile erscheinen (ab acht Wochen);
// die Adjektivendungen mit zwei von drei falsch, also klar über dem Schnitt (rot hinterlegt)
function longDB(lang){
  const db = richDB(lang), t = new Date();
  const ds = k => dayStr(k, t);
  for (let k = 70; k > 40; k--) db.tlog[ds(k)] = { [lang]:{ 'p:inversion':[3, k % 3 ? 1 : 2], 'p:bisats':[3, k % 3 ? 1 : 0], 'p:species':[2, k % 2], 'p:tempus':[2, 0], 't:free':[4, k % 2], 't:tiles':[4, 0], 't:gap':[3, k % 4 ? 0 : 1] } };
  Object.values(db.tlog).forEach(d => { d[lang]['p:species'] = [3, 2]; });
  // Schwedisch: acht weitere Themen mit fester Zufallsfolge, einige besser, einige schlechter (Quote vor → nach dem Wechsel vor 5 Wochen)
  if (lang === 'sv') {
    let a = 7; const rnd = () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; };
    const T = { tid:[0.15, 0.3], prep:[0.32, 0.12], partikel:[0.12, 0.12], modal:[0.2, 0.2], framtid:[0.28, 0.08], sin:[0.1, 0.1], plural:[0.18, 0.26], passiv:[0.2, 0.2] };
    for (let k = 70; k >= 1; k--) { const d = db.tlog[ds(k)]; if (!d) continue;
      Object.entries(T).forEach(([id, [r0, r1]]) => { const n = 1 + (rnd() < 0.4 ? 1 : 0), r = k > 35 ? r0 : r1; let bad = 0; for (let j = 0; j < n; j++) if (rnd() < r) bad++; d[lang]['p:' + id] = [n, bad]; }); }
  }
  return db;
}
// Zweieinhalb Jahre Nutzung (24.140.0, Verlauf im Themenblatt über Jahre): richDB, davor Tage bis 120 zurück im Fehlerprotokoll und
// Wochensummen bis 130 Wochen zurück. Inversion wird langsam besser (45 → 20 %), Nebensätze bleiben bei 30 %, Tempus bei 5 %.
function yearsDB(lang){
  const db = richDB(lang), t = new Date();
  const ds = k => dayStr(k, t);
  const rate = (id, k) => ({ inversion:0.2 + 0.25 * Math.min(1, k / 900), bisats:0.3, tempus:0.05, species:0.35 })[id];
  for (let k = 119; k > 40; k--) { if (k % 5 === 0) continue; const L = {}; ['inversion', 'bisats', 'tempus', 'species'].forEach((id, j) => { const n = 2 + (j % 2); L['p:' + id] = [n, Math.round(n * rate(id, k) + ((k + j) % 3 === 0 ? 0.4 : -0.2))]; }); db.tlog[ds(k)] = { [lang]:L }; }
  db.tweek = {};
  for (let w = 130; w >= 18; w--) {
    const d = new Date(t.getFullYear(), t.getMonth(), t.getDate() - 7 * w), mon = new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7));
    const key = dayStr(0, mon), L = {};
    ['inversion', 'bisats', 'tempus', 'species'].forEach((id, j) => { const n = 8 + 4 * (j % 2) + (w % 4); L['p:' + id] = [n, Math.round(n * rate(id, 7 * w) + ((w + j) % 3 - 1) * 0.6)]; });
    db.tweek[key] = { [lang]:L };
  }
  return db;
}
// Heute mit einem Thema klar über Schnitt auf Platz 4 (24.139.0): Inversion mit vielen Aufgaben (gut 40 % falsch, klar darüber),
// darüber Modalverben und Pluralformen aus nur vier Aufgaben der letzten Tage, Pluralformen noch nicht klar. Nur Schwedisch.
function klar4DB(){
  const db = longDB('sv'), days = Object.keys(db.tlog).sort();
  days.forEach((d, k) => { const L = db.tlog[d].sv; L['p:inversion'] = [3, k % 7 < 2 ? 2 : 1]; delete L['p:modal']; delete L['p:plural']; });
  days.slice(-4).forEach((d, k) => { db.tlog[d].sv['p:modal'] = [1, 1]; db.tlog[d].sv['p:plural'] = [1, k % 2]; });
  return db;
}
// Sätze eines Themas aus der Satzbank (Deutsch, Ziel, Lücke), fürs gezielte Beantworten in Sichtprüfung und Tests
function topicItems(lang, trap){
  const src = fs.readFileSync(path.join(__dirname, '..', '..', 'src', 'data', 'content.js'), 'utf8');
  const part = lang === 'sv' ? src.slice(0, src.indexOf('es: {')) : src.slice(src.indexOf('es: {'));
  const i = part.indexOf(`\n${trap}: \``), body = part.slice(i + trap.length + 4, part.indexOf('`', i + trap.length + 4));
  return body.split('\n').map(l => l.split('|').map(x => x.trim())).filter(p => p.length >= 5).map(p => ({ id:`${lang}:${hash(p[1])}`, de:p[0], target:p[1], gap:p[2].split('/')[0].trim() }));
}
// Wechsel bei „klar über Schnitt“ am Tagwerk-Ende (24.78): Gestern war out klar über deinem Schnitt, inn knapp darunter. Fällig sind
// je fünf Sätze aus beiden, frei zu übersetzen (zwei Tage überfällig, damit die Grenze je Thema nicht greift). Wer out richtig und
// inn falsch beantwortet, sieht out herausfallen und inn dazukommen; das Tagwerk ist kurz, damit wenig anderes dazwischenkommt.
function klarDB(lang, out, inn){
  const db = richDB(lang), t = new Date();
  const ds = k => dayStr(k, t);
  // Vorher: out 67 % über dem Schnitt (bleibt durch die Hysterese), inn 78 %. Allein die fünf eigenen Antworten bringen sie auf
  // 46 und 98 % (gerechnet mit dem Modell). Was das Tagwerk sonst bringt, verschiebt den Schnitt mit; darum prüfen die Browser-Tests
  // mit klarRunDB, wo das Tagwerk nur aus diesen zehn Sätzen besteht.
  Object.keys(db.tlog).forEach((d, k) => { db.tlog[d][lang]['p:' + out] = [3, k % 8 ? 1 : 0]; db.tlog[d][lang]['p:' + inn] = [2, k % 3 ? 1 : 0]; });
  db.settings.size = 'kurz';
  db.st = {};
  [out, inn].forEach(trap => topicItems(lang, trap).slice(0, 5).forEach((it, i) => { db.st[it.id] = { s:4 + i, d:5, ivl:4, last:ds(6), due:ds(2), reps:3, ok:3, bad:0, alts:[] }; }));
  db.clear = { [lang]:{ day:ds(1), prev:[out], cur:[out] } };
  return db;
}
// Dasselbe als offenes Tagwerk aus genau diesen zehn Sätzen, abwechselnd (wie nach einer Pause): unabhängig davon, welche neuen
// Sätze und erzeugten Aufgaben ein Tagwerk sonst brächte. Fortgesetzt fehlt der Stand beim Start, verglichen wird mit gestern.
function klarRunDB(lang, out, inn){
  const db = klarDB(lang, out, inn), t = new Date(), today = dayStr(0, t);
  const a = topicItems(lang, out).slice(0, 5), b = topicItems(lang, inn).slice(0, 5);
  db.run = { date:today, lang, queue:a.flatMap((x, i) => [{ type:'free', id:x.id }, { type:'free', id:b[i].id }]), idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 };
  return db;
}
// Beantwortet die Aufgaben einer Runde: Sätze aus right frei übersetzt richtig, alles andere falsch
async function answerOnly(page, right){
  for (let k = 0; k < 80 && await page.$('.runbar'); k++) {
    const de = await page.$('.ex .de') ? (await page.textContent('.ex .de')).trim() : '', it = right.find(x => x.de === de);
    if (it && await page.$('textarea#answer, input#answer')) { await page.fill('#answer', it.target); await page.click('[data-a=check]'); } else await answerWrong(page);
    await page.click('[data-a=next]');
  }
}
// Profil vor dem ersten Laden setzen (nur einmal pro Seite, damit Neuladen den Stand behält)
async function seed(page, db){
  // Ein Firefox über FIREFOX_PATH ruft das auch auf der leeren Seite davor auf, dort gibt es keinen Speicher
  await page.addInitScript(([k, v]) => { if (!location.protocol.startsWith('http')) return; if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem(k, v); } }, [KEY, JSON.stringify(db)]);
}
// Beantwortet die aktuelle Aufgabe absichtlich falsch oder unvollständig, egal welcher Typ
async function answerWrong(page){
  if (await page.$('.tiles-pool')) { while (await page.$('.tiles-pool .tile:not(.ghost)')) await page.click('.tiles-pool .tile:not(.ghost)'); await page.click('[data-a=check]'); }
  else if (await page.$('#answer')) { await page.fill('#answer', 'zzz qqq'); await page.click('[data-a=check]'); if (await page.$('#fb .hesit')) await page.click('[data-a=check]'); }
  else if (await page.$('[data-a=spotpick]')) await page.click('[data-a=giveup]');
  else if (await page.$('[data-a=genuspick]')) await page.click('[data-a=genuspick] >> nth=0');
  else if (await page.$('[data-a=giveup]')) await page.click('[data-a=giveup]');
}
const stored = page => page.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY);
// Sprachausgabe zum Testen: meldet Beginn, Wortgrenzen (alle 260 ms) und Ende wie eine echte Stimme, ohne Ton.
// Als Init-Skript einsetzen: page.addInitScript(fakeVoice)
function fakeVoice(){
  const voices = [{ lang:'sv-SE', name:'Test sv', default:true }, { lang:'es-ES', name:'Test es' }];
  window.SpeechSynthesisUtterance = class { constructor(t){ this.text = t; } };
  // speaking wie im Browser: wahr, solange ein Satz läuft (die App sieht danach, ob eine Vorlese-Taste noch leuchten soll)
  const ss = { cur:null, timers:[], get speaking(){ return !!this.cur; }, pending:false, getVoices:() => voices, addEventListener(){}, removeEventListener(){},
    cancel(){ this.timers.forEach(clearTimeout); this.timers = []; const u = this.cur; this.cur = null; if (u && u.onend) u.onend({}); },
    speak(u){
      this.cancel(); this.cur = u;
      const T = (f, ms) => this.timers.push(setTimeout(f, ms)), words = u.text.split(/\s+/);
      let pos = 0;
      T(() => u.onstart && u.onstart({}), 60);
      words.forEach((w, i) => { const ci = pos; pos += w.length + 1; T(() => u.onboundary && u.onboundary({ name:'word', charIndex:ci }), 80 + i * 260); });
      T(() => { this.cur = null; if (u.onend) u.onend({}); }, 80 + words.length * 260);
    } };
  Object.defineProperty(window, 'speechSynthesis', { value:ss, configurable:true });
}
// Sprachähnliches Testsignal als WAV (16 kHz, mono): Abschnitte ['s', Sekunden] Stille oder ['v', Sekunden] Stimme
function speechWav(file, parts, gain = 0.4){
  const sr = 16000, s = [];
  let ph = 0, seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 * 2 - 1; };
  for (const [kind, dur] of parts) for (let i = 0; i < dur * sr; i++) {
    const t = i / sr; let v = 0.002 * rnd();
    if (kind === 'v') { ph += 2 * Math.PI * (140 + 30 * Math.sin(t * 3)) / sr; v = (0.55 + 0.45 * Math.sin(2 * Math.PI * 4.5 * t)) * (0.45 * Math.sin(ph) + 0.25 * Math.sin(3 * ph) + 0.08 * rnd()); }
    s.push(Math.max(-1, Math.min(1, v * gain)));
  }
  const b = Buffer.alloc(44 + s.length * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + s.length * 2, 4); b.write('WAVE', 8); b.write('fmt ', 12); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(sr, 24); b.writeUInt32LE(sr * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(s.length * 2, 40);
  s.forEach((v, i) => b.writeInt16LE(Math.round(v * 32767), 44 + i * 2));
  fs.writeFileSync(file, b);
  return file;
}
// Chromium mit vorgetäuschtem Mikrofon, das die WAV-Datei einmal abspielt
const fakeMicArgs = wav => ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${wav}%noloop`];
// Jeder Test schlägt fehl, wenn die Seite einen JavaScript-Fehler wirft. Bilder der Postkarten kommen in Chromium nie aus dem Netz
// (auch nicht über den Service Worker): ohne Antwort wie offline. In Firefox nicht: Dort sieht route() die Anfragen des Service
// Workers nicht, und eine Route im Kontext leitet das Neuladen am Service Worker vorbei (Offline-Start schlug so fehl, CI am 29.11.).
// Tests mit Bild setzen eine eigene Route und schalten den Service Worker ab (postkarten.spec.js).
const test = base.test.extend({
  context:async ({ context }, use) => { if (DAY_OFF) await context.addInitScript(shiftDate, DAY_OFF); await use(context); },
  // Auch für Tests, die sich selbst ein zweites Gerät öffnen
  browser:[async ({ browser }, use) => { if (DAY_OFF) { const make = browser.newContext; browser.newContext = async (...a) => { const c = await make.apply(browser, a); await c.addInitScript(shiftDate, DAY_OFF); return c; }; } await use(browser); }, { scope:'worker' }],
  page:async ({ page, browserName }, use) => {
    if (browserName === 'chromium') await page.context().route('https://upload.wikimedia.org/**', r => r.abort());
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await use(page);
    base.expect(errors, 'JavaScript-Fehler auf der Seite').toEqual([]);
  }
});
// Behalten (24.141.0): 12 Wochen Wiederholungen, an den letzten 10 Tagen mit Übungsform und Erwartung; frei übersetzt seltener gewusst
function behaltenDB(lang){
  const db = richDB(lang), t = new Date();
  const ds = k => dayStr(k, t);
  for (let k = 84; k >= 0; k--) {
    const x = Object.assign({ n:20 }, db.log[ds(k)] && db.log[ds(k)][lang]), r = 15 + (k % 4);
    Object.assign(x, { rev:r, revOk:Math.round(r * 0.85) });
    if (k <= 9) { const f = Math.round(r * 0.6), fOk = Math.round(f * 0.65); Object.assign(x, { revF:f, revFOk:fOk, revOk:fOk + (r - f), revFR:f * 920, revR:f * 920 + (r - f) * 880, revM:4, revMOk:4, revMR:3600 }); }
    db.log[ds(k)] = { [lang]:x };
  }
  return db;
}
// Drei Jahre mit beiden Sprachen (Durchsicht der Statistiken am 13.12.): fast täglich, zwei Pausen je Jahr, Satzbank nach gut
// anderthalb Jahren durchgeübt, Behalten steigt von 80 auf 90 %, Lernzeit morgens und abends. Protokoll über alle Tage; die App
// fasst beim Laden nichts zusammen, darum ruft der Aufrufer danach pruneLog() und compactSnaps() (wie nach einem Jahr Nutzung).
function jahreDB(lang){
  let a = 11; const rnd = () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; };
  const t = new Date();
  const ds = k => dayStr(k, t);
  const D = 1095, db = freshDB(lang); db.settings.niveau = 'mittel'; db.tlog = {}; db.tweek = {}; db.snap = {}; db.doneLang = {};
  const B = { sv:bankIds('sv', 9999), es:bankIds('es', 9999) }, cum = { sv:{ n:0, m:0, a:0 }, es:{ n:0, m:0, a:0 } };
  const T = { sv:['inversion', 'bisats', 'tempus', 'species', 'prep', 'tid', 'plural'], es:['serestar', 'porpara', 'subj', 'pret', 'pron', 'cond', 'genus'] };
  for (let k = D; k >= 1; k--) {
    const pause = (k % 365) >= 200 && (k % 365) < 210 || (k % 365) >= 20 && (k % 365) < 24 || rnd() < 0.04;
    if (pause) continue;
    const f = (D - k) / D, d = ds(k), L = {}, done = {};
    ['sv', 'es'].forEach((l, j) => {
      if (rnd() < (j ? 0.12 : 0.06)) return;
      const c = cum[l], fresh = c.n < B[l].length ? Math.min(B[l].length - c.n, 3 + Math.round(rnd() * 3)) : 0, rev = 12 + Math.round(rnd() * 10), ret = 0.8 + 0.1 * f + (rnd() - 0.5) * 0.08;
      c.n += fresh; const mat = c.m < c.n * 0.85 && rnd() < 0.8 ? 1 + Math.round(rnd()) : 0; c.m = Math.min(c.n, c.m + mat); if (c.a < c.m * 0.7 && rnd() < 0.6) c.a++;
      const revOk = Math.round(rev * Math.min(0.97, ret)), revM = Math.round(rev * (0.2 + 0.5 * f));
      L[l] = { n:fresh + rev + 4, a:fresh + rev + 4, ok:Math.round((fresh + rev + 4) * 0.8), secs:420 + Math.round(rnd() * 420), fresh, rev, revOk, revM, revMOk:Math.round(revM * Math.min(0.98, ret + 0.05)), mat, mc:c.m, ac:c.a };
      if (k <= 400) Object.assign(L[l], { revR:Math.round(rev * (880 + 20 * f) - 1500 * rnd()), revF:Math.round(rev * 0.5), revFOk:Math.round(rev * 0.5 * (ret - 0.12)), revFR:Math.round(rev * 0.5 * 900), revMR:revM * 905 });
      done[l] = rnd() < 0.9;
    });
    if (!Object.keys(L).length) continue;
    db.log[d] = L;
    if (Object.values(done).some(Boolean)) { db.done[d] = true; db.doneLang[d] = Object.fromEntries(Object.entries(done).filter(([, v]) => v).map(([l]) => [l, true])); }
    db.snap[d] = Object.fromEntries(Object.keys(L).map(l => { const c = cum[l]; return [l, { n:c.n, m:c.m, a:c.a, k:Math.round(c.n * 0.88), w:Math.round(250 + c.n * 2.1), wf:Math.round(c.m * 1.6), sp:[Math.round(3 + 40 * f), Math.round(9 + 160 * f), Math.round(25 + 420 * f)] }]; }));
    const hr = rnd() < 0.7 ? 7 + Math.round(rnd()) : 20 + Math.round(rnd() * 2), tl = { h:{ [hr]:Object.values(L).reduce((x, y) => x + y.n, 0) } };
    Object.keys(L).forEach(l => { const o = tl[l] = {}; T[l].forEach((id, j) => { const n = 1 + Math.round(rnd() * 2), r = [0.3, 0.25, 0.08, 0.35, 0.2, 0.15, 0.22][j] * (1 - 0.4 * f); o['p:' + id] = [n, rnd() < r * n ? 1 : 0]; });
      o['t:free'] = [6, Math.round(6 * (0.35 - 0.1 * f))]; o['t:gap'] = [8, Math.round(8 * 0.12)]; o['t:tiles'] = [3, rnd() < 0.2 ? 1 : 0]; o['w:verb'] = [5, Math.round(rnd() * 2)]; o['w:prep'] = [3, rnd() < 0.3 ? 1 : 0];
      // Je Übungsart Thema und Fehlerart (seit 24.174.0)
      const m = o['t:free'][1], g = rnd(); o['x:free|' + T[l][0]] = [3, Math.ceil(m / 2)]; o['x:free|' + T[l][1]] = [3, Math.floor(m / 2)];
      o['f:free|word'] = g < 0.6 ? m : 0; o['f:free|order'] = g >= 0.6 && g < 0.85 ? m : 0; o['f:free|gave'] = g >= 0.85 ? m : 0; o['x:gap|' + T[l][2]] = o['t:gap'].slice(); });
    if (k <= 120) db.tlog[d] = tl;
    else { const dt = new Date(t.getFullYear(), t.getMonth(), t.getDate() - k), mon = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() - ((dt.getDay() + 6) % 7)), mk = dayStr(0, mon), W = db.tweek[mk] = db.tweek[mk] || {};
      Object.keys(L).forEach(l => { const o = W[l] = W[l] || {}; Object.keys(tl[l]).filter(x => /^[pt]:/.test(x)).forEach(x => { o[x] = [(o[x] || [0, 0])[0] + tl[l][x][0], (o[x] || [0, 0])[1] + tl[l][x][1]]; }); }); }
  }
  ['sv', 'es'].forEach(l => B[l].slice(0, cum[l].n).forEach((id, i) => { const s = 2 + Math.round(rnd() * rnd() * 600), last = ds(1 + Math.round(rnd() * Math.min(s, 120))); db.st[id] = { s, d:3 + rnd() * 5, ivl:s, last, due:ds(-Math.round(s * 0.5)), reps:4 + Math.round(rnd() * 12), ok:5, bad:1, lapses:rnd() < 0.3 ? 1 : 0, alts:[], matured:i < cum[l].m }; }));
  db.gen = { genus_sv:{ ok:40, bad:9 }, genus_es:{ ok:36, bad:12 } };
  return db;
}
// Berührung (seit 26.12.15): alles Antippbare der Ansicht drücken und zurückgeben, was dabei nichts zeigt. Der Zustand :active wird
// über das Entwicklerprotokoll erzwungen (nur Chromium); verglichen wird die Fläche selbst, ihr ::before und ::after und ihre
// ersten Kinder. Ausgenommen wie in style.css („Berührung“): Gesperrtes, schon Gewähltes, der Grund hinter einem Blatt, die
// Postkarte; dazu Knöpfe direkt in body, die nur die Sichtprüfung einfügt. Ebenso alles in [inert]: Ein geschlossenes Blatt gleitet
// noch 260 ms weg (#popbye) und verschwindet dann, mitten im Drücken (CI-Lauf 250).
const PRESS_TAG = () => {
  const vis = el => { const r = el.getBoundingClientRect(), cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && Number(cs.opacity) > 0.05; };
  const skip = el => el.disabled || el.closest('[inert]') || el.parentElement === document.body || el.matches('.popov, .pf, .pb, [aria-checked="true"], [aria-current], [aria-disabled="true"]');
  document.querySelectorAll('[data-press]').forEach(el => el.removeAttribute('data-press'));
  [...document.querySelectorAll('button, a[href], [data-a], label.row, summary')].filter(el => vis(el) && !skip(el)).forEach((el, i) => el.setAttribute('data-press', i));
};
const PRESS_SNAP = () => {
  const P = ['transform', 'backgroundColor', 'opacity', 'boxShadow', 'color', 'filter', 'borderTopColor'];
  const one = (el, ps) => { const cs = getComputedStyle(el, ps || null); return ps && (cs.content === 'none' || cs.content === 'normal') ? '' : P.map(p => cs[p]).join('|'); };
  return [...document.querySelectorAll('[data-press]')].map(el => ({ look:[one(el), one(el, '::before'), one(el, '::after'), ...[...el.querySelectorAll('*')].slice(0, 14).map(k => one(k))].join('#'),
    kind:el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).sort().join('.') : '') + (el.dataset.a ? `[${el.dataset.a}]` : ''),
    text:(el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30) }));
};
async function pressDead(page){
  await page.evaluate(PRESS_TAG);
  const before = await page.evaluate(PRESS_SNAP), cdp = await page.context().newCDPSession(page);
  await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
  const { root } = await cdp.send('DOM.getDocument', { depth:0 }), { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId:root.nodeId, selector:'[data-press]' });
  for (const nodeId of nodeIds) await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses:['active'] });
  const after = await page.evaluate(PRESS_SNAP);
  for (const nodeId of nodeIds) await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses:[] });
  await cdp.detach();
  return { n:before.length, dead:before.filter((b, i) => b.look === after[i].look) };
}

module.exports = { pressDead, PRESS_TAG, dayStr, verlaufDB, jahreDB, behaltenDB, test, expect:base.expect, APP, seed, freshDB, richDB, longDB, yearsDB, klarDB, klar4DB, klarRunDB, topicItems, answerOnly, answerWrong, stored, bankIds, bankItems, hash, fakeVoice, speechWav, fakeMicArgs };
