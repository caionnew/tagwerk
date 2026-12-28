/* ---------- Ansichten ---------- */
const FOCUS_VIEWS = ['run', 'runDone', 'radio', 'texts', 'series', 'text', 'shadow', 'write', 'tell', 'dlgs', 'dlg', 'own', 'tat', 'pickTopic', 'pickGen', 'settings', 'ref'];
const linkWords = (text, lang) => String(text).split(' ').map(w => /[A-Za-zÀ-ÿ0-9]/.test(w) ? `<span data-a="lookup" data-w="${esc(wordCore(w))}">${esc(w)}</span>` : esc(w)).join(' ');
function monthRecap(){
  const t = today(), day = Number(t.slice(8, 10));
  // Nach dem ersten Tagwerk des Monats steht die Bilanz am Rundenende (monthCard); hier dann nicht noch einmal
  if (day > 7 || (DB.used && (DB.used.monthShown || '') >= t.slice(0, 7))) return '';
  const y = Number(t.slice(0, 4)), m = Number(t.slice(5, 7));
  const pm = m === 1 ? 12 : m - 1, py = m === 1 ? y - 1 : y, prefix = `${py}-${String(pm).padStart(2, '0')}-`;
  let days = 0, n = 0, secs = 0, mat = 0;
  Object.keys(DB.log).filter(k => k.startsWith(prefix)).forEach(k => {
    let any = false;
    ['sv', 'es'].forEach(l => { const x = dayLog(k, l); if (x.n) { any = true; n += x.n; } secs += x.secs || 0; mat += x.mat || 0; });
    if (any) days++;
  });
  if (!n) return '';
  let yearLine = '';
  if (m === 1) {
    let yd = 0, yn = 0, ys = 0, ym = 0;
    Object.keys(DB.log).filter(k => k.startsWith(`${y - 1}-`)).forEach(k => { let any = false; ['sv', 'es'].forEach(l => { const x = dayLog(k, l); if (x.n) { any = true; yn += x.n; } ys += x.secs || 0; ym += x.mat || 0; }); if (any) yd++; });
    if (yd) yearLine = `<p class="recap"><b>Dein Jahr ${y - 1}:</b> an ${plural(yd, 'Tag', 'Tagen')} geübt, ${yn.toLocaleString('de-DE')} Aufgaben${ys ? `, ${fmtMin(ys)}` : ''}${ym ? `, ${plural(ym, 'Satz', 'Sätze')} neu gefestigt` : ''}.</p>`;
  }
  return yearLine + `<p class="recap"><b>${MONTHS_FULL[pm - 1]}:</b> an ${plural(days, 'Tag', 'Tagen')} geübt, ${n} Aufgaben${secs ? `, ${fmtMin(secs)}` : ''}${mat ? `, ${plural(mat, 'Satz', 'Sätze')} neu gefestigt` : ''}.</p>`;
}
// Sprachschalter als Kürzel (seit 24.171.0; vorher „Svenska“ und „Español“ als große Pille links): steht rechts neben dem Zahnrad,
// auf „Heute“ in der Zeile des Grußes. Vorgelesen wird der Name der Sprache.
const langSeg = () => `<div class="langseg" role="radiogroup" aria-label="Sprache">${['sv', 'es'].map(k => `<button type="button" role="radio" aria-checked="${S.lang === k}" data-a="lang" data-l="${k}" lang="${k}" aria-label="${LANG[k].name}">${k.toUpperCase()}</button>`).join('')}</div>`;
const noticeHtml = () => (S.notice ? `<div class="notice ${S.notice.kind}" role="status"><span>${esc(S.notice.text)}</span>${S.notice.action ? `<button type="button" class="link" data-a="${S.notice.action.a}"${S.notice.action.l ? ` data-l="${S.notice.action.l}"` : ''}>${esc(S.notice.action.label)}</button>` : ''}</div>` : '');
const charbar = lang => `<div class="chars">${LANG[lang].chars.map(c => `<button type="button" class="ch" data-a="char" data-c="${c}" lang="${lang}" aria-label="${c} einfügen">${c}</button>`).join('')}</div>`;
const backBar = (title, to) => `<div class="backbar"><button type="button" class="x" data-a="tab" data-v="${to || 'extra'}" aria-label="Zurück">‹</button><h1 class="vt">${esc(title)}</h1></div>`;
const row = (a, title, desc, extra, ico) => `<button type="button" class="row${ICONS[ico || a] ? ' has-ico' : ''}" data-a="${a}"${extra || ''}>${ICONS[ico || a] ? `<span class="rico">${ICONS[ico || a]}</span>` : ''}<span class="txt"><span class="rt">${esc(title)}</span>${desc ? `<span class="rd">${esc(desc)}</span>` : ''}</span></button>`;

function tabs(){
  const nav = $('#tabs');
  const focus = FOCUS_VIEWS.includes(S.view);
  nav.hidden = focus;
  document.body.classList.toggle('focus', focus);
  if (focus) return;
  let active = S.view;
  if (S.view === 'runDone') active = S.run && S.run.kind === 'daily' ? 'home' : 'extra';
  const ring = tagRing();
  const ringSvg = ring ? `<svg class="tring${ring.f >= 1 ? ' full' : ''}" viewBox="0 0 32 32" aria-hidden="true"><circle class="tr-bg" cx="16" cy="16" r="14"/><circle class="tr-fg" cx="16" cy="16" r="14" stroke-dasharray="${(2 * Math.PI * 14 * ring.f).toFixed(1)} 99" transform="rotate(-90 16 16)"/>${ring.f >= 1 ? '<circle class="tr-ok" cx="27" cy="5" r="5"/><path class="tr-ck" d="M24.7 5.1l1.6 1.6 2.9-3.1"/>' : ''}</svg>` : '';
  const say = v => (v === 'home' && ring ? ` aria-label="Heute, Tagwerk ${ring.f >= 1 ? 'erledigt' : `zu ${pct(ring.f)} erledigt`}"` : '');
  nav.innerHTML = `<span class="tabind" aria-hidden="true"></span>` + [['home','Heute'], ['extra','Üben'], ['progress','Fortschritt']].map(([v, l]) => `<button type="button" data-a="tab" data-v="${v}"${active === v ? ' aria-current="page"' : ''}${say(v)}>${v === 'home' ? ringSvg : ''}${ICONS[v]}<span>${l}</span></button>`).join('');
  tabIndicator(nav);
}
// Markierung des Reiters gleitet zum neuen (seit 24.172.0; vorher Fläche am Knopf, die beim Wechsel sprang): eigene Fläche hinter
// den Knöpfen, beim Neuzeichnen von der letzten Stelle aus (TABIND). Ohne Bewegung (reduzierte Bewegung) springt sie.
// Seit 24.175.0 steht die neue Fläche erst ohne Übergang an der alten Stelle (bis dahin glitt sie bei jedem Neuzeichnen vom linken
// Rand herein, weil die frisch eingesetzte Fläche bei 0 begann), und bei geänderter Breite des Fensters misst sie neu.
let TABIND = null;
function tabIndicator(nav){
  const ind = nav.querySelector('.tabind'), cur = nav.querySelector('[aria-current]');
  if (!ind || !cur || !nav.getBoundingClientRect().width) { if (ind) ind.hidden = true; TABIND = null; return; }
  const nb = nav.getBoundingClientRect(), cb = cur.getBoundingClientRect(), x = cb.left - nb.left, w = cb.width, prev = TABIND;
  TABIND = { x, w };
  const from = prev && !calmMotion() ? prev : TABIND;
  ind.style.transition = 'none'; ind.style.transform = `translateX(${from.x}px)`; ind.style.width = `${from.w}px`;
  void ind.offsetWidth; ind.style.transition = '';
  ind.style.transform = `translateX(${x}px)`; ind.style.width = `${w}px`;
}
// Neue Breite (Drehen, geteilter Bildschirm): ohne Gleiten an die neue Stelle
function tabResize(){ const nav = $('#tabs'); if (!nav || nav.hidden) return; TABIND = null; tabIndicator(nav); }
// Ring um „Heute“ in der Leiste unten (seit 24.172.0): wie weit das Tagwerk des Tages ist (erste Versuche), sobald es begonnen hat,
// voll mit Haken, wenn es erledigt ist. Vorher nichts, damit er nicht drängelt.
function tagRing(){
  if (DB.done[today()]) return { f:1 };
  const od = openDaily(); if (!od || !od.queue || !od.queue.length) return null;
  const first = od.queue.filter(ex => !ex.requeue).length, done = od.queue.slice(0, od.idx).filter(ex => !ex.requeue).length;
  return first ? { f:Math.min(0.99, done / first) } : null;
}
const GEAR = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>';
const gearBtn = () => `<button type="button" class="iconbtn" data-a="settings" aria-label="Einstellungen">${GEAR}</button>`;
// Werkzeuge oben rechts (Sprache, Einstellungen); links der Titel des Reiters, auf „Heute“ der Gruß
const toolsHtml = (seg = langSeg()) => `<div class="tools">${seg}${gearBtn()}</div>`;
// Fortschritt (seit 24.172.0): derselbe Schalter oben rechts mit „Alle“ für den Überblick, statt der Reiterleiste darunter.
// SV und ES setzen wie bisher auch die Sprache der App (ptab), „Alle“ nur die Ansicht.
const progSeg = tab => `<div class="langseg" role="radiogroup" aria-label="Ansicht">${[['all', 'Alle', 'Überblick, beide Sprachen'], ['sv', 'SV', LANG.sv.name], ['es', 'ES', LANG.es.name]].map(([k, l, say]) => `<button type="button" role="radio" aria-checked="${tab === k}" data-a="ptab" data-t="${k}"${k === 'sv' || k === 'es' ? ` lang="${k}"` : ''} aria-label="${say}">${l}</button>`).join('')}</div>`;
// Woche oben rechts auf der Tageskarte (seit 24.171.0, vorher im Kopf neben dem Gruß): Der heutige Punkt füllt sich mit dem
// Tagwerk, die Serie zählt Tagwerke. Dieselbe Kodierung wie die Übungstage (gefüllt = Tagwerk, Farbe = Sprache, beide geteilt;
// Rand = nur geübt; gestrichelt = Pausetag, die Serie hält). Quadrate und Serie führen zum Kalender; vorgelesen wird nur das erste.
function weekStrip(){
  // Die letzten sieben Tage bis heute (statt Kalenderwoche): auch montags aussagekräftig
  const sd = streakData(), t = today(), y = addDays(t, -1);
  const cells = Array.from({ length:7 }, (_, i) => addDays(t, i - 6)).map(ds => {
    const sv = dayPracticed(ds, 'sv'), es = dayPracticed(ds, 'es');
    let cls = '';
    if (DB.done[ds]) { const a = doneIn(ds, 'sv'), b = doneIn(ds, 'es'); cls = a && b ? 'db' : a ? 'ds' : b ? 'de' : sv && es ? 'db' : sv ? 'ds' : 'de'; }
    else if (sv || es) cls = sv && es ? 'pb' : sv ? 'ps' : 'pe';
    else if (sd.free.has(ds)) cls = 'fr';
    return `<span class="wk${cls ? ' ' + cls : ''}${ds === t ? ' now' : ''}${ds > t ? ' fut' : ''}${ds === t && S.justDone === t ? ' fillnow' : ''}"><i></i></span>`;
  }).join('');
  const risk = sd.current && !DB.done[t] && sd.free.has(y);
  // Ab „Mittel“ in der Zielsprache (STREAK_TL); vorgelesen wird weiter das Deutsche (aria-label)
  const tl = tlPref() !== 'grund' && STREAK_TL[S.lang];
  const cap = sd.current ? (tl ? tl.n(sd.current) : `${sd.current} in Folge`) : tl ? tl.start : 'Serie startet heute';
  const label = `${plural(sd.current, 'Tag', 'Tage')} in Folge${DB.done[t] ? ', heute erledigt' : risk ? ', gestern war dein Pausetag, heute braucht es ein Tagwerk' : ''}`;
  return {
    strip:`<button type="button" class="weekstrip" data-a="tab" data-v="progress" aria-label="${label}. Zum Kalender"><span class="wks">${cells}</span></button>`,
    count:`<button type="button" class="wkc${risk ? ' warn' : ''}" data-a="tab" data-v="progress" tabindex="-1" aria-hidden="true"${tl ? ` lang="${S.lang}"` : ''}>${risk ? (tl ? tl.risk : 'heute nötig') : cap}</button>`
  };
}
function findHtml(lang){
  // Offene Reihe: Fortsetzung statt Fundstück (part_series.js)
  const cont = seriesContinue(lang); if (cont) return cont;
  if (lang === 'es' && uvasOn()) return uvasHtml();
  const f = fundstueck(lang, today(), new Date());
  if (f.kind === 'event') {
    const when = f.diff === 0 ? 'heute' : f.diff === 1 ? 'morgen' : `in ${f.diff} Tagen`;
    return `<section class="find"><p class="find-k">${lang === 'sv' ? 'Bald in Schweden' : 'Bald in der spanischsprachigen Welt'} · ${when}</p>
      <p class="find-h">${esc(f.ev[0])}<span class="find-d"> · ${f.dt.getDate()}. ${MONTHS_FULL[f.dt.getMonth()]}</span></p>
      <p class="find-t">${esc(f.ev[2])}</p>
      <div class="find-p"><span class="wordrow" lang="${lang}">${hangLead(linkWords(f.ev[3], lang))}</span>${speakBtn(f.ev[3], lang)}<span class="find-g">${esc(f.ev[4])}</span></div>
      <button type="button" class="link find-more" data-a="ref" data-r="feasts">Alle Feste im Jahr</button></section>`;
  }
  if (f.kind === 'recall') {
    const open = S.findOpen === f.item.id;
    const ago = f.ago < 14 ? `vor ${f.ago} Tagen` : f.ago < 60 ? `vor ${Math.round(f.ago / 7)} Wochen` : `vor ${Math.round(f.ago / 30)} Monaten`;
    return `<section class="find"><p class="find-k">Erinnerst du dich? · zuletzt ${ago} geübt</p>
      <p class="find-h find-de" lang="de">${esc(f.item.de)}</p>
      ${open ? `<div class="find-p reveal"><span class="wordrow" lang="${lang}">${hangLead(linkWords(f.item.target, lang))}</span>${speakBtn(f.item.target, lang)}</div>` : `<button type="button" class="link" data-a="findopen" data-id="${f.item.id}">Auflösen</button>`}</section>`;
  }
  if (f.kind === 'kultur' && f.hit) kulturSeen(f.e.id);
  if (f.kind === 'kultur') return `<section class="find"><p class="find-k">Land & Leute · ${esc(f.why || KULTUR_CATS[f.e.cat])}</p>${kulturBody(f.e, lang, true)}<button type="button" class="link find-more" data-a="ref" data-r="kultur">Alle ${KULTUR[lang].length} ansehen</button></section>`;
  const ff = f.ff;
  return `<section class="find"><p class="find-k">Falscher Freund</p>
    <p class="find-h"><span class="wordrow" lang="${lang}">${esc(ff[0])}</span> = ${esc(ff[1])}</p>
    <p class="find-t">${ruleHtml(ff[2], lang)}.</p>
    <button type="button" class="link find-more" data-a="ref" data-r="friends">Alle ${FALSE_FRIENDS[lang].length} falschen Freunde</button></section>`;
}
function backupHint(){
  const tot = lifeTotals(), t = today();
  if (tot.dayCount < 30) return '';
  const since = DB.lastBackup ? dayDiff(t, DB.lastBackup) : tot.dayCount;
  const nag = DB.used && DB.used.backupNag;
  if (since < 90 || (nag && dayDiff(t, nag) < 30)) return '';
  return `<div class="notice ok"><span>${DB.lastBackup ? `Dein letztes Backup ist ${Math.round(since / 30)} Monate her.` : `Du übst seit ${tot.dayCount} Tagen und hast noch kein Backup.`}</span><button type="button" class="link" data-a="export">Sichern</button><button type="button" class="link dim" data-a="nagoff">Später</button></div>`;
}
// Leiste der Tageskarte (seit 24.171.0): zeigt Anteile, nie die Reihenfolge (die Runde mischt die Aufgaben selbst). Vorher die
// Arten (Wiederholungen, neue Sätze, Grammatik) in den Farben ihrer Zahlen darüber, während des Tagwerks vorn das Erledigte nach
// Ergebnis und dahinter der Rest nach Art, danach richtig, fast richtig und falsch in den Farben der Fortschrittsleiste der Runde.
function tagBar(parts, aria, tag = 'div'){
  const n = parts.reduce((a, x) => a + x[0], 0); if (!n) return '';
  return `<${tag} class="tbar${n > 44 ? ' d2' : n > 30 ? ' d1' : ''}" ${aria ? `role="img" aria-label="${esc(aria)}"` : 'aria-hidden="true"'}>${parts.map(([k, cls]) => `<i class="seg ${cls}"></i>`.repeat(k)).join('')}</${tag}>`;
}
// Ergebnis des heutigen Tagwerks einer Sprache ([richtig, fast richtig, falsch] der ersten Versuche, DB.tagRes seit 24.171.0;
// gilt nur für den Tag, an dem es gemacht wurde). Ohne Eintrag (Tagwerk vor dem Update) steht nur „Heute“ mit den Zahlen.
function tagResHtml(lang){
  const x = DB.tagRes && DB.tagRes.d === today() && DB.tagRes[lang];
  if (!Array.isArray(x) || !(x[0] + x[1] + x[2])) return '';
  const [ok, near, bad] = x, words = [ok && `${ok} richtig`, near && `${near} fast richtig`, bad && `${bad} falsch`].filter(Boolean);
  // Beschriftet wird, was nicht richtig war (am Ende der Leiste); Farbe allein reicht nicht (Rot und Grün, gleich hell im Dunkeln)
  const key = near || bad ? [near && `<span class="tk-near">${near} fast richtig</span>`, bad && `<span class="tk-bad">${bad} falsch</span>`].filter(Boolean).join(' · ') : '<span class="tk-ok">alles richtig</span>';
  const segs = [[ok, 's-ok'], [near, 's-near'], [bad, 's-bad']], say = `Tagwerk: ${words.join(', ')}`;
  // Seit 26.12.33 führt die Leiste zurück zum Rundenende. Tagwerke von vor dem Update haben keins, dort bleibt sie ein Bild.
  return tagEnd(lang) ? `<button type="button" class="tagres" data-a="tagend" aria-label="${esc(say)}. Ergebnis ansehen">${tagBar(segs, '', 'span')}<span class="tbar-k" aria-hidden="true">${key}</span></button>`
    : `${tagBar(segs, say)}<p class="tbar-k" aria-hidden="true">${key}</p>`;
}
function viewHome(){
  const lang = S.lang;
  const od = openDaily();
  const running = od && od.lang === lang;
  const doneToday = doneIn(today(), lang), dayDone = !!DB.done[today()], doneOther = dayDone && !doneToday ? activeLangs().find(l => l !== lang && doneIn(today(), l)) : null;
  const intro = !(DB.used && DB.used.intro) ? `<section class="intro"><p class="intro-h">So funktioniert Tagwerk</p><p>Einmal am Tag eine Runde von 5 bis 10 Minuten. Jeder Satz kommt wieder, bevor du ihn vergessen würdest.</p><button type="button" class="link" data-a="introok">Verstanden</button></section>` : '';
  // Die Karte ist das Tagwerk von heute (24.171.0): oben was es ist und rechts die Woche, darunter was ansteht und der Start,
  // danach das Ergebnis. Datum, Sprachwahl, Länge (Einstellungen) und die Angebote für danach stehen nicht darin.
  const ws = weekStrip(), top = eb => `<div class="ctop"><p class="eyebrow">${eb}</p><div class="cwk">${ws.strip}${ws.count}</div></div>`;
  let card, more = '';
  if (running) {
    const left = od.queue.length - od.idx, marks = runMarks(od), got = { ok:0, near:0, bad:0, done:0 }, rest = { due:0, fresh:0, gen:0, hoer:0 };
    // Erledigt zählen die ersten Versuche (wie das Ergebnis danach); offen ist alles ab der Stelle, auch zweite Versuche, damit die
    // Felder zu „Noch … Aufgaben“ passen
    od.queue.forEach((ex, i) => {
      if (i < od.idx) { if (!ex.requeue) { const m = marks[i]; got[got[m] != null ? m : 'done']++; } return; }
      rest[ex.type === 'hoer' ? 'hoer' : ['gen', 'dict'].includes(ex.type) ? 'gen' : ex.id && stOf(ex.id) ? 'due' : 'fresh']++;
    });
    const n = got.ok + got.near + got.bad + got.done;
    const bar = tagBar([[got.ok, 's-ok'], [got.near, 's-near'], [got.bad, 's-bad'], [got.done, 's-done'], [rest.due, 't-due t-open'], [rest.fresh, 't-new t-open'], [rest.gen, 't-gen t-open'], [rest.hoer, 't-gen t-open long']], `${n} erledigt, noch ${left} offen`);
    card = `${top('Tagwerk läuft')}<p class="num">Noch ${plural(left, 'Aufgabe', 'Aufgaben')}</p>${bar}<p class="tbar-k" aria-hidden="true">noch etwa ${minutes(od.queue.slice(od.idx), od.lang)} Min.${rest.hoer ? ' · zum Schluss: zuhören' : ''}</p><button type="button" class="primary" data-a="daily">Fortsetzen</button>`;
  } else if (doneToday) {
    // Die andere Sprache erst hier, als Angebot: vorher wählt die App die Sprache des Tages nach Bedarf, und oben lässt sie sich wechseln
    const other = activeLangs().find(l => l !== lang), op = other && !doneIn(today(), other) ? dailyPlan(other) : null;
    const otherRow = op && op.queue.length ? `<button type="button" class="row" data-a="otherdaily" data-l="${other}"><span class="txt"><span class="rt">${LANG[other].deName}-Tagwerk zusätzlich</span><span class="rd">Etwa ${minutes(op.queue, other)} Minuten${[op.due ? plural(op.due, 'Wiederholung', 'Wiederholungen') : '', op.fresh ? plural(op.fresh, 'neuer Satz', 'neue Sätze') : '', op.genN ? plural(op.genN, 'Übung', 'Übungen') : ''].filter(Boolean).map((x, i) => (i ? ', ' : ': ') + x).join('')}.</span></span></button>` : '';
    card = `${top('Heute')}<p class="num">Tagwerk erledigt</p>${todayHtml(lang)}${tagResHtml(lang)}${postHomeHtml(lang)}`;
    // Die Angebote unter der Karte (seit 24.171.0): Die Karte zeigt, was erledigt ist, die Liste, was noch geht
    more = `<h2 class="grp">Wenn du noch Zeit hast</h2>
      <div class="rows offers">
        ${otherRow}
        ${focusRowHtml(lang)}
        <button type="button" class="row" data-a="tab" data-v="extra"><span class="txt"><span class="rt">Weiter üben</span><span class="rd">Kurze Runden, Grammatik, Lesen, Schreiben</span></span></button>
        ${(() => { const avail = BANK[lang].filter(i => !stOf(i.id)).length; if (!avail) return ''; const opts = [3, 6, 10].filter(n => n <= avail); if (!opts.length) opts.push(avail);
          return `<div class="row chiprow"><span class="txt"><span class="rt">Weitere neue Sätze lernen</span></span><span class="chips" role="group" aria-label="Wie viele?">${opts.map(n => `<button type="button" class="chip" data-a="moreNew" data-n="${n}">${n}</button>`).join('')}</span></div>`; })()}
      </div>`;
  } else {
    const p = dailyPlan(lang), lab = p.genLabels;
    // Drei Zahlen in den Farben der Leiste darunter: Sie sind ihre Legende. „Wiederholungen“ ist das längste Wort und bekommt die
    // breitere Spalte, sonst stößt es auf 360 px an „neuer Satz“. Das Hörstück zum Schluss zählt als Übung, dauert aber so lang wie
    // mehrere: letztes Feld als Strich, darunter was es ist (seit 26.12.74)
    const kp = [[p.due, p.due === 1 ? 'Wiederholung' : 'Wiederholungen', 't-due'], [p.fresh, p.fresh === 1 ? 'neuer Satz' : 'neue Sätze', 't-new'], [p.genN, p.genN === 1 ? 'Übung' : 'Übungen', 't-gen']].filter(x => x[0]);
    const genWhat = lab.length ? ` (${lab.length > 2 ? `${lab.slice(0, 2).join(', ')} und ${lab.length - 2} weitere` : lab.join(' und ')})` : '';
    const aria = `${plural(p.queue.length, 'Aufgabe', 'Aufgaben')}: ${[p.due && plural(p.due, 'Wiederholung', 'Wiederholungen'), p.fresh && plural(p.fresh, 'neuer Satz', 'neue Sätze'), p.genN && plural(p.genN, 'Übung', 'Übungen') + genWhat].filter(Boolean).join(', ')}`;
    card = `${top(`${doneOther ? 'Zusätzlich' : 'Tagwerk'} · etwa ${minutes(p.queue, lang)} Min.`)}${doneOther ? `<p class="hint mt-4">Dein Tagwerk für heute ist mit ${LANG[doneOther].deName} erledigt. Dieses ist freiwillig.</p>` : ''}
      ${kp.length ? `<div class="kpis today-kpis plan-kpis" style="grid-template-columns:${kp.map(x => (x[2] === 't-due' ? '1.25fr' : '1fr')).join(' ')}">${kp.map(([v, l, c]) => `<div><b class="${c}">${v}</b><span>${l}</span></div>`).join('')}</div>` : ''}
      ${tagBar([[p.due, 't-due'], [p.fresh, 't-new'], [p.genN - (p.hoer ? 1 : 0), 't-gen'], [p.hoer ? 1 : 0, 't-gen long']], aria)}${p.hoer ? '<p class="tbar-k" aria-hidden="true">Zum Schluss: zuhören</p>' : ''}
      ${(() => { const ft = focusTrap(lang); return ft ? `<p class="hint focusline"><button type="button" class="term" data-a="term" data-k="schwerpunkt">Schwerpunkt</button>: <b class="nobr">${esc(keepHyph(trapMeta(lang, ft).label))}</b> <button type="button" class="link" data-a="focusnext">Ändern</button></p>` : ''; })()}
      <button type="button" class="primary" data-a="daily">${LANG[lang].deName}-Tagwerk starten</button>`;
    // Nur, wenn wirklich kein Satz mehr offen ist. Bremst der Rückstand die neuen Sätze (newToday), steht nichts da (24.126.1):
    // Vorher hieß es dann „Gerade keine neuen Sätze, neue kommen, sobald du online bist“, mit Hunderten offener Sätze.
    if (!p.fresh && !BANK[lang].some(i => !stOf(i.id))) card += DB.settings.refill ? `<p class="hint">Gerade keine neuen Sätze, neue kommen, sobald du online bist.</p>` : `<p class="hint">Keine neuen Sätze mehr. <button type="button" class="link" data-a="tat">Beispielsätze suchen</button></p>`;
  }
  // Kopf in einer Zeile (seit 24.171.0): Gruß in der Zielsprache, rechts Sprache und Einstellungen. Das Datum stand bis 24.170
  // darunter (in der Zielsprache), die Woche daneben; die Woche steht jetzt auf der Karte, das Datum nicht mehr auf „Heute“.
  const hello = `<header class="hello">${greetHtml(lang)}${toolsHtml()}</header>`;
  return `${hello}${noticeHtml() || storeHint() || backupHint()}${intro}${monthRecap()}<section class="today hero"${skyHeroStyle(lang)}>${skyDecoHtml()}${card}</section>${more}${weakHtml(lang)}${findHtml(lang)}`;
}
// Was heute in dieser Sprache passiert ist: Zeit, Neues, Wiederholungen, alles Üben des Tages zusammen
// Schwerpunkt der Woche nach dem Tagwerk (seit 24.163.0; vorher stand er nur vor dem Tagwerk): Aufgaben seit Montag, gezählt wie in
// „Deine Zahlen“, und antippen für „Thema üben“ (10 Aufgaben)
function focusRowHtml(lang){
  const fw = focusWeek(lang); if (!fw.trap || !trapMeta(lang, fw.trap)) return '';
  const week = fw.n ? `Diese Woche ${plural(fw.n, 'Aufgabe', 'Aufgaben')}, ${fw.k} falsch` : 'Diese Woche noch keine Aufgabe';
  return `<button type="button" class="row" data-a="trapgo" data-l="${lang}" data-t="${fw.trap}"><span class="txt"><span class="rt">Schwerpunkt der Woche: ${esc(keepHyph(trapLabel(lang, fw.trap)))}</span><span class="rd">${week}. ${fw.n ? '10 weitere' : '10 Aufgaben'} üben</span></span></button>`;
}
// Kennzeichen am Thema in Listen (Rundenende, Themenliste in Fortschritt)
const focusTag = (lang, trap) => (trap && trap === focusTrap(lang) ? ' <span class="mfocus">Schwerpunkt</span>' : '');
function todayHtml(lang){
  const x = dayLog(today(), lang);
  if (!x.n) return '';
  const kp = [], mins = Math.round((x.secs || 0) / 60);
  if (mins >= 1) kp.push([mins, mins === 1 ? 'Minute' : 'Minuten']);
  if (x.fresh) kp.push([x.fresh, x.fresh === 1 ? 'neuer Satz' : 'neue Sätze']);
  if (x.rev) kp.push([`${x.revOk || 0} von ${x.rev}`, x.rev === 1 ? 'Wiederholung gewusst' : 'Wiederholungen gewusst']);
  if (kp.length < 3) kp.unshift([x.n, x.n === 1 ? 'Aufgabe' : 'Aufgaben']);
  const tiles = kp.slice(0, 3);
  return `<div class="kpis today-kpis" style="grid-template-columns:repeat(${tiles.length}, 1fr)" aria-label="Heute">${tiles.map(([v, l]) => `<div><b>${esc(String(v))}</b><span>${l}</span></div>`).join('')}</div>${x.mat ? `<p class="hint today-mat">${plural(x.mat, 'Satz', 'Sätze')} heute <button type="button" class="term" data-a="term" data-k="gefestigt">gefestigt</button>.</p>` : ''}`;
}
// Themen einer Sprache: alle aus TRAPS, dazu „Eigene Sätze“, sobald es welche gibt
const topicIds = lang => TRAPS[lang].map(t => t.id).concat(BANK[lang].some(i => i.trap === 'eigene') ? ['eigene'] : []);
// Anteil richtig eines erzeugten Bereichs (0 bis 1): die letzten bis zu 50 Aufgaben, ohne diese Liste alle bisherigen.
// Erst ab 10 Aufgaben, sonst null: Eine Quote aus drei Versuchen wäre Scheingenauigkeit.
function genRate(g){
  const st = DB.gen[g] || { ok:0, bad:0 }, n = st.ok + st.bad, rc = st.recent || [];
  if (rc.length >= 10) return rc.reduce((a, x) => a + x, 0) / rc.length;
  return n >= 10 ? st.ok / n : null;
}
// Stand eines erzeugten Bereichs in Worten für „Grammatik-Training“ (nur dieser Generator): ab 10 Aufgaben als Anteil,
// darunter als Anzahl („3 Aufgaben, 2 richtig“). „Thema üben“ zeigt dagegen das ganze Thema aus dem Fehlermodell.
function genStatText(g){
  const st = DB.gen[g] || { ok:0, bad:0 }, n = st.ok + st.bad, rc = st.recent || [], r = genRate(g), a = genLast(g);
  if (genDone(g)) return `Sitzt, zuletzt ${pct(genOkN(a) / a.length)} richtig (letzte ${a.length})`;
  if (r != null) return rc.length >= 10 ? `Zuletzt ${pct(r)} richtig (letzte ${rc.length})` : `Bisher ${pct(r)} richtig`;
  return n ? `${plural(n, 'Aufgabe', 'Aufgaben')}, ${st.ok} richtig` : 'Noch nicht geübt';
}
// Zeilen für „Thema üben“: je Thema die Schätzung aus dem Fehlermodell (ab 3 gewichteten Aufgaben), „klar über Schnitt“ rot
// hinterlegt. Satz-Themen haben einen festen Bestand, ihr Balken zeigt den geübten Anteil daran: Das sagt, wo es noch Neues gibt
// (bis 24.74 der gefestigte Anteil; der steht jetzt im Themenblatt). Erzeugte Themen haben keinen Bestand und keinen Balken.
function topicRows(lang){
  const M = topicModel(lang), cl = clearSet(lang);
  return topicIds(lang).map(id => {
    const tr = trapMeta(lang, id), x = M.topics.find(t => t.id === id), clear = cl.has(id), est = !!(M.fitted && x && x.n >= MODEL.MIN_N);
    if (tr.kind === 'gen') {
      const g = DB.gen[tr.gen] || { ok:0, bad:0 }, touched = g.ok + g.bad > 0 || !!x;
      return { id, label:tr.label, gen:true, clear, est, mean:x ? x.mean : 0, base:est ? '' : touched ? 'Noch zu wenige Aufgaben für eine Schätzung' : 'Noch nicht geübt', touched };
    }
    const items = BANK[lang].filter(i => i.trap === id), seen = items.filter(i => stOf(i.id)).length;
    return { id, label:tr.label, clear, est, mean:x ? x.mean : 0, pct:items.length ? Math.round(seen / items.length * 100) : 0, base:seen ? `${seen} von ${items.length} Sätzen geübt` : `${items.length} Sätze`, touched:seen > 0 };
  });
}
const rowText = r => `<span class="txt"><span class="rt">${esc(keepHyph(r.label))}</span><span class="rd">${r.est ? `Fehlerquote ${pctPill(r.mean, r.clear)}${r.base ? ' · ' : ''}` : ''}${esc(r.base)}</span></span>`;
const barRow = r => rowText(r) + (r.gen ? '' : `<span class="bar" aria-hidden="true"><span style="width:${r.pct ? Math.max(3, r.pct) : 0}%"></span></span>`);
// Heute, „Höchste Fehlerquoten“: die höchsten Schätzungen unter den übbaren Themen (topRates, part_model.js), sobald das Modell
// rechnet (bis 24.139 immer drei, auch wenn alle Themen gleich lagen; seit 24.140.0 nur über dem Schnitt, siehe weakSplit). „Klar über Schnitt“ (Hysterese) ist rot hinterlegt. Antippen öffnet
// das Themenblatt auf „Regel“, von dort „10 Aufgaben üben“ (bis 24.88 ging es gleich in die Übung); Themen ohne Blatt zur Übung.
// Bis 24.73 „Fehlerquellen“: nur Themen mit P ≥ 75 % und erst ab 8 Fehlern in 30 Tagen.
// Seit 24.139.0 dazu jedes Thema „klar über Schnitt“, auch wenn es nach der Schätzung weiter unten steht: Danach handelt die App
// („Als Nächstes“, Leiter), es darf hier nicht fehlen. Ein Thema mit vielen Aufgaben ist bei 39 % klar darüber, eins mit wenigen
// bei 40 % noch nicht; nach der Schätzung allein stand das erste auf Platz 4 und war nicht zu sehen.
// Seit 24.140.0 nur Themen über deinem Schnitt (Punkt rechts vom Strich): Bis dahin standen immer drei da, auch eins unter dem
// Schnitt, und lagen alle gleich, waren die drei Zufall. Jetzt bis zu drei darüber und jedes klar darüber; liegt keins darüber,
// stehen alle in der Punktzeile. Die Punktzeile zeigt den Rest ohnehin, eine kürzere Liste verdeckt nichts.
// top: was in eigenen Zeilen steht; rest: die übrigen Themen mit Schätzung
const weakSplit = lang => {
  const all = topRates(lang, Infinity), mu = topicModel(lang).mu, above = all.filter(x => x.mean > mu + 1e-6);
  const top = all.filter(x => { const r = above.indexOf(x); return x.clear || (r > -1 && r < 3); });
  return { top, rest:all.filter(x => !top.includes(x)) };
};
const weakTopics = lang => weakSplit(lang).top;
// Darunter die übrigen Themen mit Schätzung in einer Zeile: je Thema ein kleiner Punkt auf derselben Skala wie die Zeilen darüber,
// mit dem Schnitt. So steht das Ganze auf einen Blick da (liegen die oberen weit vorn oder dicht bei den anderen?); Antippen führt
// zur Themenliste im Sprach-Tab mit Verlauf, Pfeilen und „Wie du Fehler machst“. Dort, nicht hier, steht auch die Veränderung:
// Heute zeigt, wo du jetzt stehst; ein Pfeil brächte zwei Zeilen Legende für ein Zeichen, das oft nur Rauschen ist.
// Darunter die Achse wie in der Themenliste (24.139.0; Noten der Varianten in IDEEN.md).
function weakHtml(lang){
  const { top:list, rest } = weakSplit(lang);
  if (!list.length && !rest.length) return '';
  const M = topicModel(lang), max = modelScale(list.length ? list : rest, M.mu);
  const rows = list.map(x => `<${topicOpen(lang, x.id) || `button type="button" data-a="trapgo" data-t="${x.id}"`} class="row mrowh" aria-label="${esc(modelAria(x.label, x) + (x.clear ? ', klar über Schnitt' : ''))}"><span class="txt">${mLine(`<span class="rt">${esc(keepHyph(x.label))}</span>`, modelRight(x))}${modelStripHtml(x, M.mu, max)}</span></button>`).join('');
  return `<h2 class="grp">${list.length ? 'Höchste Fehlerquoten' : 'Fehlerquoten'}</h2><div class="rows">${rows}${rest.length ? restRowHtml(rest, M.mu, max, !list.length) : ''}<div class="raxis">${modelAxisHtml(max)}</div><p class="legend inrows">${modelKeyHtml(M.mu, { clear:list.some(x => x.clear) })}</p></div>`;
}
// Die übrigen Themen als eine Zeile: Anzahl, Spanne der Schätzungen, Punkte. all: keine Zeile darüber, die Zeile zeigt alle Themen
function restRowHtml(rest, mu, max, all){
  const lo = Math.min(...rest.map(x => x.mean)), hi = Math.max(...rest.map(x => x.mean)), one = pct(lo) === pct(hi);
  const label = all ? plural(rest.length, 'Thema', 'Themen') : rest.length === 1 ? '1 weiteres Thema' : `${rest.length} weitere Themen`;
  const aria = `${label}: geschätzte Fehlerquote ${one ? pct(hi) : `${pct(lo)} bis ${pct(hi)}`}. Alle Themen im Fortschritt`;
  return `<button type="button" class="row mrest" data-a="toerr" aria-label="${esc(aria)}"><span class="txt">${mLine(`<span class="rt">${label}</span>`, `<span class="mval">${one ? pct(hi) : `${Math.round(lo * 100)}–${pct(hi)}`}</span>`)}${modelDotsHtml(rest, mu, max)}</span></button>`;
}
function viewExtra(){
  if (!TON.list) tonList().then(() => { if (S.view === 'extra' && (talReady(S.lang) || dlgReady(S.lang))) render(); });
  const lang = S.lang, L = LANG[lang];
  // Dienste mit Internet: Hinweis nur, wenn gerade keine Verbindung besteht (statt immer „(online)“)
  const net = d => navigator.onLine === false ? 'Braucht eine Internetverbindung' : d;
  const seen = BANK[lang].filter(i => stOf(i.id)).length;
  const noVoice = canSpeak() && !voiceFor(lang);
  const later = 'Geht, sobald du drei Sätze geübt hast';
  const withAudio = BANK[lang].filter(i => stOf(i.id) && i.tat && i.tat.audio && !i.tat.audio.blocked).length;
  const canHear = canSpeak() || withAudio >= 3;
  const noHear = 'Diese Ansicht kann nicht vorlesen. In Chrome oder der installierten App geht es.';
  const off = !canHear || seen < 3 ? ' disabled' : '';
  const g = (k, t, dsc, ico) => row('form', t, dsc, ` data-g="${k}_${lang}"`, ico);
  return `<div class="topline"><h1 class="vt">Üben</h1>${toolsHtml()}</div>${noticeHtml()}
  ${noVoice && !(DB.used && DB.used.voiceWarn && dayDiff(today(), DB.used.voiceWarn) < 30) ? `<div class="notice warn"><span>Zum Vorlesen fehlt eine ${L.deName}-Stimme. Du kannst sie in den Android-Einstellungen unter „Sprachausgabe“ herunterladen.</span><button type="button" class="link dim" data-a="voiceoff">Ausblenden</button></div>` : ''}
  <h2 class="grp">Kurz zwischendurch</h2>
  <div class="rows">${row('quick', 'Kurze Runde', seen < 3 ? '6 Grammatik-Aufgaben für den Anfang' : '6 Aufgaben aus bekannten Sätzen')}${g('genus', lang === 'sv' ? 'en oder ett?' : 'el oder la?', 'Das Genus in schnellen Runden', 'genus')}${g('time', 'Uhrzeiten, Zahlen, Datum', '', 'time')}</div>
  <h2 class="grp">Grammatik</h2>
  <div class="rows">${row('pickTopic', 'Thema üben', '10 Aufgaben zu einem Thema')}${row('forms', 'Grammatik-Training', `${genIds(lang).length} Übungen, immer neue Aufgaben`)}${g('spot', 'Fehler finden', 'Richtig oder falsch?', 'spot')}${g('trans', 'Umbauen', 'Sätze umformen, ohne Deutsch', 'trans')}</div>
  <h2 class="grp">Lesen und Hören</h2>
  <div class="rows">${row('texts', 'Lesetexte', `${TEXTS[lang].length} kurze Texte zum Lesen oder Hören, mit Fragen`, '', 'book')}${row('wiki', 'Wikipedia-Fundstück', net('Ein guter Artikel, zufällig gewählt'), '')}${postGot(lang).length ? row('ref', 'Postkarten', `${plural(postGot(lang).length, 'Karte', 'Karten')} von ${POST[lang].from}`, ' data-r="post"', 'post') : ''}</div>
  <h2 class="grp">Hören und Sprechen</h2>
  <div class="rows">${row('form', 'Genau hinhören', genOk(`pair_${lang}`) ? 'Zwei Sätze, ein Laut Unterschied: Welcher war es?' : noHear, ` data-g="pair_${lang}"${genOk(`pair_${lang}`) ? '' : ' disabled'}`, 'pair')}${row('dict', 'Hördiktat', !canHear ? noHear : seen < 3 ? later : `10 Sätze, ${dictSpan(dictLevel(lang))} je Satz`, off)}${talReady(lang) ? row('tal', 'Alltagssprache', lang === 'sv' ? 'Unter Freunden: ‹glöm inte å låsa›' : 'Erst deutlich, dann ‹¿qué ha pasao?›', '', 'tell') : ''}${dlgReady(lang) ? row('dlgs', 'Dialoge', 'Zuhören, reagieren, eine Rolle übernehmen', '', 'dlg') : ''}${row('shadow', 'Nachsprechen', !canHear ? noHear : seen < 3 ? later : canRecord() ? 'Hören, mitsprechen, aufnehmen und vergleichen' : canListen() ? 'Mitsprechen und von der Spracherkennung prüfen lassen' : 'Hören und mitsprechen', off)}${row('radio', 'Hörrunde', !canSpeak() ? noHear : seen < 3 ? later : 'Geübte Sätze nebenbei hören', !canSpeak() || seen < 3 ? ' disabled' : '')}</div>
  <h2 class="grp">Schreiben und Sammeln</h2>
  <div class="rows">${row('write', 'Text schreiben', 'Ein paar Sätze, mit Auswertung')}${row('tell', 'Nacherzählen', 'Wahre Geschichte hören, aus dem Kopf aufschreiben, vergleichen')}${row('tat', 'Beispielsätze suchen', net('Echte Sätze aus Tatoeba'))}${row('own', 'Eigenen Satz eintragen', '')}</div>
  <h2 class="grp">Nachschlagen</h2>
  <div class="rows">${row('ref', 'Grammatik kurz erklärt', 'Alle Regeln mit Beispielen', ' data-r="topics"', 'rules')}${row('ref', 'Grammatik-Begriffe', `${termsFor(lang).length} Fachwörter wie ${lang === 'sv' ? 'Supinum und Inversion' : 'Subjuntivo und Gerundium'}`, ' data-r="terms"', 'terms')}${row('ref', 'Land & Leute', `${KULTUR[lang].length} Karten zu Sprache, Alltag und Gesellschaft`, ' data-r="kultur"', 'globe')}${row('ref', 'Falsche Freunde', `${FALSE_FRIENDS[lang].length} Wörter, die man leicht verwechselt`, ' data-r="friends"', 'friends')}${row('ref', 'Feste und Feiertage', `${EVENTS[lang].length} ${lang === 'sv' ? 'in Schweden' : 'in Spanien und Lateinamerika'}`, ' data-r="feasts"', 'feast')}</div>`;
}
// Oben dieselben Fehlerquoten wie auf Heute (die drei höchsten und alle klar über Schnitt), darunter die übrigen Themen in fester
// Reihenfolge, ohne Doppelung
function viewPickTopic(){
  const lang = S.lang, rows = topicRows(lang), topIds = weakTopics(lang).map(x => x.id);
  const list = rs => `<div class="rows">${rs.map(r => `<button type="button" class="row bars" data-a="trapgo" data-t="${r.id}">${barRow(r)}</button>`).join('')}</div>`;
  const top = topIds.map(id => rows.find(r => r.id === id)).filter(Boolean), rest = rows.filter(r => !topIds.includes(r.id)), gens = rest.filter(r => r.gen);
  return backBar('Thema üben') + `
    ${top.length ? `<h2 class="grp">Höchste Fehlerquoten</h2><p class="lead-s grp-lead"><button type="button" class="term" data-a="term" data-k="schaetzung">Geschätzt</button>, dein Schnitt ${pct(topicModel(lang).mu)}.${rows.some(r => r.clear && r.est) ? ' <span class="mpct cl kpill">%</span> klar über Schnitt.' : ''}</p>${list(top)}` : ''}
    <h2 class="grp">${top.length ? 'Weitere Themen' : 'Themen'}</h2>${list(rest.filter(r => !r.gen))}
    ${gens.length ? `<h2 class="grp">Immer neue Aufgaben</h2>${list(gens)}` : ''}`;
}
function viewPickGen(){
  const lang = S.lang;
  const ids = genIds(lang), sit = ids.filter(genDone).length;
  return backBar('Grammatik-Training') + `${sit ? `<p class="lead-s grp-lead">${sit} von ${ids.length} Übungen ${termBtn('sitzt', sit === 1 ? 'sitzt' : 'sitzen')}.</p>` : ''}<div class="rows">${ids.map(g => row('gengo', GENS[g].label, genStatText(g), ` data-g="${g}"`)).join('')}</div>`;
}
function viewWrite(){
  const w = S.write, lang = w.lang, L = LANG[lang];
  // Bei „Fortgeschritten“ steht die Aufgabe in der Zielsprache (antippbar); „Auf Deutsch“ oder Tipp auf die Anweisung stellt die
  // deutsche Fassung darunter, die zielsprachige bleibt als Wortvorrat stehen
  const tlP = tlPref(lang) === 'fort' ? promptTL(lang, w.prompt) : '';
  const ex = w.extra && W_EXTRA[lang].find(x => x.k === w.extra);
  const ltBlock = w.lt === 'loading' ? '<p class="hint"><span class="dots">Wird geprüft</span></p>'
    : typeof w.lt === 'string' ? `<p class="hint">${esc(w.lt)}</p>`
    : w.lt ? ltHtml(w.text, w.lt, lang, true) + `<p class="src">Geprüft von <a href="https://languagetool.org" target="_blank" rel="noopener">LanguageTool</a>. Dein Text wurde dafür an LanguageTool gesendet.</p>` : '';
  return backBar('Text schreiben') + `
    <p class="kicker">${w.restored ? 'Dein Entwurf von vorhin' : kick(`Schreib 4 bis 6 Sätze auf ${L.deName}`, lang, w)}</p>
    ${tlP ? `<p class="de wq wordrow" lang="${lang}">${hangLead(linkWords(tlP, lang))}</p>${w.kickDe ? `<p class="wq-de" lang="de">${esc(w.prompt)}</p>` : ''}` : `<p class="de" lang="de">${esc(w.prompt)}</p>`}
    <p class="vocab"><button type="button" class="link" data-a="wnew">Andere Aufgabe</button>${tlP && !w.kickDe ? '<button type="button" class="link dim" data-a="kickde">Auf Deutsch</button>' : ''}</p>
    ${ex ? `<div class="wextra"><span class="wx-t">Extra: ${esc(ex.t)}</span><span class="wx-b"><button type="button" class="link dim" data-a="wextra">Andere</button><button type="button" class="link dim" data-a="wextraoff">Ohne</button></span></div>` : `<p class="vocab"><button type="button" class="link dim" data-a="wextra">Mit Extra-Aufgabe schreiben</button></p>`}
    ${w.sugg && w.sugg.length ? `<p class="wsugg">Wörter aus deinen neuen Sätzen: ${w.sugg.map(x => `<button type="button" class="wchip" data-a="lookup" data-w="${esc(x.base)}" lang="${lang}">${esc(x.base)}</button>`).join('')}${w.suggMore ? ' <button type="button" class="link dim" data-a="wsugg">Andere Wörter</button>' : ''}</p>` : ''}
    <textarea id="wtext" class="tw" lang="${lang}" rows="7" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" placeholder="${esc(L.ph)}">${esc(w.text)}</textarea>
    ${charbar(lang)}
    ${w.prof ? profileHtml(lang, w.prof, w.extra) : ''}
    ${ltBlock}
    ${w.copied ? '<p class="hint">Kopiert.</p>' : `<p class="hint"><button type="button" class="link dim" data-a="wcopy">Text kopieren</button></p>`}
    ${archiveHtml(lang)}
    <div class="actionbar"><div class="in"><button type="button" class="ghost" data-a="wlt">Online prüfen</button><button type="button" class="primary" data-a="weval">Auswerten</button></div></div>`;
}

function viewOwn(){
  const o = S.own, lang = o.lang, L = LANG[lang];
  return backBar('Eigenen Satz eintragen') + noticeHtml() + `<section class="form">
    <label>Auf Deutsch<input type="text" id="ownDe" value="${esc(o.de)}" placeholder="Ich habe den Zug verpasst."></label>
    <label>Auf ${L.deName}<input type="text" id="ownT" class="tw" lang="${lang}" value="${esc(o.t)}" placeholder="${esc(L.ph)}" autocorrect="off" spellcheck="false"></label>
    ${charbar(lang)}
  </section>
  <div class="actionbar"><div class="in"><button type="button" class="primary" data-a="ownsave">Satz speichern</button></div></div>`;
}
function viewTat(){
  const t = S.tat, lang = t.lang;
  const trapOpts = TRAPS[lang].filter(x => TAT_Q[lang][x.id]).map(x => `<option value="${x.id}"${t.trap === x.id ? ' selected' : ''}>${esc(x.label)}</option>`).join('');
  const picked = Object.values(t.picked).filter(Boolean).length;
  let res = '';
  if (t.status === 'loading') res = '<p class="hint"><span class="dots">Suche</span></p>';
  else if (t.status === 'error') res = `<p class="notice warn">${esc(t.err)}</p>`;
  else if (t.status === 'done') {
    res = t.results.length
      ? `<div class="rows picklist">${t.results.map((x, i) => `<div class="row pickrow${t.picked[i] ? ' on' : ''}"><button type="button" class="pickbtn" data-a="tatpick" data-i="${i}" aria-pressed="${!!t.picked[i]}"><span class="check" aria-hidden="true"></span><span class="txt"><span class="rt" lang="${lang}">${esc(x.target)}</span><span class="rd">${esc(x.de)}</span></span></button>${x.audio ? `<button type="button" class="speak native" data-a="tatplay" data-i="${i}" data-text="${esc(x.target)}" aria-label="Aufnahme abspielen">${ICON}</button>` : ''}</div>`).join('')}</div>
        <p class="src">Aus <a href="https://tatoeba.org" target="_blank" rel="noopener">Tatoeba</a>, nur Sätze von Muttersprachlern (CC BY 2.0 FR).</p>`
      : `<p class="hint">Nichts Neues gefunden.${t.mode === 'word' ? ' Gesucht wird genau diese Form.' : ''}</p>`;
  }
  const bar = t.status === 'done' && t.results.length
    ? `<button type="button" class="ghost" data-a="tatgo">Neu suchen</button><button type="button" class="primary" data-a="tatadd"${picked ? '' : ' disabled'}>${picked ? `${plural(picked, 'Satz', 'Sätze')} übernehmen` : 'Nichts ausgewählt'}</button>`
    : `<button type="button" class="primary" data-a="tatgo">Suchen</button>`;
  return backBar('Beispielsätze suchen') + noticeHtml() + `<section class="form">
    <div class="seg2" role="radiogroup"><button type="button" role="radio" aria-checked="${t.mode === 'topic'}" data-a="tatmode" data-m="topic">Nach Thema</button><button type="button" role="radio" aria-checked="${t.mode === 'word'}" data-a="tatmode" data-m="word">Nach Wort</button></div>
    ${t.mode === 'topic' ? `<select id="tatTrap" aria-label="Thema">${trapOpts}</select>` : `<input type="text" id="tatWord" class="tw" lang="${lang}" value="${esc(t.word)}" placeholder="z. B. ${lang === 'sv' ? 'orkar' : 'aprovechar'}" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Wort">`}
  </section>${res}<div class="actionbar"><div class="in">${bar}</div></div>`;
}

// Jedes Blatt hat denselben Aufbau (seit 26.12.18): Griff, Inhalt (nur er scrollt), Fuß. cls: Klassen für eigene Maße
const sheetHtml = (cls, label, body, foot = '') => `<div class="pop${cls ? ` ${cls}` : ''}" role="dialog" aria-label="${esc(label)}"><div class="popgrip" aria-hidden="true"></div>
  <div class="popin">${body}</div>
  <div class="popfoot"><button type="button" class="ghost" data-a="popclose">Schließen</button>${foot}</div></div>`;
// Wort oder Begriff aus einem Blatt heraus: Das Blatt bleibt darunter liegen (.popunder, ohne Tasten), dazwischen ein zweiter Grund
function popupHtml(){
  const P = S.pop; if (!P) return '';
  const ov = two => `<div class="popov${two ? ' two' : ''}" data-a="popclose"></div>`;
  const under = P.back ? sheetOf(P.back).replace('class="pop', 'class="popunder').replace('role="dialog"', 'inert aria-hidden="true"').replace(/ data-a="[^"]*"/g, '') : '';
  return ov(false) + (under ? under + ov(true) : '') + sheetOf(P);
}
function sheetOf(P){
  if (P.type === 'topic') return topicSheetHtml(P);
  if (P.type === 'term') return termSheetHtml(P);
  if (P.type === 'post') return postSheetHtml(P);
  if (P.type === 'himmel') return skySheetHtml(P);
  if (P.type === 'uvas') return uvasSheetHtml(P);
  if (P.type === 'reset') return resetSheetHtml(P);
  const e = P.entry;
  let body;
  const exs = examplesFor(P.lang, P.w);
  // Erst, was das Wort hier heißt (Wendung, Bedeutung an dieser Stelle), dann der Eintrag für alle Stellen (seit 24.136.0)
  const ctx = `${P.phrase ? `<p class="pophere"><span class="pophk">Wendung</span> <b lang="${P.lang}">${esc(P.phrase.text)}</b> = ${esc(P.phrase.de)}</p>` : ''}${P.here ? `<p class="pophere"><span class="pophk">Hier</span> ${esc(P.here)}</p>` : ''}`;
  const entryHtml = e ? `${e.l ? `<p class="popl">Grundform: <b lang="${P.lang}">${esc(e.l)}</b></p>` : ''}<p class="popde">${termify(e.de)}</p>${exs.length ? `<p class="pop-sub">In deinen Sätzen</p><ul class="exl">${exs.map(x => `<li><span lang="${P.lang}" class="exs">${esc(x.target)}</span><span class="exg">${esc(x.de)}</span></li>`).join('')}</ul>` : ''}` : '';
  if (e) body = ctx ? `${ctx}<p class="pop-sub">Im Wörterbuch</p>${entryHtml}` : entryHtml;
  else if (ctx) body = `${ctx}<button type="button" class="go" data-a="popweb">Online nachsehen</button>`;
  else if (P.status === 'loading') body = '<p class="popl"><span class="dots">Suche bei Wiktionary</span></p>';
  else if (P.status === 'web') body = P.web.length ? `<ul class="popweb">${P.web.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="src">Aus dem englischen <a href="https://en.wiktionary.org/wiki/${encodeURIComponent(P.w.toLowerCase())}" target="_blank" rel="noopener">Wiktionary</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.de" target="_blank" rel="noopener">CC BY-SA 4.0</a></p>` : '<p class="popl">Auch bei Wiktionary nichts gefunden.</p>';
  else if (P.status === 'error') body = `<p class="popl">${esc(P.err)}</p>`;
  else body = `<p class="popl">Nicht im eingebauten Wörterbuch.</p><button type="button" class="go" data-a="popweb">Online nachsehen</button>`;
  return sheetHtml('', 'Wörterbuch', `<div class="pophead"><span class="popw" lang="${P.lang}">${esc(P.w)}</span>${speakBtn(P.w, P.lang)}</div>
    ${body}
    ${P.si != null && S.view === 'text' ? `<button type="button" class="ghost icon popsay" data-a="tsay" data-i="${P.si}">${ICON} Ganzen Satz anhören</button>` : ''}`, `<span class="poplinks"><button type="button" class="link" data-a="popext">Bei ${P.lang === 'es' ? 'LEO' : 'dict.cc'}</button></span>`);
}
// Neu gezeichnet, ohne dass das Blatt wieder hereingleitet: Ein Reiterwechsel tauscht nur den Inhalt (bis 24.139 sprang das ganze
// Blatt bei jedem Tipp auf „Regel“ oder „Deine Zahlen“ von unten herein). Diagramme darin lassen sich antippen.
// Seit 26.12.18 geht ein Blatt mit derselben Bewegung, mit der es kommt (popLeave). Ein zweites legt sich über das erste; schließt
// es sich, liegt das erste noch da, an der Stelle, an der du warst (P.y).
let popKey = '', popNow = null;
function renderPopup(dy = 0){
  const el = document.getElementById('pop'), P = S.pop, was = popNow, old = el && el.querySelector('.pop');
  const key = P ? `${P.type}|${P.trap || P.k || P.w || ''}` : '', same = !!old && key === popKey;
  const back = !!old && !!was && !!P && was.back === P, onTop = !!old && !!P && !!was && P.back === was, body = old && old.querySelector('.popin');
  if (was && body) was.y = body.scrollTop;
  if (el) {
    if (old && !same && !onTop) popLeave(el, was, !P ? 'all' : back ? 'over' : 'swap', dy);
    el.innerHTML = popupHtml();
    if (old && P) el.querySelectorAll(same || back ? '.pop, .popov' : onTop ? '.popov:not(.two)' : '.popov').forEach(x => x.classList.add('stay'));
    const at = (sel, y) => { const n = y ? el.querySelector(`${sel} .popin`) : null; if (n) n.scrollTop = y; };
    if (P && (same || back)) at('.pop', P.y);
    if (P && P.back) at('.popunder', P.back.y);
  }
  popKey = key; popNow = P;
  document.body.classList.toggle('has-pop', !!P); armBack(); armVerlauf(); popEdge();
  paintSound();
}
// Höchstens zwei Blätter übereinander: Ein Begriff aus einem Begriff ersetzt ihn, sonst müsste man sich durch einen Stapel schließen
const popOver = P => { const cur = S.pop; S.pop = Object.assign(P, { back:!cur ? null : cur.back || (cur.type === P.type ? null : cur) }); renderPopup(); };
const popClose = (dy = 0) => { S.pop = (S.pop && S.pop.back) || null; renderPopup(dy); };
// Was geht, liegt noch kurz in #popbye, ohne Tasten und für Vorlesehilfen unsichtbar; #pop zeigt sofort den neuen Stand. how: all
// (alles zu), over (nur das obere Blatt mit seinem Grund), swap (ein anderes tritt an seine Stelle). dy: so weit war es schon nach
// unten gezogen, von dort fällt es weiter.
function popLeave(el, was, how, dy){
  if (calmMotion() || !el.after) return;
  let bye = document.getElementById('popbye');
  if (!bye) { bye = document.createElement('div'); bye.id = 'popbye'; bye.setAttribute('aria-hidden', 'true'); bye.inert = true; el.after(bye); }
  const go = [...el.querySelectorAll(how === 'all' ? '.popov, .popunder, .pop' : how === 'over' ? '.popov.two, .pop' : '.pop')];
  bye.replaceChildren(...go);
  go.forEach(x => {
    x.classList.remove('stay');
    if (x.classList.contains('popov')) { x.classList.add('gone'); x.removeAttribute('data-a'); x.style.cssText = `--o:${x.style.opacity || 1}`; return; }
    const top = x.classList.contains('pop'), P = top ? was : was && was.back, inn = x.querySelector('.popin');
    x.classList.replace(top ? 'pop' : 'popunder', 'popgone');
    x.classList.add(how === 'swap' ? 'swap' : top && dy ? 'drop' : 'out');
    x.style.cssText = top ? `--y:${Math.round(dy)}px` : '';
    if (inn && P && P.y) inn.scrollTop = P.y;
  });
  const done = () => { if (go[0].parentNode === bye) bye.replaceChildren(); };
  setTimeout(done, 260);
}
// Geht es im Blatt noch weiter, läuft der Inhalt am Rand weich aus: unten über dem Fuß (scr-b), oben unter dem Griff (scr-t)
function popEdge(){
  document.querySelectorAll('.pop, .popunder').forEach(p => {
    const inn = p.querySelector('.popin'); if (!inn) return;
    p.classList.toggle('scr-b', inn.scrollHeight - inn.scrollTop - inn.clientHeight > 4);
    p.classList.toggle('scr-t', inn.scrollTop > 4);
  });
}
// Speicher: Balken bis zur Grenze von etwa 5 MB, Anteil anderer Seiten unter derselben Adresse, dauerhaft ja oder nein
const fmtMB = n => (n >= 1024 * 1024 ? `${(n / 1048576).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
const storePct = () => Math.min(100, Math.round(storeUsed() / STORE.limit * 100));
function storeRow(){
  if (!STORE.own) STORE.own = JSON.stringify(DB).length;
  const warn = storeUsed() >= STORE_WARN;
  const other = STORE.other >= 10240 ? ` Davon ${fmtMB(STORE.other)} von anderen Seiten unter ${esc(location.host || 'dieser Adresse')}.` : '';
  const pers = STORE.persisted === false ? ' Der Browser darf die Daten bei Platzmangel löschen.' : '';
  const text = ((warn ? 'Der Speicher wird knapp. Exportier bitte ein Backup.' : '') + other + pers).trim();
  return `<div class="row static store${warn ? ' warn' : ''}"><span class="txt"><span class="rt">Gespeichert: ${fmtMB(storeUsed())} von etwa 5\u00a0MB</span><span class="mbar" role="img" aria-label="${storePct()} % belegt"><span style="width:${Math.max(2, storePct())}%"></span></span>${text ? `<span class="rd">${text}</span>` : ''}${STORE.persisted === false ? '<button type="button" class="link" data-a="persist">Dauerhaft speichern</button>' : ''}</span></div>`;
}
const storeHint = () => (storeUsed() >= STORE_WARN ? `<div class="notice warn"><span>Der Speicher ist zu ${storePct()} % voll. Exportier bitte ein Backup.</span><button type="button" class="link" data-a="toSettings">Ansehen</button></div>` : '');
function viewSettings(){
  const L = LANG[S.lang];
  const autoN = DB.tat[S.lang].filter(o => o.auto).length;
  return backBar('Einstellungen', S.settingsFrom || 'home') + noticeHtml() + `
  <h2 class="grp">Länge des Tagwerks</h2>
  <div class="seg3" role="radiogroup">${Object.entries(SIZES).map(([k, v]) => `<button type="button" role="radio" aria-checked="${DB.settings.size === k}" data-a="size" data-s="${k}">${v.label}<span>bis ${v.newPer + v.maxRev + v.gen} Aufgaben</span></button>`).join('')}</div>
  ${(z => `<p class="setl-n">Bis zu ${z.newPer} neue Sätze, bis zu ${z.maxRev} Wiederholungen und bis zu ${z.gen} Übungen zu Grammatik und Hören. Was falsch war, kommt in der Runde noch einmal.</p>`)(size())}
  <h2 class="grp">Sprache beim Start</h2>
  <div class="seg2" role="radiogroup">${[['auto', 'Nach Bedarf'], ['last', 'Zuletzt gewählte']].map(([k, l]) => `<button type="button" role="radio" aria-checked="${(DB.settings.langMode || 'auto') === k}" data-a="langmode" data-v="${k}">${l}</button>`).join('')}</div>
  ${(DB.settings.langMode || 'auto') === 'auto' ? '<p class="setl-n">Die Sprache, in der mehr fällig ist.</p>' : ''}
  <h2 class="grp">Zielsprache in den Aufgaben</h2>
  ${(() => {
    // Wie die übrigen Einstellungen: unter der Wahl nur, was sie bewirkt (seit 24.173.0); gleiche Wahl, eine Zeile
    const seg = l => `<p class="setl-l">${LANG[l].deName}</p><div class="seg3" role="radiogroup" aria-label="Zielsprache ${LANG[l].deName}">${NIVS.map(k => `<button type="button" role="radio" aria-checked="${tlPref(l) === k}" data-a="niveau" data-l="${l}" data-v="${k}">${TL_NAME[k]}</button>`).join('')}</div>`;
    const same = tlPref('sv') === tlPref('es'), line = l => `<p class="setl-n">${TL_DESC[tlPref(l)]}</p>`;
    return same ? seg('sv') + seg('es') + line('sv') : seg('sv') + line('sv') + seg('es') + line('es');
  })()}
  <h2 class="grp">Nach dem Prüfen</h2>
  <div class="rows">
    <button type="button" class="row toggle" role="switch" aria-checked="${!!DB.settings.autoplay}" data-a="autoplay"><span class="txt"><span class="rt">Lösung vorlesen</span></span><span class="sw" aria-hidden="true"></span></button>
    ${navigator.vibrate ? `<button type="button" class="row toggle" role="switch" aria-checked="${DB.settings.haptics !== false}" data-a="haptics"><span class="txt"><span class="rt">Kurz vibrieren</span></span><span class="sw" aria-hidden="true"></span></button>` : ''}
  </div>
  ${voiceRows()}
  <h2 class="grp">Neue Sätze</h2>
  <div class="rows">
    <button type="button" class="row toggle" role="switch" aria-checked="${!!DB.settings.refill}" data-a="refill"><span class="txt"><span class="rt">Automatisch von Tatoeba holen</span>${autoN ? `<span class="rd">Bisher ${autoN} Sätze für ${L.deName}.</span>` : ''}</span><span class="sw" aria-hidden="true"></span></button>
  </div>
  <p class="setl-n">Wie schwer neue Sätze sind, passt die App je Thema an.</p>
  <h2 class="grp">Daten</h2>
  <div class="rows">
    ${storeRow()}
    <button type="button" class="row" data-a="export"><span class="txt"><span class="rt">Backup exportieren</span><span class="rd">Dein Fortschritt liegt nur auf diesem Gerät. ${DB.lastBackup ? `Letztes Backup am ${dateOf(DB.lastBackup).getDate()}. ${MONTHS_FULL[dateOf(DB.lastBackup).getMonth()]} ${dateOf(DB.lastBackup).getFullYear()}.` : 'Noch kein Backup gemacht.'}</span></span></button>
    ${canShareBackup() ? '<button type="button" class="row" data-a="shareBackup"><span class="txt"><span class="rt">Backup teilen</span></span></button>' : ''}
    <label class="row"><span class="txt"><span class="rt">Backup einspielen</span><span class="rd">Ersetzt den aktuellen Stand. Danach lässt es sich rückgängig machen.</span></span><input type="file" id="importFile" hidden></label>
    ${resetRowsHtml()}
  </div>
  <h2 class="grp">Über Tagwerk</h2>
  <p class="src mt0">Version ${esc(APP_VERSION)}. Quellen, Lizenzen und Datenschutz stehen <a href="https://github.com/caionnew/tagwerk#daten-und-datenschutz" target="_blank" rel="noopener">auf GitHub</a>.</p>`;
}
function render(){
  if (S.view !== 'radio' && S.radio) stopRadio();
  if (S.view !== 'text' && S.text && S.text.playing) stopReading();
  if (S.view !== 'tell' && S.tell && S.tell.playing) tellStop();
  if (S.view !== 'dlg' && S.dlg && S.dlg.playing) dlgStop();
  // Nachsprechen verlassen: Mikrofon und Wiedergabe sofort aus, Aufnahmen verwerfen
  if (S.view !== 'shadow' && S.shadow) { shTeardown(); S.shadow = null; }
  if ((S.view === 'run' || S.view === 'runDone') && !S.run) S.view = 'home';
  // Eine Sprache für alle Ansichten: Der Reiter in Fortschritt setzt sie (case 'ptab'), und wechselt sie anderswo (Heute, Thema üben,
  // Tagwerk der anderen Sprache), folgt der Reiter. Bis 24.162: Reiter Schwedisch in der Farbe von Spanisch (Screenshot vom 18.12.).
  if (S.ptab && S.ptab !== 'all' && S.ptab !== S.lang) S.ptab = S.lang;
  const lang = (S.view === 'run' || S.view === 'runDone') ? S.run.lang : S.lang;
  document.body.dataset.lang = lang;
  tabs();
  let h = '';
  switch (S.view) {
    case 'home': h = viewHome(); break;
    case 'extra': h = viewExtra(); break;
    case 'pickTopic': h = viewPickTopic(); break;
    case 'pickGen': h = viewPickGen(); break;
    case 'run': h = viewRun(); break;
    case 'runDone': h = viewRunDone(); break;
    case 'shadow': h = viewShadow(); break;
    case 'radio': h = viewRadio(); break;
    case 'texts': h = viewTexts(); break;
    case 'series': h = viewSeries(); break;
    case 'text': h = S.text && !S.text.id && !S.text.wiki ? viewWikiLoading() : viewText(); break;
    case 'write': h = viewWrite(); break;
    case 'tell': h = viewTell(); break;
    case 'dlgs': h = viewDlgs(); break;
    case 'dlg': h = viewDlg(); break;
    case 'own': h = viewOwn(); break;
    case 'tat': h = viewTat(); break;
    case 'settings': h = viewSettings(); break;
    case 'ref': h = viewRef(); break;
    default: h = viewProgress();
  }
  $('#app').innerHTML = h;
  fitHang();
  if (S.view === 'home') fitGreeting();
  renderPopup();
  skyRender();
  document.body.classList.toggle('has-actions', !!$('#app .actionbar'));
  if (S.view === 'tat') { const w = $('#tatWord'); if (w) w.addEventListener('input', ev => { S.tat.word = ev.target.value; }); }
  sizeGap($('#answer'));
  // Aufgaben, die selbst abspielen (selfPlays): render() läuft im Klick auf „Weiter“, daher erlaubt der Browser den Ton; nach einem
  // Neustart mitten in der Runde bleibt es ggf. still. Ein noch laufender Ton, etwa die vorgelesene Lösung davor, endet sofort, der neue
  // kommt nach einer kurzen Pause: So ist klar, welcher Ton zur Aufgabe gehört. Vor anderen Aufgaben läuft die Lösung zu Ende.
  if (S.view === 'run' && S.run && S.run.cur && S.run.cur.intro && S.run.cur.state === 'answer') {
    const ex = S.run.queue[S.run.idx], run = S.run, how = selfPlays(run, ex);
    if (how) {
      stopSound();
      setTimeout(() => {
        if (S.run !== run || run.queue[run.idx] !== ex || run.cur.state !== 'answer' || selfPlays(run, ex) !== how) return;
        if (how === 'item') dictPlay({ all:true, auto:true }); else numSpeak(ex.data.say, run.lang, voiceRate(run.lang));
      }, 400);
    }
  }
  if (S.run && S.run.cur) { S.run.cur.enter = false; S.run.cur.intro = false; }
  // Kalender und Behalten je Woche: die jüngste Woche im Bild, die Stelle bleibt beim Antippen. Seit 24.143.0 vom rechten Rand aus
  // gemerkt: Nach einer Größenänderung (Drehen, Schriftgröße) stand sonst eine andere Woche am Rand.
  [['#calscroll', 'calScroll'], ['#rtscroll', 'rtScroll'], ['#moscroll', 'moScroll']].forEach(([sel, k]) => {
    const el = $(sel); if (!el) return;
    el.scrollLeft = el.scrollWidth - el.clientWidth - (S[k] || 0);
    el.addEventListener('scroll', () => { S[k] = Math.max(0, el.scrollWidth - el.clientWidth - el.scrollLeft); }, { passive:true });
  });
  if (S.view === 'progress') armVerlauf();
  if (S.view === 'runDone') armPost();
  if (S.view === 'runDone' && S.run) { if (!S.run.stamped && S.run.kind === 'daily') skyFlare(S.run.lang); S.run.stamped = true; }
  if (S.view === 'home' && S.justDone) S.justDone = null;
  if (S.focus) { S.focus = false; const el = $('#answer'); if (el && !el.readOnly) { kbAhead(); try { el.focus({ preventScroll:true }); } catch (e) {} caretToEnd(el); } }
  armBack();
}
// Vorgegebener Satzanfang („Tyvärr …“): Schreibmarke ans Ende, nicht davor
function caretToEnd(el){
  if (!el || el.readOnly || !el.value || typeof el.setSelectionRange !== 'function') return;
  try { const n = el.value.length; el.setSelectionRange(n, n); } catch (e) {}
}
// Lücke: immer gleich breit, solange sie leer ist (verrät nichts über die Lösung), und wächst mit dem Getippten
let gapMeasure = null;
const NATIVE_GAP = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('field-sizing', 'content');
function sizeGap(el){
  if (!el || !el.classList || !el.classList.contains('gapin') || NATIVE_GAP) return;
  const val = el.value || '';
  if (!val) { el.style.width = ''; return; }
  let w = 0;
  try {
    if (!gapMeasure) { gapMeasure = document.createElement('span'); gapMeasure.className = 'gapmeasure'; gapMeasure.setAttribute('aria-hidden', 'true'); document.body.appendChild(gapMeasure); }
    gapMeasure.style.font = getComputedStyle(el).font;
    gapMeasure.style.letterSpacing = getComputedStyle(el).letterSpacing;
    gapMeasure.textContent = val;
    w = gapMeasure.getBoundingClientRect().width;
  } catch (e) {}
  const box = el.closest('.cloze');
  const max = box ? box.getBoundingClientRect().width : 0;
  if (w > 0) el.style.width = `${Math.round(Math.min(max || Infinity, w * 1.2 + 30))}px`;
  else el.style.width = `calc(${val.length + 2}ch + 12px)`;
}
// Karte ganz über die Knopfleiste holen (seit 26.12.6 mit ihr gerechnet: „Regel“ am Fuß der Karte lag sonst darunter)
function scrollFb(){ kbSettled(() => { const f = $('#fb'); if (f && f.innerHTML) { const lift = kbYield(f); intoView(f, f); lift(); } }); }
