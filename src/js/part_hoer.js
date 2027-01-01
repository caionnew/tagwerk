/* ---------- Hören und Sprechen aus einem Guss (seit 26.12.56) ----------
   Konzept, Zahlen und alle Kombinationen: docs/HOEREN.md. Hier steht, was alle Hörübungen gemeinsam haben:
   - eine Stufe aus zwei Zutaten: Sprache (s: was gesagt wird) und Vortrag (v: Tempo und Sprechweise). Schwierigkeit = s + v, in Stufen
     des Referenzrahmens (2 A2, 3 B1, 4 B2, 5 C1). Gezeigt wird immer nur die Summe; getrennt sind die Zutaten nur im Hintergrund.
   - deine Werte je Sprache: h, wie viel du verstehst, und g, was schwerer Vortrag dich mehr kostet als üblich
     (DB.ear[Sprache]: h, g, n Antworten, s Antworten je fertiger Stufe, c je Paar aus Sprache und Vortrag), gelernt aus jeder Antwort, die sich werten lässt
   - ein Tempo für die Stimme des Geräts und ein „Langsam“
   Wer eine neue Hörübung baut, nimmt diese Funktionen und keine eigenen Zahlen. */
const LEVELS = ['A2', 'A2+', 'B1', 'B1+', 'B2', 'B2+', 'C1'];
// Halbe Stufen: 0 A2 bis 6 C1
const levelStep = v => Math.max(0, Math.min(6, Math.floor((v - 2) * 2 + 1e-9))), levelName = v => LEVELS[levelStep(v)];

/* ----- Schwierigkeit ----- */
// Tempo: Silben je Sekunde mit allen Pausen, 1 ist normal (Schwedisch: Radionachrichten, Spanisch: Gespräche; docs/RESEARCH.md). Ein Fünftel
// langsamer macht eine halbe Stufe leichter, ein Fünftel schneller eine halbe schwerer. Langsam sprechen macht schwere Wörter nicht leicht,
// darum nach unten höchstens eine halbe.
const TON_NORM = { sv:4.4, es:5.2 };
const tonSyl = (lang, body) => (lang === 'es' ? (body.toLowerCase().replace(/qu|gu(?=[eiéí])/g, 'k').match(/[aeiouáéíóúü]+/g) || []) : (body.toLowerCase().match(/[aeiouyåäöé]/g) || [])).length;
const tonTempo = (lang, body, e) => tonSyl(lang, body) / Math.max(1, e.t[e.t.length - 1] - e.t[0]) / TON_NORM[lang];
const paceShift = q => Math.max(-0.5, Math.min(0.75, 2.5 * (q - 1)));
// Sprechweise: deutlich, locker (Schwedisch im Alltag: å, dom), verschliffen (cansao, pa)
const STYLE = { klar:0, locker:0.25, frei:0.5 };
// Ganzer Text: STUFEN (tools/stufen.js) sagt, wie schwer er zu lesen ist; beim Hören kommt die Aufnahme dazu. Liest das Gerät, zählt der Text
// level: die Handstufe, falls ein Text noch nicht in STUFEN steht
const textDiff = (lang, id, body, hear, level) => { const e = hear && tonEntry(`${lang}:${id}`, body); return { s:STUFEN[`${lang}:${id}`] || { A2:2.25, B2:4.25, C1:5.25 }[level] || 3.25, v:e ? paceShift(tonTempo(lang, body, e)) : 0 }; };
const textScore = (lang, id, body, hear, level) => { const d = textDiff(lang, id, body, hear, level); return d.s + d.v; };
const textStep = (lang, t, hear) => levelStep(textScore(lang, t.id, t.body, hear, t.level));
const textLevel = (lang, t, hear) => LEVELS[textStep(lang, t, hear)];
// Eine Reihe hat eine Stufe, das Mittel ihrer Teile
const seriesLevel = (lang, s, hear) => levelName(s.parts.reduce((a, p, i) => a + textScore(lang, `${s.id}-${i + 1}`, p.body, hear, s.level), 0) / s.parts.length);
// Einzelner Satz zum Aufschreiben: Schwer ist vor allem, wie viel man auf einmal behalten muss. q: Tempo (1 normal)
const sayDiff = (words, q, style) => ({ s:2.1 + 0.19 * words, v:paceShift(q) + (STYLE[style] || 0) });

/* ----- Deine Hörstufe ----- */
// Bei passender Schwierigkeit kommen beim ersten Hören etwa 87 % der Wörter an (AT), eine Stufe schwerer 64 % (STEEP). Jede Antwort schiebt
// deine Werte um den Unterschied zwischen gehört und erwartet, anfangs stärker (K0). War der Vortrag schwer, geht ein Teil an g. Simuliert:
// ein Satz am Tag findet h in gut einem Monat, eine Runde am Tag in einer Woche, danach schwankt es um 0,16; g braucht rund 100 Antworten.
const HEAR = { K:0.25, K0:0.5, STEEP:1.35, AT:1.9, G:0.8, OLD:[0, 2.6, 2.95, 3.4, 4, 4.7] };
const hearP = d => 1 / (1 + Math.exp(-(HEAR.STEEP * d + HEAR.AT)));
const earOf = lang => (DB.ear && DB.ear[lang]) || {};
// Vorher: die Stufe 1 bis 5 des Hördiktats (l), sonst was die App über deine Sätze weiß
const hearLvl = lang => { const L = earOf(lang); return L.h || HEAR.OLD[L.l] || { grund:2.6, mittel:2.95, fort:3.4 }[measuredNiv(lang)] || 2.95; };
// z: wie schwer der Vortrag ist, 1 bei einer halben Stufe. Für dich zählt er g·z mehr (oder weniger)
const hearZ = d => Math.min(1.5, Math.max(0, d.v) / 0.5), hearFor = (lang, d) => d.s + d.v + (earOf(lang).g || 0) * hearZ(d);
// d Schwierigkeit { s, v }, y gehörter Anteil (0 bis 1), guess: was man auch ohne Hören richtig hätte (Auswahlfragen), w Gewicht
function hearNote(lang, d, y, guess = 0, w = 1){
  const L = earLog(lang), h = hearLvl(lang), n = L.n || 0, z = hearZ(d), r3 = x => Math.round(x * 1000) / 1000;
  // Ein Ausreißer (Lärm, abgelenkt) reißt die Stufe nicht um: je Antwort höchstens 0,05, anfangs mehr
  const top = 0.05 + 0.3 / (1 + n / 5), e = w * Math.max(-top, Math.min(top, (HEAR.K + HEAR.K0 / (1 + n / 5)) * (y - guess - (1 - guess) * hearP(h - hearFor(lang, d)))));
  L.h = r3(Math.max(2, Math.min(5.5, h + e * (1 - 0.4 * z)))); if (z) L.g = r3(Math.max(-0.6, Math.min(1, (L.g || 0) - HEAR.G * z * e))); L.n = n + 1; delete L.l; delete L.p;
  // Antworten je fertiger Stufe; je Paar aus Sprache und Vortrag dazu der gehörte Anteil (bei Auswahlfragen ohne das Geratene)
  const st = hearStep(d.s + d.v); L.s = L.s || {}; L.s[st] = (L.s[st] || 0) + 1;
  const C = L.c = L.c || {}, k = hearCell(d), c = C[k] = C[k] || [0, 0]; c[0]++; c[1] = Math.round((c[1] + Math.max(0, (y - guess) / (1 - guess))) * 100) / 100;
}
// Gezeigt wird die Stufe erst, wenn sie auf etwas beruht
const hearShown = lang => { const L = earOf(lang); return L.h && L.n >= 12 ? levelName(L.h) : ''; };
// Was am besten passt: der kleinste Abstand zu deiner Stufe. So ist möglichst nur eines von beidem schwer: Zu einem schweren Text passt ruhiger
// Vortrag, zu einem leichten schneller
const hearFit = (lang, d) => Math.abs(hearFor(lang, d) - hearLvl(lang));

/* ----- In „Fortschritt“: eine Zeile (seit 26.12.65, vorher eine Matrix aus Sprache und Vortrag) ----- */
// Gezeigt wird nur die fertige Stufe, in der Text und Vortrag schon zusammengezählt sind, dieselbe wie auf den Karten. Leichteres zählt zu A2+
const hearStep = v => Math.max(1, levelStep(v)), hearShare = (lang, k, more = 0) => hearP(hearLvl(lang) - 2.25 - k / 2 - more);
// Im Hintergrund bleiben die Zutaten getrennt, sonst wäre nicht zu erkennen, woran es liegt. Erste Ziffer Sprache (B1, B2, C1), zweite
// Vortrag (ruhig, normal, schnell, wie unter Freunden)
const hearCell = d => `${d.s < 4 ? 0 : d.s < 5 ? 1 : 2}${d.v <= -0.15 ? 0 : d.v < 0.15 ? 1 : d.v < 0.6 ? 2 : 3}`;
// Ein Satz nur, wenn schneller Vortrag dich spürbar mehr kostet als üblich (g) und genug Schnelles dabei war
function hearFastHtml(lang){
  const L = earOf(lang), n = Object.entries(L.c || {}).reduce((a, [k, c]) => a + (k[1] > '1' ? c[0] : 0), 0), k = hearStep(L.h), a = hearShare(lang, k), b = hearShare(lang, k, L.g || 0);
  return n >= 10 && a - b >= 0.05 ? `<p class="lead-s">Schnelles ${lang === 'es' ? 'Spanisch' : 'Schwedisch'} kostet dich mehr als üblich: Auf ${LEVELS[k]} verstehst du dann eher ${pct(b)} als ${pct(a)}. Die App wählt dafür leichtere Texte.</p>` : '';
}
function hearLevelsHtml(lang){
  const L = earOf(lang), lv = hearShown(lang), ks = [1, 2, 3, 4, 5, 6]; if (!lv) return '';
  const sn = snapAgoAt(lang, 30), ago = sn && sn.s.hl ? sn : null;
  return `<h3 class="grp">Hören: ${lv}${ago && levelName(ago.s.hl) !== lv ? `, vor ${ago.d} Tagen ${levelName(ago.s.hl)}` : ''}</h3><section class="chart hlv"><table aria-label="Anteil der Wörter, die du beim ersten Hören verstehst, je Stufe geschätzt"><thead><tr>${ks.map(k => `<th scope="col">${LEVELS[k]}</th>`).join('')}</tr></thead><tbody><tr>${ks.map(k => { const p = hearShare(lang, k); return `<td class="${(L.s || {})[k] ? 'on' : ''}" style="--p:${p.toFixed(2)}">${Math.round(p * 100)}</td>`; }).join('')}</tr></tbody></table>
    ${hearFastHtml(lang)}<p class="legend">Prozent der Wörter, die du beim ersten Hören verstehst, geschätzt aus ${plural(L.n, 'Antwort', 'Antworten')}. In der Stufe stecken Text und Tempo. Kräftig: Stufen, auf denen du schon geantwortet hast.</p></section>`;
}

/* ----- Stimme des Geräts ----- */
// Ein Tempo für alle Übungen: 0,85 um A2+, 1 ab B2. „Langsam“ ist überall dasselbe, bei Aufnahmen etwas schneller, gedehnt klingen sie sonst dumpf
const voiceRate = lang => Math.round(Math.max(0.85, Math.min(1, 0.85 + 0.1 * (hearLvl(lang) - 2.5))) * 100) / 100;
const VOICE_SLOW = 0.68, TON_SLOW = 0.76;
// Sätze im Hördiktat: kurze schneller, lange ruhiger, sodass Sprache und Tempo zusammen zu deiner Stufe passen
const sentRate = (lang, words) => Math.round(Math.max(0.85, Math.min(1.1, 1 + (hearLvl(lang) - sayDiff(words, 1, 'klar').s) / 2.5)) * 100) / 100;

/* ----- Im Tagwerk (seit 26.12.58): alle zwei bis drei Tage zum Schluss ein Text zum Hören, mit seinen Fragen -----
   Aufgabe { type:'hoer', t:Kennung }, immer die letzte. Sie zeigt nur eine Karte; gehört und gefragt wird im gewohnten Leser
   (part_read.js, „Nur hören“), der mit T.back 'run' hierher zurückführt. Das Ergebnis steht dort (DB.used.texts), am Tagwerk ändert es
   nichts: Zugehört ist zugehört. DB.ear[Sprache].z: Tag des letzten Hörstücks. */
const HEAR_GAP = 2, HEAR_MAX = 150, HEAR_AGAIN = 60, SERIES_AGAIN = 180;
const textDur = e => e.t[e.t.length - 1] - e.t[0], fmtDur = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
// Eine fertige Reihe noch einmal: ein halbes Jahr nach dem letzten Teil wieder von vorn, dann Teil für Teil. on: Der erste Teil ist neuer als
// der letzte, es läuft also schon; weiter geht es, wo das Datum zurückspringt. Ein einzeln nachgelesener Teil fängt nichts an
function seriesAgain(lang, s){
  const seen = (DB.used && DB.used.texts) || {}, d = s.parts.map((_, i) => (seen[`${lang}:${partId(s, i)}`] || {}).last || ''), on = d[0] > d[d.length - 1];
  if (!on && !(dayDiff(today(), d.reduce((m, x) => (x > m ? x : m))) >= SERIES_AGAIN)) return null;
  return { t:partText(s, on ? d.findIndex((x, i) => i > 0 && x < d[i - 1]) : 0), on };
}
// Was in Frage kommt: Texte und Dialoge mit Aufnahme bis zweieinhalb Minuten, noch nicht gehört, von einer Reihe nur der nächste Teil. Für
// Reihen gilt die Grenze nicht: Ein Teil, der ein paar Sekunden zu lang ist, hielte sonst alle nach ihm auf (La guerra larga ab Teil 10).
// Ist alles gehört, das am längsten Vergangene, dann auch fertige Reihen (seriesAgain), eine laufende vor allem anderen. Zuerst, was zur
// Hörstufe passt; eine begonnene Reihe geht vor, eine neue fängt nicht so leicht an
function hearPool(lang){
  const seen = (DB.used && DB.used.texts) || {}, ok = t => { const e = tonEntry(`${lang}:${t.id}`, t.body); return !!e && (!!t.series || textDur(e) <= HEAR_MAX); };
  const all = TEXTS[lang].map(t => ({ t, plus:0 }));
  seriesList(lang).forEach(s => { const st = seriesState(lang, s); if (!st.all) all.push({ t:partText(s, st.next), plus:st.n ? (dayDiff(today(), st.last) <= 21 ? -0.4 : 0) : 0.2 }); });
  DIALOGE[lang].forEach(d => { if (dlgEntry(lang, d)) all.push({ t:dlgText(lang, d), plus:0 }); });
  const can = all.filter(x => ok(x.t)), last = t => (seen[`${lang}:${t.id}`] || {}).last || '', fresh = can.filter(x => !last(x.t));
  const far = x => hearFit(lang, pieceDiff(lang, x.t)) + x.plus;
  if (fresh.length) return fresh.sort((a, b) => far(a) - far(b)).map(x => x.t);
  const old = can.filter(x => dayDiff(today(), last(x.t)) >= HEAR_AGAIN).map(x => ({ t:x.t, on:false }));
  seriesList(lang).forEach(s => { const a = seriesState(lang, s).all && seriesAgain(lang, s); if (a && ok(a.t)) old.push(a); });
  return old.sort((a, b) => +b.on - +a.on || last(a.t).localeCompare(last(b.t))).map(x => x.t);
}
// Ist heute einer dran? Zwei Tage Abstand, drei, wenn heute schon die andere Sprache einen hatte: So wechseln sie sich ab
function hearDue(lang){
  if (!tonCan() || !TON.list || BANK[lang].filter(i => stOf(i.id)).length < 20) return false;
  const other = lang === 'sv' ? 'es' : 'sv', z = earOf(lang).z, wait = z ? dayDiff(today(), z) : HEAR_GAP;
  return wait >= HEAR_GAP + (earOf(other).z === today() ? 1 : 0) && hearPool(lang).length > 0;
}
// Beim Start festlegen (die Tageskarte rechnet den Plan bei jedem Zeichnen neu) und die Aufnahme schon holen
function hearFill(lang, queue){
  const i = queue.findIndex(ex => ex.type === 'hoer'); if (i < 0) return;
  const t = hearPool(lang)[0]; if (!t) { queue.splice(i, 1); return; }
  queue[i].t = t.id; tonBlob(tonEntry(`${lang}:${t.id}`, t.body)).catch(() => {});
}
const hearRes = (lang, id) => { const d = ((DB.used && DB.used.texts) || {})[`${lang}:${id}`]; return d && d.last === today() ? d : null; };
function hearRunHtml(r, ex){
  const lang = r.lang, t = pieceById(lang, ex.t), e = tonEntry(`${lang}:${ex.t}`, t.body), s = t.series && seriesById(lang, t.series), d = hearRes(lang, ex.t);
  const tags = [s ? `${esc(s.title)}, Teil ${t.part + 1}` : esc(t.topic), s ? seriesLevel(lang, s, true) : t.dlg ? dlgLevel(lang, t.dlg) : textLevel(lang, t, true), e ? fmtDur(textDur(e)) : ''].filter(Boolean);
  const btn = d ? '<button type="button" class="primary" data-a="hoerdone">Weiter</button>' : '<button type="button" class="ghost" data-a="hoerskip">Heute nicht</button><button type="button" class="primary" data-a="hoergo">Zuhören</button>';
  return runBar(r) + `<section class="ex hoer"><p class="kicker">Zum Schluss: zuhören</p><div class="tchips">${tags.map(x => `<span class="tag">${x}</span>`).join('')}</div>
    <h2 class="rtitle" lang="${lang}">${hangLead(esc(t.title))}</h2>${s && !d ? seriesRecap(t, lang) : ''}
    <p class="hint">${d ? `Gehört, ${d.best} von ${t.q.length} Fragen richtig.` : t.dlg ? `${esc(t.dlg.sit)} Danach kommen drei Fragen.` : `Der Text bleibt verborgen, danach kommen ${t.q.length === 2 ? 'zwei' : 'drei'} Fragen.`}</p></section><div class="actionbar"><div class="in">${btn}</div></div>`;
}
// Zurück ins Tagwerk: gehört (dann zählt der Tag für den Abstand) oder heute nicht (dann kommt morgen wieder eines)
function hearLeave(r, skip){
  const ex = r.queue[r.idx]; if (!ex || ex.type !== 'hoer') return;
  const t = pieceById(r.lang, ex.t), d = hearRes(r.lang, ex.t); stopReading(); dlgStop();
  if (!skip && d) { earLog(r.lang).z = today(); r.hoer = { t:ex.t, s:d.best, n:t.q.length }; }
  ex.got = 'done'; runStep(r);
}
// Am Rundenende: was du gehört hast, antippen führt zum Text, zum Nachlesen, und von dort zurück zur Auswertung (seit 26.12.69)
function hearDoneHtml(r){
  const t = r.hoer && pieceById(r.lang, r.hoer.t); if (!t) return '';
  return `<h2 class="grp">Zugehört</h2><div class="rows">${row(t.dlg ? 'dlgopen' : 'textopen', t.title, `${r.hoer.s} von ${r.hoer.n} Fragen richtig`, ` data-id="${esc(t.dlg ? t.dlg.id : t.id)}" data-back="runDone"`, t.dlg ? 'dlg' : 'book')}</div>`;
}
