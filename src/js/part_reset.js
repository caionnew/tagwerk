/* ---------- Sprache zurücksetzen und wiederherstellen (Blatt und Aufheben seit 26.12.34) ---------- */
// Alles, was zu einer Sprache gehört, steht hier einmal: langCut nimmt es aus dem Stand heraus und gibt es zurück, langPut setzt es
// wieder ein. Ein neues Speicherfeld je Sprache gehört in eine der Listen, sonst übersteht es das Zurücksetzen oder kommt danach nicht
// wieder (tests/unit/zuruecksetzen.test.js vergleicht den ganzen Stand vorher und nachher). Absichtlich nicht dabei: erledigte Tage und
// die Serie (gelten für beide Sprachen zusammen), Postkarten, eigene Texte, Einstellungen.
const LANG_KEYED = ['own', 'tat', 'vf', 'genus', 'pace', 'first', 'ff', 'ear', 'stair', 'rj', 'tblk', 'tagEnd', 'tagRes', 'clear', 'focus', 'words', 'tell', 'hard']; // DB.x[sprache]
const LANG_DAYS = ['log', 'snap', 'tlog', 'tweek']; // DB.x[datum][sprache]
const LANG_LISTS = ['etap', 'way']; // Listen, Eintrag mit l = Sprache; aufgehoben mit ihrem Platz
function langCut(db, lang){
  const p = { ids:{}, gen:{}, key:{}, day:{}, list:{}, arch:{}, looked:{}, run:null };
  const move = (from, to, test) => Object.keys(from || {}).forEach(k => { if (test(k)) { to[k] = from[k]; delete from[k]; } });
  move(db.st, p.ids, k => k.startsWith(lang + ':'));
  move(db.gen, p.gen, k => !!GENS[k] && GENS[k].lang === lang);
  move(db.used && db.used.looked, p.looked, k => k.startsWith(lang + ':'));
  LANG_KEYED.forEach(f => { if (db[f] && db[f][lang] !== undefined) { p.key[f] = db[f][lang]; delete db[f][lang]; } });
  const days = (obj, to) => Object.keys(obj || {}).forEach(d => { if (obj[d] && obj[d][lang] !== undefined) { to[d] = obj[d][lang]; delete obj[d][lang]; } });
  LANG_DAYS.forEach(f => days(db[f], p.day[f] = {}));
  if (db.logArch) days(db.logArch.m, p.arch);
  LANG_LISTS.forEach(f => { if (Array.isArray(db[f])) { p.list[f] = db[f].map((e, i) => [i, e]).filter(x => x[1].l === lang); db[f] = db[f].filter(e => e.l !== lang); } });
  if (db.run && db.run.lang === lang) { p.run = db.run; db.run = null; }
  db.own = Object.assign({ sv:[], es:[] }, db.own); db.tat = Object.assign({ sv:[], es:[] }, db.tat);
  return p;
}
function langPut(db, lang, p){
  const box = (o, k) => (o[k] && typeof o[k] === 'object' ? o[k] : (o[k] = {}));
  Object.assign(box(db, 'st'), p.ids); Object.assign(box(db, 'gen'), p.gen);
  if (Object.keys(p.looked || {}).length) Object.assign(box(box(db, 'used'), 'looked'), p.looked);
  Object.entries(p.key || {}).forEach(([f, v]) => { box(db, f)[lang] = v; });
  Object.entries(p.day || {}).forEach(([f, o]) => Object.entries(o).forEach(([d, v]) => { box(box(db, f), d)[lang] = v; }));
  if (Object.keys(p.arch || {}).length) Object.entries(p.arch).forEach(([d, v]) => { box(box(box(db, 'logArch'), 'm'), d)[lang] = v; });
  Object.entries(p.list || {}).forEach(([f, L]) => { if (L.length && !Array.isArray(db[f])) db[f] = []; L.forEach(([i, e]) => db[f].splice(Math.min(i, db[f].length), 0, e)); });
  if (p.run && !db.run) db.run = p.run;
}

// Aufgehoben wird unter eigenem Schlüssel: Der Stand selbst wird nach jeder Aufgabe geschrieben, das hier nur beim Zurücksetzen (rund
// 80 KB je Sprache). Je Sprache { s: Stand vom, d: zurückgesetzt am, n: geübte Sätze, part }.
const KEPT_KEY = KEY + '-zurueck', KEPT_DAYS = 7;
function keptRead(){
  try { const o = JSON.parse(localStorage.getItem(KEPT_KEY) || '{}'), t = today(); return Object.fromEntries(['sv', 'es'].filter(l => o[l] && o[l].part && dayDiff(t, o[l].d) < KEPT_DAYS).map(l => [l, o[l]])); }
  catch (e) { return {}; }
}
function keptWrite(o){
  try { if (Object.keys(o).length) localStorage.setItem(KEPT_KEY, JSON.stringify(o)); else localStorage.removeItem(KEPT_KEY); measureStore(); return true; }
  catch (e) { return false; }
}
// Beim Start: Abgelaufenes wegräumen
function keptSweep(){ try { const raw = localStorage.getItem(KEPT_KEY); if (raw && Object.keys(JSON.parse(raw)).length !== Object.keys(keptRead()).length) keptWrite(keptRead()); } catch (e) { keptWrite({}); } }
// Was in einer Sprache steckt, für das Blatt
function langSum(lang){
  const ids = Object.keys(DB.st).filter(k => k.startsWith(lang + ':') && ((DB.st[k].ok || 0) + (DB.st[k].bad || 0) || DB.st[k].reps)), arch = DB.logArch && DB.logArch.m;
  return { n:ids.length, mature:ids.filter(k => (DB.st[k].ivl || 0) >= MATURE).length, days:Object.keys(DB.log).filter(d => dayPracticed(d, lang)).length, more:!!(arch && Object.values(arch).some(m => m[lang])),
    own:DB.own[lang].length + DB.tat[lang].filter(o => !o.auto).length };
}
// keep: aufheben (sonst endgültig, wenn der Speicher voll ist). Wer in den sieben Tagen noch einmal zurücksetzt, verliert nicht den großen
// alten Stand für einen kleinen neuen: Aufgehoben bleibt der mit mehr geübten Sätzen, die Frist beginnt neu.
function resetLang(lang, keep){
  const n = langSum(lang).n, db = JSON.parse(JSON.stringify(DB)), part = langCut(db, lang);
  if (keep) { const K = keptRead(), old = K[lang]; K[lang] = old && old.n > n ? Object.assign(old, { d:today() }) : { s:today(), d:today(), n, part }; if (!keptWrite(K)) return false; }
  langCut(DB, lang); S.end = null; S.run = null; if (S.dailyRun && S.dailyRun.lang === lang) S.dailyRun = null;
  save(); buildBank(); return true;
}
// Wie ein eingespieltes Backup (applyBackup): So laufen auch die Umstellungen eines Updates, das dazwischen kam
function restoreLang(lang){
  const K = keptRead(), k = K[lang]; if (!k) return false;
  const db = JSON.parse(JSON.stringify(DB)), l = S.lang; langCut(db, lang); langPut(db, lang, k.part);
  applyBackup(db); S.lang = l; delete K[lang]; keptWrite(K); return true;
}

// Blatt: P.back ist frei (Blätter übereinander), darum heißt die Richtung P.how: weg oder zurueck
const dayWord = ds => { const d = dateOf(ds); return `${d.getDate()}. ${MONTHS_FULL[d.getMonth()]}`; };
function resetSheetHtml(P){
  const lang = P.lang, L = LANG[lang].deName, O = LANG[lang === 'sv' ? 'es' : 'sv'].deName, x = langSum(lang), gone = P.how === 'zurueck';
  const rows = [[x.n, 'Geübte Sätze'], [x.mature, 'davon gefestigt'], [x.days, `Übungstage${x.more ? ', dazu ältere' : ''}`], [x.own, 'Eigene und gesammelte Sätze']].filter(r => r[0]);
  const table = rows.length ? `<table class="dt rtab"><tbody>${rows.map(([v, l]) => `<tr><th scope="row">${l}</th><td>${fmtN(v)}</td></tr>`).join('')}</tbody></table>` : '';
  const k = keptRead()[lang], lead = gone ? `Dein Stand vom ${dayWord(k ? k.s : today())} kommt zurück. Was du seitdem geübt hast, wird ersetzt:` : rows.length ? 'Das wird gelöscht:' : 'Hier ist noch nichts gespeichert.';
  const after = gone ? '' : P.hard ? `<p class="pop-t rwarn">Der Speicher ist voll, der alte Stand lässt sich nicht aufheben. Danach gibt es kein Zurück.</p>` : `<p class="pop-t">${O} bleibt, wie es ist. Sieben Tage lang lässt sich ${L} in den Einstellungen wiederherstellen.</p>`;
  const last = DB.lastBackup ? (DB.lastBackup === today() ? 'Letztes Backup: heute.' : `Letztes Backup am ${dayWord(DB.lastBackup)}.`) : 'Noch kein Backup gemacht.';
  const backup = gone || !rows.length ? '' : `<button type="button" class="go" data-a="export">Vorher Backup exportieren</button><p class="legend">${last}</p>`;
  return sheetHtml('', gone ? `${L} wiederherstellen` : `${L} zurücksetzen`, `<p class="pop-h">${gone ? `${L} wiederherstellen?` : `${L} zurücksetzen?`}</p><p class="pop-t">${lead}</p>${table}${rows.length ? after : ''}${backup}`,
    rows.length ? `<button type="button" class="primary${gone ? '' : ' rot'}" data-a="resetgo"${P.ready ? '' : ' disabled'}>${gone ? 'Wiederherstellen' : 'Zurücksetzen'}</button>` : '');
}
// Die Taste wird erst nach einer halben Sekunde frei: Der zweite Tipp eines Doppeltipps auf die Zeile landet sonst auf ihr
function openReset(lang, how, hard){
  const P = S.pop = { type:'reset', lang, how, hard:!!hard, ready:false }; renderPopup();
  setTimeout(() => { P.ready = true; if (S.pop === P) { const b = $('#pop [data-a=resetgo]'); if (b) b.disabled = false; } }, 500);
}
const resetNote = lang => { S.notice = { text:`${LANG[lang].deName} ist zurückgesetzt.`, kind:'ok', action:{ label:'Rückgängig', a:'resetback', l:lang } }; };
const backNote = lang => note(`${LANG[lang].deName} ist wieder da: ${plural(langSum(lang).n, 'geübter Satz', 'geübte Sätze')}.`, 'ok');
// Zeilen in den Einstellungen
function resetRowsHtml(){
  const K = keptRead();
  return ['sv', 'es'].map(l => { const k = K[l], left = k && KEPT_DAYS - dayDiff(today(), k.d), L = LANG[l].deName;
    return `${k ? `<button type="button" class="row" data-a="resetback" data-l="${l}"><span class="txt"><span class="rt">${L} wiederherstellen</span><span class="rd">Stand vom ${dayWord(k.s)}, ${plural(k.n, 'geübter Satz', 'geübte Sätze')}. Noch ${plural(left, 'Tag', 'Tage')} möglich.</span></span></button>` : ''}<button type="button" class="row danger" data-a="reset" data-l="${l}"><span class="txt"><span class="rt">${L} zurücksetzen</span><span class="rd">Löscht Fortschritt und gesammelte Sätze dieser Sprache</span></span></button>`; }).join('');
}
