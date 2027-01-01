#!/usr/bin/env node
// Sichtprüfung: Bildschirmfotos der Hauptansichten in Handygröße, hell und dunkel, nach sicht/.
// Mit --vs <Git-Stand> zusätzlich derselbe Rundgang mit dem älteren Stand und je Ansicht ein Bild „vorher | jetzt“
// in sicht/vergleich/. Die Ausgabe nennt, welche Bilder sich geändert haben.
//
//   node tools/sicht.js                         alle Ansichten, 390×844, hell und dunkel
//   node tools/sicht.js --beide                 dazu 411×923 (seit 24.169.1 nur auf Wunsch: unterschied sich selten, kostete die Hälfte)
//   node tools/sicht.js --vs origin/main        dazu Vergleich mit origin/main
//   node tools/sicht.js --fassungen 27.1.5,27.1.9 --nur heute   alte Versionen und die jetzige nebeneinander, mit Version beschriftet (fürs Liefern);
//                                               eine Version ohne diese Ansicht fehlt im Bild. Ein Git-Stand geht auch
//   node tools/sicht.js --nur heute,aufgabe     nur diese Ansichten
//   node tools/sicht.js --ganz                  ganze Seite statt nur Bildschirmhöhe
//   node tools/sicht.js --niveau fort           alle Ansichten mit dieser Zielsprache (grund, mittel, fort = Inhalte, Mehr, Alles)
//   node tools/sicht.js --druck                 statt Fotos: jede antippbare Fläche drücken und melden, was dabei nichts zeigt
// Eigenes Chromium: CHROMIUM_PATH=/pfad/zu/chrome. Zufall und Datum sind festgelegt (18.11.2026, 14 Uhr; Postkarten an ihrem
// Tag), damit beide Stände dasselbe zeigen und die Bilder nicht vom heutigen Tag abhängen.
// Zwischenspeicher (seit 24.119.0) in ~/.cache/tagwerk-sicht: je Bild ein Schlüssel aus dem gebauten Stand, der Ansicht (ihre
// Zeile in SCENES), den Hilfen und Testdaten, die sie nennt (seit 24.140.0, depKey), der Fotografie und der Browser-Version.
// Gleicher Schlüssel, gleiches Bild: Der alte Stand wird meist nicht neu fotografiert, und eine neue Ansicht, Hilfe oder ein neues
// Testprofil kostet nur sich selbst. Fotografiert wird je Kern gleichzeitig (höchstens vier, SICHT_PAR=1 für einen nach dem anderen).
const path = require('path'), fs = require('fs'), os = require('os'), crypto = require('crypto'), { execFileSync } = require('child_process');
const { chromium } = require('@playwright/test');
const { dayStr, freshDB, richDB, longDB, yearsDB, jahreDB, klarRunDB, klar4DB, topicItems, answerOnly, answerWrong, fakeVoice, speechWav, fakeMicArgs, hash, pressDead } = require('../tests/e2e/helpers.js');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'sicht');
const arg = name => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : null; };
const VS = arg('--vs'), FASS = (arg('--fassungen') || '').split(',').filter(Boolean), ONLY = arg('--nur'), FULL = process.argv.includes('--ganz'), NIV = arg('--niveau');
const SIZES = process.argv.includes('--beide') ? [[390, 844], [411, 923]] : [[390, 844]], SCHEMES = ['light', 'dark'];

// Fester Tag für Testdaten (in Node) und App (im Browser)
const FIXED_NOW = new Date(2026, 10, 18, 14, 0, 0).getTime();
const fixedDate = (fn, t = FIXED_NOW) => { const R = Date; global.Date = class extends R { constructor(...a){ super(...(a.length ? a : [t])); } static now(){ return t; } }; try { return fn(); } finally { global.Date = R; } };
const pad = n => String(n).padStart(2, '0'), now = new Date(FIXED_NOW);
const TODAY = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
const rich = () => richDB('sv'), long = () => longDB('sv');
// Drei Jahre, dazu je Sprache ein Satz, der nach vielen Fehlversuchen gefestigt wurde; ein Zeitraum im Blatt ohne Umweg geöffnet
const hardDB = () => { const db = jahreDB('sv'), id = l => Object.keys(db.st).filter(k => k.startsWith(l))[40]; db.hard = { sv:{ '2025-05':[id('sv'), 7], '2026-10':[id('sv'), 4] }, es:{ '2025-09':[id('es'), 5] } }; return db; };
const openSpan = k => p => p.evaluate(v => { const b = document.createElement('button'); b.dataset.a = 'span'; b.dataset.k = v; document.body.append(b); b.click(); b.remove(); }, k);
// Acht Wochen Wiederholungen im Tageslog: Behalten je Woche und die geübten Tage links in „Wiederholungen und neue Sätze“
const retDB = () => { const db = rich(); for (let k = 1; k <= 56; k++) { const d = new Date(FIXED_NOW - k * 86400000), ds = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`, r = 16 + (k % 6);
  db.log[ds] = Object.assign({}, db.log[ds]); db.log[ds].sv = Object.assign({}, db.log[ds].sv, { rev:r, revOk:Math.round(r * (k > 28 ? 0.94 : k > 7 ? 0.87 : 0.74)), fresh:k % 4 ? 5 : 2 }); } return db; };
// Behalten mit den Feldern seit 24.141.0 (frei übersetzt, gefestigt, erwartet) an den letzten 12 Tagen; frei übersetzt seltener
// gewusst als erwartet, Lücken wie erwartet
const retNewDB = () => { const db = retDB(); for (let k = 0; k <= 11; k++) { const d = new Date(FIXED_NOW - k * 86400000), ds = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`, x = db.log[ds] && db.log[ds].sv; if (!x || !x.rev) continue;
  const f = Math.round(x.rev * 0.6), fOk = Math.round(f * 0.64), m = Math.round(x.rev * 0.25); Object.assign(x, { revF:f, revFOk:fOk, revOk:fOk + Math.round((x.rev - f) * 0.86), revFR:f * 930, revR:f * 930 + (x.rev - f) * 860, revM:m, revMOk:m - (k % 3 ? 0 : 1), revMR:m * 900 }); } return db; };
// Behalten über 30 Wochen: zum Wischen, die jüngste Woche im Bild
const retLongDB = () => { const db = rich(); for (let k = 1; k <= 210; k++) { const d = new Date(FIXED_NOW - k * 86400000), ds = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`, r = 14 + (k % 7);
  db.log[ds] = Object.assign({}, db.log[ds]); db.log[ds].sv = Object.assign({}, db.log[ds].sv, { n:r + 3, rev:r, revOk:Math.round(r * (0.7 + 0.2 * (1 - k / 210) + (k % 5) * 0.01)) }); } return db; };
// Nach einem Update gilt eine früher falsch gewertete Antwort (24.134.0): ein Satz mit gespeicherter Eingabe, die eine Alternative ist
const fixDB = () => { const db = rich(), it = topicItems('sv', 'bisats').find(x => x.target), last = new Date(FIXED_NOW - 2 * 86400000), ds = `${last.getFullYear()}-${pad(last.getMonth() + 1)}-${pad(last.getDate())}`;
  db.rjv = '0'; db.st[it.id] = { ok:2, bad:1, alts:[], s:0.4, d:7.4, ivl:1, last:ds, due:TODAY, reps:2, lapses:1, h0:{ s:11, d:2.1, last:ds, reps:2, ok:2, bad:0 }, h:[{ d:ds, g:1, t:'f', i:it.target, l:1 }] }; return db; };
const skyDoneDB = lang => { const db = richDB(lang), d = new Date(), ds = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; db.settings.lang = lang; db.done[ds] = true; db.doneLang = { [ds]:{ [lang]:true } }; db.log[ds] = { [lang]:{ n:12, ok:11, secs:500 } }; return db; };
const doneDB = () => { const db = rich(); db.done[TODAY] = true; db.doneLang = { [TODAY]:{ sv:true } }; db.log[TODAY] = { sv:{ n:31, ok:26, secs:742, fresh:5, rev:22, revOk:20, mat:2 } }; return db; };
const endDB = () => { const db = doneDB(), res = [['bisats', 9, 0], ['prep', 6, 2], ['inversion', 5, 1]].flatMap(([t, n, bad]) => topicItems('sv', t).filter(x => x.target).slice(0, n).map((x, i) => Object.assign({ good:i >= bad, id:x.id, trap:t, ty:i % 3 ? 'cloze' : 'free', q:x.de, target:x.target, ivl:i >= bad ? 9 + i : 1, pivl:4 }, i < bad ? { ans:x.target.split(' ').slice(0, -1).join(' ') } : {})));
  db.tagRes = { d:TODAY, sv:[17, 0, 3] }; db.tagEnd = { d:TODAY, sv:{ lang:'sv', ok:17, bad:3, res, secs:742, best:8, miles:[], crossed:{ mature:[], anchored:[] } } }; return db; };
// Vorgetäuschtes Mikrofon (Testsignal mit einer Pause) und eine Test-Stimme, damit Nachsprechen überall gleich aussieht
const LAUNCH = { ...(process.env.CHROMIUM_PATH ? { executablePath:process.env.CHROMIUM_PATH } : {}), args:fakeMicArgs(speechWav(path.join(os.tmpdir(), 'tagwerk-sicht-mikro.wav'), [['s', 0.5], ['v', 0.8], ['s', 0.6], ['v', 0.7], ['s', 5]])) };
const click = sel => p => p.click(sel);
// Erst wenn Schriften und Bilder stehen, sonst wächst die Seite nach dem Scrollen noch (Bild mal ganz unten, mal nicht)
const bottom = async p => {
  await p.evaluate(async () => { if (document.fonts) await document.fonts.ready; await Promise.all([...document.images].filter(i => !i.complete).map(i => new Promise(r => { i.onload = i.onerror = r; }))); });
  await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
};
// Wikipedia-Fundstück ohne Netz: feste Antwort statt echter Abfrage
const WIKI_BODY = 'Allmänna skyddsrum i Stockholm byggdes under det kalla kriget för att skydda befolkningen. De flesta skyddsrummen ligger djupt under jorden och används i dag som garage eller förråd. Kommunen kontrollerar regelbundet att dörrarna fungerar och att ventilationen är intakt. Under en kris ska skyddsrummen kunna öppnas inom fyrtioåtta timmar. Många stockholmare vet inte var det närmaste skyddsrummet finns, trots att skyltarna sitter på husväggarna.';
const mockWiki = p => p.route('https://sv.wikipedia.org/w/api.php**', r => r.fulfill({ headers:{ 'Access-Control-Allow-Origin':'*' }, json:{ query:{ pages:[{ title:'Allmänna skyddsrum i Stockholm', extract:WIKI_BODY, fullurl:'https://sv.wikipedia.org/wiki/Skyddsrum' }] } } }));
// Postkarten: statt der Gemälde von Commons eine schlichte Landschaft (ohne Netz), Datum auf einen Tag mit Karte
const PIC = '<svg xmlns="http://www.w3.org/2000/svg" width="960" height="760" viewBox="0 0 960 760"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d4a6b"/><stop offset=".55" stop-color="#8fa9bf"/><stop offset="1" stop-color="#e8dcc0"/></linearGradient></defs><rect width="960" height="760" fill="url(#s)"/><path d="M0 520 C160 440 300 470 430 430 S700 360 960 420 V760 H0Z" fill="#5c6b4f"/><path d="M0 610 C200 560 420 600 620 560 S860 540 960 570 V760 H0Z" fill="#3e4a36"/><circle cx="720" cy="190" r="46" fill="#f3e6c4" opacity=".85"/></svg>';
const mockPics = p => p.route('https://upload.wikimedia.org/**', r => r.fulfill({ headers:{ 'Access-Control-Allow-Origin':'*', 'Content-Type':'image/svg+xml' }, body:PIC }));
// Ankunftstage über zwei Jahre, Festkarten an ihrem Tag
const POST_IDS = { sv:[['goteborg', '2026-11-04'], ['arvika', '2026-12-10'], ['f-lucia', '2026-12-13'], ['orebro', '2027-01-21'], ['falun', '2027-03-02'], ['mora', '2027-04-11'], ['ostersund', '2027-05-28'], ['umea', '2027-07-15'], ['lulea', '2027-09-03']],
  es:[['barcelona', '2026-11-08'], ['tarragona', '2026-12-02'], ['peniscola', '2026-12-28'], ['f-reyes', '2027-01-06'], ['valencia', '2027-02-14'], ['javea', '2027-03-19'], ['cartagena', '2027-05-04'], ['almeria', '2027-06-20'], ['malaga', '2027-08-11']] };
// Kapitel 2 (seit 24.118.0): beide Geschichten bis zur letzten geschriebenen Karte
const POST_IDS_K2 = { sv:POST_IDS.sv.concat([['kiruna', '2027-10-20'], ['kiruna2', '2027-11-12'], ['abisko', '2027-12-30'], ['jokkmokk', '2028-02-14'], ['jokkmokk2', '2028-03-01'], ['lulea2', '2028-04-20'], ['goteborg2', '2028-07-02'], ['goteborg3', '2028-08-30'], ['goteborg4', '2028-10-11']]),
  es:POST_IDS.es.concat([['malaga2', '2027-09-05'], ['tarifa', '2027-11-30'], ['tarifa2', '2027-12-20'], ['cadiz', '2028-02-04'], ['cadiz2', '2028-03-10'], ['cadiz3', '2028-04-08'], ['huelva', '2028-05-26'], ['mar', '2028-09-14'], ['baiona', '2028-10-06']]) };
const postDBK2 = lang => () => { const db = postDB(lang)(); db.post[lang].got = POST_IDS_K2[lang].map(([id, d]) => Object.assign({ id:`${lang}-${id}`, d }, id.startsWith('f-') ? { at:lang === 'sv' ? 'Arvika' : 'Peñíscola' } : {})); return db; };
const postDB = lang => () => { const db = richDB(lang); db.settings.lang = lang; db.post = { [lang]:{ v:2, n:2, got:POST_IDS[lang].map(([id, d]) => Object.assign({ id:`${lang}-${id}`, d }, id.startsWith('f-') ? { at:lang === 'sv' ? 'Arvika' : 'Peñíscola' } : {})) } }; return db; };
// Feste Tage, an denen der Zufall eine Karte bringt (wie in tests/e2e/postkarten.spec.js): 10.12.2026 Arvika, 13.12.2027 Lucia
// Das Tagwerk des Tages ist bis auf zwei Aufgaben erledigt: Die Karte kommt am Rundenende wie nach einem ganzen Tagwerk, ohne es
// für jedes Bild durchzuspielen (vorher ein Drittel der Laufzeit)
const shortRun = (db, day) => { db.run = { date:day, lang:'sv', queue:[{ type:'gen', gen:'time_sv' }, { type:'gen', gen:'time_sv' }], idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 }; return db; };
const storyDB = () => { const db = rich(); db.post = { sv:{ v:2, n:20, got:[{ id:'sv-goteborg', d:'2026-11-01' }] } }; return shortRun(db, '2026-12-10'); };
const luciaDB = () => { const db = rich(); db.post = { sv:{ v:2, n:3, got:[{ id:'sv-goteborg', d:'2027-10-01' }, { id:'sv-arvika', d:'2027-11-20' }] } }; return shortRun(db, '2027-12-13'); };
// Mit dem Tag der Ankunft als Startzeit (viertes Feld der Ansicht), sonst verwirft die App das offene Tagwerk als von gestern
const postArrive = [mockPics, click('[data-a=daily]'), p => answerAll(p), p => toHead('Post von Elin')(p)];
const postAlbum = [mockPics, click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=post]'), p => p.waitForTimeout(600)];
const answerAll = async p => { for (let k = 0; k < 90 && await p.$('.runbar'); k++) { await answerWrong(p); await p.click('[data-a=next]'); } };
// „Thema üben“: Adjektivendungen (zehn erzeugte Aufgaben)
const speciesOpen = [click('[data-a=tab][data-v=extra]'), click('[data-a=pickTopic]'), click('[data-a=trapgo][data-t=species]')];
// Adjektivendungen richtig beantworten: Die App läuft im Browser abgekapselt, die Lösung steht erst nach dem Prüfen da. Darum die
// Lösungen hier in Node aus demselben Generator, gefunden über den sichtbaren Aufgabentext (Anweisung, deutsche Zeile, Satz ohne Lücke).
let npSol = null;
function npSolutions(){
  if (npSol) return npSol;
  const app = require('../tests/helpers/load.js').loadApp(); npSol = new Map();
  for (let i = 0; i < 20000; i++) {
    const d = app.run('GENS.np.make()'), parts = [d.label, d.deLine || '', ...(d.gap ? d.prompt.split('___') : [d.prompt])].map(x => x.trim()).filter(Boolean);
    npSol.set(parts.join('|'), d.answers[0]);
  }
  return npSol;
}
const npAnswer = async p => {
  const text = (await p.innerText('.ex')).replace(/\s+/g, ' ');
  const hit = [...npSolutions()].filter(([k]) => k.split('|').every(x => text.includes(x))).sort((a, b) => b[0].length - a[0].length)[0];
  return hit ? hit[1] : 'zzz';
};
// „Thema üben“ Adjektivendungen: alles richtig, nur die Aufgabe Nummer bad (ab 0) falsch
const answerOneWrong = bad => async p => {
  for (let k = 0; k < 40 && await p.$('.runbar'); k++) {
    if (k === bad) await answerWrong(p);
    else { await p.fill('#answer', await npAnswer(p)); await p.click('[data-a=check]'); }
    await p.click('[data-a=next]');
  }
};
// Tagwerk mit Wechsel bei „klar über Schnitt“ (klarDB): Nebensätze richtig übersetzt, alles andere falsch. Gestern waren die
// Nebensätze klar über dem Schnitt, Inversion knapp darunter; danach ist es umgekehrt.
// Offenes Tagwerk aus den zehn Sätzen der beiden Themen (wie in summary.spec.js): Ergebnis wie nach einem ganzen Tagwerk, in einem
// Drittel der Zeit (bis 24.169.0 ein ganzes kurzes Tagwerk, 25 s je Bild)
const klarTagwerk = () => klarRunDB('sv', 'bisats', 'inversion');
const answerKlar = p => answerOnly(p, topicItems('sv', 'bisats'));
// Im Themenblatt bis zu einer Zwischenüberschrift scrollen (Anfang des Texts, etwa „Verlauf seit …“)
const popTo = text => p => p.evaluate(t => { const h = [...document.querySelectorAll('.pop .pop-sub')].find(x => x.textContent.startsWith(t)), e = (document.querySelector('.popin') || document.querySelector('.pop')); if (h && e) e.scrollTop += h.getBoundingClientRect().top - e.getBoundingClientRect().top - 12; }, text);
const toHead = text => p => p.evaluate(t => { const h = [...document.querySelectorAll('.sec, .grp')].find(x => x.textContent === t); if (h) h.scrollIntoView({ block:'start' }); }, text);
const toFind = p => p.evaluate(() => document.querySelector('.find').scrollIntoView({ block:'end' }));
// Nomen tauschen: das typische Versehen, nur das Nomen ersetzt und den Rest stehen gelassen
const swapNaive = async p => { const src = await p.textContent('.ex .de'), a = await p.textContent('.ex .de b'), b = await p.textContent('.vocab .swapto'); await p.fill('#answer', src.trim().replace(a.trim(), b.trim())); await p.click('[data-a=check]'); };
const swapOpen = [click('[data-a=tab][data-v=extra]'), click('[data-a=forms]'), click('[data-a=gengo][data-g=det_es]')];
// Ein offenes Tagwerk mit einem bestimmten Satz der Satzbank, gefunden über den Zielsatz: die Fälle aus den Screenshots vom 25.11.
const runDB = (lang, type, target) => () => { const db = richDB(lang), id = `${lang}:${hash(target)}`; db.run = { date:TODAY, lang, queue:[{ type, id }, { type:'cloze', id }], idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 }; return db; };
// Deine Antworten vom 22. und 23.12. (26.12.6) als Tagwerk: verschiedene Fehlerarten, dazu richtige; zweite Versuche mal richtig, mal
// falsch. Am Rundenende stehen so gestrichen und grün in einem Satz, Vergleich, Erklärung und Verweis auf die Regel nebeneinander.
const FEHLER = [['cloze', 'Kan du duka bordet medan jag gör klart såsen?', 'täcka', 'duka'], ['free', 'Alla gör misstag ibland, det är inget att skämmas för.', 'Alla gör misstag ibland det behövs inte skämmas för', 0],
  ['free', 'Alla är här, så nu sätter vi igång med årsmötet.', 'Alla är här alltså börjar vi med årsmötet', 'sätter'], ['free', 'Hennes debattartikel väckte stor uppmärksamhet i hela landet.', 'Sin debattartikel väckte stor uppmärksamhet i hela landet', 0],
  ['cloze', 'Min svärfar gick i pension förra året och seglar nu i skärgården.', 'gick', null], ['free', 'Skulderna var ett ämne som man aldrig pratade om i familjen.', 'Skulderna var ett tema som det aldrig talades om i familjen', 0],
  ['free', 'Det tar tid att lära sig att spela fiol ordentligt.', 'Det tar tid att lära sig spelar fiol rätt', 0], ['free', 'Hon är ledsen eftersom hennes pojkvän inte har ringt henne.', 'Hon är ledsen eftersom hennes pojkvän inte ringde henne', null],
  ['free', 'Kommunen har stängt simhallen, vilket upprör många barnfamiljer.', 'Kommunen stängde simhallen vilket upprör många familjer', 0], ['free', 'Jag har inte sett dig på flera år!', 'Jag har inte sett dig på flera ar', null]];
const fehlerDB = () => { const db = rich(); db.settings.niveau = 'fort'; db.run = { date:TODAY, lang:'sv', queue:FEHLER.map(([type, t]) => ({ type, id:`sv:${hash(t)}` })), idx:0, ok:0, bad:0, res:[], secs:412, combo:0, best:0 }; return db; };
const answerFehler = async p => { for (let k = 0; k < 24 && await p.$('.runbar'); k++) { const [, , a, b] = k < FEHLER.length ? FEHLER[k] : FEHLER.filter(x => x[3] !== null)[k - FEHLER.length]; await p.fill('#answer', String(k < FEHLER.length ? a : b || a)); await p.click('[data-a=check]'); if (await p.$('.hesit')) await p.click('[data-a=check]'); await p.click('[data-a=next]'); } };
// Preis hören im Tagwerk (mit „Ohne Ton“), danach die Lesevariante
const hearDB = () => { const db = richDB('sv'), say = 'Det kostar fyrtiosju kronor.'; db.run = { date:TODAY, lang:'sv', queue:[{ type:'gen', gen:'time_sv', data:{ kind:'time', mode:'hear', say, num:47, answers:['47'], full:say, note:'', label:'Hör zu und schreib den Preis als Zahl', trap:'zahl' } }], idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 }; return db; };
let VAPP = null;
// Genau hinhören (seit 26.12.44): feste Paare als Tagwerk; k = Nummer des Paars, der gehörte Satz ist der erste
const pairDB = (lang, first) => () => { VAPP = VAPP || require('../tests/helpers/load.js').loadApp(); const db = richDB(lang), mk = i => JSON.parse(VAPP.run(`(() => { const p = PAIRS.${lang}[${i}], a = { t:p[1], de:p[2] }, b = { t:p[3], de:p[4] }; return JSON.stringify({ kind:'pair', rep:'${lang}-paar-${i}', say:a.t, full:a.t, deLine:a.de, other:b, options:[b, a], answers:[a.t], label:'Was heißt der Satz?', trap:'laute', note:p[5] || PAIR_KIND.${lang}[p[0]] }); })()`)), i = Number(VAPP.run(`PAIRS.${lang}.findIndex(p => p[1] === ${JSON.stringify(first)})`));
  db.run = { date:TODAY, lang, queue:[i, i + 1].map(k => ({ type:'gen', gen:`pair_${lang}`, data:mk(k) })), idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 }; return db; };
// Nacherzählen (seit 26.12.45): eine Fassung mit gewöhnlichen Abweichungen, einem fehlenden Satz und einem Zusatz
const TELL_DEMO = { sv:'År 1719 hittade gruvarbetare en död man nere i Falu gruva. Han såg ut som om han dog dagen innan. Till slut kom en gammal kvinna och kände igen sin fästman. Han hade gått ner i gruvan för fyrtiotvå år sedan och kom aldrig upp igen. Alla blev tysta. Vattnet hade bevarat kroppen, så han var fortfarande ung, men hon var gammal.',
  es:'En Sodeto, un pueblo de Aragón, unas mujeres vendían lotería de puerta en puerta. En la Navidad de 2011 les tocó el Gordo y casi todos podían pagar sus deudas. Solo un vecino no tenía nada, un griego que se había mudado allí por amor. Nadie se acordó de llamar en su puerta. Cuando oyó los gritos salió a la calle con la cámara, porque era director de cine.' };
// LanguageTool ohne Netz: findet nichts
// Verzeichnis mit zwei Aufnahmen (die Seite liegt unter file://, darum statt einer Route eine eigene Antwort auf fetch)
const mockTon = p => { const app = require('../tests/helpers/load.js').loadApp(), h = app.get('hash'), split = app.get('textSentences');
  const secs = { burken:98.6, vasaforhoret:90.8, offentlighet:73.4 };   // echte Längen, für „ruhig“ und „zügig“
  const texte = Object.fromEntries(app.get('TEXTS').sv.filter(t => secs[t.id]).map(t => { const n = split(t.body).flat().length; return ['sv:' + t.id, { f:t.id + '.ogg', h:h(t.body), t:[...Array(n + 1).keys()].map(i => i * secs[t.id] / n) }]; }));
  return p.evaluate(x => { const real = window.fetch; window.fetch = (u, o) => (String(u).includes('ton/index.json') ? Promise.resolve(new Response(JSON.stringify({ v:1, texte:x }))) : real(u, o)); }, texte); };
const mockTal = p => { const app = require('../tests/helpers/load.js').loadApp(), texte = {};
  for (const l of ['sv', 'es']) for (const d of l === 'es' ? [false, true] : [false]) texte[app.get('talKey')(l, 0, d)] = { f:'x.ogg', h:app.get('hash')(app.get('talText')(l, 0, d)), t:[...Array(21).keys()].map(i => i * 3) };
  return p.evaluate(j => { const real = window.fetch; window.fetch = (u, o) => (String(u).includes('ton/index.json') ? Promise.resolve(new Response(j)) : real(u, o)); }, JSON.stringify({ v:1, texte })); };
// Dialoge: Verzeichnis und ein Tonelement mit eigener Uhr, zehnmal so schnell
const mockDlg = p => { const app = require('../tests/helpers/load.js').loadApp(), texte = {}, secs = { buss:36, stugan:58, cena:33, alquiler:56 };
  for (const l of ['sv', 'es']) for (const d of app.get('DIALOGE')[l]) texte[`${l}:dlg-${d.id}`] = { f:'d.ogg', h:app.get('hash')(d.s.join('\n')), t:[...Array(d.s.length + 1).keys()].map(i => i * secs[d.id] / d.s.length) };
  return p.evaluate(j => { const real = window.fetch; window.fetch = (u, o) => (String(u).includes('ton/index.json') ? Promise.resolve(new Response(j)) : String(u).includes('.ogg') ? Promise.resolve(new Response(new Blob(['x']))) : real(u, o));
    window.Audio = class { constructor(){ this.at = 0; this.from = 0; this.paused = true; this.ended = false; } canPlayType(){ return 'probably'; } get currentTime(){ return this.paused ? this.at : this.at + (performance.now() - this.from) / 100; } set currentTime(v){ this.at = v; this.from = performance.now(); } play(){ this.paused = false; this.from = performance.now(); return Promise.resolve(); } pause(){ if (this.paused) return; this.at = this.currentTime; this.paused = true; setTimeout(() => this.onpause && this.onpause(), 0); } }; }, JSON.stringify({ v:1, texte })); };
const dlgIn = (id, ...more) => [mockDlg, click('[data-a=tab][data-v=extra]'), click('[data-a=dlgs]'), click(`[data-a=dlgopen][data-id=${id}]`), ...more], dlgHear = [click('[data-a=dlgplay]'), p => p.waitForSelector('.tq')], dlgAsk = p => p.waitForSelector('.tq [data-a=dlgre]');
// Der erste Satz steht durch den festen Zufall fest; hingeschrieben, wie er klingt
const typeTal = p => p.fill('#answer', 'Den filmen är värd å se');
const mockLT = p => p.route('https://api.languagetool.org/**', r => r.fulfill({ headers:{ 'Access-Control-Allow-Origin':'*' }, json:{ matches:[] } }));
const answer = text => async p => { await p.fill('#answer', text); await p.click('[data-a=check]'); };
// Verbformen (seit 26.12.12): feste Aufgaben, so wie die App sie baut (immer das erste Subjekt), als Tagwerk; dazu Antworten je Muster
const verbTask = (lang, inf, t, i = 0) => { VAPP = VAPP || require('../tests/helpers/load.js').loadApp(); return JSON.parse(JSON.stringify(VAPP.run(`(() => { const o = Math.random; Math.random = () => 0; try { return vfTask(vfCells('${lang}').find(c => c.inf === '${inf}' && c.t === '${t}' && c.i === ${i})); } finally { Math.random = o; } })()`))); };
const VF_DEMO = { es:{ 'indef:stark':'0101101', 'subj:yo':'11011', 'pres:dipht':'111101111', 'ra:stark':'0010', 'pres:reg':'1111111', 'fut:stamm':'110' }, sv:{ iau:'0110', '2b':'1111', egen:'01001011', hilf:'11' } };
const verbDB = (lang, cells) => () => { const db = richDB(lang); db.settings.niveau = 'fort'; db.settings.autoplay = false; db.vf = VF_DEMO;
  db.run = { date:TODAY, lang, queue:cells.map(c => ({ type:'gen', gen:lang === 'es' ? 'conj' : 'verb_sv', data:verbTask(lang, ...c) })), idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 }; return db; };
// Zahlen (seit 26.12.13): feste Aufgaben zu Satz, Zahl und Richtung, so wie die App sie baut
const numTaskOf = (lang, start, n, mode, year = false) => { VAPP = VAPP || require('../tests/helpers/load.js').loadApp(); return JSON.parse(JSON.stringify(VAPP.run(`(() => { const o = Math.random; Math.random = () => 0.9; try { return numTask('${lang}', NUM_FRAMES.${lang}.findIndex(f => f[0].startsWith(${JSON.stringify(start)})), ${n}, ${year}, '${mode}'); } finally { Math.random = o; } })()`))); };
const numDB = (lang, tasks) => () => { const db = richDB(lang); db.settings.niveau = 'fort'; db.settings.autoplay = false;
  db.run = { date:TODAY, lang, queue:tasks.map(t => ({ type:'gen', gen:`time_${lang}`, data:numTaskOf(lang, ...t) })), idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 }; return db; };
// Ein Tag, an dem nichts fällig ist; all: jeder Satz ist schon eingeführt
const freeDB = all => () => { VAPP = VAPP || require('../tests/helpers/load.js').loadApp(); const db = richDB('sv'), later = dayStr(-9), last = dayStr(20);
  if (all) JSON.parse(VAPP.run('JSON.stringify(BANK.sv.map(i => i.id))')).forEach(id => { db.st[id] = { s:60, d:4, ivl:30, last, due:later, reps:4, ok:4, bad:0, alts:[] }; });
  Object.values(db.st).forEach(s => { s.due = later; }); return db; };
// Datum und Ordnungszahlen (seit 26.12.27): Satzanfang, Angabe, Richtung
const dateDB = (lang, tasks) => () => { VAPP = VAPP || require('../tests/helpers/load.js').loadApp(); const db = richDB(lang); db.settings.niveau = 'fort'; db.settings.autoplay = false;
  const mk = ([start, o, dir]) => JSON.parse(JSON.stringify(VAPP.run(`(() => { const r = Math.random; Math.random = () => 0.9; try { return dateTask('${lang}', DATE_FRAMES.${lang}.findIndex(f => f[0].startsWith(${JSON.stringify(start)})), ${JSON.stringify(o)}, '${dir}'); } finally { Math.random = r; } })()`)));
  db.run = { date:TODAY, lang, queue:tasks.map(t => ({ type:'gen', gen:`time_${lang}`, data:mk(t) })), idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 }; return db; };
const verbSheet = lang => [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click(`[data-a=topic][data-t=${lang === 'es' ? 'konjugation' : 'verbform'}]`), click('.pop [data-a=toptab][data-t=num]')];
// Eine bestimmte Aufgabe „Umbauen“: so lange ziehen, bis Satz und Anfang passen
const transDB = (lang, make, src, start) => () => {
  const db = richDB(lang), data = APPV(`(() => { for (let k = 0; k < 50000; k++) { const d = ${make}(); if (d.src === ${JSON.stringify(src)} && d.start === ${JSON.stringify(start)}) return d; } })()`);
  db.run = { date:TODAY, lang, queue:[{ type:'gen', gen:`trans_${lang}`, data }], idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 }; return db;
};
// Leiter, Ruhen und Vorschlag zum Niveau (24.135.0): Themen und B2-Sätze aus der Satzbank wie in der App
const APPV = (() => { let a = null; return code => { a = a || require('../tests/helpers/load.js').loadApp(); return JSON.parse(JSON.stringify(a.run(code))); }; })();
const leechSt = ids => Object.fromEntries(ids.map((id, k) => [id, { s:2, d:7, ivl:3, last:'2026-11-15', due:TODAY, ok:2, bad:3 + k, lapses:2 + k, reps:2, alts:[] }]));
// Fortgeschritten, Relativsätze eine Sprosse unter B2 (neue Sätze auf B1), zwei hartnäckige B2-Sätze darin
const restDB = () => { const db = rich(); db.settings.niveau = 'fort'; db.stair = { sv:{ relativ:{ o:-1, k:1 } } };
  Object.assign(db.st, leechSt(APPV(`BANK.sv.filter(i => i.trap === 'relativ' && i.lvl === 3 && !i.own && !i.tat).slice(0, 2).map(i => i.id)`))); return db; };
// Behalten 81 % aus 368 Wiederholungen (Schwedisch am 10.12.): sicher unter 90 %, bis 24.134 hieß das „im Plan“
const ret81DB = () => { const db = rich(); for (let k = 1; k <= 23; k++) { const d = new Date(FIXED_NOW - k * 86400000), ds = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  db.log[ds] = Object.assign({}, db.log[ds], { sv:Object.assign({}, (db.log[ds] || {}).sv, { rev:16, revOk:13 }) }); } db.log[TODAY] = { sv:{ n:0 } }; return db; };
// Name, Lernstand, Schritte nach dem Start
const SCENES = [
  ['heute', rich, []],
  ['heute-erledigt', doneDB, []],
  // Leiste nach dem Tagwerk als Taste zum Rundenende (seit 26.12.33)
  ['heute-ergebnis', endDB, []],
  ['ergebnis-wieder', endDB, [click('.tagres')]],
  // Der Hinweis kommt aus der Vorarbeit in der Pause (part_pause.js), also warten, bis er dasteht
  ['heute-nachtraeglich', fixDB, [p => p.locator('.notice').waitFor()]],
  ['heute-ruht', restDB, []],
  // Nichts fällig (seit 26.12.28): neue Sätze und Übungen; ist alles eingeführt, nur Übungen
  ['heute-nichts', freeDB(false), []],
  ['heute-alles', freeDB(true), []],
  ['training-sitzt', () => { const db = richDB('es'), d = dayStr; db.gen = { conj:{ ok:12, bad:8, recent:[0, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1], d:d(2) }, serestar:{ ok:20, bad:0, recent:Array(20).fill(1), d:d(9) }, porpara:{ ok:19, bad:1, recent:[...Array(5).fill(1), 0, ...Array(14).fill(1)], d:d(20) }, prep_es:{ ok:4, bad:1, recent:[1, 0, 1, 1, 1], d:d(5) } }; return db; }, [click('[data-a=tab][data-v=extra]'), click('[data-a=forms]')]],
  ['begriff-sitzt', () => { const db = richDB('es'), d = dayStr; db.gen = { conj:{ ok:12, bad:8, recent:[0, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1], d:d(2) }, serestar:{ ok:20, bad:0, recent:Array(20).fill(1), d:d(9) }, porpara:{ ok:19, bad:1, recent:[...Array(5).fill(1), 0, ...Array(14).fill(1)], d:d(20) }, prep_es:{ ok:4, bad:1, recent:[1, 0, 1, 1, 1], d:d(5) } }; return db; }, [click('[data-a=tab][data-v=extra]'), click('[data-a=forms]'), click('[data-a=term][data-k=sitzt]')]],
  // Alle Übungen sitzen, 30 Sätze fällig: zwei Übungen, dafür mehr Wiederholungen (seit 26.12.29)
  ['heute-sitzt', () => { const db = richDB('sv'); VAPP = VAPP || require('../tests/helpers/load.js').loadApp(); JSON.parse(VAPP.run(`JSON.stringify(Object.keys(GENS).filter(g => GENS[g].lang === 'sv'))`)).forEach(g => { db.gen[g] = { ok:20, bad:0, recent:Array(20).fill(1), d:dayStr(1) }; }); db.tlog[dayStr(1)] = { sv:{ 'p:zeit':[20, 0], 'p:zahl':[20, 0], 'p:datum':[20, 0] } }; Object.values(db.st).forEach((x, k) => { x.due = dayStr(k < 30 ? 0 : -9); }); return db; }, []],
  // Sprache zurücksetzen (seit 26.12.34): Blatt, danach Hinweis und Zeile zum Wiederherstellen
  ['zuruecksetzen', rich, [click('[data-a=settings] >> nth=0'), click('[data-a=reset][data-l=sv]'), p => p.waitForTimeout(800)]],
  ['zurueckgesetzt', rich, [click('[data-a=settings] >> nth=0'), click('[data-a=reset][data-l=sv]'), click('.pop [data-a=resetgo]')]],
  ['wiederherstellen', rich, [click('[data-a=settings] >> nth=0'), click('[data-a=reset][data-l=sv]'), click('.pop [data-a=resetgo]'), p => p.evaluate(() => document.querySelector('[data-a=resetback].row').scrollIntoView({ block:'center' }))]],
  // Mehrere Stimmen je Sprache wie in Edge am Rechner
  ['einstellungen-stimmen', rich, [p => p.evaluate(() => { speechSynthesis.getVoices = () => [{ lang:'swe-SE-f000', name:'Schwedisch (Schweden)' }, { lang:'es-ES', name:'Microsoft Elvira Online (Natural)' }, { lang:'es-MX', name:'Microsoft Dalia Online (Natural)' }]; }), click('[data-a=settings] >> nth=0'), toHead('Stimmen')]],
  ['einstellungen-zielsprache', rich, [click('[data-a=settings] >> nth=0'), toHead('Zielsprache in den Aufgaben')]],
  ['thema-ruht', restDB, [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=relativ]'), click('[data-a=toptab][data-t=num]'), p => p.evaluate(() => { const e = document.querySelector('.popin') || document.querySelector('.pop'); e.scrollTop = e.scrollHeight; })]],
  ['fehler-ruht', restDB, [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=sv]'), toHead('Wie du Fehler machst'), click('[data-a=errtab][data-t=s]'), toHead('Wie du Fehler machst')]],
  ['behalten-darunter', ret81DB, [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=sv]'), toHead('Behalten, letzte 30 Tage')]],
  ['ueben', rich, [click('[data-a=tab][data-v=extra]')]],
  ['fortschritt', rich, [click('[data-a=tab][data-v=progress]')]],
  ['fortschritt-sprache', rich, [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=sv]')]],
  // 24.160.0: Sprachen-Kachel mit dem Zuwachs an gefestigten Sätzen seit dem Tagesstand vor 7 Tagen
  ['sprachen-kachel', () => { const db = rich(), d = new Date(FIXED_NOW - 7 * 86400000), ds = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; db.snap = Object.assign({}, db.snap, { [ds]:{ sv:{ n:70, m:18, k:62 } } }); return db; },
    [click('[data-a=tab][data-v=progress]')]],
  // Fehlerquoten auf Heute nach dem Tagwerk (wie im Screenshot vom 24.11.); im Sprach-Tab die Themenliste mit Pfeilen (zehn Wochen
  // Protokoll), die Karte „Wie du Fehler machst“ und das Themenblatt auf „Deine Zahlen“
  ['heute-fehlerquoten', doneDB, [p => p.evaluate(() => { const h = [...document.querySelectorAll('.grp')].find(x => x.textContent === 'Höchste Fehlerquoten'); if (h) h.scrollIntoView({ block:'start' }); })]],
  // 24.139.0: übrige Themen als Punkte, Achse, Pfeile (zehn Wochen Protokoll), ein klares Thema auf Platz 4, Weg zur Themenliste
  ['heute-fehlerquoten-lang', long, [toHead('Höchste Fehlerquoten')]],
  ['heute-fehlerquoten-klar', klar4DB, [toHead('Höchste Fehlerquoten')]],
  ['heute-alle-fehlerquoten', long, [click('[data-a=toerr]')]],
  ['themenliste', long, [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=sv]'), p => p.evaluate(() => { const h = [...document.querySelectorAll('.grp')].find(x => x.textContent === 'Themen'); if (h) h.scrollIntoView({ block:'start' }); })]],
  ['themenliste-unten', long, [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=sv]'), p => p.evaluate(() => { const h = [...document.querySelectorAll('.grp')].find(x => x.textContent === 'Wie du Fehler machst'); if (h) h.scrollIntoView({ block:'start' }); }), p => p.evaluate(() => window.scrollBy(0, -360))]],
  ['fehler-karte', long, [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=sv]'), p => p.evaluate(() => { const h = [...document.querySelectorAll('.grp')].find(x => x.textContent === 'Wie du Fehler machst'); if (h) h.scrollIntoView({ block:'start' }); })]],
  ['fehler-wortart', long, [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=sv]'), click('[data-a=errtab][data-t=e]'), p => p.evaluate(() => { const b = document.querySelector('[data-a=wcopen][data-t=prep]') || document.querySelector('[data-a=wcopen]'); if (b) b.click(); }), p => p.evaluate(() => { const h = [...document.querySelectorAll('.grp')].find(x => x.textContent === 'Wie du Fehler machst'); if (h) h.scrollIntoView({ block:'start' }); })]],
  // Übungsart klappt auf wie Wortart (seit 24.174.0)
  ['fehler-uebungsart', long, [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=sv]'), click('[data-a=errtab][data-t=t]'), p => p.evaluate(() => { const b = document.querySelector('[data-a=etopen][data-t=free]') || document.querySelector('[data-a=etopen]'); if (b) b.click(); }), p => p.evaluate(() => { const h = [...document.querySelectorAll('.grp')].find(x => x.textContent === 'Wie du Fehler machst'); if (h) h.scrollIntoView({ block:'start' }); })]],
  // Wiederholungen und neue Sätze (seit 24.127.0): letzte und nächste sieben Tage, dazu ein angetippter Tag
  ['wiederholungen', retDB, [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=sv]'), toHead('Wiederholungen und neue Sätze')]],
  ['wiederholungen-tag', retDB, [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=sv]'), click('.fchart .mc >> nth=5'), toHead('Wiederholungen und neue Sätze')]],
  ['wiederholungen-plan', retDB, [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=sv]'), click('.fchart .mc >> nth=9'), toHead('Wiederholungen und neue Sätze')]],
  ['behalten', retDB, [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=sv]'), toHead('Behalten, letzte 30 Tage')]],
  // 24.141.0: mit Übungsform und „erwartet“, eine Woche angetippt, über 30 Wochen zum Wischen
  // 24.144.0: drei Jahre Nutzung, Kalender seit Beginn (24.143.0); 27.1.4: Lernzeit je Monat ohne Wischen, Jahr für Jahr in Zeilen, das
  // Rückblick-Blatt (Jahr, unterer Teil, Monat, erstes Jahr), das Können je Jahr, „Heute“, Kalender und Rundenende am Jahreswechsel
  ['lernzeit-monate', () => jahreDB('sv'), [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=all]'), click('[data-a=minmode][data-v=m]'), toHead('Lernzeit')]],
  ['jahr-fuer-jahr', () => jahreDB('sv'), [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=all]'), toHead('Jahr für Jahr')]],
  ...[['jahr', '2025'], ['jahr-unten', '2025', 1], ['bisher', '2026'], ['monat', '2026-10'], ['erstes', '2023']].map(([n, k, low]) => [`rueckblick-${n}`, () => hardDB(), [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=all]'), openSpan(k), ...(low ? [p => p.evaluate(() => { const e = document.querySelector('.popin'); e.scrollTop = e.scrollHeight; })] : [])]]),
  // 27.1.7: neue Sätze auf Anhieb, erst als Zahl, ab dem dritten Monat als Kurve
  ...[['zwei', 2], ['kurve', 9]].map(([n, k]) => [`anhieb-${n}`, () => { const d = jahreDB('es'); d.first = { es:Object.fromEntries(Array.from({ length:k }, (_, i) => [`2026-${String(12 - k + i).padStart(2, '0')}`, { 'serestar:3':[10 + i, Math.max(2, 6 - (i >> 1))], 'porpara:2':[14, 4], 'pasado:1':[20 - i, 3] }])) }; return d; }, [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=es]'), toHead('Neue Sätze auf Anhieb')]]),
  // 27.1.6: ein Tag des Monats angetippt
  ['rueckblick-tag', () => hardDB(), [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=all]'), openSpan('2026-10'), click('#pop [data-a=spday][data-d="2026-10-15"]')]],
  ['koennen-jahre', () => jahreDB('sv'), [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=sv]'), toHead('Jahr für Jahr')]],
  ['verlauf-seit-beginn', () => jahreDB('sv'), [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=sv]'), click('[data-a=pcrange][data-v="1"]'), toHead('Verlauf')]],
  ['heute-januar', () => jahreDB('sv'), [], '2027-01-01T14:00:00'],
  ['heute-februar', () => jahreDB('sv'), [], '2027-02-01T14:00:00'],
  ['kalender-januar', () => jahreDB('sv'), [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=all]'), toHead('Übungstage')], '2027-01-05T14:00:00'],
  ['ende-januar', () => shortRun(jahreDB('sv'), '2027-01-01'), [click('[data-a=daily]'), p => answerAll(p), p => p.evaluate(() => document.querySelector('.month').scrollIntoView({ block:'start' }))], '2027-01-01T14:00:00'],
  ['kalender-jahre', () => jahreDB('sv'), [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=all]'), toHead('Übungstage')]],
  ['behalten-neu', retNewDB, [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=sv]'), toHead('Behalten, letzte 30 Tage')]],
  ['behalten-woche', retNewDB, [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=sv]'), click('[data-a=rtpick] >> nth=-2'), toHead('Behalten, letzte 30 Tage')]],
  ['behalten-lang', retLongDB, [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=sv]'), toHead('Behalten, letzte 30 Tage')]],
  ['fehlerquoten-schaetzung', rich, [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=sv]'), click('.mkey [data-a=term][data-k=schaetzung]')]],
  ['thema-zahlen', long, [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=sv]'), click('.mrow[data-z] >> nth=0')]],
  ['thema-zahlen-unten', long, [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=sv]'), click('.mrow[data-z] >> nth=0'), p => p.evaluate(() => { const e = document.querySelector('.popin') || document.querySelector('.pop'); e.scrollTop = e.scrollHeight; })]],
  // 24.140.0: Verlauf im Themenblatt über die ganze Zeit, zum Antippen; kurz (sechs Wochen), lang (zehn Wochen) und über Jahre
  ['thema-zahlen-verlauf', long, [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=sv]'), click('.mrow[data-z] >> nth=0'), popTo('Verlauf')]],
  // Antippen ohne Scrollen (page.click rollt das Blatt sonst je nach Laufzeit anders)
  ['thema-zahlen-tippen', long, [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=sv]'), click('.mrow[data-z] >> nth=0'), popTo('Verlauf'), async p => { const b = await p.locator('#tpsvg').boundingBox(); await p.mouse.click(b.x + b.width * 0.35, b.y + b.height * 0.34); }]],
  ['thema-zahlen-kurz', rich, [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=sv]'), click('.mrow[data-z][data-t=inversion]'), popTo('Verlauf')]],
  ['thema-zahlen-jahre', () => yearsDB('sv'), [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=sv]'), click('.mrow[data-z][data-t=inversion]'), popTo('Verlauf')]],
  // Satz-Thema: unten „Stand“ mit der Stufe neuer Sätze nach der Leiter (seit 24.133.0)
  ['thema-zahlen-satz', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=relativ]'), click('[data-a=toptab][data-t=num]'), p => p.evaluate(() => { const e = document.querySelector('.popin') || document.querySelector('.pop'); e.scrollTop = e.scrollHeight; })]],
  // 26.12.2: Thema für neue Sätze erledigt (oberste Sprosse, 9 von 10 richtig) und oben, aber noch nicht erledigt (4 von 5)
  ...[['thema-erledigt', '1101111111'], ['thema-oben', '11011']].map(([v, h]) => [v, () => { const db = rich(); db.stairBase = Object.assign({}, db.stairBase, { sv:1 });
    db.stair = Object.assign({}, db.stair, { sv:Object.assign({}, (db.stair || {}).sv, { relativ:{ o:2, k:0, h } }) }); return db; },
  [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=relativ]'), click('[data-a=toptab][data-t=num]'), p => p.evaluate(() => { const e = document.querySelector('.popin') || document.querySelector('.pop'); e.scrollTop = e.scrollHeight; })]]),
  // 24.142.0: Genus aus deinen Sätzen, nach der Antwort ein eigener Satz mit dem Wort (bis eine Aufgabe einen hat)
  ...['sv', 'es'].map(l => [`genus-satz-${l}`, () => richDB(l), [click('[data-a=tab][data-v=extra]'), click(`[data-a=form][data-g=genus_${l}]`), async p => {
    for (let k = 0; k < 10; k++) { await p.click('.genus-o >> nth=0'); if (await p.$('.genus-ex')) break; await p.click('[data-a=next]'); }
  }]]),
  // 24.165.0: Genus mit anderem Träger (Rahmen mit Lücke, lange Formen kleiner) und Umbauen „Hoy …“ mit Norm und „Andere Norm“
  ...['sv', 'es'].map(l => [`genus-traeger-${l}`, () => richDB(l), [click('[data-a=tab][data-v=extra]'), click(`[data-a=form][data-g=genus_${l}]`), async p => {
    for (let k = 0; k < 20 && !(await p.$(l === 'sv' ? '.genus-o.long' : '.genus-f')); k++) { await p.click('.genus-o >> nth=0'); await p.click('[data-a=next]'); }
  }]]),
  // 26.12.1: Welches Wort passt? Zwei Nomen mit verschiedenem Genus, darunter beide Bedeutungen; einmal mit Rückmeldung
  ...[['es', ''], ['sv', ''], ['es', '-rueck']].map(([l, r]) => [`genus-wort-${l}${r}`, () => richDB(l), [click('[data-a=tab][data-v=extra]'), click(`[data-a=form][data-g=genus_${l}]`), async p => {
    const pickTask = async () => /Welches Wort passt|Qué palabra|Vilket ord/.test((await p.textContent('.kicker')) || '');
    for (let k = 0; k < 30 && !(await pickTask()); k++) { await p.click('.genus-o >> nth=0'); await p.click('[data-a=next]'); }
    if (r) await p.click('.genus-o >> nth=0');
  }]]),
  ['genus-traeger-sv-rueck', () => richDB('sv'), [click('[data-a=tab][data-v=extra]'), click('[data-a=form][data-g=genus_sv]'), async p => {
    for (let k = 0; k < 20 && !(await p.$('.genus-o.long')); k++) { await p.click('.genus-o >> nth=0'); await p.click('[data-a=next]'); }
    await p.click('.genus-o >> nth=1');
  }]],
  // 26.12.7: „har hittat ingen“ und „No dímelo“, je mit Rückmeldung und Regel (die Aufgabe aus dem Generator der App)
  ['umbauen-ingen', transDB('sv', 'svIngen', 'Vi hittade ingen ledig parkeringsplats.', 'Vi har '), [click('[data-a=daily]'), answer('Vi har hittat ingen ledig parkeringsplats.')]],
  ['umbauen-imperativ', transDB('es', 'esOrder', 'Dímelo.', 'No '), [click('[data-a=daily]'), answer('No dímelo.')]],
  ['umbauen-hoy-norm', () => richDB('es'), [click('[data-a=tab][data-v=extra]'), click('[data-a=form][data-g=trans_es]'), async p => {
    // Kommt in den zehn Aufgaben keine mit der Norm, beginnt eine neue Runde (seit 26.12.15; vorher endete die Runde, und das Bild fehlte)
    const go = () => p.evaluate(() => { const b = document.createElement('button'); b.dataset.a = 'form'; b.dataset.g = 'trans_es'; document.body.appendChild(b); b.click(); });
    for (let k = 0; k < 120 && !(await p.$('.hintw.norm')); k++) { if (!(await p.$('#answer'))) { await go(); continue; } await p.click('[data-a=giveup]'); await p.click('[data-a=next]'); }
    // Die Form der anderen Norm: „Ayer“ durch „Hoy“ ersetzt, das Verb abgeschrieben
    const src = await p.textContent('.de'); await p.fill('#answer', src.replace(/^Ayer /, 'Hoy ')); await p.click('[data-a=check]');
  }]],
  // 24.175.0: si-Satz unwirklich mit „si tendría“: Rückmeldung je Anpassung (Hauptsatz stimmt, si-Satz nicht)
  ['umbauen-si', () => richDB('es'), [click('[data-a=tab][data-v=extra]'), click('[data-a=form][data-g=trans_es]'), async p => {
    const go = () => p.evaluate(() => { const b = document.createElement('button'); b.dataset.a = 'form'; b.dataset.g = 'trans_es'; document.body.appendChild(b); b.click(); });
    const fits = async () => (await p.$('#answer')) && /^Si (tengo|puedo|llueve|hace) /.test(await p.textContent('.de')) && (await p.textContent('.vocab')).includes('Unwirklich: Es ist nicht so');
    for (let k = 0; k < 120 && !(await fits()); k++) { if (!(await p.$('#answer'))) { await go(); continue; } await p.click('[data-a=giveup]'); await p.click('[data-a=next]'); }
    const src = await p.textContent('.de'), [si, main] = src.split(', ');
    const cond = { tengo:'tendría', puedo:'podría', llueve:'llovería', hace:'haría' }[si.split(' ')[1]];
    const condMain = main.replace(/^(nos |te )?(\S+)/, (m, pr, v) => (pr || '') + ({ voy:'iría', ayudo:'ayudaría', quedamos:'quedaríamos', vamos:'iríamos' }[v] || v));
    await p.fill('#answer', `${si.replace(/ (tengo|puedo|llueve|hace)\b/, ' ' + cond)}, ${condMain}`); await p.click('[data-a=check]');
  }]],
  // 24.166.0: Zeitstrahl. Eine Runde des Generators über einen eingefügten Knopf (der Generator steht nicht in der Übungsliste),
  // dann so lange weiter, bis das gesuchte Bild kommt; je Bildart eine Ansicht, eine davon mit Rückmeldung
  ...[['sv', 'point'], ['sv', 'span'], ['sv', 'days'], ['sv', 'seasons'], ['es', 'bg'], ['es', 'habit'], ['es', 'today'], ['es', 'bg-rueck']].map(([l, t0]) => [`zeitstrahl-${l}-${t0}`, () => richDB(l), [async p => {
    const go = () => p.evaluate(g => { const b = document.createElement('button'); b.dataset.a = 'form'; b.dataset.g = g; document.body.appendChild(b); b.click(); }, `strahl_${l}`);
    await go();
    const t = t0.replace('-rueck', '');
    for (let k = 0; k < 60 && !(await p.$(`.tl[data-t=${t}]`)); k++) {
      if (!(await p.$('#answer'))) { await go(); continue; }
      await p.fill('#answer', 'x'); await p.click('[data-a=check]'); await p.click('[data-a=next]');
    }
    if (t0 === 'bg-rueck') { await p.fill('#answer', 'leyó'); await p.click('[data-a=check]'); }
    if (t === 'seasons' || t === 'today') { await p.fill('#answer', t === 'today' ? await p.evaluate(() => { const h = document.querySelector('.kicker .hintw:not(.norm)'); return h ? h.textContent.replace(/[()]/g, '') : 'x'; }) : 'i sommar'); await p.click('[data-a=check]'); }
  }]]),
  // 24.167.0: Themenblatt mit der Übersicht „Am Zeitstrahl“
  ['thema-zeitstrahl-sv', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=tid]'), popTo('Am Zeitstrahl')]],
  ['thema-zeitstrahl-es', () => richDB('es'), [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=pasado]'), popTo('Am Zeitstrahl')]],
  // Himmel über Stockholm und Madrid (24.169.0): Zeitpunkte in UTC; Stockholm und Madrid sind eine Stunde voraus
  ['himmel-stockholm-nacht', rich, [], '2026-12-19T20:00:00'],
  ['himmel-stockholm-mittag', rich, [], '2026-12-19T10:45:00'],
  ['himmel-madrid-mittag', () => richDB('es'), [], '2026-12-19T13:00:00'],
  ['himmel-madrid-nacht-glut', () => skyDoneDB('es'), [], '2026-12-19T21:00:00'],
  // Seit 26.12.7: Vollmond an seinem Platz, Mondsichel, mondlose Nacht mit Milchstraße (Orion links), Augustnacht
  ['himmel-madrid-vollmond', () => richDB('es'), [], '2026-12-23T20:00:00'],
  ['himmel-madrid-sichel', () => skyDoneDB('es'), [], '2027-01-12T18:30:00'],
  ['himmel-madrid-milchstrasse', () => skyDoneDB('es'), [], '2026-12-29T20:00:00'],
  ['himmel-madrid-august', () => skyDoneDB('es'), [], '2027-08-03T21:30:00'],
  // Land & Leute zum Moment, Himmelsblatt, zwölf Trauben (seit 26.12.30)
  ['moment-mond', rich, [toFind], '2026-11-20T18:30:00'],
  ['moment-merienda', () => richDB('es'), [toFind], '2026-11-18T17:30:00'],
  ['moment-daemmerung', rich, [toFind], '2027-01-05T14:50:00'],
  ['moment-smultron', rich, [toFind], '2027-06-20T19:00:00'],
  ['blatt-himmel-sv', rich, [click('[data-a=himmel]')], '2026-12-25T18:30:00'],
  ['blatt-himmel-es', () => richDB('es'), [click('[data-a=himmel]')], '2027-06-10T13:00:00'],
  ['silvester', () => richDB('es'), [toFind], '2026-12-31T18:00:00'],
  ['trauben', () => richDB('es'), [click('[data-a=uvas]'), click('.uva >> nth=5'), click('.uva >> nth=1'), click('.uva >> nth=11'), p => p.waitForTimeout(400)], '2026-12-31T18:00:00'],
  ['trauben-fertig', () => richDB('es'), [click('[data-a=uvas]'), async p => { for (let i = 0; i < 12; i++) await p.click(`.uva[data-i="${i}"]`); }], '2026-12-31T18:00:00'],
  ['himmel-see-sommer', rich, [], '2027-07-15T11:00:00'],
  ['himmel-lucia', rich, [], '2026-12-13T16:00:00'],
  ['himmel-valborg', rich, [], '2027-04-30T19:30:00'],
  ['himmel-aufgabe-nacht', rich, [click('[data-a=daily]')], '2026-12-19T20:00:00'],
  ['himmel-ueben-nacht', rich, [click('[data-a=tab][data-v=extra]')], '2026-12-19T20:00:00'],
  ['aufgabe', rich, [click('[data-a=daily]')]],
  ['aufgabe-falsch', rich, [click('[data-a=daily]'), answerWrong]],
  // „Doch gewusst“ gedrückt (seit 24.162.0): Urteil grün, Rückmeldung bleibt, darunter „Meine ist auch richtig“; dazu bei „Fortgeschritten“
  ['aufgabe-gewusst', runDB('es', 'free', 'La reunión se puso tensa cuando salió el tema de los sueldos.'), [click('[data-a=daily]'), answer('La sesión se puso tenso cuando salió el tema de los sueldo'), click('[data-a=knew]')]],
  // Nach „fast richtig“ (seit 26.12.81) dieselbe Taste
  ['aufgabe-fast', runDB('es', 'free', 'La reunión se puso tensa cuando salió el tema de los sueldos.'), [click('[data-a=daily]'), answer('La reunion se puso tensa cuando salió el tema de los sueldos')]],
  ['aufgabe-gewusst-fort', () => { const db = runDB('es', 'free', 'La reunión se puso tensa cuando salió el tema de los sueldos.')(); db.settings.niveau = 'fort'; return db; }, [click('[data-a=daily]'), answer('La sesión se puso tenso cuando salió el tema de los sueldo'), click('[data-a=knew]')]],
  // Bestimmtheit mit Sätzen (seit 26.12.14): Lücke mit Grundform als Hinweis, frei übersetzt mit zwei Fehlern, Themenblatt mit vier Punkten
  ['bestimmt-luecke-falsch', runDB('sv', 'cloze', 'Vårt nyrenoverade kök stod under vatten i två veckor efter vattenläckan.'), [click('[data-a=daily]'), answer('nyrenoverat')]],
  ['bestimmt-frei-falsch', runDB('sv', 'free', 'De två äldsta broarna i staden är avstängda för lastbilar.'), [click('[data-a=daily]'), answer('De två äldsta broar i staden är avstängd för lastbilar')]],
  ['bestimmt-blatt', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=species]')]],
  // Verben mit Präposition mit Sätzen (seit 26.12.17): falsche Präposition in der Lücke, daneben (feste Verbindung aus dem Wörterbuch), Themenblätter
  ['prep-luecke-falsch', runDB('sv', 'cloze', 'Fårbönderna på ön är beroende av bidrag från Bryssel.'), [click('[data-a=daily]'), answer('på')]],
  ['prep-frei-falsch', runDB('es', 'free', 'El padrino brindó por los novios y se olvidó del discurso.'), [click('[data-a=daily]'), answer('El padrino brindó por los novios y se olvidó al discurso')]],
  // 26.12.19: „Auch richtig“. Drei Fassungen nach einem Fehler, eine davon offen; eine Zeile nach „Richtig“; ein langer Satz
  ['fassungen', runDB('sv', 'free', 'Före jul är det alltid fullt upp här.'), [click('[data-a=daily]'), answer('Inför jul är alltid mycket folk här')]],
  ['fassungen-offen', runDB('sv', 'free', 'Före jul är det alltid fullt upp här.'), [click('[data-a=daily]'), answer('Inför jul är alltid mycket folk här'), click('.al-r >> nth=1')]],
  ['fassungen-richtig', runDB('sv', 'free', 'Före jul är det alltid fullt upp här.'), [click('[data-a=daily]'), answer('Före jul är det alltid fullt upp här')]],
  // 26.12.24: eine andere richtige Fassung geschrieben, die Zeile bringt nichts daraus
  ['fassungen-eigene', runDB('es', 'free', 'Los niños se pusieron muy contentos al ver la nieve.'), [click('[data-a=daily]'), answer('Los niños se alegraron mucho cuando vieron la nieve')]],
  ['fassungen-lang', runDB('es', 'free', 'Por aquel entonces no tendría dinero para la matrícula, por eso dejó la carrera.'), [click('[data-a=daily]'), answer('Entonces no tendría dinero para la matrícula, por eso deja la carrera'), click('.al-r >> nth=0')]],
  ['fassungen-luecke', runDB('sv', 'cloze', 'Han kommer nog snart.'), [click('[data-a=daily]'), answer('väl')]],
  ['fassungen-gegend', runDB('es', 'free', 'Me da vergüenza hablar delante de un auditorio abarrotado.'), [click('[data-a=daily]'), answer('Me da vergüenza hablar delante de un auditorio abarrotada')]],
  // Vergleichen & Steigern (seit 26.12.43): Themenblätter, som statt än, mer statt fler
  ['vergleich-blatt-sv', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=vergleich]')]],
  ['vergleich-blatt-es', () => richDB('es'), [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=vergleich]')]],
  ['vergleich-falsch-sv', runDB('sv', 'free', 'Den nya bron blev betydligt dyrare än kommunen hade räknat med.'), [click('[data-a=daily]'), answer('Den nya bron blev mycket dyrare som kommunen hade planerat')]],
  ['vergleich-falsch-es', runDB('es', 'cloze', 'La facturación es muy inferior a la del año pasado.'), [click('[data-a=daily]'), answer('inferior que')]],
  ['prep-blatt-sv', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=prep]')]],
  ['prep-blatt-es', () => richDB('es'), [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=prep]')]],
  // Blätter (seit 26.12.18): in der Mitte (Rand oben und unten), ganz unten, ein Wort über dem Themenblatt
  ['blatt-mitte', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=prep]'), p => p.evaluate(() => { const e = document.querySelector('.popin') || document.querySelector('.pop'); e.scrollTop = 260; })]],
  ['blatt-unten', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=species]'), p => p.evaluate(() => { const e = document.querySelector('.popin') || document.querySelector('.pop'); e.scrollTop = 99999; })]],
  ['blatt-zwei', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=prep]'), click('.pop [data-a=term]')]],
  ['luecke-richtig', runDB('sv', 'cloze', 'Jag har inte sett dig på flera år!'), [click('[data-a=daily]'), answer('på flera år')]],
  ['luecke-falsch', runDB('sv', 'cloze', 'Jag har inte sett dig på flera år!'), [click('[data-a=daily]'), answer('i flera år')]],
  ['luecke-alternative', runDB('es', 'cloze', 'Con el tiempo te acostumbrarás al ritmo de la ciudad.'), [click('[data-a=daily]'), answer('te acostumbras')]],
  // 24.129.0: falsch, aber nah an einer anderen richtigen Füllung (om ett par dagar), dazu en/ett beim Namen
  ['luecke-naechste', runDB('sv', 'cloze', 'Jag hör av mig om några dagar, så fort jag vet mer.'), [click('[data-a=daily]'), answer('om en par dagar')]],
  ['uebersetzung-falsch', runDB('es', 'free', 'La reunión se puso tensa cuando salió el tema de los sueldos.'), [mockLT, click('[data-a=daily]'), answer('La sesión se puso tenso cuando surgió el tema de los sueldos'), click('[data-a=ltfree]'), p => p.waitForSelector('#fb a[href="https://languagetool.org"]')]],
  ['uebersetzung-teil-richtig', runDB('es', 'free', 'Después de la mudanza, los libros siguen en las cajas.'), [click('[data-a=daily]'), answer('Después de la mudanza los libros todavía quedan en las cajas')]],
  ['uebersetzung-ein-wort', runDB('es', 'free', 'Sería mejor ir mañana.'), [click('[data-a=daily]'), answer('Sería mejor volver mañana')]],
  // 24.155.0: Autokorrektur-Verdacht (erst zögern, Wort antippen markiert es); ein anderes Wort außerhalb des geprüften Teils mit „Vertippt“
  ['uebersetzung-zoegern', runDB('es', 'free', 'La construcción del nuevo aeropuerto costó más de mil millones de euros.'), [click('[data-a=daily]'), answer('La corrupción del aeropuerto nuevo costó más de mil millones de euros'), click('[data-a=hesitsel]')]],
  // 24.156.0: Wort, das das Wörterbuch nicht kennt (zögern ohne Bedeutung); nach dem Zögern geändert: richtig, mit „Hinweis gebraucht“
  ['uebersetzung-zoegern-unbekannt', runDB('es', 'free', 'La construcción del nuevo aeropuerto costó más de mil millones de euros.'), [click('[data-a=daily]'), answer('La contratación del aeropuerto nuevo costó más de mil millones de euros')]],
  ['uebersetzung-nach-hinweis', runDB('es', 'free', 'La construcción del nuevo aeropuerto costó más de mil millones de euros.'), [click('[data-a=daily]'), answer('La corrupción del aeropuerto nuevo costó más de mil millones de euros'), answer('La construcción del aeropuerto nuevo costó más de mil millones de euros')]],
  ['uebersetzung-vertippt', runDB('es', 'free', 'La construcción del nuevo aeropuerto costó más de mil millones de euros.'), [click('[data-a=daily]'), answer('La construcción del aeropuerto nuevo costó más de mil millones de dólares')]],
  // 24.160.0: Die nächste richtige Fassung umgeht, was der Satz übt (kolla statt ta reda på): die geübte Form darunter, fett, was anders ist
  ['uebersetzung-geuebte-form', runDB('sv', 'free', 'Kan du ta reda på när affären öppnar?'), [click('[data-a=daily]'), answer('Kan du hitta ut när affären öppnar')]],
  // 24.129.0: andere Wendung an einer Stelle, Wortschatz statt Grammatik, ohne Zeile „Thema“
  ['uebersetzung-wendung', runDB('es', 'free', 'Si necesitas el coche, te lo dejo sin problema.'), [click('[data-a=daily]'), answer('Si necesitas el coche, te lo dejo por las buenas')]],
  // 24.131.0: nur etwas zu viel („Nur „muy“ ist zu viel.“) und ya no statt todavía no beim Namen
  ['uebersetzung-zu-viel', runDB('es', 'free', 'Si sigues trabajando así, vas a acabar enfermo.'), [click('[data-a=daily]'), answer('Si sigues trabajando así, al final vas a ponerte muy enfermo')]],
  ['uebersetzung-ya-no', runDB('es', 'free', 'Todavía no he tenido tiempo de leer tu mensaje.'), [click('[data-a=daily]'), answer('Ya no he tenido tiempo de leer tu mensaje')]],
  // 24.138.0: Adjektiv nach är mit en/ett (området … känt) und zwei Stellen beim Namen
  ['uebersetzung-ett-wort', runDB('sv', 'free', 'Trakten dit de flyttade är känd för sina fjällsjöar.'), [click('[data-a=daily]'), answer('Området dit de flyttade är känd för sina Bergsjöar')]],
  ['uebersetzung-zwei-stellen', runDB('sv', 'free', 'Man ska inte dra alla över en kam.'), [click('[data-a=daily]'), answer('Man måste inte dra alla över en enda kam')]],
  // Rückmeldung nach deinen Antworten vom 22. und 23.12.: eine andere Form, ein anderes Wort, sin statt hennes, mehrere Stellen
  ['fehler-form', runDB('sv', 'free', 'Kommunen har stängt simhallen, vilket upprör många barnfamiljer.'), [click('[data-a=daily]'), answer('Kommunen stängde simhallen vilket upprör många familjer')]],
  // Zusammengesetzte Zeit gegen ein anderes Verb (26.12.22): är → har … gått
  // 26.12.25: tenía sueño gilt für müde, falsch ist nur das fehlende de
  ['fehler-de-que', runDB('es', 'free', 'Me di cuenta de que estaba cansado.'), [click('[data-a=daily]'), answer('Me di cuenta que tenía sueño')]],
  ['fehler-zeitform', runDB('sv', 'free', 'Kirurgen som patienten har att tacka för sitt liv är numera pensionerad.'), [click('[data-a=daily]'), answer('Kirurgen som patienten har att tacka för sitt liv är nu i pension')]],
  ['fehler-woerter', runDB('sv', 'free', 'Det tar tid att lära sig att spela fiol ordentligt.'), [click('[data-a=daily]'), answer('Det tar tid att lära sig spelar fiol rätt')]],
  ['fehler-sin', runDB('sv', 'free', 'Hennes debattartikel väckte stor uppmärksamhet i hela landet.'), [click('[data-a=daily]'), answer('Sin debattartikel väckte stor uppmärksamhet i hela landet')]],
  // Bildschirmfotos vom 27.12.: Alter mit „med“, bestimmte Form möglich, aber unüblich
  ['fehler-alter', runDB('sv', 'free', 'Han tog körkort först när han var trettio, efter fyra misslyckade uppkörningar.'), [click('[data-a=daily]'), answer('Han tog körkort först med trettio efter fyra misslyckade uppkörningar')]],
  ['fast-bestimmt', runDB('sv', 'free', 'Lisa lånar ofta sin systers kläder.'), [click('[data-a=daily]'), answer('Lisa lånar ofta kläderna av sin syster')]],
  ['fehler-stellen', runDB('sv', 'free', 'Alla är här, så nu sätter vi igång med årsmötet.'), [click('[data-a=daily]'), answer('Alla är här alltså börjar vi med årsmötet')]],
  ['fehler-luecke', runDB('sv', 'cloze', 'Kan du duka bordet medan jag gör klart såsen?'), [click('[data-a=daily]'), answer('täcka')]],
  ['tagwerk-fehler', fehlerDB, [click('[data-a=daily]'), answerFehler, click('.trow >> nth=0'), p => p.waitForTimeout(900)]],
  ['preis-hoeren', hearDB, [click('[data-a=daily]')]],
  // 26.12.16: Ton. Die Taste, die gerade klingt, trägt einen Hof: Abspielen und Langsam im Abspieler der Zahl, Vorlesen am Satz,
  // Abspielen im Hördiktat; beim Lesen ist Langsam eingeschaltet (gefüllt). Die Test-Stimme spricht gut eine Sekunde, das Foto kommt gleich
  ['ton-zahl-klingt', hearDB, [click('[data-a=daily]'), click('.dplayer .pbtn.play'), p => p.waitForTimeout(120)]],
  ['ton-zahl-langsam', hearDB, [click('[data-a=daily]'), click('.dplayer .pbtn[aria-label="Langsam"]'), p => p.waitForTimeout(120)]],
  ['ton-satz-klingt', runDB('sv', 'cloze', 'Jag har inte sett dig på flera år!'), [click('[data-a=daily]'), answer('i flera år'), click('#fb .speak'), p => p.waitForTimeout(120)]],
  ['ton-diktat-langsam', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=dict]'), click('.dplayer .pbtn[data-slow]'), p => p.waitForTimeout(120)]],
  ['ton-lesen-langsam', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=texts]'), click('[data-a=textopen][data-id=vasaforhoret]'), click('[data-a=tslow]')]],
  ['preis-ohne-ton', hearDB, [click('[data-a=daily]'), click('[data-a=tquiet]')]],
  ['nomen-tauschen', () => richDB('es'), swapOpen],
  // 26.12.16: derselbe Kopf in jeder Runde. Endlos nach fünf Aufgaben (Leiste ohne Ende, Zähler nur die Nummer) und ein zweiter
  // Versuch im Tagwerk (Marke an der Anweisung statt eigener Zeile)
  ['kopf-endlos', () => { const db = richDB('es'); db.settings.niveau = 'fort'; db.settings.autoplay = false; return db; }, [click('[data-a=tab][data-v=extra]'), click('[data-a=forms]'), click('[data-a=gengo][data-g=conj]'),
    async p => { for (let k = 0; k < 5; k++) { await p.click('[data-a=giveup]'); await p.click('[data-a=next]'); } }]],
  ['kopf-zweiter-versuch', runDB('sv', 'cloze', 'Jag har inte sett dig på flera år!'), [click('[data-a=daily]'), answer('i flera år'), click('[data-a=next]'), click('[data-a=giveup]'), click('[data-a=next]')]],
  ['nomen-tauschen-falsch', () => richDB('es'), [...swapOpen, swapNaive]],
  ['rundenende', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=quick]'), answerAll]],
  ['tagwerk-ende', rich, [click('[data-a=daily]'), answerAll, p => p.evaluate(() => { const g = document.querySelector('.grprow') || document.querySelector('.donebox h2'); if (g) g.scrollIntoView(); })]],
  // Tagwerk-Ende mit aufgeklapptem Thema: deine Antworten und die Lösungen
  // 26.12.26: aufgeklapptes Thema, kleine Änderung: der Punkt sitzt außermittig im Ring; dahinter eine große
  ...[['tagwerk-ring', 0.402], ['tagwerk-ring-weit', 0.262]].map(([n, e]) => [n, () => { const db = klarTagwerk(); Object.assign(db.run, { est0:{ inversion:e, bisats:0.281 }, clear0:['bisats'] }); return db; }, [click('[data-a=daily]'), answerKlar, click('.trow[data-k=inversion]'), p => p.waitForTimeout(400), p => p.evaluate(() => document.querySelector('.tdest').scrollIntoView({ block:'center' }))]]),
  // 26.12.20: alle Themen mit Schätzung und Veränderung; eine Runde mit einem Thema, da sieht man Ring und Punkt getrennt
  ['tagwerk-themen', () => { const db = klarTagwerk(); Object.assign(db.run, { est0:{ inversion:0.262, bisats:0.281 }, clear0:['bisats'] }); return db; }, [click('[data-a=daily]'), answerKlar, toHead('Themen dieser Runde')]],
  ['runde-thema', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=inversion]'), click('.pop [data-a=trapgo]'), answerAll, toHead('Thema dieser Runde')]],
  ['tagwerk-klar', klarTagwerk, [click('[data-a=daily]'), answerKlar, toHead('Jetzt klar über Schnitt')]],
  ['tagwerk-klar-auf', klarTagwerk, [click('[data-a=daily]'), answerKlar, click('.trow[data-k=inversion]'), p => p.waitForTimeout(400), toHead('Themen dieser Runde')]],
  ['tagwerk-thema', rich, [click('[data-a=daily]'), answerAll, click('.trow >> nth=0'), p => p.waitForTimeout(400)]],
  ['rundenende-unten', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=quick]'), answerAll, bottom]],
  // Runde mit einem Thema (Grammatik-Training Adjektivendungen, wie im Screenshot vom 25.11.): Schätzung vor und nach der Runde,
  // die falsche Aufgabe gleich offen; dazu fehlerfrei
  ['rundenende-thema', rich, [...speciesOpen, answerOneWrong(8)]],
  ['rundenende-thema-fehlerfrei', rich, [...speciesOpen, answerOneWrong(-1)]],
  // Mit LanguageTool ohne Netz (feste Antwort) und erst nach dessen Antwort: Vorher hing das Bild an der Laufzeit der Anfrage
  ['bonus', rich, [mockLT, click('[data-a=tab][data-v=extra]'), click('[data-a=quick]'), answerAll, click('[data-a=bonus]'), p => p.fill('#bonusText', 'Jag tycker att det är skönt att jobba hemma.'), click('[data-a=bonuscheck]'), p => p.waitForFunction(() => !/Wird geprüft/.test(document.querySelector('.bonus').textContent)), p => p.evaluate(() => document.querySelector('.bonus').scrollIntoView({ block:'end' }))]],
  // Postkarte am Ende des Tagwerks (Geschichte, umgedreht, Festkarte); Album, Blatt und Reise
  ['postkarte', storyDB, postArrive, '2026-12-10T18:00:00'],
  ['postkarte-bild', storyDB, [...postArrive, click('.ppost .pflip'), p => p.waitForTimeout(600)], '2026-12-10T18:00:00'],
  ['postkarte-fest', luciaDB, postArrive, '2027-12-13T18:00:00'],
  ['postkarte-heute', storyDB, [...postArrive, click('.actionbar [data-a=tab][data-v=home]'), p => p.waitForTimeout(400)], '2026-12-10T18:00:00'],
  ['postkarten-album', postDB('sv'), postAlbum],
  ['postkarte-blatt', postDB('es'), [...postAlbum, click('.ptile >> nth=2'), p => p.waitForTimeout(600)]],
  ['postkarten-reise', postDB('sv'), [...postAlbum, click('[data-a=posttab][data-t=map]')]],
  ['postkarten-reise-es', postDB('es'), [...postAlbum, click('[data-a=posttab][data-t=map]')]],
  ['postkarte-k2-sv', postDBK2('sv'), [...postAlbum, click('.ptile >> nth=0'), p => p.waitForTimeout(600)]],
  ['postkarte-k2-es', postDBK2('es'), [...postAlbum, click('.ptile >> nth=0'), p => p.waitForTimeout(600)]],
  ['postkarten-reise-k2-sv', postDBK2('sv'), [...postAlbum, click('[data-a=posttab][data-t=map]')]],
  ['postkarten-reise-k2-es', postDBK2('es'), [...postAlbum, click('[data-a=posttab][data-t=map]')]],
  ['einstellungen', rich, [click('[data-a=settings] >> nth=0')]],
  ['einstellungen-unten', rich, [click('[data-a=settings] >> nth=0'), bottom]],
  ['fundstueck', rich, [mockWiki, click('[data-a=tab][data-v=extra]'), click('[data-a=wiki] >> nth=0'), bottom]],
  // Erst nach dem Vorlesen: sonst steht die Wortmarke mal hier, mal da
  ['nachsprechen', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=shadow]'), p => p.waitForFunction(() => !speechSynthesis.cur, null, { timeout:15000 })]],
  ['nachsprechen-ergebnis', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=shadow]'), click('.shstep[data-a=shrec]'), p => p.waitForSelector('.shtiles', { timeout:15000 })]],
  ['erster-start', () => freshDB('sv'), []],
  ['schreiben', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=write]')]],
  ['hoerrunde', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=radio]')]],
  ['diktat', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=dict]')]],
  // Verbformen (seit 26.12.12): Aufgabe, Fehler mit Vergleich, Formenreihe und Erklärung, Schwedisch, Muster im Themenblatt, Rundenende
  ['verben', verbDB('es', [['tener', 'indef', 5], ['hablar', 'pres', 0]]), [click('[data-a=daily]')]],
  ['verben-falsch', verbDB('es', [['tener', 'indef', 5], ['hablar', 'pres', 0]]), [click('[data-a=daily]'), answer('tuvo')]],
  ['verben-falsch-sv', verbDB('sv', [['dricka', 'past', 0], ['prata', 'past', 0]]), [click('[data-a=daily]'), answer('drickade')]],
  ['verben-muster', verbDB('es', [['hablar', 'pres', 0]]), verbSheet('es')],
  ['verben-muster-sv', verbDB('sv', [['prata', 'past', 0]]), verbSheet('sv')],
  ['verben-rundenende', verbDB('es', [['hablar', 'pres', 0]]), [...verbSheet('es'), click('.pop .vfr[data-k="indef:stark"]'), answer('zzz'), click('[data-a=next]'), answer('zzz'), click('[data-a=next]'), click('[data-a=quit]'), bottom]],
  // Zahlen (seit 26.12.13): Schreiben mit Satz und Ziffern, Lesen, Hören mit Vergleich der getippten Zahl, Spanisch weiblich
  ['zahl-schreiben', numDB('sv', [['Hon är född', 1987, 'write', true], ['Det kostar', 47, 'read']]), [click('[data-a=daily]')]],
  ['zahl-schreiben-falsch', numDB('sv', [['Jackan kostar', 1500, 'write'], ['Det kostar', 47, 'read']]), [click('[data-a=daily]'), answer('femhundra')]],
  ['zahl-lesen', numDB('sv', [['Staden har', 45000, 'read'], ['Det kostar', 47, 'read']]), [click('[data-a=daily]')]],
  ['zahl-hoeren-falsch', numDB('sv', [['Hon är född', 1987, 'hear', true], ['Det kostar', 47, 'read']]), [click('[data-a=daily]'), answer('1978')]],
  ['zahl-hoeren-falsch-es', numDB('es', [['El libro tiene', 453, 'hear'], ['Cuesta', 47, 'read']]), [click('[data-a=daily]'), answer('353')]],
  ['paar', pairDB('sv', 'Jag hyr en båt.'), [click('[data-a=daily]')]],
  ['paar-richtig', pairDB('sv', 'Jag glömde nyckeln.'), [click('[data-a=daily]'), click('.tq-b >> nth=1')]],
  ['paar-falsch', pairDB('sv', 'Jag hyr en båt.'), [click('[data-a=daily]'), click('.tq-b >> nth=0')]],
  ['paar-falsch-es', pairDB('es', 'Llego tarde.'), [click('[data-a=daily]'), click('.tq-b >> nth=0')]],
  ['paar-blatt', pairDB('sv', 'Jag hyr en båt.'), [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=laute]')]],
  ['paar-blatt-es', pairDB('es', 'Llego tarde.'), [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=laute]')]],
  ['paar-ueben', pairDB('sv', 'Jag hyr en båt.'), [click('[data-a=tab][data-v=extra]')]],
  ['erzaehlen', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=tell]')]],
  ['erzaehlen-spielt', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=tell]'), click('[data-a=tellplay]'), p => p.waitForSelector('.dp.t')]],
  ['erzaehlen-lesen', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=tell]'), click('[data-a=tellread]')]],
  ['erzaehlen-schreiben', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=tell]'), click('[data-a=tellwrite]'), click('[data-a=tellkey]'), p => p.fill('#ttext', TELL_DEMO.sv.split('. ')[0] + '. ')]],
  ['erzaehlen-fertig', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=tell]'), click('[data-a=tellwrite]'), p => p.fill('#ttext', TELL_DEMO.sv), click('[data-a=tellcmp]')]],
  ['erzaehlen-fertig-unten', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=tell]'), click('[data-a=tellwrite]'), p => p.fill('#ttext', TELL_DEMO.sv), click('[data-a=tellcmp]'), p => p.evaluate(() => window.scrollTo(0, 9999))]],
  ['erzaehlen-fertig-es', () => richDB('es'), [click('[data-a=tab][data-v=extra]'), click('[data-a=tell]'), click('[data-a=tellwrite]'), p => p.fill('#ttext', TELL_DEMO.es), click('[data-a=tellcmp]')]],
  ['datum-schreiben', dateDB('sv', [['Vi ses', { n:17, m:3 }, 'write'], ['Vi bor', { n:3 }, 'read']]), [click('[data-a=daily]')]],
  ['datum-schreiben-falsch', dateDB('es', [['Nos vemos', { n:3, m:5 }, 'write'], ['Vivimos', { n:3, form:'m' }, 'write']]), [click('[data-a=daily]'), answer('tercero de mayo')]],
  ['datum-hoeren', dateDB('sv', [['Han är född', { n:17, m:3, y:1987 }, 'hear'], ['Vi bor', { n:3 }, 'read']]), [click('[data-a=daily]')]],
  ['datum-hoeren-falsch', dateDB('sv', [['Kursen', { n:17, m:3 }, 'hear'], ['Vi bor', { n:3 }, 'read']]), [click('[data-a=daily]'), answer('7.3.')]],
  ['datum-voll-falsch', dateDB('es', [['Vendieron', { n:31, m:8, y:1987 }, 'hear'], ['Vivimos', { n:3, form:'m' }, 'write']]), [click('[data-a=daily]'), answer('30.8.1987')]],
  ['datum-jahrhundert', dateDB('sv', [['Slottet', { n:18 }, 'read'], ['Vi bor', { n:3 }, 'read']]), [click('[data-a=daily]')]],
  ['datum-jahrhundert-falsch', dateDB('sv', [['Slottet', { n:18 }, 'read'], ['Vi bor', { n:3 }, 'read']]), [click('[data-a=daily]'), answer('17')]],
  ['datum-koenig', dateDB('sv', [['Karl # dog', { n:12 }, 'write'], ['Vi bor', { n:3 }, 'read']]), [click('[data-a=daily]')]],
  ['datum-stock-falsch', dateDB('es', [['Vivimos', { n:3, form:'m' }, 'write'], ['Nos vemos', { n:3, m:5 }, 'write']]), [click('[data-a=daily]'), answer('tercero')]],
  ['datum-blatt', dateDB('sv', [['Vi ses', { n:17, m:3 }, 'write']]), [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=datum]')]],
  ['datum-blatt-es', dateDB('es', [['Nos vemos', { n:17, m:3 }, 'write']]), [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=datum]')]],
  ['zahl-blatt', numDB('sv', [['Det kostar', 47, 'read']]), [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=zahl]')]],
  ['thema-ueben', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=pickTopic]')]],
  ['grammatik', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]')]],
  ['land-und-leute', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=kultur]')]],
  // Karte vos (seit 24.161.0): regionales Voseo in eigener, heller Gruppe, ¿ am Beispielsatz vor der Kante
  ['land-und-leute-vos', () => richDB('es'), [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=kultur]'), p => p.evaluate(() => { const c = [...document.querySelectorAll('.kcard')].find(x => x.textContent.includes('vos sos, vos tenés')); if (c) c.scrollIntoView({ block:'start' }); })]],
  ['wort', rich, [click('.find [data-a=lookup] >> nth=1')]],
  ['thema', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=inversion]')]],
  ['thema-relativ', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=relativ]')]],
  ['thema-relativ-es', () => richDB('es'), [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=relativ]')]],
  // Regeltexte (seit 24.174.0): Satzbau bei Wortstellung, Punkte mit Beispielzeile, Übersicht mit „Gut zu wissen“
  ['thema-satzbau', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=bisats]')]],
  ['thema-punkte', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=sin]')]],
  ['thema-sin-fehler', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=sin]'), popTo('Typischer Fehler')]],
  ['thema-punkte-es', () => richDB('es'), [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=pronombres]')]],
  ['thema-tabelle-es', () => richDB('es'), [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=subjuntivo]')]],
  ['thema-tabelle-es-unten', () => richDB('es'), [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=subjuntivo]'), popTo('Gut zu wissen')]],
  ['thema-punkte-unten', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=sin]'), popTo('Beispiele')]],
  ['thema-satzbau-unten', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=ref][data-r=topics]'), click('[data-a=topic][data-t=inversion]'), popTo('Gut zu wissen')]],
  ['luecke-relativ', runDB('es', 'cloze', 'Hemos alquilado una casa cuyo jardín llega hasta el río.'), [click('[data-a=daily]'), answer('cuya')]],
  ['lesen', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=texts]')]],
  // Nachschlagen im Lesetext: erst was das Wort hier heißt, dann der Eintrag (seit 24.136.0)
  ['lesen-wort-hier', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=texts]'), click('[data-a=textopen][data-id=vasaforhoret]'), click('.reader [data-a=lookup][data-w=full]')]],
  ['lesen-wendung', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=texts]'), click('[data-a=textopen][data-id=vasaforhoret]'), click('.reader [data-a=lookup][data-w=enkelt]')]],
  ['hoeren-antwort', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=texts]'), click('[data-a=tdefmode][data-v=listen]'), click('[data-a=textopen][data-id=vasaforhoret]'), click('[data-a=tquiz]'), click('[data-a=tpick][data-k="0"][data-i="0"]')]],
  // „Alles“: Frage und Antworten in der Zielsprache, Deutsch auf Tipp (seit 26.12.48)
  ['lesen-frage-fort', () => { const db = richDB('es'); db.settings.niveau = 'fort'; return db; }, [click('[data-a=tab][data-v=extra]'), click('[data-a=texts]'), click('[data-a=textopen][data-id=entierrotomate]'), click('[data-a=tquiz]')]],
  ['lesen-aufnahmen', rich, [mockTon, click('[data-a=tab][data-v=extra]'), click('[data-a=texts]'), p => p.locator('[data-a=textopen] >> nth=0').evaluate(el => window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 90))]],
  ['tal-frage', rich, [mockTal, click('[data-a=tab][data-v=extra]'), p => p.waitForSelector('[data-a=tal]'), click('[data-a=tal]')]],
  ['tal-geloest', rich, [mockTal, click('[data-a=tab][data-v=extra]'), p => p.waitForSelector('[data-a=tal]'), click('[data-a=tal]'), typeTal, click('[data-a=check]')]],
  ...[2, 5].map(l => [`tal-es-${l === 2 ? 'deutlich' : 'freunde'}`, () => { const db = richDB('es'); db.ear = { es:{ l } }; return db; }, [mockTal, click('[data-a=tab][data-v=extra]'), p => p.waitForSelector('[data-a=tal]'), click('[data-a=tal]'), p => p.fill('#answer', 'Estoy'), click('[data-a=check]')]]),
  ...['', '-laeuft'].map(k => ['heute-zuhoeren' + k, () => { const db = richDB('sv'); if (k) db.run = { date:TODAY, lang:'sv', queue:[...Array(5).fill({ type:'gen', gen:'time_sv', got:'ok' }), ...Array(3).fill({ type:'gen', gen:'time_sv' }), { type:'hoer', t:'burken' }], idx:5, ok:5, bad:0, res:[], secs:0, combo:0, best:0 }; return db; }, [mockTon, click('[data-a=tab][data-v=extra]'), click('[data-a=texts]'), click('.backbar .x'), click('[data-a=tab][data-v=home]')]]),
  ...['karte', 'ende'].map(k => [`zuhoeren-${k}`, () => { const db = richDB('sv'); db.settings.autoplay = false; if (k === 'ende') db.used.texts = { 'sv:burken':{ best:3, n:1, last:TODAY, heard:true } };
    db.run = { date:TODAY, lang:'sv', queue:[{ type:'gen', gen:'time_sv', got:'ok' }, { type:'gen', gen:'time_sv', got:'ok' }, { type:'gen', gen:'time_sv', got:'near' }, { type:'hoer', t:'burken' }], idx:3, ok:3, bad:0, res:[], secs:0, combo:0, best:0 }; return db; }, [mockTon, click('[data-a=tab][data-v=extra]'), click('[data-a=texts]'), click('.backbar .x'), click('[data-a=tab][data-v=home]'), click('[data-a=daily]')].concat(k === 'ende' ? [click('[data-a=hoerdone]')] : [])]),
  ...[['', 0.1], ['-schnell', 0.45]].map(([x, g]) => ['hoeren-stufe' + x, () => { const db = richDB('es'); db.ear = { es:{ h:3.7, g, n:64, s:{ 1:14, 2:29, 3:15, 4:6 }, w:{ vokal:[40, 9], klein:[90, 14], voll:[200, 16] }, c:{ '00':[14, 12.9], '01':[26, 22.8], '03':[15, 9.6], '10':[6, 4.9], '11':[3, 2] } } }; return db; }, [click('[data-a=tab][data-v=progress]'), click('[data-a=ptab][data-t=es]'), p => p.locator('.hlv').evaluate(el => window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 160))]]),
  ['dialoge', rich, [mockDlg, click('[data-a=tab][data-v=extra]'), click('[data-a=dlgs]')]],
  ['dialog-hoeren', rich, dlgIn('buss', click('[data-a=dlgplay]'), p => p.waitForSelector('.dp.on.dl-me'))],
  ['dialog-frage', rich, dlgIn('buss', ...dlgHear, click('[data-a=dlgpick][data-i="1"]'))],
  ['dialog-gehoert', rich, dlgIn('buss', ...dlgHear, ...[0, 0, 0].flatMap(i => [click(`[data-a=dlgpick][data-i="${i}"]`), click('[data-a=dlgnext]')]))],
  ['dialog-start', rich, dlgIn('buss', click('[data-a=dlgstep][data-v=react]'))],
  ['dialog-reagieren', rich, dlgIn('buss', click('[data-a=dlgstep][data-v=react]'), click('[data-a=dlggo]'), dlgAsk)],
  ['dialog-reagieren-falsch', rich, dlgIn('buss', click('[data-a=dlgstep][data-v=react]'), click('[data-a=dlggo]'), dlgAsk, click('[data-a=dlgre][data-i="1"]'))],
  ['dialog-reagieren-richtig', () => richDB('es'), dlgIn('cena', click('[data-a=dlgstep][data-v=react]'), click('[data-a=dlggo]'), dlgAsk, click('[data-a=dlgre][data-i="1"]'), click('[data-a=dlgpeek]'), click('[data-a=dlgre][data-i="0"]'), p => p.waitForTimeout(700))],
  ['dialog-rolle', rich, dlgIn('stugan', click('[data-a=dlgstep][data-v=role]'), click('[data-a=dlggo]'), p => p.waitForTimeout(900), p => p.fill('#dtext', 'Jo, jag vet. Vi måste lägga om taket, och det blir säkert dyrt.'))],
  ['dialog-rolle-offen', () => richDB('es'), dlgIn('cena', click('[data-a=dlgstep][data-v=role]'), click('[data-a=dlggo]'), p => p.waitForTimeout(600), click('[data-a=dlgorig]'), p => p.waitForTimeout(600), click('[data-a=dlgnext]'), p => p.fill('#dtext', 'Sí, tienes razón. ¿A qué hora habéis quedado?'), click('[data-a=dlgorig]'), p => p.waitForTimeout(700))],
  ['dialog-rolle-ende', rich, dlgIn('stugan', click('[data-a=dlgstep][data-v=role]'), click('[data-a=dlggo]'), ...[0, 1, 2, 3, 4].flatMap(k => [...(k < 2 ? [p => p.fill('#dtext', ['Ja, det vet jag. Taket måste läggas om, och det kostar mycket.', 'Vill du sälja? Pappa byggde den ju själv.'][k])] : []), click('[data-a=dlgorig]'), p => p.waitForTimeout(80), click('[data-a=dlgnext]')]))],
  ['tal-liste', rich, [mockTal, click('[data-a=tab][data-v=extra]'), p => p.locator('[data-a=tal]').evaluate(el => window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 260))]],
  ['einstellungen-aufnahmen', rich, [mockTon, click('[data-a=tab][data-v=extra]'), click('[data-a=texts]'), click('.backbar button >> nth=0'), click('[data-a=tab][data-v=home]'), click('[data-a=settings]'), p => p.locator('.grp:text-is("Stimmen")').evaluate(el => window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 90))]],
  ['lesen-frage-wort', () => { const db = richDB('sv'); db.settings.niveau = 'fort'; return db; }, [click('[data-a=tab][data-v=extra]'), click('[data-a=texts]'), click('[data-a=textopen][data-id=vasaforhoret]'), click('[data-a=tquiz]'), click('.tq-q [data-w="faran"]')]],
  ['lesen-frage-antwort', () => { const db = richDB('sv'); db.settings.niveau = 'fort'; return db; }, [click('[data-a=tab][data-v=extra]'), click('[data-a=texts]'), click('[data-a=textopen][data-id=vasaforhoret]'), click('[data-a=tquiz]'), click('[data-a=tpick][data-i="1"]')]],
  ['lesen-ende', rich, [click('[data-a=tab][data-v=extra]'), click('[data-a=texts]'), click('[data-a=textopen][data-id=vasaforhoret]'), click('[data-a=tquiz]'),
    ...[0, 1, 2].flatMap(k => [click(`[data-a=tpick][data-k="${k}"][data-i="0"]`), click('[data-a=tqnext]')])]]
].filter(([n]) => !ONLY || ONLY.split(',').includes(n));

// Fester Zufall (mulberry32), vor dem Laden der App gesetzt
const SEED_RANDOM = () => { let a = 20261116; Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };

// Zwischenspeicher: Schlüssel je Bild
const CACHE = path.join(os.homedir(), '.cache', 'tagwerk-sicht');
const sha = (...xs) => crypto.createHash('sha256').update(xs.map(String).join('\0')).digest('hex').slice(0, 24);
const SOURCE = (() => {
  const lines = fs.readFileSync(__filename, 'utf8').split('\n'), a = lines.findIndex(l => l.startsWith('const SCENES = [')), b = lines.findIndex((l, i) => i > a && l.startsWith('].filter('));
  const scenes = {}; let cur = null;
  for (let i = a + 1; i < b; i++) { const m = lines[i].match(/^  \['([^']+)'/); if (m) { cur = m[1]; scenes[cur] = ''; } if (cur && !/^\s*\/\//.test(lines[i])) scenes[cur] += lines[i] + '\n'; }
  return { scenes, rest:lines.slice(0, a).concat(lines.slice(b)).join('\n') };
})();
// Schlüssel je Bild (seit 24.140.0): nur, was die Ansicht braucht. Oberste Deklarationen dieser Datei und der Testdaten
// (tests/e2e/helpers.js) mit ihrem Text; eine Ansicht hängt an den Namen in ihrer Zeile und, über deren Text, an allem, was diese
// nennen. Dazu die Fotografie selbst (shoot mit ihren Hilfen). Bis 24.139 ging der ganze Rest dieser Datei und ganz helpers.js in jeden
// Schlüssel: Eine neue Hilfe oder ein neues Testprofil machte alle Bilder beider Stände ungültig (zweimal zehn Minuten).
function topDecls(src){
  const out = Object.create(null); let cur = [];
  src.split('\n').forEach(l => {
    const m = l.match(/^(?:const|let|var|(?:async )?function\*?)\s+([A-Za-z_$][\w$]*)/);
    if (m) {
      // Mehrere Namen in einer Zeile (const a = …, b = …): jeder Name bekommt den ganzen Text; nur Kommas außerhalb von Klammern
      // und Zeichenketten, sonst würden Namen aus dem Inneren einzeiliger Funktionen (t, ds) zu Abhängigkeiten
      cur = [m[1]];
      let d = 0, q = null;
      for (let i = 0; i < l.length; i++) {
        const c = l[i];
        if (q) { if (c === '\\') i++; else if (c === q) q = null; continue; }
        if (c === "'" || c === '"' || c === '`') q = c;
        else if ('([{'.includes(c)) d++;
        else if (')]}'.includes(c)) d--;
        else if (c === ',' && !d) { const x = l.slice(i + 1).match(/^\s*([A-Za-z_$][\w$]*)\s*=(?![=>])/); if (x) cur.push(x[1]); }
      }
      cur.forEach(n => { out[n] = (out[n] || '') + l + '\n'; });
    } else if (/^[^\s}\])]/.test(l)) cur = [];
    else cur.forEach(n => { out[n] += l + '\n'; });
  });
  return out;
}
const DECLS = (() => { const a = topDecls(SOURCE.rest), b = topDecls(fs.readFileSync(path.join(ROOT, 'tests', 'e2e', 'helpers.js'), 'utf8')); Object.keys(b).forEach(k => { a[k] = (a[k] || '') + b[k]; }); return a; })();
function depKey(text){
  const seen = new Set(), walk = t => { for (const id of new Set(t.match(/[A-Za-z_$][\w$]*/g) || [])) if (DECLS[id] && !seen.has(id)) { seen.add(id); walk(DECLS[id]); } };
  walk(text);
  return sha(...[...seen].sort().map(id => `${id}\n${DECLS[id]}`));
}
const distHash = dir => sha(...fs.readdirSync(dir, { recursive:true }).sort().map(f => path.join(dir, f)).filter(f => fs.statSync(f).isFile()).map(f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')));
let BASE = '';
const fmtTime = ms => `${Math.floor(ms / 60000)}:${pad(Math.round(ms / 1000) % 60)}`;
// Gleichzeitig fotografieren (seit 24.140.0): je Kern ein Kontext, höchstens vier; SICHT_PAR=1 für einen nach dem anderen
const PAR = Math.max(1, Math.min(4, Number(process.env.SICHT_PAR) || os.cpus().length));

// Vor dem Foto: Schriften und Bilder geladen, dann zwei Frames (seit 24.140.0; vorher fest 300 ms je Bild, ein Drittel der Zeit).
// SICHT_WAIT=300 wartet wie früher fest, zum Vergleich.
const WAIT = Number(process.env.SICHT_WAIT) || 0;
async function settle(page){
  if (WAIT) { await page.waitForTimeout(WAIT); return; }
  await page.evaluate(async () => {
    if (document.fonts) await document.fonts.ready;
    await Promise.all([...document.images].filter(i => !i.complete).map(i => new Promise(r => { i.onload = i.onerror = r; })));
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  });
}
// Ein Bild: eigener Kontext mit festem Tag und Zufall, Startdaten, Schritte der Ansicht, dann das Foto
async function shoot(browser, html, j){
  const ctx = await browser.newContext({ viewport:{ width:j.w, height:j.h }, deviceScaleFactor:2, colorScheme:j.scheme, reducedMotion:'reduce' });
  const t = j.start ? new Date(j.start).getTime() : FIXED_NOW;
  await ctx.clock.setFixedTime(t);
  await ctx.addInitScript(SEED_RANDOM);
  await ctx.addInitScript(fakeVoice);
  await ctx.addInitScript(v => { if (!sessionStorage.getItem('s')) { sessionStorage.setItem('s', '1'); localStorage.setItem('tagwerk-offline-v1', v); } }, JSON.stringify((d => { if (NIV) d.settings = Object.assign({}, d.settings, { niveau:NIV }); return d; })(fixedDate(j.db, t))));
  const page = await ctx.newPage();
  page.setDefaultTimeout(5000);
  try {
    await page.goto('file://' + html);
    for (const s of j.steps) await s(page);
    await settle(page);
    await page.screenshot({ path:j.file, fullPage:FULL });
  } finally { await ctx.close(); }
}

async function tour(browser, html, dir, label){
  fs.mkdirSync(dir, { recursive:true }); fs.mkdirSync(CACHE, { recursive:true });
  const dist = distHash(path.dirname(html)), t0 = Date.now(), slow = {}, jobs = [];
  let hits = 0;
  for (const [name, db, steps, start] of SCENES) for (const [w, h] of SIZES) for (const scheme of SCHEMES) {
    const scene = SOURCE.scenes[name] || name;
    jobs.push({ name, db, steps, start, w, h, scheme, file:path.join(dir, `${name}-${w}-${scheme === 'light' ? 'hell' : 'dunkel'}.png`),
      cached:path.join(CACHE, sha(BASE, dist, scene, depKey(scene), w, h, scheme) + '.png') });
  }
  const ok = new Array(jobs.length).fill(false);
  let next = 0;
  await Promise.all(Array.from({ length:PAR }, async () => {
    while (next < jobs.length) {
      const i = next++, j = jobs[i];
      if (fs.existsSync(j.cached)) { fs.copyFileSync(j.cached, j.file); fs.utimesSync(j.cached, new Date(), new Date()); ok[i] = true; hits++; continue; }
      const ts = Date.now();
      try { await shoot(browser, html, j); fs.copyFileSync(j.file, j.cached); ok[i] = true; }
      catch (e) { console.log(`  ${label}: ${path.basename(j.file)} nicht möglich (${e.message.split('\n')[0]})`); }
      slow[j.name] = (slow[j.name] || 0) + Date.now() - ts;
    }
  }));
  const files = jobs.filter((j, i) => ok[i]).map(j => j.file);
  const top = Object.entries(slow).sort((x, y) => y[1] - x[1]).slice(0, 3).map(([n, t]) => `${n} ${Math.round(t / 1000)} s`).join(', ');
  console.log(`${label}: ${files.length} Bilder in ${fmtTime(Date.now() - t0)}, ${hits} aus dem Zwischenspeicher${PAR > 1 ? `, ${PAR} gleichzeitig` : ''}${top ? `; am längsten: ${top}` : ''}`);
  return files;
}

// Älteren Stand in einem eigenen Arbeitsbaum bauen, ohne den aktuellen anzufassen
function buildRef(ref){
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tagwerk-vs-'));
  execFileSync('git', ['worktree', 'add', '--detach', '-q', tmp, ref], { cwd:ROOT });
  // Der Build braucht seit 27.1.14 einen Parser aus node_modules
  fs.symlinkSync(path.join(ROOT, 'node_modules'), path.join(tmp, 'node_modules'));
  try { execFileSync('node', ['tools/build.js'], { cwd:tmp, env:{ ...process.env, OUT_DIR:'dist' }, stdio:'ignore' }); fs.cpSync(path.join(tmp, 'dist'), path.join(OUT, '.vs-dist'), { recursive:true }); }
  finally { execFileSync('git', ['worktree', 'remove', '--force', tmp], { cwd:ROOT }); }
  return path.join(OUT, '.vs-dist', 'index.html');
}

// „27.1.9“ → Commit dieser Version (die Nachricht beginnt mit ihr), sonst der Git-Stand selbst; dazu, welche Version dort steht
function refOf(x){
  const c = /^\d+\.\d+\.\d+$/.test(x) ? execFileSync('git', ['log', 'HEAD', '-1', '--format=%H', `--grep=^${x.replace(/\./g, '\\.')}:`], { cwd:ROOT, encoding:'utf8' }).trim() : x;
  if (!c) throw new Error(`Version ${x} steht in keinem Commit`);
  return { ref:c, v:JSON.parse(execFileSync('git', ['show', `${c}:package.json`], { cwd:ROOT, encoding:'utf8' })).version };
}
// Alle Fassungen einer Ansicht in einer Reihe, höchstens 1600 px breit, damit man sie auf dem Handy noch lesen kann
async function row(browser, cols, out){
  const w = Math.min(390, Math.floor(1600 / cols.length) - 16), page = await browser.newPage({ viewport:{ width:cols.length * (w + 16) + 8, height:300 }, deviceScaleFactor:2 });
  await page.setContent(`<style>body{margin:0;background:#888;font:600 16px system-ui;display:flex;gap:16px;padding:12px}figure{margin:0}figcaption{color:#fff;padding:0 0 8px}img{display:block;width:${w}px}</style>${cols.map(([v, f]) => `<figure><figcaption>${v}</figcaption><img src="data:image/png;base64,${fs.readFileSync(f).toString('base64')}"></figure>`).join('')}`);
  fs.mkdirSync(path.dirname(out), { recursive:true }); await page.screenshot({ path:out, fullPage:true }); await page.close();
}

async function compare(browser, a, b, out, label){
  const img = f => fs.existsSync(f) ? `<img src="data:image/png;base64,${fs.readFileSync(f).toString('base64')}">` : '<div class="miss">fehlt</div>';
  const page = await browser.newPage({ viewport:{ width:400, height:300 } });
  await page.setContent(`<style>body{margin:0;background:#888;font:600 22px system-ui;display:flex;gap:16px;padding:12px}figure{margin:0}figcaption{color:#fff;padding:0 0 8px}img{display:block;width:${SIZES[0][0] * 2}px}.miss{width:780px;height:200px;color:#fff}</style>
    <figure><figcaption>vorher (${label})</figcaption>${img(a)}</figure><figure><figcaption>jetzt</figcaption>${img(b)}</figure>`);
  await page.screenshot({ path:out, fullPage:true });
  await page.close();
}

// --druck (seit 26.12.15): Berührung prüfen statt fotografieren. In jeder Ansicht bekommt alles Antippbare über das
// Entwicklerprotokoll den Zustand :active, und verglichen wird, ob sich an der Fläche, ihren Kindern oder ihrem ::before und
// ::after etwas Sichtbares ändert. Wer nichts zeigt, steht mit seinen Ansichten in der Ausgabe. Ausgenommen wie in style.css
// („Berührung“): Gesperrtes, schon Gewähltes, der Grund hinter einem Blatt, die Postkarte. Das Drücken selbst steht in
// tests/e2e/helpers.js (pressDead), tests/e2e/beruehrung.spec.js nutzt es für die wichtigsten Ansichten.
async function druck(browser, html){
  const dead = new Map(), t0 = Date.now(), jobs = SCENES.filter(([name]) => !ONLY || ONLY.split(',').includes(name));
  let next = 0, n = 0;
  await Promise.all(Array.from({ length:PAR }, async () => {
    while (next < jobs.length) {
      const [name, db, steps, start] = jobs[next++], t = start ? new Date(start).getTime() : FIXED_NOW;
      const ctx = await browser.newContext({ viewport:{ width:SIZES[0][0], height:SIZES[0][1] }, reducedMotion:'reduce' });
      await ctx.clock.setFixedTime(t); await ctx.addInitScript(SEED_RANDOM); await ctx.addInitScript(fakeVoice);
      await ctx.addInitScript(v => { if (!sessionStorage.getItem('s')) { sessionStorage.setItem('s', '1'); localStorage.setItem('tagwerk-offline-v1', v); } }, JSON.stringify(fixedDate(db, t)));
      const page = await ctx.newPage(); page.setDefaultTimeout(5000);
      try { await page.goto('file://' + html); for (const s of steps) await s(page); await settle(page); const r = await pressDead(page); n += r.n;
        r.dead.forEach(d => { const e = dead.get(d.kind) || { text:d.text, in:new Set() }; e.in.add(name); dead.set(d.kind, e); }); }
      catch (e) { console.log(`  ${name} nicht möglich (${e.message.split('\n')[0]})`); }
      await ctx.close();
    }
  }));
  console.log(`Berührung: ${n} antippbare Flächen in ${jobs.length} Ansichten gedrückt, ${fmtTime(Date.now() - t0)}.`);
  if (!dead.size) console.log('Alle antworten.');
  else { console.log(`Ohne Antwort (${dead.size} Arten); jede gehört in eine der drei Listen in style.css, „Berührung“:`);
    [...dead].sort((a, b) => b[1].in.size - a[1].in.size).forEach(([kind, e]) => console.log(`  ${kind}  „${e.text}“  in ${[...e.in].slice(0, 3).join(', ')}${e.in.size > 3 ? ` und ${e.in.size - 3} weiteren` : ''}`)); }
  return dead.size;
}

(async () => {
  execFileSync('node', ['tools/build.js'], { cwd:ROOT, stdio:'ignore' });
  if (process.argv.includes('--druck')) { const browser = await chromium.launch(LAUNCH), n = await druck(browser, path.join(ROOT, 'dist', 'index.html')); await browser.close(); process.exit(n ? 1 : 0); }
  fs.rmSync(OUT, { recursive:true, force:true });
  const browser = await chromium.launch(LAUNCH);
  BASE = sha(depKey(shoot.toString() + settle.toString()), browser.version(), FULL, NIV || '', WAIT);
  const now = await tour(browser, path.join(ROOT, 'dist', 'index.html'), OUT, 'jetzt');
  if (FASS.length) {
    const old = [];
    for (const x of FASS) { const { ref, v } = refOf(x), dir = path.join(OUT, v); await tour(browser, buildRef(ref), dir, v); fs.rmSync(path.join(OUT, '.vs-dist'), { recursive:true, force:true }); old.push([v, dir]); }
    const mine = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version;
    for (const f of now) await row(browser, old.map(([v, d]) => [v, path.join(d, path.basename(f))]).filter(([, p]) => fs.existsSync(p)).concat([[mine, f]]), path.join(OUT, 'fassungen', path.basename(f)));
    console.log(`Nebeneinander in sicht/fassungen/: ${now.map(f => path.basename(f)).join(', ')}`);
  }
  if (VS) {
    const before = await tour(browser, buildRef(VS), path.join(OUT, 'vorher'), `vorher (${VS})`);
    const changed = [];
    for (const f of now) {
      const old = path.join(OUT, 'vorher', path.basename(f));
      if (fs.existsSync(old) && fs.readFileSync(old).equals(fs.readFileSync(f))) continue;
      changed.push(path.basename(f));
      await compare(browser, old, f, path.join(OUT, 'vergleich', path.basename(f)), VS);
    }
    fs.rmSync(path.join(OUT, '.vs-dist'), { recursive:true, force:true });
    // Alte Einträge (zwei Wochen nicht gebraucht) räumen
    for (const f of fs.readdirSync(CACHE)) { const p = path.join(CACHE, f); if (Date.now() - fs.statSync(p).mtimeMs > 14 * 864e5) fs.rmSync(p, { force:true }); }
    console.log(before.length ? (changed.length ? `Geändert gegenüber ${VS} (${changed.length}), Vergleich in sicht/vergleich/:\n  ${changed.join('\n  ')}` : `Keine Änderung gegenüber ${VS}.`) : `Vergleich mit ${VS} nicht möglich.`);
  }
  await browser.close();
})();
