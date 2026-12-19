/* ---------- Ansichten ---------- */
const FOCUS_VIEWS = ['run', 'runDone', 'radio', 'texts', 'series', 'text', 'shadow', 'write', 'own', 'tat', 'pickTopic', 'pickGen', 'settings', 'ref'];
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
const langSeg = () => `<div class="langseg" role="radiogroup" aria-label="Sprache">${['sv', 'es'].map(k => `<button type="button" role="radio" aria-checked="${S.lang === k}" data-a="lang" data-l="${k}" lang="${k}">${LANG[k].name}</button>`).join('')}</div>`;
const noticeHtml = () => (S.notice ? `<div class="notice ${S.notice.kind}" role="status"><span>${esc(S.notice.text)}</span>${S.notice.action ? `<button type="button" class="link" data-a="${S.notice.action.a}">${esc(S.notice.action.label)}</button>` : ''}</div>` : '');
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
  nav.innerHTML = [['home','Heute'], ['extra','Üben'], ['progress','Fortschritt']].map(([v, l]) => `<button type="button" data-a="tab" data-v="${v}"${active === v ? ' aria-current="page"' : ''}>${ICONS[v]}<span>${l}</span></button>`).join('');
}
const GEAR = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>';
const gearBtn = () => `<button type="button" class="iconbtn" data-a="settings" aria-label="Einstellungen">${GEAR}</button>`;
function topLine(){ return `<div class="topline">${langSeg()}${gearBtn()}</div>`; }
// Woche im Kopf von „Heute“: dieselbe Kodierung wie die Übungstage (gefüllt = Tagwerk, Farbe = Sprache, beide geteilt;
// Rand = nur geübt; gestrichelt = Pausetag, die Serie hält). Zwei Teile für zwei Zeilen: die Quadrate stehen auf der
// Grundlinie des Grußes, die Serie auf der Grundlinie des Datums. Beide führen zum Kalender; vorgelesen wird nur das erste.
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
  const tl = niveau() !== 'grund' && STREAK_TL[S.lang];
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
  const f = fundstueck(lang);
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
  if (f.kind === 'kultur') return `<section class="find"><p class="find-k">Land & Leute · ${KULTUR_CATS[f.e.cat]}</p>${kulturBody(f.e, lang, true)}<button type="button" class="link find-more" data-a="ref" data-r="kultur">Alle ${KULTUR[lang].length} ansehen</button></section>`;
  const ff = f.ff;
  return `<section class="find"><p class="find-k">Falscher Freund</p>
    <p class="find-h"><span class="wordrow" lang="${lang}">${esc(ff[0])}</span> = ${esc(ff[1])}</p>
    <p class="find-t">Achtung: ${esc(ff[2])}.</p>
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
// Vorschlag zum Niveau (nivHint, part_head.js): was die Leiter zeigt, was der Wechsel ändert, annehmen oder nicht
const NIV_EFFECT = {
  'fort>mittel':'Mit „Mittel“ stehen die Aufgaben auf Deutsch, und neue Themen beginnen auf B1.',
  'mittel>grund':'Mit „Grundlagen“ beginnen neue Themen auf A2, und Einleitungen stehen auf Deutsch.',
  'grund>mittel':'Mit „Mittel“ beginnen neue Themen auf B1, und mehr steht in der Sprache selbst.',
  'mittel>fort':'Mit „Fortgeschritten“ stehen auch die Aufgaben in der Sprache selbst, und neue Themen beginnen auf B2.'
};
function nivHintHtml(lang){
  const h = nivHint(lang); if (!h) return '';
  const lv = h.d < 0 ? [1, 2, 3].filter(x => x < h.s.lvl).reverse() : [1, 2, 3].filter(x => x > h.s.lvl);
  const where = lv.map(x => LVL_LABEL[x]).join(' oder ');
  return `<div class="notice ok col nivhint"><span>${LANG[lang].deName}: In ${h.d < 0 ? h.s.below : h.s.above} von ${h.s.n} Themen kommen neue Sätze inzwischen auf ${where}. ${NIV_EFFECT[`${niveau(lang)}>${h.to}`] || ''} Jedes Thema bleibt auf seiner Stufe.</span><span class="nbtns"><button type="button" class="link" data-a="nivset" data-l="${lang}" data-v="${h.to}">Auf „${NIV_NAME[h.to]}“ wechseln</button><button type="button" class="link dim" data-a="nivno" data-l="${lang}">Nein</button></span></div>`;
}
function viewHome(){
  const lang = S.lang;
  const od = openDaily();
  const running = od && od.lang === lang;
  const doneToday = doneIn(today(), lang), dayDone = !!DB.done[today()], doneOther = dayDone && !doneToday ? activeLangs().find(l => l !== lang && doneIn(today(), l)) : null;
  const intro = !(DB.used && DB.used.intro) ? `<section class="intro"><p class="intro-h">So funktioniert Tagwerk</p><p>Einmal am Tag eine Runde von 5 bis 10 Minuten. Jeder Satz kommt wieder, bevor du ihn vergessen würdest.</p><button type="button" class="link" data-a="introok">Verstanden</button></section>` : '';
  let card;
  if (running) {
    const left = od.queue.length - od.idx;
    card = `<p class="eyebrow">Tagwerk läuft</p><p class="num">Noch ${plural(left, 'Aufgabe', 'Aufgaben')}</p><p class="breakdown">Etwa ${minutes(od.queue.slice(od.idx), od.lang)} Minuten.</p><button type="button" class="primary" data-a="daily">Fortsetzen</button>`;
  } else if (doneToday) {
    // Die andere Sprache erst hier, als Angebot: vorher wählt die App die Sprache des Tages nach Bedarf, und oben lässt sie sich wechseln
    const other = activeLangs().find(l => l !== lang), op = other && !doneIn(today(), other) ? dailyPlan(other) : null;
    const otherRow = op && op.queue.length ? `<button type="button" class="row" data-a="otherdaily" data-l="${other}"><span class="txt"><span class="rt">${LANG[other].deName}-Tagwerk zusätzlich</span><span class="rd">Etwa ${minutes(op.queue, other)} Minuten${[op.due ? plural(op.due, 'Wiederholung', 'Wiederholungen') : '', op.fresh ? plural(op.fresh, 'neuer Satz', 'neue Sätze') : '', op.genN ? plural(op.genN, 'Grammatik-Aufgabe', 'Grammatik-Aufgaben') : ''].filter(Boolean).map((x, i) => (i ? ', ' : ': ') + x).join('')}.</span></span></button>` : '';
    card = `<p class="eyebrow">Heute</p><p class="num">Tagwerk erledigt</p>${todayHtml(lang)}${postHomeHtml(lang)}<p class="breakdown">Wenn du noch Zeit hast:</p>
      <div class="choices">
        ${otherRow}
        ${focusRowHtml(lang)}
        <button type="button" class="row" data-a="tab" data-v="extra"><span class="txt"><span class="rt">Weiter üben</span><span class="rd">Kurze Runden, Grammatik, Lesen, Schreiben</span></span></button>
        ${(() => { const avail = BANK[lang].filter(i => !stOf(i.id)).length; if (!avail) return ''; const opts = [3, 6, 10].filter(n => n <= avail); if (!opts.length) opts.push(avail);
          return `<div class="row chiprow"><span class="txt"><span class="rt">Weitere neue Sätze lernen</span></span><span class="chips" role="group" aria-label="Wie viele?">${opts.map(n => `<button type="button" class="chip" data-a="moreNew" data-n="${n}">${n}</button>`).join('')}</span></div>`; })()}
      </div>`;
  } else {
    const p = dailyPlan(lang);
    const parts = [];
    if (p.due) parts.push(`<li><b>${p.due}</b> ${p.due === 1 ? 'Wiederholung' : 'Wiederholungen'}</li>`);
    if (p.fresh) parts.push(`<li><b>${p.fresh}</b> ${p.fresh === 1 ? 'neuer Satz' : 'neue Sätze'}</li>`);
    if (p.genN) { const lab = p.genLabels; parts.push(`<li><b>${p.genN}</b> Grammatik-Aufgaben<span>${esc(lab.length > 2 ? `${lab.slice(0, 2).join(', ')} und ${lab.length - 2} weitere` : lab.join(' und '))}</span></li>`); }
    card = `<p class="eyebrow">${doneOther ? `Zusätzlich · ${LANG[lang].deName}-Tagwerk` : `Heute · ${LANG[lang].deName}-Tagwerk`}</p><p class="num">${plural(p.queue.length, 'Aufgabe', 'Aufgaben')}<span class="num-s">etwa ${minutes(p.queue, lang)} Min.</span></p>${doneOther ? `<p class="hint mt-4">Dein Tagwerk für heute ist mit ${LANG[doneOther].deName} erledigt. Dieses ist freiwillig.</p>` : ''}
      <ul class="plan2">${parts.join('')}</ul>
      ${(() => { const ft = focusTrap(lang); return ft ? `<p class="hint focusline"><button type="button" class="term" data-a="term" data-k="schwerpunkt">Schwerpunkt der Woche</button>: <b class="nobr">${esc(keepHyph(trapMeta(lang, ft).label))}</b> <button type="button" class="link" data-a="focusnext">Ändern</button></p>` : ''; })()}
      <button type="button" class="primary" data-a="daily">${LANG[lang].deName}-Tagwerk starten</button>
      <p class="hint lenlink">Länge: <b>${size().label}</b>, bis zu ${size().newPer} neue Sätze <button type="button" class="link" data-a="toSettings">Ändern</button></p>`;
    // Nur, wenn wirklich kein Satz mehr offen ist. Bremst der Rückstand die neuen Sätze (newToday), steht nichts da (24.126.1):
    // Vorher hieß es dann „Gerade keine neuen Sätze, neue kommen, sobald du online bist“, mit Hunderten offener Sätze.
    if (!p.fresh && !BANK[lang].some(i => !stOf(i.id))) card += DB.settings.refill ? `<p class="hint">Gerade keine neuen Sätze, neue kommen, sobald du online bist.</p>` : `<p class="hint">Alle Sätze sind eingeführt. <button type="button" class="link" data-a="tat">Beispielsätze suchen</button></p>`;
  }
  const dnow = dateOf(today());
  const ws = weekStrip();
  const hello = `<header class="hello">${greetHtml(lang)}${ws.strip}${niveau(lang) === 'grund' ? `<p class="hello-d">${fmtDayLong(fmt(dnow))}</p>` : `<p class="hello-d" lang="${lang}">${dateHtml(lang, dnow)}</p>`}${ws.count}</header>`;
  return `${topLine()}${hello}${noticeHtml() || nivHintHtml(lang) || storeHint() || backupHint()}${intro}${monthRecap()}<section class="today hero"${skyHeroStyle(lang)}>${skyDecoHtml()}${card}</section>${weakHtml(lang)}${findHtml(lang)}`;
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
  const st = DB.gen[g] || { ok:0, bad:0 }, n = st.ok + st.bad, rc = st.recent || [], r = genRate(g);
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
    return { id, label:tr.label, clear, est, mean:x ? x.mean : 0, pct:items.length ? Math.round(seen / items.length * 100) : 0, base:seen ? `${seen} von ${items.length} Sätzen geübt` : `${items.length} Sätze, noch nicht begonnen`, touched:seen > 0 };
  });
}
const rowText = r => `<span class="txt"><span class="rt">${esc(keepHyph(r.label))}</span><span class="rd">${r.est ? `geschätzt ${pctPill(r.mean, r.clear)} falsch${r.base ? ' · ' : ''}` : ''}${esc(r.base)}</span></span>`;
const barRow = r => rowText(r) + (r.gen ? '' : `<span class="bar" aria-hidden="true"><span style="width:${Math.max(3, r.pct)}%"></span></span>`);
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
  const aria = `${label}: geschätzt ${one ? pct(hi) : `${pct(lo)} bis ${pct(hi)}`} falsch. Alle Themen im Fortschritt`;
  return `<button type="button" class="row mrest" data-a="toerr" aria-label="${esc(aria)}"><span class="txt">${mLine(`<span class="rt">${label}</span>`, `<span class="mval">${one ? pct(hi) : `${Math.round(lo * 100)}–${pct(hi)}`}</span>`)}${modelDotsHtml(rest, mu, max)}</span></button>`;
}
function viewExtra(){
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
  return `${topLine()}${noticeHtml()}
  ${noVoice && !(DB.used && DB.used.voiceWarn && dayDiff(today(), DB.used.voiceWarn) < 30) ? `<div class="notice warn"><span>Zum Vorlesen fehlt eine ${L.deName}-Stimme. Du kannst sie in den Android-Einstellungen unter „Sprachausgabe“ herunterladen.</span><button type="button" class="link dim" data-a="voiceoff">Ausblenden</button></div>` : ''}
  <h2 class="grp">Kurz zwischendurch</h2>
  <div class="rows">${row('quick', 'Kurze Runde', seen < 3 ? '6 Grammatik-Aufgaben für den Anfang' : '6 Aufgaben aus bekannten Sätzen')}${g('genus', lang === 'sv' ? 'en oder ett?' : 'el oder la?', 'Das Genus in schnellen Runden', 'genus')}${g('time', 'Uhrzeiten & Zahlen', '', 'time')}</div>
  <h2 class="grp">Grammatik</h2>
  <div class="rows">${row('pickTopic', 'Thema üben', '10 Aufgaben zu einem Thema')}${row('forms', 'Grammatik-Training', `Endlos neue Aufgaben, ${genIds(lang).length} Bereiche`)}${g('spot', 'Fehler finden', 'Richtig oder falsch?', 'spot')}${g('trans', 'Umbauen', 'Sätze umformen, ganz ohne Deutsch', 'trans')}</div>
  <h2 class="grp">Lesen und Hören</h2>
  <div class="rows">${row('texts', 'Lesetexte', `${TEXTS[lang].length} kurze Texte zum Lesen oder Hören, mit Fragen`, '', 'book')}${row('wiki', 'Wikipedia-Fundstück', net('Ein ausgezeichneter Artikel'), '')}${postGot(lang).length ? row('ref', 'Postkarten', `${plural(postGot(lang).length, 'Karte', 'Karten')} von ${POST[lang].from}`, ' data-r="post"', 'post') : ''}</div>
  <h2 class="grp">Hören und Sprechen</h2>
  <div class="rows">${row('dict', 'Hördiktat', !canHear ? noHear : seen < 3 ? later : 'Hören und aufschreiben', off)}${row('shadow', 'Nachsprechen', !canHear ? noHear : seen < 3 ? later : canRecord() ? 'Hören, mitsprechen, aufnehmen und vergleichen' : canListen() ? 'Mitsprechen und von der Spracherkennung prüfen lassen' : 'Hören und mitsprechen', off)}${row('radio', 'Hörrunde', !canSpeak() ? noHear : seen < 3 ? later : 'Geübte Sätze nebenbei hören, ohne Antippen', !canSpeak() || seen < 3 ? ' disabled' : '')}</div>
  <h2 class="grp">Schreiben und Sammeln</h2>
  <div class="rows">${row('write', 'Text schreiben', 'Ein paar Sätze, mit Auswertung')}${row('tat', 'Beispielsätze suchen', net('Echte Sätze aus Tatoeba'))}${row('own', 'Eigenen Satz eintragen', '')}</div>
  <h2 class="grp">Nachschlagen</h2>
  <div class="rows">${row('ref', 'Grammatik kurz erklärt', 'Alle Regeln mit Beispielen', ' data-r="topics"', 'rules')}${row('ref', 'Grammatik-Begriffe', `${termsFor(lang).length} Fachwörter wie ${lang === 'sv' ? 'Supinum und Inversion' : 'Subjuntivo und Gerundium'}, in Alltagssprache`, ' data-r="terms"', 'terms')}${row('ref', 'Land & Leute', `${KULTUR[lang].length} Einblicke in Sprache, Alltag und Gesellschaft`, ' data-r="kultur"', 'globe')}${row('ref', 'Falsche Freunde', `${FALSE_FRIENDS[lang].length} Wörter, die anders gemeint sind`, ' data-r="friends"', 'friends')}${row('ref', lang === 'sv' ? 'Feste in Schweden' : 'Feste und Feiertage', `${EVENTS[lang].length} Feste`, ' data-r="feasts"', 'feast')}</div>`;
}
// Oben dieselben Fehlerquoten wie auf Heute (die drei höchsten und alle klar über Schnitt), darunter die übrigen Themen in fester
// Reihenfolge, ohne Doppelung
function viewPickTopic(){
  const lang = S.lang, rows = topicRows(lang), topIds = weakTopics(lang).map(x => x.id);
  const list = rs => `<div class="rows">${rs.map(r => `<button type="button" class="row bars" data-a="trapgo" data-t="${r.id}">${barRow(r)}</button>`).join('')}</div>`;
  const top = topIds.map(id => rows.find(r => r.id === id)).filter(Boolean), rest = rows.filter(r => !topIds.includes(r.id)), gens = rest.filter(r => r.gen);
  return backBar('Thema üben') + `
    ${top.length ? `<h2 class="grp">Höchste Fehlerquoten</h2><p class="lead-s grp-lead"><button type="button" class="term" data-a="term" data-k="schaetzung">Geschätzt</button>, dein Schnitt ${pct(topicModel(lang).mu)}.${rows.some(r => r.clear && r.est) ? ' <span class="mpct cl kpill">%</span> klar über Schnitt.' : ''}</p>${list(top)}` : ''}
    <h2 class="grp">Sätze</h2>${list(rest.filter(r => !r.gen))}
    ${gens.length ? `<h2 class="grp">Immer neu erzeugt</h2>${list(gens)}` : ''}`;
}
function viewPickGen(){
  const lang = S.lang;
  return backBar('Grammatik-Training') + `<div class="rows">${genIds(lang).map(g => row('gengo', GENS[g].label, genStatText(g), ` data-g="${g}"`)).join('')}</div>`;
}
function runBar(r){
  const ex = r.queue[r.idx];
  let topic = '';
  if (ex.type === 'gen') topic = GENS[ex.gen].label;
  else if (ex.type === 'dict') topic = 'Hördiktat';
  else topic = trapMeta(r.lang, itemById(ex.id).trap).label;
  const c = r.cur, T = UI_TL[r.lang];
  const prog = r.endless
    ? `<span class="count grow">${tlTask(c, r.lang) && T ? `<span lang="${r.lang}">${T.count(r.ok, r.bad)}</span>` : `${r.ok} richtig, ${r.bad} falsch`}</span>`
    : progressBar(r);
  const x = r.kind === 'daily'
    ? `<button type="button" class="x xt" data-a="quit" aria-label="Pausieren, später an derselben Stelle weitermachen">${ui('Pause', r.lang, c)}</button>`
    : `<button type="button" class="x xt" data-a="${r.endless ? 'endrun' : 'quit'}" aria-label="Runde jetzt beenden, Antworten bleiben gespeichert">${ui('Beenden', r.lang, c)}</button>`;
  const chosen = r.kind === 'trap' || r.kind === 'gen';
  // Der Name des Themas bleibt deutsch (wie in Statistik und Erklärung)
  const line = chosen ? esc(topic) + (ex.requeue ? ', ' + ui('zweiter Versuch', r.lang, c) : '') : (ex.requeue ? ui('Zweiter Versuch', r.lang, c) : '');
  return `<div class="runbar">${x}${prog}</div>${line ? `<p class="topic">${line}</p>` : '<div class="topic-sp"></div>'}`;
}
// Stand je Aufgabe der Runde: ok, near, bad (beantwortet), done (Ergebnis unbekannt), cur (offen), '' (kommt noch). Farben wie in der Auswertung am Ende.
// Erste Versuche ohne gespeichertes Ergebnis (Runde aus einer älteren Version) nehmen es aus r.res, das sie in Reihenfolge enthält.
function runMarks(r){
  const res = r.res || []; let k = 0;
  return r.queue.map((ex, i) => {
    if (i < r.idx) { const x = ex.requeue ? null : res[k++]; return ex.got || (x ? (x.good ? (x.near ? 'near' : 'ok') : 'bad') : 'done'); }
    if (i === r.idx) return r.cur && r.cur.state === 'done' && r.cur.result ? r.cur.result : 'cur';
    return '';
  });
}
// Fortschritt als Leiste: ein Feld je Aufgabe, beantwortete in der Farbe ihres Ergebnisses (schon beim Prüfen),
// zweite Versuche als eigene Gruppe am Ende. Bei vielen Aufgaben rücken die Felder enger zusammen.
function progressBar(r){
  const marks = runMarks(r), n = r.queue.length, c = r.cur;
  const re1 = r.queue.findIndex(ex => ex.requeue);
  const cnt = { ok:0, near:0, bad:0 }; let open = 0;
  marks.forEach((m, i) => { if (r.queue[i].requeue) { if (!m || m === 'cur') open++; } else if (cnt[m] != null) cnt[m]++; });
  const parts = [cnt.ok && `${cnt.ok} richtig`, cnt.near && `${cnt.near} fast richtig`, cnt.bad && `${cnt.bad} falsch`, open && plural(open, 'zweiter Versuch folgt', 'zweite Versuche folgen')].filter(Boolean);
  const aria = `Aufgabe ${r.idx + 1} von ${n}${parts.length ? ': ' + parts.join(', ') : ''}`;
  const segs = marks.map((m, i) => `<i class="seg${m ? ` s-${m}` : ''}${r.queue[i].requeue ? ' re' : ''}${i === re1 ? ' re1' : ''}${i === r.idx && c && c.enter && m !== 'cur' ? ' just' : ''}"></i>`).join('');
  return `<div class="progress${n > 44 ? ' d2' : n > 30 ? ' d1' : ''}" role="img" aria-label="${aria}">${segs}</div><span class="count" aria-hidden="true">${r.idx + 1}/${n}</span>`;
}
// Hinweis als Chip. Bei „Fortgeschritten“ bleiben Grundform, wörtliches Bild und das Muster einer Periphrase (acabar de + Infinitiv)
// verdeckt, bis man sie antippt: Sie verraten, welches Wort gesucht ist. Auswahl-Hinweise (ser oder estar, Optionen) bleiben sichtbar.
// Text kommt deutsch („Grundform: hacer“, „wörtlich: …“); das Etikett steht bei „Fortgeschritten“ in der Zielsprache (seit 24.123.0).
function tipChip(text, lang, c, kind0){
  const kind = kind0 || (/^Grundform/.test(text) ? 'Grundform' : /^wörtlich/.test(text) ? 'Wörtlich' : '');
  const hide = niveau(S.run ? S.run.lang : lang) === 'fort' && kind && !c.tip && c.state !== 'done';
  const shown = text.replace(/^(Grundform|wörtlich):/, (m, k) => `${uiText(k, S.run ? S.run.lang : lang, c)}:`);
  return hide ? `<button type="button" class="hintw tipbtn" data-a="showtip">${ui(`${kind} zeigen`, S.run ? S.run.lang : lang, c)}</button>` : `<span class="hintw" lang="${lang}">${esc(shown)}</span>`;
}
// Lücke nach dem Prüfen als Text statt Eingabefeld: richtig grün; fast richtig zeigt die richtige Form (zählt ja als richtig);
// falsch zeigt deine Antwort durchgestrichen und die Lösung daneben. So steht nie dasselbe Wort doppelt da.
// Die Wörter der Lösung lassen sich wie im übrigen Satz antippen.
function gapDone(c, want, lang){
  if (c.result === 'ok') return `<span class="gapdone ok" lang="${lang}">${linkWords(c.input.trim() || want, lang)}</span>`;
  if (c.result === 'near') return `<span class="gapdone near" lang="${lang}">${linkWords(want, lang)}</span>`;
  return `${c.input.trim() && !c.gaveUp ? `<s class="gapdone bad" lang="${lang}">${esc(c.input.trim())}</s> ` : ''}<span class="gapdone fix" lang="${lang}">${linkWords(want, lang)}</span>`;
}
// Satz um die Lücke: nach dem Prüfen zum Nachschlagen antippbar (er ist dann die Lösung, die Rückmeldung wiederholt ihn nicht)
const gapText = (t, lang, done) => (done ? linkWords(t, lang) : esc(t));
function viewRun(){
  const r = S.run, ex = r.queue[r.idx], c = r.cur, lang = r.lang, L = LANG[lang];
  const done = c.state === 'done';
  let body = '';
  if (ex.type === 'tiles') {
    const item = itemById(ex.id);
    const picked = ex.picked.map(i => ex.pool.find(p => p.i === i));
    const marks = done && c.result !== 'ok' ? orderMarks(picked.map(p => p.t), item.target) : null;
    const rows = tileRows(ex.pool.filter(p => !p.extra).map(p => p.t));
    const ans = picked.length
      ? picked.map((p, k) => `<button type="button" class="tile${done ? (marks ? ' ' + marks[k] : ' ok') : ''}" data-a="unpick" data-i="${p.i}" lang="${lang}"${done ? ' disabled' : ''}>${esc(p.t)}</button>`).join('')
      : `<span class="ph">${ui('Tipp die Wörter unten der Reihe nach an', lang, c)}</span>`;
    // Die Kästchen behalten ihren Platz: Gewählte bleiben als leerer Umriss stehen, damit nichts verrutscht
    const pool = ex.pool.map(p => ex.picked.includes(p.i) ? `<button type="button" class="tile ghost" disabled tabindex="-1" aria-hidden="true" lang="${lang}">${esc(p.t)}</button>` : `<button type="button" class="tile" data-a="pickt" data-i="${p.i}" lang="${lang}">${esc(p.t)}</button>`).join('');
    body = `<p class="kicker">${kick('Bring die Wörter in die richtige Reihenfolge', lang, c)}${ex.extra ? `<span class="hintw">${kick('Ein Wort bleibt übrig', lang, c)}</span>` : ''}</p><p class="de" lang="de">${esc(item.de)}</p>
      <div class="ex-a"><div class="tiles-ans" style="min-height:${rows * 52 + 18}px" aria-label="Deine Antwort">${ans}</div>
      ${done ? '' : `<div class="tiles-pool">${pool}</div>`}</div>`;
  } else if (ex.type === 'cloze') {
    const item = itemById(ex.id), cz = clozeOf(ex);
    const pos = cz.pos;
    const cls = done ? (c.result === 'ok' ? ' ok' : c.result === 'near' ? ' near' : ' bad') : '';
    const field = done ? gapDone(c, clozeFix(ex, c) || cz.gap, lang) : `<input type="text" id="answer" class="gapin${cls}" lang="${lang}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" value="${esc(c.input)}" aria-label="Lücke">`;
    const h = item.hint.replace(/[()]/g, '').trim();
    const hintTxt = !h ? '' : h.includes('/') ? h.split('/').map(x => x.trim()).reduce((a, b) => uiOr(a, b, lang, c)) : `Grundform: ${h}`;
    // Feste Wendung beim ersten Kontakt: das wörtliche Bild als Hinweis, danach nicht mehr (dann ist es Abruf)
    const lit = !ex.requeue && !stOf(item.id) ? literalOf(item) : '';
    body = `<p class="kicker">${kick('Ergänze die Lücke', lang, c)}${normChip(ex, lang, c)}${hintTxt ? tipChip(hintTxt, lang, c) : ''}${lit ? tipChip(`wörtlich: ${lit}`, 'de', c) : ''}</p><p class="de" lang="de">${esc(item.de)}</p>
      <div class="ex-a"><p class="cloze" lang="${lang}">${pos >= 0 ? `${gapText(cz.target.slice(0, pos), lang, done)}${field}${gapText(cz.target.slice(pos + cz.gap.length), lang, done)}` : field}</p>
      ${done ? '' : charbar(lang)}</div>`;
  } else if (ex.type === 'free') {
    const item = itemById(ex.id);
    body = `<p class="kicker">${kick(`Übersetze ${L.deAcc}`, lang, c)}${normChip(ex, lang, c)}</p><p class="de" lang="de">${esc(item.de)}</p>
      <div class="ex-a">${done ? doneAnswer(c, lang) : `<textarea id="answer" class="tw" lang="${lang}" rows="3" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" enterkeyhint="done" placeholder="${esc(L.ph)}">${esc(c.input)}</textarea>`}
      ${done ? '' : `<div class="inrow">${charbar(lang)}${canListen() ? `<button type="button" class="micbtn${S.listening ? ' on' : ''}" data-a="dictate" aria-label="Antwort sprechen">${ICONS.mic}</button>` : ''}</div>`}</div>`;
  } else if (ex.type === 'gen' && ex.data.kind === 'spot') {
    const d = ex.data, fixing = !done && c.fixing, locked = done || fixing;
    // Gefundene Stelle beim Verbessern; nach der Lösung: getroffen, daneben (im richtigen Satz ohne Durchstreichen), übersehen
    const wrongText = d.wrong.map((i, k) => (k && i > d.wrong[k - 1] + 1 ? '… ' : '') + wordCore(d.words[i])).join(' ');
    const kicker = c.fixing ? 'Gefunden. Wie heißt es richtig?' : 'Tipp auf das falsche Wort. Stimmt der Satz, tipp auf „Kein Fehler“.';
    body = `<p class="kicker">${kick(kicker, lang, c)}</p><p class="de" lang="de">${esc(d.deLine)}</p>
      <div class="ex-a"><p class="spot${c.intro ? ' enter' : ''}" lang="${lang}">${d.words.map((w, i) => {
        const cls = c.fixing ? (d.wrong.includes(i) ? (done && c.result !== 'bad' ? ' hit' : ' found') : '') : !done ? '' : i === c.pick ? (d.wrong.includes(i) ? ' hit' : ' alarm') : d.wrong.includes(i) ? ' was' : '';
        return `<button type="button" class="sw-w${cls}" data-a="spotpick" data-i="${i}"${locked ? ' disabled' : ''}>${esc(w)}</button>`;
      }).join(' ')}</p>${c.fixing ? `<label class="fixlbl" for="answer">${ui('Statt', lang, c)} <span lang="${lang}">${esc(uiQ(wrongText, lang, c))}</span>:</label>
      <input type="text" id="answer" class="tw" lang="${lang}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" value="${esc(c.input)}"${done ? ' readonly' : ''} aria-label="Richtige Form">
      ${done ? '' : charbar(lang)}` : ''}</div>`;
  } else if (ex.type === 'gen' && ex.data.kind === 'genus') {
    const d = ex.data;
    // Seit 24.165.0 auch mit anderem Träger als dem Artikel: der Rahmen mit Lücke (___ äpple, Es ___ problema.), die Formen als Knöpfe
    // Nach der Antwort füllt die richtige Form die Lücke (seit 24.167.0), beim Artikel steht sie vor dem Wort: ett träd, Vilket fint bord!
    const fill = done ? `<span class="genus-fill${c.enter ? ' enter' : ''}">${esc(d.answer)}</span>` : '<span class="genus-gap">___</span>';
    const shownW = d.frame ? esc(d.frame).replace('___', fill) : done ? `${fill} ${esc(d.word)}` : esc(d.word), long = d.options.some(o => o.length > 6);
    body = `<p class="kicker">${kick(d.label, lang, c)}</p>
      <div class="genus${c.intro ? ' enter' : ''}"><p class="genus-w${d.frame ? ' genus-f' : ''}" lang="${lang}">${shownW}</p><p class="genus-de">${esc(d.deLine)}</p></div>
      <div class="ex-a"><div class="genus-opts">${d.options.map(o => `<button type="button" class="genus-o${long ? ' long' : ''}${done ? (o === d.answer ? ' right' : o === c.input ? ' wrong' : '') : ''}" data-a="genuspick" data-v="${esc(o)}"${done ? ' disabled' : ''} lang="${lang}">${esc(o)}</button>`).join('')}</div></div>`;
  } else if (ex.type === 'gen' && ex.data.kind === 'time') {
    const d = ex.data;
    const shown = d.mode === 'write' ? `<p class="clockbig">${d.clock ? esc(d.clock) : `${d.num} ${lang === 'sv' ? 'kr' : '€'}`}</p>`
      : d.mode === 'hear' ? `<div class="btnrow tight mb-16"><button type="button" class="ghost icon" data-a="tplay" data-rate="0.9">${ICON} ${ui('Abspielen', lang, c)}</button><button type="button" class="ghost icon" data-a="tplay" data-rate="0.65">${PICO.slow} ${ui('Langsam', lang, c)}</button></div>${done ? `<p class="de" lang="${lang}">${esc(d.say)}</p>` : ''}`
      : `<p class="de" lang="${lang}">${esc(d.say)}</p>`;
    body = `<p class="kicker">${kick(d.label, lang, c)}</p>${d.mode === 'hear' ? '' : shown}
      <div class="ex-a">${d.mode === 'hear' ? shown : ''}${d.mode !== 'write' && !d.clock ? `<div class="unitwrap">` : ''}<input type="text" id="answer" class="tw${d.mode !== 'write' ? ' numin' : ''}" lang="${d.mode === 'write' ? lang : 'de'}" inputmode="${d.mode === 'write' ? 'text' : (d.clock ? 'decimal' : 'numeric')}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="${d.mode === 'write' ? esc(L.ph) : `${tlTask(c, lang) ? EG_TL[lang] : 'z. B.'} ${d.clock ? '7.45' : '47'}`}" value="${esc(c.input)}"${done ? ' readonly' : ''} aria-label="Antwort">${d.mode !== 'write' && !d.clock ? `<span class="unit" aria-hidden="true">${lang === 'sv' ? 'kr' : '€'}</span></div>` : ''}
      ${d.mode !== 'write' && d.clock && !done ? `<p class="vocab mt-12">${ui('Punkt, Komma oder Leerzeichen statt Doppelpunkt geht auch.', lang, c)}</p>` : ''}
      ${d.mode === 'hear' && !done ? `<p class="mt-12"><button type="button" class="link" data-a="tquiet">${ui('Ohne Ton', lang, c)}</button></p>` : ''}
      ${done || d.mode !== 'write' ? '' : charbar(lang)}</div>`;
  } else if (ex.type === 'gen' && ex.data.kind === 'trans') {
    const d = ex.data;
    // Nomen tauschen: das alte Nomen im Satz fett, darunter das neue (antippbar für die Bedeutung). Kein Satzanfang vorgegeben.
    const src = d.swap ? d.src.split(' ').map(t => { const m = wordParts(t); return m.core.toLowerCase() === d.swap[0].toLowerCase() ? `${esc(m.pre)}<b>${esc(m.core)}</b>${esc(m.post)}` : esc(t); }).join(' ') : esc(d.src);
    const how = d.swap ? `${ui('Mit', lang, c)} <b class="swapto" lang="${lang}" data-a="lookup" data-w="${esc(d.swap[1])}">${esc(d.swap[1])}</b> ${ui('statt', lang, c)} <span lang="${lang}">${esc(d.swap[0])}</span>` : `${ui('Beginne mit', lang, c)} <span lang="${lang}">${esc(uiQ(d.start.trim() + ' …', lang, c))}</span>${d.aim ? `. ${ui(d.aim, lang, c)}` : ''}`;
    body = `<p class="kicker">${kick(d.label, lang, c)}${normChip(ex, lang, c)}</p><p class="de" lang="${lang}">${src}</p><p class="vocab">${how}</p>
      <div class="ex-a">${done ? doneAnswer(c, lang) : `<textarea id="answer" class="tw" lang="${lang}" rows="2" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" enterkeyhint="done" aria-label="Umgebauter Satz">${esc(c.input)}</textarea>`}
      ${done ? '' : charbar(lang)}</div>`;
  } else if (ex.type === 'gen') {
    const d = ex.data;
    if (d.gap) {
      const pos = d.prompt.indexOf('___');
      const cls = done ? (c.result === 'ok' ? ' ok' : c.result === 'near' ? ' near' : ' bad') : '';
      const field = done ? gapDone(c, d.full.slice(pos, d.full.length - (d.prompt.length - pos - 3)), lang) : `<input type="text" id="answer" class="gapin${cls}" lang="${lang}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" value="${esc(c.input)}"${d.ph ? ` placeholder="${esc(d.ph)}"` : ''}${done ? ' readonly' : ''} aria-label="Lücke${d.ph ? `, beginnt mit ${esc(d.ph.replace('…', ''))}` : ''}">${done && c.result !== 'ok' ? ` <span class="gapfix">${esc(d.answers[0])}</span>` : ''}`;
      // Zeitstrahl direkt über dem Satz (seit 24.167.0; vorher oben, durch die Lücke zum Daumenbereich vom Satz getrennt)
      body = `<p class="kicker">${kick(d.label, lang, c)}${normChip(ex, lang, c)}${d.hint ? tipChip(d.hint, lang, c, d.tip) : ''}</p>${d.deLine ? `<p class="de" lang="de">${esc(d.deLine)}</p>` : ''}
        <div class="ex-a">${d.tl ? strahlSvg(d.tl, d.alt, lang, { done, enter:c.intro, solved:done && c.enter }) : ''}<p class="cloze" lang="${lang}">${gapText(d.prompt.slice(0, pos), lang, done)}${field}${gapText(d.prompt.slice(pos + 3), lang, done)}</p>
        ${done ? '' : charbar(lang)}</div>`;
    } else {
      body = `<p class="kicker">${kick(d.label, lang, c)}</p><p class="de" lang="${d.sub ? lang : 'de'}">${esc(d.prompt)}</p>${d.sub ? `<p class="vocab">${esc(d.sub)}</p>` : ''}
        <div class="ex-a">${done ? doneAnswer(c, lang) : `<input type="text" id="answer" class="tw" lang="${lang}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="${esc(L.ph)}" value="${esc(c.input)}" aria-label="Antwort">`}
        ${done ? '' : charbar(lang)}</div>`;
    }
  } else if (ex.type === 'dict') {
    const item = itemById(ex.id);
    body = `<p class="kicker">${kick('Hör zu und schreib den Satz auf', lang, c)}${item.tat && item.tat.audio ? `<span class="hintw">${kick('echte Aufnahme', lang, c)}</span>` : ''}</p>
      <div class="ex-a"><div class="btnrow m0 mb-16"><button type="button" class="ghost icon" data-a="play" data-rate="0.9">${ICON} ${ui('Abspielen', lang, c)}</button><button type="button" class="ghost icon" data-a="play" data-rate="0.65">${PICO.slow} ${ui('Langsam', lang, c)}</button></div>
      ${done ? doneAnswer(c, lang) : `<textarea id="answer" class="tw" lang="${lang}" rows="2" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" enterkeyhint="done" aria-label="Was du hörst">${esc(c.input)}</textarea>`}
      ${done ? '' : charbar(lang)}</div>`;
  }
  let actions;
  if (!done) {
    const giveup = `<button type="button" class="ghost" data-a="giveup">${ui('Weiß ich nicht', lang, c)}</button>`;
    actions = ex.type === 'gen' && ex.data.kind === 'spot' && !c.fixing ? `${giveup}<button type="button" class="ghost wide" data-a="spotnone">${ui('Kein Fehler', lang, c)}</button>`
      : ex.type === 'gen' && ex.data.kind === 'genus' ? giveup : `${ex.type === 'tiles' ? `<button type="button" class="ghost" data-a="resetTiles"${ex.picked.length ? '' : ' disabled'}>${ui('Zurücksetzen', lang, c)}</button>` : giveup}<button type="button" class="primary" data-a="check">${ui(c.hesit ? 'So prüfen' : 'Prüfen', lang, c)}</button>`;
  } else {
    // „Doch gewusst“ (seit 24.162.0) nach jeder falschen Antwort, außer nach „Weiß ich nicht“: ein Schalter, die Rückmeldung bleibt
    // stehen (knewToggle). Vorher stand hier „Meine ist auch richtig“; das kommt jetzt erst danach, als Verweis in der Rückmeldung.
    const canKnow = c.result === 'bad' && !c.gaveUp;
    actions = `${canKnow ? `<button type="button" class="ghost knew" data-a="knew" aria-pressed="${c.knew ? 'true' : 'false'}">${c.knew ? '✓ ' : ''}${ui('Doch gewusst', lang, c)}</button>` : ''}<button type="button" class="primary" data-a="next">${ui('Weiter', lang, c)}</button>`;
  }
  body = body.replace('<div class="ex-a">', '<div class="ex-sp" aria-hidden="true"></div><div class="ex-a">');
  return runBar(r) + `<section class="ex${done && c.enter ? ' ink' : ''}">${body}<div id="fb" class="${done ? 'fb-' + c.result + (c.gaveUp ? ' fb-gave' : '') + (c.enter ? ' enter' : '') : ''}" aria-live="polite">${done ? feedbackHtml(r, ex, c) : c.hesit ? hesitHtml(c, lang) : ''}</div></section><div class="actionbar"><div class="in">${actions}</div></div>`;
}
// Die Lösung, die im Rückmeldefeld steht. Genau sie wird vorgelesen, automatisch und über den Knopf daneben.
// Erzeugte Aufgaben: der ganze Satz (bei Lücken nie nur das Wort). Satzbank: deine nächstliegende richtige Fassung.
// Nach dem Prüfen steht deine Antwort an ihrem Platz, überzählige oder falsche Wörter gestrichen (vorher stand sie dazu noch einmal
// als „Du: …“ in der Rückmeldung). Aufgegeben ohne Antwort: kein leeres Feld.
const doneAnswer = (c, lang) => (String(c.input || '').trim() ? `<p class="tw-done" lang="${lang}">${c.mine && c.result !== 'ok' && !c.gaveUp ? c.mine : esc(c.input)}</p>` : '');
// Norm der Aufgabe sichtbar neben der Anweisung („wie in Spanien“), immer offen: Sie gehört zur Frage, nicht zur Hilfe,
// darum mit Rahmen statt Fläche wie die Hinweise
// Zeitstrahl (seit 24.166.0): Bild statt deutschem Satz. Achse mit Pfeil nach rechts, „jetzt“ als senkrechter Strich; Punkt,
// Strecke (bis jetzt oder vorbei), wiederholte Punkte, Hintergrund mit Ereignis, Kasten „hoy“, Wochen- und Jahreszeitenleiste.
// Beschriftung nur in der Zielsprache; alt beschreibt das Bild auf Deutsch für Bildschirmleser.
// Seit 24.167.0: o.done zeigt die Lösung im Bild (ans unter dem Gefragten, f und f2 statt der Infinitive), o.enter baut das Bild
// beim ersten Zeichnen auf (Strecke wächst bis jetzt, Punkte nacheinander, das Ereignis zuletzt; --i ist die Reihenfolge),
// o.solved blendet die Lösung ein, o.mini schneidet den leeren Rand oben ab (Rundenende, Themenblatt).
function strahlSvg(tl, alt, lang, o = {}){
  const done = !!o.done;
  const T = (x, y, t, cls, i) => `<text x="${x}" y="${y}" class="${cls || 'tl-lab'}"${i != null ? ` style="--i:${i}"` : ''}>${esc(t)}</text>`;
  const V = (x, y, inf, form, extra) => T(x, y, done && form ? form : inf, `tl-lab${done && form ? ' tl-sol' : ''}${extra || ''}`);
  const sol = (x, y, t, anchor) => (done && t ? T(x, y, t, `tl-sol${anchor ? ' ' + anchor : ''}`) : '');
  const axis = () => '<line x1="12" y1="66" x2="302" y2="66" class="tl-axis"/><polygon points="310,66 300,61 300,71" class="tl-arrow"/>';
  const now = x => `<line x1="${x}" y1="48" x2="${x}" y2="78" class="tl-now"/>${T(x, 93, tl.now, 'tl-nowt')}`;
  const dot = (x, cls = 'tl-ev', r = 6, i = 0) => `<circle cx="${x}" cy="66" r="${r}" class="${cls}" style="--i:${i}"/>`;
  const bar = (a, b) => `<rect x="${a}" y="60" width="${b - a}" height="12" rx="3" class="tl-bar"/>`;
  const cells = (list, xs, w, extra) => list.map((t, i) => { const on = tl.on.includes(i), at = on ? ` style="--i:${tl.on.indexOf(i)}"` : '';
    return `<rect x="${xs[i]}" y="36" width="${w}" height="26" rx="4" class="tl-cell${on ? ' on' : ''}${extra(i)}"${at}/>${T(xs[i] + w / 2, 53, t, `tl-ct${on ? ' on' : ''}`, on ? tl.on.indexOf(i) : null)}`; }).join('');
  let g = '';
  if (tl.t === 'point' && tl.label) {
    const N = 170, x = tl.side < 0 ? 60 : 270, a = Math.min(x, N), b = Math.max(x, N);
    g = axis() + `<path d="M${a} 40 V46 H${b} V40" class="tl-brk"/>` + T((a + b) / 2, 34, tl.label) + dot(x, 'tl-ev', 6, 1) + now(N) + sol(tl.side < 0 ? 12 : 308, 90, tl.ans, tl.side < 0 ? 'tl-start' : 'tl-end');
  } else if (tl.t === 'point') g = axis() + V(150, 50, tl.verb, tl.f) + dot(150, 'tl-ev', 6, 1) + now(250);
  else if (tl.t === 'span' || tl.t === 'closed') {
    const N = tl.to === 'now' ? 220 : 250, a = tl.to === 'now' ? 70 : 40, b = tl.to === 'now' ? N : 150;
    g = axis() + bar(a, b) + T((a + b) / 2, 50, tl.label) + now(N) + sol((a + b) / 2, 90, tl.ans);
  } else if (tl.t === 'habit') g = axis() + '<circle cx="18" cy="66" r="4" class="tl-ev tl-faint"/>' + [45, 80, 115, 150, 185, 220].map((x, i) => dot(x, 'tl-ev', 5, i)).join('') + V(132, 50, tl.verb, tl.f) + now(260);
  else if (tl.t === 'bg') g = axis() + bar(40, 215) + V(127, 50, tl.verb, tl.f) + dot(150, 'tl-ev2', 7, 4) + V(150, 93, tl.verb2, tl.f2, ' tl-ev2t') + now(265);
  else if (tl.t === 'today') g = '<rect x="186" y="30" width="122" height="52" rx="7" class="tl-box"/>' + T(196, 44, tl.box, 'tl-lab tl-start') + V(252, 44, tl.verb, tl.f) + axis() + dot(222, 'tl-ev', 6, 1) + now(268);
  else if (tl.t === 'days' || tl.t === 'seasons') {
    const days = tl.t === 'days', w = days ? 20 : 41, xs = tl.cells.map((_, i) => (days ? 10 + i * 21 + (i >= 7 ? 8 : 0) : 4 + i * 44 + (i >= tl.nowAt ? 8 : 0)));
    const first = tl.on[0], right = xs[first] + w > 250;
    g = cells(tl.cells, xs, w, i => (days && i === tl.today ? ' today' : '')) + sol(right ? xs[first] + w : xs[first], 96, tl.ans, right ? 'tl-end' : 'tl-start');
    if (days) g += T(xs[tl.today] + 10, 80, tl.now, 'tl-nowt');
    else { const nx = (xs[tl.nowAt - 1] + w + xs[tl.nowAt]) / 2; g += `<line x1="${nx}" y1="30" x2="${nx}" y2="70" class="tl-now"/>` + T(nx, 85, tl.now, 'tl-nowt'); }
  }
  const said = done ? [tl.ans, tl.f, tl.f2].filter(Boolean).join(', ') : '';
  const cls = ['tl', o.mini ? 'mini' : '', o.enter ? 'enter' : '', o.solved ? 'solved' : ''].filter(Boolean).join(' ');
  return `<div class="${cls}" data-t="${tl.t}" role="img" aria-label="${esc((alt || 'Zeitstrahl') + (said ? `: ${said}` : ''))}"><svg viewBox="${o.mini ? '0 22 320 80' : '0 0 320 100'}" lang="${lang}" aria-hidden="true">${g}</svg></div>`;
}
const normChip = (ex, lang, c) => { const n = exNorm(ex); return n ? `<span class="hintw norm">${ui(NORM_LABEL[n], lang, c)}</span>` : ''; };
// Rückmeldung bei der Form der anderen Norm: beide Formen untereinander, die gefragte vorn und kräftig, dann ein Satz mit dem Signalwort
function normPairHtml(ex, c, lang){
  const f = normForms(ex, c), n = c.why.norm, o = n === 'es' ? 'la' : 'es';
  const row = (k, form, tag, cls) => form ? `<span class="np-l ${cls}">${NORM_NAME[k]}</span><span class="np-f ${cls}" lang="${lang}">${esc(form)}</span><span class="np-t ${cls}">${tag}</span>` : '';
  return `<div class="np">${row(n, f.want, 'gefragt', 'want')}${row(o, f.mine, 'deine', 'mine')}</div><p class="expl">${termify(normReason(ex, c))}</p>`;
}
// Satz mit den Wörtern fett, die im Vergleichssatz fehlen (über die längste gemeinsame Folge), antippbar wie die Lösung
function aimHtml(text, other, lang){
  const T = String(text).split(/\s+/).filter(Boolean), key = w => deacc(norm(w, lang));
  const same = new Set(lcsPairs(T.map(key), String(other).split(/\s+/).filter(Boolean).map(key)).map(([i]) => i));
  return T.map((w, i) => { const x = linkWords(w, lang); return same.has(i) ? x : `<b>${x}</b>`; }).join(' ');
}
function solShown(lang, ex, c){
  if (ex.type === 'gen' && ['spot', 'genus', 'time'].includes(ex.data.kind)) return ex.data.full;
  // Lücke falsch: der Satz mit der Füllung, die deiner Antwort am nächsten ist (clozeFix), so wie sie in der Lücke steht
  const fix = clozeFix(ex, c);
  if (fix) { const cz = clozeOf(ex); return cz.target.slice(0, cz.pos) + fix + cz.target.slice(cz.pos + cz.gap.length); }
  // Satzbank: der Zielsatz in der gefragten Norm (taskTarget), bei Lücken der ganze Satz dieser Norm
  const solution = ex.type === 'gen' ? (ex.data.full || ex.data.answers[0]) : taskTarget(ex);
  const showDiff = c.result !== 'ok' && c.diff && c.input && !c.gaveUp && ex.type !== 'cloze' && !(ex.type === 'gen' && ex.data.gap);
  // Andere Norm: die nächste Fassung der gefragten Norm, ohne Markierung (sie ist ja nicht falsch)
  if (c.why && c.why.kind === 'norm' && ex.type === 'free' && c.best) return c.best;
  return showDiff && c.best ? c.best : solution;
}
// Lösungssatz mit dem gesuchten Teil fett, wenn er darin vorkommt (Uhrzeit oder Preis in Worten)
const boldIn = (full, part) => { const i = part ? full.toLowerCase().indexOf(part.toLowerCase()) : -1; return i < 0 ? esc(full) : `${esc(full.slice(0, i))}<b>${esc(full.slice(i, i + part.length))}</b>${esc(full.slice(i + part.length))}`; };
// Zögern vor dem Prüfen (seit 24.155.0): das verdächtige Wort mit seiner Bedeutung; Antippen markiert es im Eingabefeld
function hesitHtml(c, lang){
  const h = c.hesit;
  // Kennt das Wörterbuch das Wort nicht (seit 24.156.0), steht nur das Wort da
  const w = `<button type="button" class="link" data-a="hesitsel" lang="${lang}">„${esc(h.typed)}“</button>`;
  return `<p class="expl hesit">${h.mean ? `${w} heißt „${esc(h.mean)}“. So gemeint?` : `${w}: so gemeint?`}</p>`;
}
// „Meine ist auch richtig“: nur, wo es mehrere richtige Fassungen geben kann. Nicht bei eindeutigen Aufgaben (Auswahl wie Fehler finden,
// Genus, ser/estar, por/para; Verbform in der Lücke; Uhrzeit als Zahl), im Diktat und bei Wortkästchen (jede richtige Reihenfolge
// steht in den Alternativen). Seit 24.162.0 erst nach „Doch gewusst“, als Verweis in der Rückmeldung statt als Knopf unten.
function canAcceptMine(ex, c){
  const fixedAnswer = ex.type === 'gen' && (['spot', 'genus'].includes(ex.data.kind) || ex.data.gap || (ex.data.kind === 'time' && ex.data.mode !== 'write'));
  return c.result === 'bad' && !c.gaveUp && !!c.input && ex.type !== 'dict' && ex.type !== 'tiles' && !fixedAnswer;
}
// Erst nach „Doch gewusst“ und nur, wo deine Fassung eine weitere Lösung sein kann: Sie kommt dann zu den Lösungen
const acceptLink = (ex, c) => (c.knew && canAcceptMine(ex, c) ? '<p class="hint"><button type="button" class="link" data-a="accept">Meine ist auch richtig</button></p>' : '');
function feedbackHtml(r, ex, c){
  const lang = r.lang;
  const near = lang === 'sv' ? 'Achte auf å, ä und ö.' : 'Achte auf die Akzente.';
  // Form der anderen Norm: richtiges Spanisch, nur nicht gefragt. „Fast richtig“ hieße, an der Form fehle etwas.
  const pill = c.knew && c.result === 'bad' ? verdictPill('v-ok', 'Doch gewusst', lang, c) : c.result === 'ok' ? verdictPill('v-ok', 'Richtig', lang, c) : c.result === 'near' ? verdictPill('v-mid', c.why && c.why.kind === 'norm' ? 'Andere Norm' : 'Fast richtig', lang, c) : verdictPill('v-bad', c.gaveUp ? 'Lösung' : 'Falsch', lang, c);
  const combo = c.combo >= 3 && (c.combo === 3 || c.combo % 5 === 0) ? `<span class="combo">${comboText(c.combo, lang, c)}</span>` : '';
  // Bei Lücken steht rechts der Knopf zum Vorlesen; Urteil und Serie brechen links davon um.
  // Wann der Satz wiederkommt, steht nicht da (bis 24.106: „übermorgen wieder“): Planung, die beim Lernen nicht hilft.
  const vrow = extra => `<div class="vrow"><div class="vrow-l">${pill}${combo}</div>${extra}</div>`;
  let out = vrow('');
  if (ex.type === 'gen' && ex.data.kind === 'spot') {
    const d = ex.data, fixed = d.full.split(' '), clean = d.wrong.length === 0;
    // Geänderte Wörter über die längste gemeinsame Folge: auch wenn die Verbesserung kürzer ist („he ido“ → „fui“)
    const changed = spotChanged(d.words, fixed);
    const fixWord = d.fix ? d.fix[0] : '';
    const line = clean ? (c.result === 'ok' ? 'Der Satz stimmt.' : 'Der Satz war richtig.')
      : c.none ? `Hier steckt ein Fehler: <span lang="${lang}">„${esc(d.wrong.map(i => wordCore(d.words[i])).join(' '))}“</span>.`
      : c.fixBad ? `Fehler gefunden, aber richtig heißt es <span lang="${lang}">„${esc(fixWord)}“</span>.`
      : c.result === 'near' ? (lang === 'sv' ? 'Achte auf å, ä und ö.' : 'Achte auf die Akzente.') : '';
    if (line) out += `<p class="expl spotline">${line}</p>`;
    out += `<div class="solrow"><p class="sol" lang="${lang}">${fixed.map((w, i) => `<span data-a="lookup" data-w="${esc(wordCore(w))}"${changed.has(i) ? ' class="w-fix"' : ''}>${esc(w)}</span>`).join(' ')}</p>${speakBtn(d.full, lang)}</div>`;
    out += `<p class="expl">${termify(d.note)}</p>`;
    const tr = trapMeta(lang, d.trap); if (tr) out += `<p class="src">Thema: ${esc(keepHyph(tr.label))}</p>`;
    return out;
  }
  if (ex.type === 'gen' && ex.data.kind === 'genus') {
    const d = ex.data;
    out += `<div class="solrow"><p class="sol" lang="${lang}">${d.frame ? boldIn(d.full, d.answer) : `<b>${esc(d.answer)}</b> ${esc(d.word)}`}</p>${speakBtn(d.full, lang)}</div>`;
    if (d.note) out += `<p class="expl">${termify(d.note)}</p>`;
    // Seit 24.142.0: das Wort in einem deiner Sätze, die Form dort fett (bilen, huset zeigen das Genus noch einmal)
    if (d.ex) { const i = d.ex.target.indexOf(d.ex.tok), t = i < 0 ? esc(d.ex.target) : `${esc(d.ex.target.slice(0, i))}<b>${esc(d.ex.tok)}</b>${esc(d.ex.target.slice(i + d.ex.tok.length))}`;
      out += `<div class="genus-ex"><p class="dc-h">Aus deinen Sätzen</p><div class="solrow"><p class="gx-t" lang="${lang}">${t}</p>${speakBtn(d.ex.target, lang)}</div><p class="gx-de">${esc(d.ex.de)}</p></div>`; }
    return out;
  }
  if (ex.type === 'gen' && ex.data.kind === 'time') {
    const d = ex.data;
    // Schreiben: Zahl und ganzer Satz, das Gesuchte fett (vorher nur das Wort, der Knopf daneben las nichts vor)
    out += `<div class="solrow"><p class="sol" lang="${lang}">${d.mode === 'write' ? `${esc(d.clock || `${d.num} ${lang === 'sv' ? 'kr' : '€'}`)} = ${boldIn(d.full, d.answers[0])}` : esc(`${d.full.replace(/\.$/, '')} = ${d.clock || d.num}`)}</p>${speakBtn(d.full, lang)}</div>`;
    const also = d.mode === 'write' && d.clock ? d.answers.slice(1).filter(a => !/^(son|es) /.test(a) && a !== d.answers[0]) : [];
    if (also.length) out += `<p class="legend">Auch richtig: ${esc(also.join(', '))}</p>`;
    if (d.note) out += `<p class="expl">${termify(d.note)}</p>`;
    return out + acceptLink(ex, c);
  }
  if (ex.type === 'dict') {
    const item = itemById(ex.id);
    return out + `<p class="diff" lang="${lang}">${c.diff.html}</p><p class="gloss">${esc(item.de)}</p>${c.result !== 'ok' ? '<p class="legend"><span class="w-near">Gelb</span>: Schreibung falsch. <span class="w-miss">Rot</span>: Wort fehlt oder ist falsch.</p>' : ''}`;
  }
  const item = ex.id ? itemById(ex.id) : null;
  const tr = item ? trapMeta(lang, item.trap) : null;
  const solution = ex.type === 'gen' ? (ex.data.full || ex.data.answers[0]) : item.target;
  const origin = item ? originOf(item) : '', originLine = origin ? `<p class="expl orig"><span class="lbl-o">Herkunft:</span> ${termify(origin)}</p>` : '';
  let originShown = !(c.result === 'bad' || c.wasSeen === false);
  const showDiff = c.result !== 'ok' && c.diff && c.input && !c.gaveUp && ex.type !== 'cloze' && !(ex.type === 'gen' && ex.data.gap) && !(c.why && c.why.kind === 'norm');
  const sol = solShown(lang, ex, c);
  // Lücke, richtig mit einer Alternative (seit 24.78): Oben steht deine Fassung, vorgelesen wird sie auch; die Hauptlösung
  // darunter als „Auch richtig“. Beim Übersetzen steht die Hauptlösung ohnehin als Lösungssatz da.
  const cz = ex.type === 'cloze' && item ? clozeOf(ex) : null;
  const altGap = cz && c.result === 'ok' && cz.gap && String(c.input || '').trim() && norm(c.input, lang) !== norm(cz.gap, lang);
  const pos = altGap ? cz.pos : -1;
  const spoken = pos >= 0 ? cz.target.slice(0, pos) + c.input.trim() + cz.target.slice(pos + cz.gap.length) : sol;
  // Aufnahme von Tatoeba nur, wenn der Zielsatz dasteht (nicht bei deiner Füllung oder der nächsten richtigen)
  const sBtn = item && item.tat && item.tat.audio && sol === item.target && pos < 0 ? speakItemBtn(item) : speakBtn(spoken, lang);
  // Lücke: Der Satz steht oben schon ganz da, mit der Lösung an ihrem Platz. Hier nicht noch einmal, nur der Knopf zum Vorlesen.
  // Steht dort deine Fassung oder die nächste richtige (clozeFix), folgt die erste als „Auch richtig“.
  const gapTask = ex.type === 'cloze' || (ex.type === 'gen' && ex.data.gap);
  if (gapTask) out = vrow(sBtn) + (altGap || clozeFix(ex, c) ? `<p class="legend also">Auch richtig: <span lang="${lang}">${linkWords(cz.gap, lang)}</span></p>` : '');
  else out += `<div class="solrow"><p class="sol" lang="${lang}">${showDiff ? c.diff.html : linkWords(sol, lang)}</p>${sBtn}</div>`;
  // Die geübte Form (aimFor, seit 24.160.0): Was ihr gegenüber der Lösung darüber anders ist, steht fett
  if (c.aim && c.result === 'bad' && !c.gaveUp && !gapTask) out += `<p class="legend also aim">Mit der geübten Form: <span lang="${lang}">${aimHtml(c.aim.text, sol, lang)}</span></p>`;
  // Eine andere Wendung („con gusto“ statt „sin problema“) ist ein Paar aus mehreren Wörtern: „eine Stelle ist anders“
  // Mehrere Paare: „zwei Wörter sind anders“ (bis 24.137 „nur Wörter sind anders“), ab drei „einige …, etwa“ mit den ersten zwei
  const vocabWhat = v => (v.length === 1 ? spotWhat(v[0]) : `${v.length === 2 ? 'zwei' : 'einige'} ${v.some(p => /\s/.test(p[0]) || /\s/.test(p[1])) ? 'Stellen' : 'Wörter'} sind`);
  const vocabPairs = c.vocab && c.vocab.length ? `${vocabWhat(c.vocab)} anders${c.vocab.length > 2 ? ', etwa' : ''}: ${c.vocab.slice(0, 2).map(([x, w]) => `<span lang="${lang}">„${esc(x)}“</span> statt <span lang="${lang}">„${esc(w)}“</span>`).join(', ')}.` : '';
  const vocabLine = vocabPairs ? `<p class="expl">Die Grammatik passt, nur ${vocabPairs}</p>` : '';
  // Stimmt der geprüfte Teil und ist nur ein Wort anders, sagt das ein Satz: kein „Die Grammatik passt“ und „Der Unterschied liegt woanders“ dazu
  const keyVocab = c.result === 'bad' && c.keyOk && !c.refl && !c.form && vocabPairs;
  if (c.result === 'near' && c.why && c.why.kind === 'vocab') out += vocabLine;
  else if (c.result === 'near' && c.why && c.why.kind === 'norm') out += normPairHtml(ex, c, lang);
  // Nach dem Zögern richtig (seit 24.156.0): Ob der Hinweis geholfen hat, sagst du selbst
  else if (c.result === 'ok' && c.why && c.why.kind === 'hesit') out += `<p class="expl">Nach dem Hinweis auf <span lang="${lang}">„${esc(c.why.typed)}“</span>.</p><p class="hint"><button type="button" class="link" data-a="hesithelp">Hinweis gebraucht</button></p>`;
  else if (c.result === 'near' && c.why && c.why.kind === 'hesit') out += `<p class="expl">Zählt als fast richtig, mit dem Hinweis auf <span lang="${lang}">„${esc(c.why.typed)}“</span>.</p>`;
  else if (c.result === 'near') out += `<p class="expl">${c.why && c.why.kind === 'typo' ? `Zählt als richtig, nur ein Tippfehler: <span lang="${lang}">„${esc(c.why.typed)}“</span> statt <span lang="${lang}">„${esc(c.why.want)}“</span>.` : near}</p>`;
  if (c.result === 'bad' && vocabLine && !keyVocab) out += vocabLine;
  if (c.result === 'bad') {
    // Fehlt ein Reflexivpronomen (quedamos statt nos quedamos), steht das zuerst: Es ist der konkrete Fehler, die Erklärung des Satzes kommt danach.
    if (c.refl && !c.keyOk) out += `<p class="expl">${termify(c.refl)}</p>`;
    // Falsche Form desselben Wortes: zuerst beim Namen genannt („arbeta“ ist die Grundform …), die Regel des Satzes folgt
    if (c.form && !c.keyOk && !c.refl) out += `<p class="expl">${esc(c.form[0].toUpperCase() + c.form.slice(1))}.</p>`;
    // Stimmt der geprüfte Teil, sagt die Erklärung, was stattdessen falsch ist, sonst nur „woanders“
    // Ist nur eine Stelle anders, ohne benannten Fehler (borde statt ska, beides Modalverben), steht sie da (seit 24.129.0)
    // Seit 24.131.0 auch, wenn nur etwas zu viel ist oder fehlt: „Nur „al final“ ist zu viel.“
    const spotTxt = c.spot ? spotSay(c.spot, x => `<span lang="${lang}">„${esc(x)}“</span>`, esc) : '';
    // Nennt die Erklärung des Satzes ein Wort der anderen Stelle (sedan bei „Sedan“ statt „Så länge“), steht sie auch bei
    // „Der knifflige Teil stimmt“ da: Sie sagt dann, warum die Stelle anders ist (seit 24.154.0)
    const spotWords = c.spot ? (Array.isArray(c.spot[0]) ? c.spot.flatMap(x => [x[0], x[1]]) : [c.spot[0], c.spot[1]]).filter(Boolean).map(w => w.toLowerCase()) : [];
    // Nicht neben einem benannten Fehler (tenso statt tensa, ya no): Der erklärt die Stelle schon, die Regel des Satzes wäre doppelt
    const noteHit = !c.refl && !c.form && !!(item && noteOf(item) && spotWords.some(w => (' ' + noteOf(item).toLowerCase().replace(/[^\p{L}]+/gu, ' ') + ' ').includes(' ' + w + ' ')));
    if (c.keyOk) out += `<p class="expl">${termify(c.keyOk)}. ${c.refl ? `Aber ${termify(c.refl)}` : c.form ? `Aber ${esc(c.form)}.` : keyVocab ? `Nur ${vocabPairs}` : c.miss ? `Aber <span lang="${lang}">„${esc(c.miss)}“</span> fehlt.` : spotTxt || 'Der Unterschied liegt woanders.'}</p>${noteHit ? `<p class="expl">${termify(noteOf(item))}</p>` : ''}`;
    // Eigene Erklärung (Satzbank oder erzeugte Aufgabe) passt genau zum Satz und geht vor der allgemeinen Diagnose.
    // Die Diagnose sieht nur, ob „har …“ fehlt; bei einem Satz zur Wortstellung führte sie in die Irre.
    else if (!(ex.type === 'gen' && (ex.data.kind || ex.data.note)) && !(item && item.note) && diag(lang, c.input, solution)) out += `<p class="expl">${termify(diag(lang, c.input, solution))}</p>`;
    // Umbauen mit mehreren Anpassungen: was schon stimmt, was noch nicht (bei nur einer Anpassung genügt die Erklärung)
    else if (ex.type === 'gen' && c.parts && (c.parts.ok.length + c.parts.miss.length > 1 || !c.parts.miss.length)) {
      const list = a => esc(a.join(', '));
      out += `<p class="expl">${c.parts.ok.length ? `Stimmt schon: ${list(c.parts.ok)}. ` : ''}${c.parts.miss.length ? `Noch nicht: ${list(c.parts.miss)}.` : spotTxt || 'Der Unterschied liegt woanders.'}</p><p class="expl">${termify(ex.data.note)}</p>`;
    }
    else if (ex.type === 'gen') out += `<p class="expl">${termify(ex.data.note)}</p>`;
    // Nur eine Stelle anders, ohne geprüften Teil (der Satz hat keine Lücke): zuerst diese Stelle, dann die Regel des Satzes (seit 24.154.0)
    else if (tr && (item.note || tr.short)) { out += `${spotTxt && !vocabLine && !c.refl && !c.form ? `<p class="expl">${spotTxt.replace(/^Aber /, 'Nur ')}</p>` : ''}<p class="expl">${termify(noteOf(item) || tr.short)}</p>${originLine}${tr.id !== 'eigene' ? `<button type="button" class="link more-l" data-a="topic" data-t="${tr.id}">Regel und Beispiele</button>` : ''}`; originShown = true; }
    if (!originShown) { out += originLine; originShown = true; }
    out += acceptLink(ex, c);
    if (ex.type === 'free' && !c.gaveUp && c.input) {
      if (c.lt === undefined) out += `<p class="hint"><button type="button" class="link" data-a="ltfree">Mit LanguageTool prüfen</button></p>`;
      else if (c.lt === 'loading') out += `<p class="hint"><span class="dots">Prüfe</span></p>`;
      else if (typeof c.lt === 'string') out += `<p class="hint">${esc(c.lt)}</p>`;
      // Nichts gefunden heißt nicht richtig (neben „Falsch“ las sich das grüne „Keine Fehler gefunden“ so): neutral, mit der Grenze dazu
      // Ohne Fund eine Zeile (seit 24.111.0): Ergebnis und Quelle zusammen
      else out += (c.lt.length ? ltHtml(c.input, c.lt, lang, false) : '') + `<p class="src${c.lt.length ? '' : ' lt-none'}">Geprüft von <a href="https://languagetool.org" target="_blank" rel="noopener">LanguageTool</a>${c.lt.length ? '' : ': nichts gefunden'}.</p>`;
    }
  }
  // Beim ersten Kontakt auch bei richtiger Antwort: Die Geschichte hinter dem Bild hilft beim Merken
  if (!originShown) out += originLine;
  // Thema öffnet das Themenblatt (seit 24.111.0), außer „Regel und Beispiele“ steht schon da. Stimmt der geprüfte Teil, fehlt die Zeile:
  // Der Fehler gehört dann nicht zum Thema und zählt dort auch nicht. Ebenso bei einem anderen Wort oder einer anderen Wendung außerhalb
  // des geprüften Teils (seit 24.129.0; gezählt wurde es dort schon vorher nicht)
  if (!(r.kind === 'trap' || r.kind === 'gen' || r.kind === 'form') && !c.keyOk && !c.posOk && !(c.kind === 'vocab' && !c.vocabTopic)) { const own = ex.type === 'gen' && ex.data.trap ? trapMeta(lang, ex.data.trap) : null; const tl = own ? own.label : ex.type === 'gen' ? GENS[ex.gen].label : (tr && tr.id !== 'eigene' ? tr.label : ''); if (tl && c.result !== 'ok') { const tid = own ? own.id : ex.type === 'gen' ? (TRAPS[lang].find(t => t.gen === ex.gen) || {}).id : tr && tr.id; out += `<p class="src">Thema: ${tid && trapMeta(lang, tid) && !out.includes(`data-a="topic" data-t="${tid}"`) ? `<button type="button" class="link inl" data-a="topic" data-t="${tid}">${esc(tl)}</button>` : esc(tl)}</p>`; } }
  if (item && item.tat) out += `<p class="src">Quelle: Tatoeba${item.tat.owner ? ', ' + esc(item.tat.owner) : ''} (${esc(item.tat.license)})${item.tat.audio ? `. Aufnahme: ${item.tat.audio.attr ? `<a href="${esc(item.tat.audio.attr)}" target="_blank" rel="noopener">${esc(item.tat.audio.author)}</a>` : esc(item.tat.audio.author)}` : ''}</p>`;
  return out;
}
// Wortstellung: richtig stehende, verschobene und überzählige Wörter unterscheiden
function orderMarks(order, target){
  const a = order.map(x => x.toLowerCase()), b = tileTokens(target).map(x => x.toLowerCase());
  const keep = new Array(a.length).fill(false);
  lcsPairs(a, b).forEach(([i]) => { keep[i] = true; });
  const left = {}; b.forEach(w => { left[w] = (left[w] || 0) + 1; });
  a.forEach((w, k) => { if (keep[k]) left[w]--; });
  return a.map((w, k) => { if (keep[k]) return 'ok'; if (left[w] > 0) { left[w]--; return 'moved'; } return 'extra'; });
}
// Zeilen der Wortkästchen schätzen: 20 px Serifenschrift, etwa 11,4 px je Zeichen, dazu Innenabstand, Rand und Lücke
function tileRows(tokens){
  const W = Math.min(window.innerWidth || 380, 600) - 58;
  let rows = 1, x = 0;
  tokens.forEach(t => { const w = t.length * 11.4 + 34; if (x && x + w > W) { rows++; x = w; } else x += w; });
  return rows;
}
// Erkennt typische Fehler in der Antwort selbst, damit die Erklärung zum gemachten Fehler passt
function diag(lang, input, solution){
  if (!input) return '';
  const a = ' ' + norm(input, lang) + ' ', b = ' ' + norm(solution, lang) + ' ';
  if (lang === 'es') {
    const perf = /\s(he|has|ha|hemos|habéis|han)\s+\S+(ado|ido|to|cho|so)\s/;
    if (perf.test(a) && !perf.test(b)) return 'Mit einem abgeschlossenen Zeitpunkt wie ayer, el año pasado oder en 2018 steht Indefinido, nicht Perfecto (he …).';
    if (!perf.test(a) && perf.test(b) && /(hoy|esta semana|esta mañana|nunca|alguna vez|ya)/.test(b)) return 'Bei heute, diese Woche oder Erfahrungen (nunca, alguna vez) nimmt man in Spanien das Perfecto (he …).';
  }
  if (lang === 'sv') {
    const perf = /\s(har|hade)\s+(\S+\s+)?\S+(at|it|tt|t)\s/;
    if (perf.test(a) && !perf.test(b)) return 'Mit einem Zeitpunkt in der Vergangenheit steht Präteritum, nicht „har …“.';
    if (!perf.test(a) && perf.test(b)) return 'Ohne Zeitpunkt, als Erfahrung oder bis heute andauernd: Perfekt mit „har …“.';
  }
  return '';
}
function ltHtml(text, matches, lang, fixable){
  if (!matches.length) return `<p class="lt-ok">Keine Fehler gefunden.</p>`;
  return `<ul class="ltlist">${matches.map((m, k) => `<li><mark lang="${lang}">${esc(text.substr(m.offset, m.length) || '…')}</mark> <span>${esc(m.message)}</span>${m.reps.length ? `<span class="reps">${m.reps.map(rp => fixable ? `<button type="button" class="rep" data-a="wfix" data-k="${k}" data-r="${esc(rp)}" lang="${lang}">${esc(rp)}</button>` : `<span class="rep" lang="${lang}">${esc(rp)}</span>`).join('')}</span>` : ''}</li>`).join('')}</ul>`;
}
// Frei lesbare Quellen ohne Bezahlschranke, Texte auch außerhalb des Landes erreichbar (nur Videos sind dort teils gesperrt)
const READING = {
  sv:[['8 Sidor', 'https://8sidor.se'], ['SVT Nyheter', 'https://www.svt.se/nyheter/'], ['Svenska Yle', 'https://svenska.yle.fi']],
  es:[['Noticias fácil', 'https://www.discapnet.es/lectura-facil/inicio'], ['RTVE Noticias', 'https://www.rtve.es/noticias/'], ['BBC Mundo', 'https://www.bbc.com/mundo']]
};
const readLink = ([name, url]) => `<a href="${url}" target="_blank" rel="noopener">${name.replace(/ /g, '\u00a0')}</a>`;
// Themen der Runde: je Thema ein Punkt pro Aufgabe (erster Versuch). Sätze nach ihrem Thema, erzeugte Aufgaben nach Generator.
// Ein Fehler neben richtig gesetztem Thema (off) zählt wie in den Fehlerquellen nicht als Fehler des Themas: Ring statt Punkt.
function roundTopics(r){
  const lang = r.lang, map = new Map();
  (r.res || []).forEach(x => {
    let key, label, trap = null;
    if (x.id) { const it = itemById(x.id), tr = it && trapMeta(lang, it.trap); if (!tr) return; key = tr.id; label = tr.label; trap = tr.id; }
    else if (x.gen && x.trap && trapMeta(lang, x.trap)) { const tr = trapMeta(lang, x.trap); key = tr.id; label = tr.label; trap = tr.id; }
    else if (x.gen && GENS[x.gen]) { const tr = TRAPS[lang].find(t => t.gen === x.gen); key = tr ? tr.id : x.gen; label = tr ? tr.label : GENS[x.gen].label; trap = tr ? tr.id : null; }
    else return;
    const t = map.get(key) || { key, label, trap, gen:x.gen || null, dots:[], bad:0, off:0, list:[] };
    t.dots.push(x.good ? (x.near ? 'near' : 'ok') : x.off ? 'off' : 'bad');
    if (!x.good) { if (x.off) t.off++; else t.bad++; }
    t.list.push(x);
    map.set(key, t);
  });
  return [...map.values()].sort((a, b) => b.bad - a.bad || b.off - a.off || b.dots.length - a.dots.length);
}
// Nach einer fehlerfreien Übungsrunde: das Thema klar über deinem Schnitt (clearSet) mit der höchsten Schätzung, das in der Runde
// nicht vorkam. Noch eine Runde vom selben bringt dann am wenigsten. Ohne solches Thema kein Vorschlag.
function nextTopicHtml(r){
  if (r.kind === 'daily' || r.bad || (r.ok || 0) < 3) return '';
  const lang = r.lang, here = new Set(roundTopics(r).map(t => t.trap).filter(Boolean)), M = topicModel(lang), cl = clearSet(lang);
  const x = M.topics.find(y => y.id !== 'eigene' && trapMeta(lang, y.id) && !here.has(y.id) && cl.has(y.id));
  if (!x) return '';
  return `<h2 class="grp">Als Nächstes</h2><p class="hint bundle"><b>${esc(keepHyph(trapLabel(lang, x.id)))}</b>: geschätzt ${pct(x.mean)} falsch, dein Schnitt ${pct(M.mu)}. <button type="button" class="link inl" data-a="trapgo" data-t="${x.id}">Thema üben</button></p>`;
}
// Eine Aufgabe der Runde: was gefragt war, deine Antwort (überzählige Wörter gestrichen), die richtige Fassung, die ihr am nächsten
// ist (abweichende Stellen markiert), und der Grund. Runden aus älteren Fassungen ohne Antwort zeigen Aufgabe und Lösung.
function roundTaskHtml(x, lang){
  const want = x.best || x.target, q = x.tl ? strahlSvg(x.tl, x.alt, lang, { mini:true }) : x.q ? `<span class="rk-q">${esc(x.q)}</span>` : '';
  if (x.good && !x.near) return `<li class="rk ok">${q}<span class="rk-s" lang="${lang}">${esc(x.target)}</span></li>`;
  const typed = ['free', 'tiles', 'dict', 'trans'].includes(x.ty), gap = x.ty === 'cloze';
  const you = x.gu ? '<span class="rk-you">Weiß ich nicht</span>'
    : x.ans ? `<span class="rk-you" lang="${lang}"><span class="lbl-s">Du:</span> ${typed ? (mineHtml(x.ans, want, lang) || esc(x.ans)) : `„${esc(x.ans)}“`}</span>` : '';
  const sol = typed && x.ans ? diffHtml(want, x.ans, lang).html : gap && x.best ? boldIn(x.target, x.best) : esc(want);
  const why = [x.why ? esc(x.why) + (endsSentence(x.why) ? '' : '.') : '', x.again == null ? '' : x.again ? 'Beim zweiten Mal richtig.' : 'Auch beim zweiten Mal falsch.'].filter(Boolean).join(' ');
  return `<li class="rk ${x.near ? 'near' : x.off ? 'off' : 'bad'}">${q}${you}<span class="rk-row"><span class="rk-s" lang="${lang}">${sol}</span>${speakBtn(want, lang)}</span>${why ? `<span class="rk-why">${why}</span>` : ''}</li>`;
}
// Falsche und fast richtige zuerst, darunter die richtigen kurz
function roundTasksHtml(list, lang){
  const rank = x => (!x.good ? 0 : x.near ? 1 : 2);
  return `<ul class="rks">${list.slice().sort((a, b) => rank(a) - rank(b)).map(x => roundTaskHtml(x, lang)).join('')}</ul>`;
}
const topicGo = t => (t.trap && t.trap !== 'eigene' ? `data-a="trapgo" data-t="${t.trap}"` : t.gen ? `data-a="form" data-g="${t.gen}"` : '');
// Thema im Fehlermodell zu einem Thema der Runde: das eigene, bei Uhrzeiten und Genus das der Aufgaben (zeit, zahl, genus), wenn es nur eins ist
function modelIdOf(t){
  const own = [...new Set(t.list.map(y => y.trap).filter(Boolean))];
  return t.trap || (own.length === 1 ? own[0] : null) || (t.gen && GENS[t.gen] && GENS[t.gen].trap) || null;
}
const modelX = (M, id) => (id && M.fitted ? M.topics.find(y => y.id === id && y.n >= MODEL.MIN_N) : null);
// Schätzung eines Themas am Rundenende (Runde mit einem Thema, Wechsel bei „klar über Schnitt“, aufgeklapptes Thema): Quote,
// Streifen und der Stand vor der Runde als Ring (nur in der Sitzung, siehe est0). Was die Zahl zählt, steht darunter.
function estParts(r, id, x, M){
  const lang = r.lang, prev = r.est0 && r.est0[id] != null ? r.est0[id] : null, clear = clearSet(lang).has(id);
  // Ring, Wort und Zahl brechen zusammen um, sonst stand bei 390 px „32 %“ allein in der zweiten Zeile
  const before = prev != null ? nobr(`<i class="mk-ring"></i>${r.kind === 'daily' ? 'vor dem Tagwerk' : 'vor der Runde'} ${pct(prev)}`) : '';
  const aria = `${modelAria('', x).replace(/^: /, '')}${clear ? ', klar über Schnitt' : ''}${prev != null ? `, ${r.kind === 'daily' ? 'vor dem Tagwerk' : 'vor der Runde'} ${pct(prev)}` : ''}`;
  return { before, aria, clear, right:modelRight({ mean:x.mean, clear }), strip:modelStripHtml(x, M.mu, rateScale(Math.max(M.mu, x.hi, prev || 0)), prev), key:modelKeyHtml(M.mu, { clear }) };
}
// Tipp öffnet „Deine Zahlen“, wo es ein Themenblatt gibt (Genus und Uhrzeiten haben keins)
const numsAttr = (lang, id) => (id && trapMeta(lang, id) ? `data-a="topic" data-t="${id}" data-z="1"` : '');
// Zeile mit Namen, Quote, „geschätzte Fehlerquote, ○ vor …“ und Streifen, wie in der Themenliste
function estRowHtml(r, t, id, x, M){
  const e = estParts(r, id, x, M), at = numsAttr(r.lang, id), tag = at ? 'button' : 'div';
  return `<${tag}${at ? ` type="button" ${at}` : ''} class="row mrowh" aria-label="${esc(`${t.label}: ${e.aria}`)}"><span class="txt">${mLine(`<span class="rt">${esc(keepHyph(t.label))}</span>`, e.right, `geschätzte Fehlerquote${e.before ? `, ${e.before}` : ''}`)}${e.strip}</span></${tag}>`;
}
// Wechsel bei „klar über Schnitt“ als Überschrift. Was „klar“ heißt (90 % hinein, unter 60 % heraus), erklärt der Begriff
// „Schätzung“ in der Legende; in der Legende selbst stand es in 24.78.1 doppelt.
const clearHead = on => (on ? 'Jetzt klar über Schnitt' : 'Nicht mehr klar über Schnitt');
// Runde mit einem Thema („Thema üben“, Grammatik-Training): Die Punkte je Aufgabe wiederholten die Leiste darüber, das Neue
// stand erst nach einem Tipp da. Stattdessen die Schätzung des Themas aus dem Fehlermodell mit dem Stand vor der Runde (Ring)
// und die falschen und fast richtigen Aufgaben gleich offen. Ohne Schätzung (Modell rechnet noch nicht, Thema ohne Daten) nur
// die Aufgaben; fehlerfrei und ohne Schätzung nichts, die Leiste sagt dann alles. Hat die Runde das Thema über die Schwelle
// gebracht oder darunter, steht das unter der Überschrift (seit 24.78.1; in 24.78.0 in der Zeile).
function oneTopicHtml(r, t){
  const lang = r.lang, id = modelIdOf(t), M = topicModel(lang), x = modelX(M, id);
  const off = t.list.filter(y => !y.good || y.near);
  if (!x && !off.length) return '';
  const sheet = !!(t.trap && t.trap !== 'eigene' && trapMeta(lang, t.trap)), label = esc(keepHyph(t.label));
  let head, lead = '';
  if (x) {
    const chg = clearChanges(lang, [id], r.clear0)[0];
    if (chg) lead = `<p class="lead-s grp-lead">${chg.on ? 'Jetzt klar über deinem Schnitt.' : 'Nicht mehr klar über deinem Schnitt.'}</p>`;
    // Die rote Quote erklärt bei einem Wechsel der Satz darüber, sonst die Legende
    head = `${estRowHtml(r, t, id, x, M)}<p class="legend inrows">${modelKeyHtml(M.mu, { clear:clearSet(lang).has(id) && !chg })}</p>`;
  } else head = `<div class="row"><span class="txt"><span class="rt">${label}</span></span></div>`;
  // „Thema üben“ nur, wenn die Runde nicht schon dieses Thema war (dort ist es „Noch eine Runde“)
  const links = !off.length ? '' : (sheet ? `<button type="button" class="link" data-a="topic" data-t="${t.trap}">Regel und Beispiele</button>` : '')
    + (!['trap', 'form'].includes(r.kind) && topicGo(t) ? `<button type="button" class="link" ${topicGo(t)}>Thema üben</button>` : '');
  const det = off.length ? `<div class="tdet">${roundTasksHtml(off, lang)}${links ? `<p class="rk-links">${links}</p>` : ''}</div>` : '';
  return `<h2 class="grp">Thema dieser Runde</h2>${lead}<div class="rows">${head}${det}</div>`;
}
// Runden mit mehreren Themen (seit 24.78): Themen, die durch die Runde „klar über Schnitt“ wurden oder es nicht mehr sind, oben
// mit Schätzung und Stand vor der Runde. Etwa zweimal im Monat; ein Wechsel ändert, was die App tut („Als Nächstes“, bei
// „Fortgeschritten“ der Start der Leiter eines Themas ohne Eintrag). Die Verschiebung je Thema ist in einem Tagwerk sonst klein (1 bis 3 Punkte, RESEARCH.md).
// Je Richtung ein Abschnitt mit eigener Überschrift (seit 24.78.1; vorher eine Überschrift „Klar über Schnitt“ auch über einem
// Thema, das es nicht mehr ist). Jeder mit derselben kurzen Legende (seit 24.78.2; in 24.78.1 nur im letzten Abschnitt und mit
// den Schwellen, das las sich, als gehöre sie nur zu „Nicht mehr klar über Schnitt“). „Klar über Schnitt“ steht so einmal je
// Abschnitt, in der Überschrift; die rote Quote darunter braucht keinen Legendeneintrag.
function clearChangeHtml(r, tps){
  const lang = r.lang, M = topicModel(lang), ids = [...new Set(tps.map(modelIdOf).filter(Boolean))];
  const ch = clearChanges(lang, ids, r.clear0).filter(c => modelX(M, c.id));
  const groups = [true, false].map(on => ch.filter(c => c.on === on)).filter(g => g.length);
  return groups.map(g => `<h2 class="grp">${clearHead(g[0].on)}</h2><div class="rows">${g.map(c => estRowHtml(r, tps.find(t => modelIdOf(t) === c.id), c.id, modelX(M, c.id), M)).join('')}<p class="legend inrows">${modelKeyHtml(M.mu)}</p></div>`).join('');
}
// Aufgeklapptes Thema (seit 24.78): über den Aufgaben die Schätzung, gebaut wie eine Zeile der Themenliste ohne Namen (der steht
// darüber): „Geschätzte Fehlerquote“ und Quote, darunter der Stand vor der Runde, der Streifen; Tipp öffnet „Deine Zahlen“.
function estInnerHtml(r, t){
  const lang = r.lang, id = modelIdOf(t), M = topicModel(lang), x = modelX(M, id);
  if (!x) return '';
  const e = estParts(r, id, x, M), at = numsAttr(lang, id), tag = at ? 'button' : 'div';
  return `<${tag}${at ? ` type="button" ${at}` : ''} class="tdest" aria-label="${esc(`Geschätzte Fehlerquote: ${e.aria}`)}"><span class="txt">${mLine('<span class="mlab">Geschätzte Fehlerquote</span>', e.right, e.before)}${e.strip}</span></${tag}><p class="legend tdkey">${e.key}</p>`;
}
function topicsHtml(r){
  const tps = roundTopics(r), lang = r.lang;
  if (!tps.length) return '';
  if (tps.length === 1) return oneTopicHtml(r, tps[0]);
  // Fehler bündeln: Hakt es mindestens zweimal im selben Thema, ist das der nächste Schritt (andere Sätze, gleiche Regel)
  // Nur wenn ein Thema klar vorn liegt: mindestens zwei Fehler und mehr als jedes andere Thema
  const nBad = tps.reduce((a, t) => a + t.bad, 0), worst = tps[0].bad >= 2 && tps[0].bad > tps[1].bad ? tps[0] : null;
  const go = topicGo;
  const bundle = worst && go(worst) ? `<p class="hint bundle">${worst.bad === nBad ? (nBad === 2 ? 'Beide Fehler' : `Alle ${nBad} Fehler`) : `${worst.bad} von ${nBad} Fehlern`}: <b>${esc(worst.label)}</b>. <button type="button" class="link inl" ${go(worst)}>Thema üben</button></p>` : '';
  const dot = d => `<i class="d-${d}"></i>`;
  // Jedes Thema mit Fehler steht da, aufgefüllt bis fünf Zeilen; der Rest ist fehlerfrei und klappt auf
  // Der Schwerpunkt der Woche steht immer da (seit 24.163.0), als zusätzliche Zeile, wenn er sonst zugeklappt wäre
  const n0 = Math.max(5, tps.filter(t => t.bad || t.off).length), ft = r.kind === 'trap' ? null : focusTrap(lang), fi = tps.findIndex(t => t.trap && t.trap === ft);
  if (fi >= n0) tps.splice(n0, 0, tps.splice(fi, 1)[0]);
  const nShow = n0 + (fi >= n0 ? 1 : 0), rest = tps.length - nShow;
  // Antippen klappt die Aufgaben des Themas auf (eins auf einmal); darin Regel und Üben
  const rows = (S.topicsAll ? tps : tps.slice(0, nShow)).map((t, i) => {
    const ok = t.dots.length - t.bad - t.off, aria = `${ok} richtig${t.bad ? `, ${t.bad} falsch` : ''}${t.off ? `, ${t.off} mit Fehler außerhalb des Themas` : ''}`;
    const open = S.topicOpen === t.key, sheet = t.trap && t.trap !== 'eigene';
    const head = `<button type="button" class="row trow${open ? ' open' : ''}" data-a="topicopen" data-k="${esc(t.key)}" aria-expanded="${open}" aria-controls="tdet-${i}"><span class="txt"><span class="rt">${esc(keepHyph(t.label))}${ft ? focusTag(lang, t.trap) : ''}</span></span><span class="tdots" role="img" aria-label="${aria}">${t.dots.slice(0, 12).map(dot).join('')}${t.dots.length > 12 ? `<b>+${t.dots.length - 12}</b>` : ''}</span></button>`;
    if (!open) return head;
    const links = (sheet ? `<button type="button" class="link" data-a="topic" data-t="${t.trap}">Regel und Beispiele</button>` : '') + (go(t) ? `<button type="button" class="link" ${go(t)}>Thema üben</button>` : '');
    return head + `<div class="tdet${S.topicEnter ? ' enter' : ''}" id="tdet-${i}">${estInnerHtml(r, t)}${roundTasksHtml(t.list, lang)}${links ? `<p class="rk-links">${links}</p>` : ''}</div>`;
  }).join('');
  S.topicEnter = false;
  const more = rest > 0 ? `<p class="t-more"><button type="button" class="link" data-a="topicsall" aria-expanded="${S.topicsAll ? 'true' : 'false'}">${S.topicsAll ? 'Weniger zeigen' : `und ${plural(rest, 'weiteres Thema', 'weitere Themen')} ohne Fehler`}</button></p>` : '';
  return `${clearChangeHtml(r, tps)}<h2 class="grp">Themen dieser Runde</h2>${bundle}<div class="rows">${rows}</div>${more}`;
}
// Bonus „Eigener Satz“: ein Ausdruck aus der Runde in einem selbst formulierten Satz. Bei Sätzen mit Lücke ist es die Lücke
// (der Grammatikpunkt), sonst das Inhaltswort, das in der ganzen Satzbank am seltensten vorkommt (Alltagswörter fallen so weg).
function bonusCands(r){
  const lang = r.lang, res = (r.res || []).filter(x => x.id);
  const freq = new Map();
  BANK[lang].forEach(i => new Set(wTokens(i.target).map(w => lemmaOf(lang, w) || w)).forEach(b => freq.set(b, (freq.get(b) || 0) + 1)));
  const fq = w => freq.get(lemmaOf(lang, w) || w) || 0;
  const skip = w => w.length < 4 || W_STOP.has(w) || W_SUBS[lang].includes(w) || W_CONN[lang].includes(w) || isFunc(lang, w) || NAMES.includes(w);
  const seen = new Set(), all = [];
  res.forEach((x, i) => {
    const item = itemById(x.id); if (!item || seen.has(item.id)) return; seen.add(item.id);
    let c = null;
    if (item.gap) c = { expr:item.gap, hint:item.hint || '', score:-1 };
    else {
      const ws = wTokens(item.target).filter(w => !skip(w));
      if (ws.length) {
        const w = ws.reduce((a, b) => (fq(b) < fq(a) || (fq(b) === fq(a) && b.length > a.length) ? b : a));
        const e = lookupWord(lang, w);
        c = { expr:w, de:e ? e.de.split(';')[0].trim() : '', score:fq(w) };
      }
    }
    // Zuerst Neues und Gewusstes (anwenden, was gerade sitzt), darin Lücken vor seltenen Wörtern
    if (c) all.push(Object.assign(c, { id:item.id, trap:item.trap, bucket:(x.good ? 0 : 2) + (x.fresh ? 0 : 1), i }));
  });
  const out = [];
  all.sort((a, b) => a.bucket - b.bucket || a.score - b.score || a.i - b.i).forEach(c => {
    if (!out.some(o => o.expr.toLowerCase() === c.expr.toLowerCase())) out.push({ expr:c.expr, de:c.de || '', hint:c.hint || '', id:c.id, trap:c.trap });
  });
  return out.slice(0, 8);
}
// Prüfung ohne Netz: ganzer Satz, Ausdruck kommt vor (Inhaltswörter auch in anderer Form), nicht bloß der Übungssatz
function bonusCheck(lang, text, cand){
  const toks = tokens(text).map(w => w.toLowerCase()), item = itemById(cand.id);
  if (toks.length < 3) return { ok:false, msg:'Bitte einen ganzen Satz, mindestens drei Wörter.' };
  const model = item ? tokens(item.target).map(w => deacc(w.toLowerCase())) : [];
  const same = toks.filter(w => model.includes(deacc(w))).length;
  if (item && (norm(text, lang) === norm(item.target, lang) || (same / Math.max(toks.length, model.length) >= 0.8))) return { ok:false, msg:'Das ist fast der Satz aus der Übung. Schreib einen eigenen.' };
  // Ab hier ist es ein eigener Satz: LanguageTool prüft ihn in jedem Fall, der Ausdruck ist nur die Aufgabe dazu
  const has = tokens(cand.expr).map(w => w.toLowerCase()).every(w => toks.some(t => deacc(t) === deacc(w) || (!isFunc(lang, w) && w.length >= 4 && sameWord(lang, t, w))));
  return has ? { ok:true, own:true, msg:`„${cand.expr}“ steckt drin.` } : { ok:false, own:true, msg:`„${cand.expr}“ kommt noch nicht vor.` };
}
function bonusHtml(r){
  const cands = bonusCands(r), lang = r.lang;
  if (!cands.length) return '';
  const b = r.bonus, c = cands[(b ? b.k : 0) % cands.length];
  const ex = `<b lang="${lang}">${esc(c.expr)}</b>${c.hint ? ` <span class="bde">${esc(c.hint)}</span>` : c.de ? ` <span class="bde">– ${esc(c.de)}</span>` : ''}`;
  if (!b || !b.open) return `<h2 class="grp">Bonus</h2><div class="rows"><button type="button" class="row" data-a="bonus"><span class="txt"><span class="rt">Eigener Satz</span><span class="rd">Schreib einen Satz mit „${esc(c.expr)}“, ganz ohne Vorlage.</span></span></button></div>`;
  const item = itemById(c.id), tr = trapMeta(lang, c.trap);
  const lt = b.lt === 'loading' ? '<p class="hint"><span class="dots">Wird geprüft</span></p>'
    : typeof b.lt === 'string' ? `<p class="hint">${esc(b.lt)}</p>`
    : b.lt ? ltHtml(b.ltText || b.text, b.lt, lang, false) + `<p class="src">Geprüft von <a href="https://languagetool.org" target="_blank" rel="noopener">LanguageTool</a>.</p>` : '';
  const res = b.res ? `<p class="hint bres ${b.res.ok ? 'is-ok' : 'is-warn'}">${esc(b.res.msg)}${b.res.ok ? ` ${speakBtn(b.text, lang)}` : ''}</p>` : '';
  return `<h2 class="grp">Bonus: eigener Satz</h2><section class="chart bonus">
    <p class="bq">${kick('Schreib einen eigenen Satz mit', lang, b)} ${ex}</p>
    ${tr && tr.id !== 'eigene' ? `<p class="legend">Thema: ${esc(keepHyph(tr.label))}</p>` : ''}
    ${item ? `<p class="bmodel"><span class="rt wordrow" lang="${lang}">${linkWords(item.target, lang)}</span>${item.de ? `<span class="rd">${esc(item.de)}</span>` : ''}</p>` : ''}
    <textarea id="bonusText" class="tw" lang="${lang}" rows="2" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" placeholder="${esc(uiText('Dein Satz', lang, b))}">${esc(b.text || '')}</textarea>
    ${charbar(lang)}
    ${res}${lt}
    <div class="btnrow">${cands.length > 1 ? `<button type="button" class="ghost" data-a="bonusnext">${ui('Anderer Ausdruck', lang, b)}</button>` : ''}<button type="button" class="ghost" data-a="bonuscheck">${ui('Prüfen', lang, b)}</button></div>
  </section>`;
}
// Etappe am Rundenende: Ausschnitt aus „Dein Weg“ mit der vorigen, der heutigen und der nächsten Etappe derselben Art.
// Bei mehreren Etappen eine Hauptetappe, die übrigen in einer Zeile. Bei gefestigten oder verankerten Sätzen die Sätze selbst.
function mileHtml(r){
  const miles = (r.miles || []).slice().sort((a, b) => wayPrio(a) - wayPrio(b));
  if (!miles[0]) return '';
  // Mehrere Schwellen derselben Art in einer Runde (10 und 25 gefestigte Sätze): die höchste steht als „jetzt“, die niedrigere
  // darunter als erreicht; „Außerdem“ nennt nur andere Etappen. Sonst stünde „25, noch 1“ neben „Außerdem: 25“.
  const first = miles[0], kin = e => e.k === first.k && (e.l || '') === (first.l || '') && e.k !== 'topic' && e.v != null;
  const group = first.k === 'topic' || first.v == null ? [first] : miles.filter(kin).sort((a, b) => a.v - b.v), m = group[group.length - 1];
  const lane = m.l || 'x', w = wayEvents().done, topic = m.k === 'topic';
  const prev = w.filter(e => e.k === m.k && (e.l || '') === (m.l || '') && wayKey(e) !== wayKey(m) && e.d <= m.d && (topic ? e.trap === m.trap : e.v == null || m.v == null || e.v < m.v)).pop();
  const nx = wayNext(m), when = e => (e.d === today() ? 'heute' : fmtDM(e.d));
  const lab = (t, l) => `${esc(t)}${l ? ` <span class="wl-lang">${LANG[l].deName}</span>` : ''}`;
  const row = (cls, t, right) => `<li class="mr ${cls}"><i></i><span class="mr-t">${t}</span><span class="mr-d">${right}</span></li>`;
  // Themen-Etappen: das Thema einmal als Überschrift, in der Leiste nur die Stufe mit der Fehlerquote vorher und nachher
  const rate = x => pct(x[1] / x[0], true);
  const step = e => `${esc(e.st)}${e.b && e.c ? `<span class="mr-s">von ${rate(e.b)} auf ${rate(e.c)}</span>` : ''}`;
  const head = topic ? `<p class="mr-h">${lab(trapLabel(m.l, m.trap), m.l)}</p>` : '';
  const rail = topic
    ? `<ol class="mrail rl-${lane}">${prev ? row('done', step(prev), fmtDM(prev.d)) : ''}${row('now', step(m), when(m))}${nx ? row('next', 'Nächste Halbierung', esc(nx.rest)) : ''}</ol>`
    : `<ol class="mrail rl-${lane}">${prev ? row('done', esc(prev.t), when(prev)) : ''}${row('now', lab(m.t, m.l), when(m))}${nx ? row('next', esc(nx.t), esc(nx.rest)) : ''}</ol>`;
  const counts = topic && m.b && m.c ? `<p class="mr-x">${m.b[0] === m.c[0] ? `Je ${fmtN(m.b[0])} Aufgaben: vorher ${m.b[1]} falsch, zuletzt ${m.c[1]}.` : `Vorher ${m.b[1]} von ${m.b[0]} Aufgaben falsch, zuletzt ${m.c[1]} von ${m.c[0]}.`}</p>` : '';
  const list = m.k === 'mature' ? (r.crossed && r.crossed.mature) || [] : m.k === 'anchored' ? (r.crossed && r.crossed.anchored) || [] : [];
  const times = n => (['', 'einmal', 'zweimal', 'dreimal', 'viermal', 'fünfmal', 'sechsmal', 'siebenmal', 'achtmal', 'neunmal', 'zehnmal', 'elfmal', 'zwölfmal'][n] || `${n}-mal`);
  const show = S.mileAll ? list : list.slice(0, 3);
  const sents = list.length ? `<p class="mile-eb">${m.k === 'anchored' ? 'Heute verankert' : 'Heute gefestigt'}</p><div class="msents">${show.map(x => {
    const it = itemById(x.id); if (!it) return '';
    const tag = x.bad ? `<span class="ms-tag">${times(x.bad)} falsch, jetzt ${x.ivl} Tage Abstand</span>` : '';
    return `<div class="ms"><span class="txt"><span class="rt wordrow" lang="${r.lang}">${linkWords(it.target, r.lang)}</span><span class="rd">${esc(it.de)}</span>${tag}</span>${speakBtn(it.target, r.lang)}</div>`;
  }).join('')}</div>${list.length > 3 ? `<button type="button" class="link mr-more" data-a="mileall">${S.mileAll ? 'Weniger zeigen' : `und ${list.length - 3} weitere`}</button>` : ''}` : '';
  const others = miles.filter(e => !group.includes(e));
  const also = others.length ? `<p class="mr-also">Außerdem: ${others.map(e => esc(e.t) + (e.l && e.l !== r.lang ? ` (${LANG[e.l].deName})` : '')).join(', ')}.</p>` : '';
  const links = `<p class="mr-links">${topic && m.trap ? `<button type="button" class="link" data-a="topic" data-l="${m.l}" data-t="${m.trap}">Themenblatt</button>` : ''}<button type="button" class="link" data-a="toway">Dein Weg</button></p>`;
  return `<section class="mile" aria-label="Etappe"><p class="mile-eb">${miles.length > 1 ? 'Etappen' : 'Etappe'}</p>${head}${rail}${counts}${sents}${also}${links}</section>`;
}
// Monatsbilanz beim ersten Tagwerk eines Monats: drei Zahlen und der Vormonat als Kalender in derselben Kodierung wie „Übungstage“
function monthHtml(mo){
  if (!mo) return '';
  const [Y, M] = mo.ym.split('-').map(Number), first = `${mo.ym}-01`, nDays = new Date(Y, M, 0).getDate(), lead = (dateOf(first).getDay() + 6) % 7;
  const cell = 20, gap = 4, step = cell + gap, top = 16, free = streakData().free;
  let out = ['M', 'D', 'M', 'D', 'F', 'S', 'S'].map((w, i) => `<text x="${i * step + cell / 2}" y="10" text-anchor="middle">${w}</text>`).join('') + '<defs><linearGradient id="calpb" x1="0" y1="0" x2="1" y2="1"><stop offset=".5" style="stop-color:var(--sv)"/><stop offset=".5" style="stop-color:var(--es)"/></linearGradient></defs>';
  for (let i = 0; i < nDays; i++) {
    const ds = addDays(first, i), pos = lead + i, x = (pos % 7) * step, y = top + Math.floor(pos / 7) * step;
    const sv = dayPracticed(ds, 'sv'), es = dayPracticed(ds, 'es'), n = sv || es, ts = doneIn(ds, 'sv'), te = doneIn(ds, 'es'), kind = DB.done[ds] ? 'd' : n ? 'p' : '';
    const lang = kind === 'd' ? (ts && te ? 'b' : ts ? 's' : te ? 'e' : sv && es ? 'b' : sv ? 's' : 'e') : sv && es ? 'b' : sv ? 's' : es ? 'e' : '';
    if (kind === 'd' && lang === 'b') out += `<g><rect class="ds" x="${x}" y="${y}" width="${cell}" height="${cell}" rx="4"/><path class="de" d="M${x + cell} ${y + 2}V${y + cell - 4}Q${x + cell} ${y + cell} ${x + cell - 4} ${y + cell}H${x + 2}Z"/></g>`;
    else out += `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="4" class="${kind ? kind + lang : 'c0'}${free.has(ds) && !n ? ' fr' : ''}"/>`;
  }
  const rows = Math.ceil((lead + nDays) / 7), W = 7 * step - gap, H = top + rows * step - gap;
  const g = mo.gain.sv + mo.gain.es, both = mo.gain.sv && mo.gain.es;
  const kp = [[mo.tw, mo.tw === 1 ? 'Tagwerk' : 'Tagwerke'], [g ? `+${g}` : 0, both ? 'gefestigt, beide Sprachen' : 'neu gefestigt'], [mo.et, mo.et === 1 ? 'Etappe' : 'Etappen']];
  return `<section class="month" aria-label="Rückblick ${MONTHS_FULL[M - 1]}"><p class="mile-eb">Dein ${MONTHS_FULL[M - 1]}</p>
    <div class="kpis month-kpis">${kp.map(([v, l]) => `<div><b>${esc(String(v))}</b><span>${l}</span></div>`).join('')}</div>
    <svg class="cal mcal" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${mo.days} Übungstage im ${MONTHS_FULL[M - 1]}">${out}</svg>
    <p class="legend">${mo.days} von ${nDays} Tagen geübt.</p>
    ${mo.year ? `<p class="recap"><b>Dein Jahr ${mo.year.y}:</b> an ${plural(mo.year.days, 'Tag', 'Tagen')} geübt, ${mo.year.n.toLocaleString('de-DE')} Aufgaben${mo.year.secs ? `, ${fmtMin(mo.year.secs)}` : ''}.</p>` : ''}</section>`;
}
// Stempel: an Etappentagen mit Siegelrand in der Sprachfarbe (B2); außerhalb des Tagwerks statt des Hakens der Punkt aus „Dein Weg“
const SEAL_PATH = (() => {
  const N = 24, c = 28, r1 = 31, r2 = 36, p = (r, a) => `${(c + r * Math.cos(a)).toFixed(2)} ${(c + r * Math.sin(a)).toFixed(2)}`;
  let d = '';
  for (let i = 0; i < N; i++) { const a0 = 2 * Math.PI * i / N - Math.PI / 2, a1 = 2 * Math.PI * (i + 1) / N - Math.PI / 2; if (!i) d = `M${p(r1, a0)}`; d += `Q${p(r2, (a0 + a1) / 2)} ${p(r1, a1)}`; }
  return d + 'Z';
})();
// Funken: acht kurze Striche vom Rand nach außen, einmal nach dem Zeichnen (CSS .bu); r1 knapp außerhalb des Stempels
const stampBurst = r1 => `<path class="bu" d="${Array.from({ length:8 }, (_, i) => { const a = Math.PI / 4 * i + Math.PI / 8, c = Math.cos(a), s = Math.sin(a); return `M${(28 + r1 * c).toFixed(1)} ${(28 + r1 * s).toFixed(1)}L${(28 + (r1 + 7) * c).toFixed(1)} ${(28 + (r1 + 7) * s).toFixed(1)}`; }).join('')}"/>`;
// Drehung je Tag zwischen −6° und +6°, fest für den Tag
const stampTilt = d => (parseInt(hash(d), 36) % 13) - 6;
function stampSvg(r, daily, sealed, burst){
  if (!daily && !sealed) return '';
  const draw = r.stamped ? '' : ' draw', tilt = ` style="--tilt:${stampTilt(today())}deg${sealed ? ';--bd:1.3s' : ''}"`;
  if (!sealed) return `<svg class="stamp${draw}" viewBox="0 0 56 56" aria-hidden="true"${tilt}><circle cx="28" cy="28" r="25"/><path d="M17 29.5l7.5 7.5L40 21"/>${burst && draw ? stampBurst(30) : ''}</svg>`;
  return `<svg class="stamp seal${daily ? '' : ' nd'}${draw}" viewBox="-10 -10 76 76" aria-hidden="true"${tilt}><path class="sl" pathLength="100" d="${SEAL_PATH}"/><circle cx="28" cy="28" r="25"/>${daily ? '<path d="M17 29.5l7.5 7.5L40 21"/>' : '<circle class="dot" cx="28" cy="28" r="7"/>'}${draw ? stampBurst(39) : ''}</svg>`;
}
// Zuruf am Rundenende (seit 24.93.0): nach dem Ergebnis auf Anhieb, nicht nach Etappen (die haben ihre Karte). Er ist Zuspruch,
// keine Auskunft, darum steht er nur einmal da; in der Zielsprache ab „Mittel“, bei „Grundlagen“ deutsch (seit 24.123.0). Titel
// und Ergebnis darunter sind es bei „Fortgeschritten“ (DONE_TL). Je Tag und Ergebnis fest, damit er beim Neuzeichnen nicht wechselt.
const ZURUF = {
  sv:{ perfect:['Felfritt!', 'Klockrent!'], good:['Bra jobbat!', 'Snyggt!', 'Starkt!'], mid:['Det går framåt!', 'Helt okej!'], low:['Bra kämpat!', 'Ge inte upp!'] },
  es:{ perfect:['¡Impecable!', '¡De diez!'], good:['¡Bien hecho!', '¡Muy bien!', '¡Genial!'], mid:['¡Vas bien!', '¡Poco a poco!'], low:['¡Ánimo!', '¡A seguir!'] },
  // „Grundlagen“ (seit 24.123.0): Zuruf deutsch, die Zielsprache bleibt bei Inhalten und Gruß
  de:{ perfect:['Fehlerfrei!', 'Makellos!'], good:['Gut gemacht!', 'Sauber!', 'Stark!'], mid:['Es geht voran!', 'Ganz ordentlich!'], low:['Gut gekämpft!', 'Dranbleiben!'] }
};
function zurufFor(lang, ok, total, perfect){
  const share = total ? ok / total : 0, k = perfect && total >= 3 ? 'perfect' : share >= 0.8 ? 'good' : share >= 0.5 ? 'mid' : 'low';
  const list = ZURUF[lang][k];
  return list[(dayIndex(today()) + total) % list.length];
}
function viewRunDone(){
  const r = S.run, lang = r.lang;
  const daily = r.kind === 'daily';
  const total = r.ok + r.bad, res = r.res || [];
  // Antworten in der anderen Norm (Perfecto/Indefinido) sind richtiges Spanisch, aber nicht das Gefragte: kein „Fehlerfrei“
  const nNorm = res.filter(x => x.nrm).length;
  const perfect = total > 0 && !r.bad && !nNorm;
  // Kopf: Titel klein (Tagwerk oder Runde), groß der Zuruf, darunter das Ergebnis, auf das der Zuruf antwortet (seit
  // 24.95.0 im Kopf, eine Textspalte neben dem Stempel; vorher stand es unter der Etappe an der Seitenkante). „Fehlerfrei“ sagen
  // schon Ergebnis und Zuruf.
  // Bei „Fortgeschritten“ Titel und Ergebnis in der Zielsprache (DONE_TL, seit 24.123.0); Zahlen und Auswertung darunter bleiben deutsch
  const D = tlTask(null, lang) && DONE_TL[lang];
  const title = D ? (daily ? D.daily : D.round) : daily ? 'Tagwerk erledigt' : 'Runde beendet';
  const lead = D ? (!total ? D.none : perfect ? (total === 1 ? D.one : D.all(total)) : D.some(r.ok - nNorm, total, nNorm))
    : !total ? 'Keine Aufgabe beantwortet.' : perfect ? (total === 1 ? 'Auf Anhieb richtig.' : `Alle ${total} auf Anhieb richtig.`) : `${r.ok - nNorm} von ${total} auf Anhieb richtig${nNorm ? `, ${nNorm} in der anderen Norm` : ''}.`;
  const zl = niveau(lang) === 'grund' ? 'de' : lang, la = D ? ` lang="${lang}"` : '';
  // Ergebnis je Aufgabe als Leiste: auf einen Blick, wo es gehakt hat
  const nOk = res.filter(x => x.good && !x.near).length, nNear = res.filter(x => x.near).length, nBad = res.length - nOk - nNear;
  const strip = res.length > 1 ? `<div class="rstrip${r.stamped ? '' : ' anim'}" role="img" aria-label="Ergebnis je Aufgabe: ${nOk} richtig${nNear - nNorm ? `, ${nNear - nNorm} fast richtig` : ''}${nNorm ? `, ${nNorm} andere Norm` : ''}${nBad ? `, ${nBad} falsch` : ''}">${res.map((x, k) => `<i class="rs ${x.good ? (x.near ? 'rs-near' : 'rs-ok') : 'rs-bad'}" style="--i:${k}"></i>`).join('')}</div>` : '';
  // Kennzahlen nur, wenn sie etwas sagen
  const fresh = res.filter(x => x.fresh).length;
  const kp = [];
  const mins = Math.round((r.secs || 0) / 60);
  if (mins >= 1) kp.push([mins, mins === 1 ? 'Minute' : 'Minuten']);
  if (fresh) kp.push([fresh, fresh === 1 ? 'neuer Satz' : 'neue Sätze']);
  if ((r.best || 0) >= 3 && r.best < total) kp.push([r.best, 'richtig in Folge']);
  const kpis = kp.length >= 2 ? `<div class="kpis done-kpis" style="grid-template-columns:repeat(${Math.min(3, kp.length)}, 1fr)">${kp.slice(0, 3).map(([v, l]) => `<div><b>${esc(String(v))}</b><span>${l}</span></div>`).join('')}</div>` : '';
  // Was die Wiederholungsplanung daraus macht
  const sits = res.filter(x => x.good && x.ivl > 1).map(x => x.ivl);
  const dWhen = n => (n === 2 ? 'übermorgen' : n < 14 ? `in ${n} Tagen` : n < 60 ? `in ${Math.round(n / 7)} Wochen` : `in ${Math.round(n / 30)} Monaten`);
  const span = sits.length ? (() => {
    const lo = Math.min(...sits), hi = Math.max(...sits);
    const unit = n => (n < 14 ? ['Tagen', n] : n < 60 ? ['Wochen', Math.round(n / 7)] : ['Monaten', Math.round(n / 30)]);
    const [ul, nl] = unit(lo), [uh, nh] = unit(hi);
    const when = dWhen(lo) === dWhen(hi) ? dWhen(lo) : lo === 2 ? `übermorgen bis ${dWhen(hi)}` : ul === uh ? `in ${nl} bis ${nh} ${ul}` : `${dWhen(lo)} bis ${dWhen(hi).replace(/^in /, '')}`;
    return `<p class="sits"><b>Nächste Wiederholung:</b> ${sits.length === 1 ? '1 Satz kommt' : `${sits.length} Sätze kommen`} ${when} wieder.</p>`;
  })() : '';
  const sk = daily && !(r.miles || []).some(e => e.k === 'streak') ? (() => { const n = streak(); return n >= 2 ? `<p class="hint">Tag ${n} in Folge.</p>` : ''; })() : '';
  const tomorrow = daily ? (() => { const n = reviewPlan(lang, addDays(today(), 1), 1)[0].n; return n ? `<p class="hint">Morgen ${n === 1 ? 'kommt 1 Satz' : `kommen ${n} Sätze`} zur Wiederholung.</p>` : ''; })() : '';
  // Fehler stehen bei ihrem Thema; was keins hat, hier, so wie aufgeklappt
  const inTopics = new Set(roundTopics(r).flatMap(t => t.list)), wrong = res.filter(x => !x.good && !inTopics.has(x));
  const missedHtml = wrong.length ? `<h2 class="grp">${inTopics.size ? 'Weitere Fehler' : 'Noch nicht sicher'}</h2><div class="rows rkbox">${roundTasksHtml(wrong.slice(0, 8), lang)}</div>
    ${wrong.length > 8 ? `<p class="legend">und ${wrong.length - 8} weitere</p>` : ''}` : '';
  const nudge = !daily && !DB.done[today()] && !S.dailyRun ? `<div class="notice ok"><span>Das Tagwerk für heute steht noch aus.</span><button type="button" class="link" data-a="daily">Starten</button></div>` : !daily && S.dailyRun && S.dailyRun.lang === lang ? `<div class="notice ok"><span>Dein Tagwerk ist noch offen.</span><button type="button" class="link" data-a="daily">Fortsetzen</button></div>` : '';
  const buttons = daily
    ? '<button type="button" class="ghost" data-a="tab" data-v="extra">Weiter üben</button><button type="button" class="primary" data-a="tab" data-v="home">Fertig</button>'
    : '<button type="button" class="ghost" data-a="tab" data-v="extra">Fertig</button><button type="button" class="primary" data-a="again">Noch eine Runde</button>';
  const reading = daily ? `<p class="hint readtip">Zum Lesen: ${READING[lang].map(readLink).join(', ').replace(/, ([^,]*)$/, ' oder $1')}.</p>` : '';
  const st = stampSvg(r, daily, !!(r.miles && r.miles.length), perfect && total >= 3);
  const z = zurufFor(zl, r.ok - nNorm, total, perfect);
  const head = total ? `<div class="done-top">${st}<div class="done-tt"><h1 class="done-h done-st"${la}>${title}</h1><p class="done-z wordrow" lang="${zl}">${zl === 'de' ? esc(z) : hangLead(linkWords(z, lang))}</p><p class="done-r"${la}>${lead}</p></div></div>`
    : `${st}<h1 class="done-h"${la}>${title}</h1><p class="lead"${la}>${lead}</p>`;
  // Reihenfolge: Ergebnis (Kopf, Leiste je Aufgabe), dann die Etappe, dann Zahlen und Plan
  return `<div class="donebox">
    ${head}
    ${r.ended && r.kind === 'extraNew' && r.leftNew ? `<p class="hint mt0">${plural(r.leftNew, 'neuer Satz bleibt', 'neue Sätze bleiben')} für später.</p>` : ''}
    ${strip}
    ${mileHtml(r)}
    ${postDoneHtml(r)}
    ${kpis}${span}
    ${sk}${tomorrow}
    ${monthHtml(r.month)}
    ${topicsHtml(r)}
    ${nextTopicHtml(r)}
    ${missedHtml}
    ${bonusHtml(r)}
    ${nudge}
    ${reading}
  </div><div class="actionbar"><div class="in">${buttons}</div></div>`;
}
function viewWrite(){
  const w = S.write, lang = w.lang, L = LANG[lang];
  // Bei „Fortgeschritten“ steht die Aufgabe in der Zielsprache (antippbar); „Auf Deutsch“ oder Tipp auf die Anweisung stellt die
  // deutsche Fassung darunter, die zielsprachige bleibt als Wortvorrat stehen
  const tlP = niveau(lang) === 'fort' ? promptTL(lang, w.prompt) : '';
  const ex = w.extra && W_EXTRA[lang].find(x => x.k === w.extra);
  const ltBlock = w.lt === 'loading' ? '<p class="hint"><span class="dots">Wird geprüft</span></p>'
    : typeof w.lt === 'string' ? `<p class="hint">${esc(w.lt)}</p>`
    : w.lt ? ltHtml(w.text, w.lt, lang, true) + `<p class="src">Geprüft von <a href="https://languagetool.org" target="_blank" rel="noopener">LanguageTool</a>. Dein Text wurde dafür an LanguageTool gesendet.</p>` : '';
  return backBar('Text schreiben') + `
    <p class="kicker">${w.restored ? 'Dein Entwurf von vorhin' : kick(`Schreib 4 bis 6 Sätze auf ${L.deName}`, lang, w)}</p>
    ${tlP ? `<p class="de wq wordrow" lang="${lang}">${hangLead(linkWords(tlP, lang))}</p>${w.kickDe ? `<p class="wq-de" lang="de">${esc(w.prompt)}</p>` : ''}` : `<p class="de" lang="de">${esc(w.prompt)}</p>`}
    <p class="vocab"><button type="button" class="link" data-a="wnew">Andere Aufgabe</button>${tlP && !w.kickDe ? '<button type="button" class="link dim" data-a="kickde">Auf Deutsch</button>' : ''}</p>
    ${ex ? `<div class="wextra"><span class="wx-t">Extra: ${esc(ex.t)}</span><span class="wx-b"><button type="button" class="link dim" data-a="wextra">Andere</button><button type="button" class="link dim" data-a="wextraoff">Ohne</button></span></div>` : `<p class="vocab"><button type="button" class="link dim" data-a="wextra">Mit Extra-Aufgabe schreiben</button></p>`}
    ${w.sugg && w.sugg.length ? `<p class="wsugg">Aus deinen neuen Sätzen, gern gebeugt: ${w.sugg.map(x => `<button type="button" class="wchip" data-a="lookup" data-w="${esc(x.base)}" lang="${lang}">${esc(x.base)}</button>`).join('')}${w.suggMore ? ' <button type="button" class="link dim" data-a="wsugg">Andere Wörter</button>' : ''}</p>` : ''}
    <textarea id="wtext" class="tw" lang="${lang}" rows="7" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" placeholder="${esc(L.ph)}">${esc(w.text)}</textarea>
    ${charbar(lang)}
    ${w.prof ? profileHtml(lang, w.prof, w.extra) : ''}
    ${ltBlock}
    ${w.copied ? '<p class="hint">Kopiert.</p>' : `<p class="hint"><button type="button" class="link dim" data-a="wcopy">Kopieren, um ihn Muttersprachlern zu zeigen</button></p>`}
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
      ? `<div class="rows picklist">${t.results.map((x, i) => `<div class="row pickrow${t.picked[i] ? ' on' : ''}"><button type="button" class="pickbtn" data-a="tatpick" data-i="${i}" aria-pressed="${!!t.picked[i]}"><span class="check" aria-hidden="true"></span><span class="txt"><span class="rt" lang="${lang}">${esc(x.target)}</span><span class="rd">${esc(x.de)}</span></span></button>${x.audio ? `<button type="button" class="speak native" data-a="tatplay" data-i="${i}" aria-label="Aufnahme abspielen">${ICON}</button>` : ''}</div>`).join('')}</div>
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
// Lernzeit als Kennzahl, Zahl groß, Einheit darunter: bis 10 Stunden in Minuten („81 Minuten“, nie „1 Stunden“),
// dann Stunden mit einer Nachkommastelle, ab 100 Stunden ganz
const bigTime = secs => {
  const m = Math.round(secs / 60); if (m < 600) return [String(m), m === 1 ? 'Minute' : 'Minuten'];
  const h = m / 60; return [h < 100 ? h.toFixed(1).replace('.', ',') : Math.round(h).toLocaleString('de-DE'), 'Stunden'];
};
// Dauer im Fließtext: unter einer Stunde „12 Min.“, sonst „5 Std. 7 Min.“. Mit minsOnly bleibt es bei Minuten, damit in einer
// Karte, deren Summe bigTime in Minuten zeigt, die Teile dieselbe Einheit haben.
function fmtMin(secs, minsOnly){
  const m = Math.round(secs / 60);
  if (secs > 0 && m < 1) return 'unter 1 Min.';
  if (m < 60 || minsOnly) return m.toLocaleString('de-DE') + ' Min.';
  return Math.floor(m / 60) + ' Std.' + (m % 60 ? ' ' + (m % 60) + ' Min.' : '');
}
function calendarSvg(){
  const t = today(), first = lifeTotals().first;
  const since = first ? Math.floor(dayDiff(mondayOf(t), mondayOf(first)) / 7) + 1 : 1;
  // Seit Beginn (bis 24.142 höchstens drei Jahre: Danach stand unter dem Kalender eine andere Zahl als „Übungstage“ oben)
  const weeks = Math.max(17, since);
  const cell = 13, gap = 3, top = 14, step = cell + gap;
  const start = addDays(mondayOf(t), -7 * (weeks - 1)), free = streakData().free;
  // Geteilter Rand für „an beiden Sprachen etwas geübt“: oben links Schwedisch, unten rechts Spanisch (wie die gefüllte Kachel)
  let out = '<defs><linearGradient id="calpb" x1="0" y1="0" x2="1" y2="1"><stop offset=".5" style="stop-color:var(--sv)"/><stop offset=".5" style="stop-color:var(--es)"/></linearGradient></defs>', active = 0, total = 0, lastMonth = -1;
  for (let w = 0; w < weeks; w++) {
    const dw = dateOf(addDays(start, w * 7)), mo = dw.getMonth();
    // Beginnt der Monat erst eine Woche nach dem linken Rand, kein Name in der ersten Spalte: sonst standen „JulAug“ ineinander
    if (mo !== lastMonth) { if (w || weeks < 2 || dateOf(addDays(start, 7)).getMonth() === mo) out += `<text x="${w * step}" y="9">${MONTHS[mo]}${mo === 0 ? ' ' + String(dw.getFullYear()).slice(2) : ''}</text>`; lastMonth = mo; }
    for (let k = 0; k < 7; k++) {
      const ds = addDays(start, w * 7 + k);
      if (ds > t) continue;
      const sv = dayPracticed(ds, 'sv'), es = dayPracticed(ds, 'es'), n = sv || es;
      // Heute zählt erst, wenn geübt wurde: Der Tag läuft noch (wie in den Lernminuten)
      if (first && ds >= first && (ds !== t || n)) { total++; if (n) active++; }
      // Form = Einsatz (gefüllt: Tagwerk, Umriss: etwas geübt, gestrichelt: Pausetag), Farbe = Sprache, beide Sprachen geteilt
      const ts = doneIn(ds, 'sv'), te = doneIn(ds, 'es'), kind = DB.done[ds] ? 'd' : n ? 'p' : '';
      const x = w * step, y = top + k * step, lang = kind === 'd' ? (ts && te ? 'b' : ts ? 's' : te ? 'e' : sv && es ? 'b' : sv ? 's' : 'e') : sv && es ? 'b' : sv ? 's' : es ? 'e' : '';
      const state = `${ds === t ? ' now' : ''}${S.calDay === ds ? ' sel' : ''}`;
      if (kind === 'd' && lang === 'b') out += `<g data-a="calday" data-d="${ds}"><rect class="ds" x="${x}" y="${y}" width="${cell}" height="${cell}" rx="3"/><path class="de" d="M${x + cell} ${y + 1.5}V${y + cell - 3}Q${x + cell} ${y + cell} ${x + cell - 3} ${y + cell}H${x + 1.5}Z"/><rect class="ov${state}" x="${x}" y="${y}" width="${cell}" height="${cell}" rx="3"/></g>`;
      // Vor dem ersten Übungstag blass wie bei Lernminuten und Behalten (seit 24.144.0; vorher grau wie „nicht geübt“)
      else if (first && ds < first) out += `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="3" class="c0 pre"/>`;
      else out += `<rect data-a="calday" data-d="${ds}" x="${x}" y="${y}" width="${cell}" height="${cell}" rx="3" class="${kind ? kind + lang : 'c0'}${free.has(ds) && !n ? ' fr' : ''}${state}"/>`;
    }
  }
  const W = weeks * step - gap, H = top + 7 * step - gap;
  const days = ['Mo', 'Mi', 'Fr'].map((l, i) => `<text x="0" y="${top + i * 2 * step + cell - 2}">${l}</text>`).join('');
  return {
    svg:`<div class="calwrap"><svg class="cal cal-days" width="20" height="${H}" viewBox="0 0 20 ${H}" aria-hidden="true">${days}</svg><div class="calscroll" id="calscroll"><svg class="cal" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Übungstage">${out}</svg></div></div>`,
    active, total, first, scrollable:since > 20
  };
}
/* ---------- Lernminuten der letzten 14 Tage; Antippen zeigt, was an dem Tag lief (wie im Kalender) ---------- */
const MIN_LANGS = ['sv', 'es'];
// Summe über Tage je Sprache: Protokoll (Minuten, Aufgaben, neu, Wiederholungen, gefestigt) und Fehlerquellen (erste Versuche, Themen)
function actOf(days, l){
  const o = { n:0, secs:0, fresh:0, rev:0, revOk:0, mat:0, first:0, bad:0, tw:0, topics:{} };
  days.forEach(ds => {
    const x = dayLog(ds, l); ['n', 'secs', 'fresh', 'rev', 'revOk', 'mat'].forEach(k => { o[k] += x[k] || 0; });
    if (doneIn(ds, l)) o.tw++;
    const t = DB.tlog && DB.tlog[ds] && DB.tlog[ds][l]; if (!t) return;
    Object.keys(t).forEach(k => {
      const v = t[k]; if (!Array.isArray(v)) return;
      if (k.startsWith('t:')) { o.first += v[0]; o.bad += v[1]; }
      else if (k.startsWith('p:')) { const c = o.topics[k.slice(2)] = o.topics[k.slice(2)] || [0, 0]; c[0] += v[0]; c[1] += v[1]; }
    });
  });
  return o;
}
function minSpan(){
  const t = today();
  return Array.from({ length:14 }, (_, k) => { const ds = addDays(t, k - 13); return { key:ds, days:[ds] }; });
}
const minSecs = x => MIN_LANGS.reduce((a, l) => a + x.act[l].secs, 0);
// Minuten, wie sie dastehen: je Tag und Sprache gerundet (unter 30 s „<1“, zählt 0). Daraus Tageswert und Summe,
// damit die Zahlen über den Säulen die Summe oben ergeben und die Tageskarte die Zahl über ihrer Säule.
const minRound = secs => (secs >= 30 ? Math.round(secs / 60) : 0);
const minShown = x => MIN_LANGS.reduce((a, l) => a + minRound(x.act[l].secs), 0);
const minTasks = x => MIN_LANGS.reduce((a, l) => a + x.act[l].n, 0);
// Wie im Kalender: nichts vorgewählt; ein Tipp öffnet die Karte, ein zweiter auf dieselbe Säule schließt sie
function minPicked(data){ return S.minDay && data.some(x => x.key === S.minDay) ? S.minDay : null; }
function relDay(ds){ const k = dayDiff(today(), ds); return k === 0 ? 'heute' : k === 1 ? 'gestern' : k === 2 ? 'vorgestern' : ''; }
// Stunden (Anzahl Aufgaben je Stunde) als Zeitspannen: 7, 8, 21 → „7–9 und 21–22 Uhr“
function hourSpans(h){
  const hs = Object.keys(h || {}).map(Number).filter(k => h[k] > 0).sort((a, b) => a - b); if (!hs.length) return '';
  const out = []; let a = hs[0], b = hs[0];
  hs.slice(1).concat(null).forEach(x => { if (x === b + 1) { b = x; return; } out.push(`${a}–${b + 1}`); if (x != null) { a = x; b = x; } });
  return (out.length > 1 ? out.slice(0, -1).join(', ') + ' und ' + out[out.length - 1] : out[0]) + ' Uhr';
}
// Säulen in einer hellen Bahn: Jeder Tag hat seinen Platz, auch ohne Übung. Sprachen übereinander mit Fuge, kleine Anteile
// mindestens 3 px hoch. Pausetag gestrichelt wie im Kalender, Tage vor dem ersten Übungstag blass und nicht antippbar.
function minChart(data, sel, avg){
  const t = today(), H = 96, free = streakData().free;
  const mins = data.map(x => minSecs(x) / 60);
  // Skala mindestens eine Viertelstunde: Sechs Minuten sollen nicht wie eine volle Säule aussehen
  const max = Math.max(15, ...mins);
  const seg = (x, l) => (x.act[l].secs ? `<i class="m-${l}" style="height:${Math.max(3, x.act[l].secs / 60 / max * H).toFixed(1)}px"></i>` : '');
  const cols = data.map((x, i) => {
    const d = dateOf(x.key), mon = i && d.getDay() === 1 ? ' mon' : '', wd = `<span class="mcl">${WDAYS[d.getDay()]}</span>`;
    if (x.pre) return `<span class="mc pre${mon}" aria-hidden="true"><span class="mcv"></span><span class="mcb"></span>${wd}</span>`;
    const m = mins[i], shown = minShown(x), n = minTasks(x), unm = n > 0 && m === 0, fr = free.has(x.key) && !n;
    const what = unm ? 'geübt, ohne Zeitmessung' : shown ? fmtMin(shown * 60) : m ? 'unter 1 Min.' : fr ? 'Pausetag' : x.key === t ? 'noch nicht geübt' : 'nicht geübt';
    const val = unm ? '–' : shown || (m > 0 ? '<1' : '');
    return `<button type="button" class="mc${x.key === sel ? ' sel' : ''}${x.key === t ? ' now' : ''}${unm ? ' unm' : ''}${fr ? ' fr' : ''}${mon}" data-a="mpick" data-k="${x.key}" aria-pressed="${x.key === sel}" aria-label="${fmtDayShort(x.key)}: ${what}"><span class="mcv">${val}</span><span class="mcb">${seg(x, 'es')}${seg(x, 'sv')}</span>${wd}</button>`;
  }).join('');
  // Die Schnittlinie beginnt am ersten Übungstag (Spalten gleich breit, 3 px Abstand)
  const i0 = Math.max(0, data.findIndex(x => !x.pre)), left = i0 ? `left:calc(${i0} * (100% + 3px) / ${data.length});` : '';
  const line = avg ? `<span class="mavg" style="${left}top:${(17 + (1 - avg / max) * H).toFixed(1)}px" aria-hidden="true"></span>` : '';
  return `<div class="mchart" role="group" aria-label="Lernminuten pro Tag, letzte 14 Tage">${line}${cols}</div>`;
}
// Tag im Detail, gleich für Lernminuten und Kalender: Titel, darunter Datum und Uhrzeit,
// dann eine kleine Tabelle je Sprache. Das Quadrat folgt dem Kalender: gefüllt = Tagwerk, Rand = nur geübt.
const minVal = secs => (!secs ? '–' : secs < 30 ? '<1' : String(Math.round(secs / 60)));
function actTable(rows){
  const head = '<thead><tr><th scope="col"><span class="sr-only">Sprache</span></th><th scope="col">Min.</th><th scope="col">Aufgaben</th><th scope="col">richtig</th><th scope="col">neu</th></tr></thead>';
  const body = rows.map(({ l, a, tw }) => `<tr><th scope="row"><i class="sq ${tw ? 'd' : 'p'}${l === 'sv' ? 's' : 'e'}" aria-hidden="true"></i>${LANG[l].deName}${tw ? '<span class="sr-only">, Tagwerk erledigt</span>' : ''}</th><td>${minVal(a.secs)}</td><td>${a.n}</td><td>${!a.first ? '–' : a.first < 10 ? `${a.first - a.bad} von ${a.first}` : pct((a.first - a.bad) / a.first)}</td><td>${a.fresh}</td></tr>`).join('');
  return `<table class="dt">${head}<tbody>${body}</tbody></table>`;
}
// Themen mit den meisten Fehlern, über beide Sprachen; antippen öffnet das Themenblatt in der Sprache des Themas
function errLine(rows){
  const all = [];
  rows.forEach(({ l, a }) => Object.entries(a.topics).forEach(([id, v]) => { if (v[1] > 0) all.push({ l, id, bad:v[1], n:v[0] }); }));
  const top = all.sort((x, y) => y.bad - x.bad || y.n - x.n).slice(0, 2).map(x => { const tr = trapMeta(x.l, x.id); return !tr ? '' : tr.id === 'eigene' ? esc(tr.label) : `<button type="button" class="term" data-a="topic" data-l="${x.l}" data-t="${tr.id}">${esc(keepHyph(tr.label))}</button>`; }).filter(Boolean);
  return top.length ? `<p class="dc-x">Fehler bei ${top.length > 1 ? `${top[0]} und ` : ''}${nobr(`${top[top.length - 1]}.`)}</p>` : '';
}
function detailCard(title, sub, rows, empty, extra){
  return `<div class="dcard" aria-live="polite"><p class="dc-h">${title}</p>${sub ? `<p class="dc-s">${sub}</p>` : ''}${rows.length ? actTable(rows) + errLine(rows) : `<p class="dc-n">${empty}</p>`}${extra || ''}</div>`;
}
function dayCard(ds){
  const rows = MIN_LANGS.filter(l => dayPracticed(ds, l)).map(l => ({ l, a:actOf([ds], l) })).map(r => Object.assign(r, { tw:r.a.tw > 0 }));
  const rel = relDay(ds), hours = rows.length ? hourSpans(DB.tlog && DB.tlog[ds] && DB.tlog[ds].h) : '';
  const title = rel ? rel[0].toUpperCase() + rel.slice(1) : fmtDayLong(ds);
  const sub = [rel ? fmtDayLong(ds) : '', hours].filter(Boolean).join(' · ');
  const empty = ds === today() ? 'Noch nicht geübt.' : streakData().free.has(ds) ? 'Pausetag, die Serie lief weiter.' : 'Nicht geübt.';
  // Etappen dieses Tages, wie in „Dein Weg“
  const ms = wayEvents().done.filter(e => e.d === ds);
  const extra = ms.length ? `<ul class="dc-m">${ms.map(e => `<li><i class="sq rl-${e.l || 'x'}-sq" aria-hidden="true"></i>${esc(e.t)}${e.l ? ` <span class="wl-lang">${LANG[e.l].deName}</span>` : ''}</li>`).join('')}</ul>` : '';
  // Über 400 Tage zurück gibt es nur noch Sprache und Tagwerk, keine Zahlen des Tages
  if (archDay(ds)) return detailCard(title, sub, [], `Geübt: ${rows.map(r => `${LANG[r.l].deName}${doneIn(ds, r.l) ? ' mit Tagwerk' : ''}`).join(', ')}.`, extra);
  return detailCard(title, sub, rows, empty, extra);
}
// Lernzeit je Monat (seit 24.144.0): Protokoll und Monatssummen zusammen, je Sprache Sekunden, Aufgaben, neue Sätze, Übungstage
// (aus den Zeichen je Tag, sonst unbekannt) und Tagwerke; lückenlos vom ersten Monat bis jetzt
function monthStats(){
  const first = lifeTotals().first; if (!first) return [];
  const by = {}, L = () => ({ secs:0, n:0, fresh:0, days:0, tw:0 }), M = ym => by[ym] = by[ym] || { ym, days:0, sv:L(), es:L() };
  Object.keys(DB.log).forEach(d => {
    const o = M(d.slice(0, 7)); let any = false;
    ['sv', 'es'].forEach(l => { if (!dayPracticed(d, l)) return; any = true; const x = dayLog(d, l), a = o[l]; a.secs += x.secs || 0; a.n += x.n || 0; a.fresh += x.fresh || 0; a.days++; });
    if (any) o.days++;
  });
  Object.entries((DB.logArch && DB.logArch.m) || {}).forEach(([ym, A]) => {
    const o = M(ym); o.days += A.days || 0;
    ['sv', 'es'].forEach(l => { const x = A[l] || {}, a = o[l]; a.secs += x.secs || 0; a.n += x.n || 0; a.fresh += x.fresh || 0; if (A.p) a.days += [...A.p].filter(c => c === 'b' || c === (l === 'sv' ? 's' : 'e')).length; else a.noDays = true; });
  });
  Object.keys(DB.done || {}).forEach(d => { const o = DB.done[d] && by[d.slice(0, 7)]; if (o) ['sv', 'es'].forEach(l => { if (doneIn(d, l)) o[l].tw++; }); });
  const out = [], end = today().slice(0, 7);
  for (let ym = first.slice(0, 7); ym <= end; ym = nextYm(ym)) out.push(by[ym] || M(ym));
  return out;
}
const nextYm = ym => { const y = Number(ym.slice(0, 4)), m = Number(ym.slice(5)); return m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, '0')}`; };
const prevYm = ym => { const y = Number(ym.slice(0, 4)), m = Number(ym.slice(5)); return m === 1 ? `${y - 1}-12` : `${y}-${String(m - 1).padStart(2, '0')}`; };
const ymName = ym => `${MONTHS_FULL[Number(ym.slice(5)) - 1]} ${ym.slice(0, 4)}`;
// Stunden kurz: unter 10 mit einer Stelle hinter dem Komma
const hrsTxt = secs => { const h = secs / 3600; return h >= 9.95 ? Math.round(h).toLocaleString('de-DE') : h.toFixed(1).replace('.', ','); };
function monthChart(data, sel, avg){
  const H = 96, t = today().slice(0, 7), hrs = data.map(o => o.pre ? 0 : (o.sv.secs + o.es.secs) / 3600), max = Math.max(1, ...hrs);
  const seg = (o, l) => (o[l].secs ? `<i class="m-${l}" style="height:${Math.max(3, o[l].secs / 3600 / max * H).toFixed(1)}px"></i>` : '');
  const cols = data.map((o, i) => {
    const m = Number(o.ym.slice(5)), jan = m === 1 && i ? ' mon' : '', lab = `<span class="mcl">${m === 1 ? o.ym.slice(0, 4) : MONTHS[m - 1]}</span>`;
    if (o.pre) return `<span class="mc pre${jan}" aria-hidden="true"><span class="mcv"></span><span class="mcb"></span>${lab}</span>`;
    const h = hrs[i], val = h >= 0.05 ? hrsTxt(h * 3600) : '';
    return `<button type="button" class="mc${o.ym === sel ? ' sel' : ''}${o.ym === t ? ' now' : ''}${jan}" data-a="mopick" data-k="${o.ym}" aria-pressed="${o.ym === sel}" aria-label="${ymName(o.ym)}: ${h >= 0.05 ? fmtMin(h * 3600) : 'nicht geübt'}"><span class="mcv">${val}</span><span class="mcb">${seg(o, 'es')}${seg(o, 'sv')}</span>${lab}</button>`;
  }).join('');
  const i0 = Math.max(0, data.findIndex(o => !o.pre)), left = i0 ? `left:calc(${i0} * (100% + 3px) / ${data.length});` : '';
  const line = avg ? `<span class="mavg" style="${left}top:${(17 + (1 - avg / max) * H).toFixed(1)}px" aria-hidden="true"></span>` : '';
  const chart = `<div class="mchart moc" role="group" aria-label="Lernzeit je Monat"${data.length > 12 ? ` style="width:${(data.length / 9.5 * 100).toFixed(2)}%"` : ''}>${line}${cols}</div>`;
  return data.length > 12 ? `<div class="rtscroll" id="moscroll">${chart}</div>` : chart;
}
function monthDetail(o){
  const langs = ['sv', 'es'].filter(l => o[l].secs || o[l].n || o[l].tw);
  const rows = langs.map(l => { const a = o[l]; return `<tr><th scope="row"><i class="sq ${a.tw ? 'd' : 'p'}${l === 'sv' ? 's' : 'e'}" aria-hidden="true"></i>${LANG[l].deName}</th><td>${a.noDays ? '–' : a.days}</td><td>${a.tw || '–'}</td><td>${a.secs ? hrsTxt(a.secs) : '–'}</td><td>${a.fresh || '–'}</td></tr>`; }).join('');
  const sub = o.days ? `${plural(o.days, 'Übungstag', 'Übungstage')}${o.ym === today().slice(0, 7) ? ', der Monat läuft noch' : ''}` : '';
  return `<div class="dcard" aria-live="polite"><p class="dc-h">${ymName(o.ym)}</p>${sub ? `<p class="dc-s">${sub}</p>` : ''}${rows ? `<table class="dt"><thead><tr><th scope="col"><span class="sr-only">Sprache</span></th><th scope="col">Tage</th><th scope="col">Tagwerke</th><th scope="col">Std.</th><th scope="col">neu</th></tr></thead><tbody>${rows}</tbody></table>` : '<p class="dc-n">Nicht geübt.</p>'}</div>`;
}
function monthsHtml(data){
  const t = today().slice(0, 7), first = data[0].ym;
  // Mindestens sechs Plätze, davor blass wie bei den Lernminuten
  let pad = data.slice(); while (pad.length < 6) { const ym = prevYm(pad[0].ym); pad.unshift({ ym, pre:true, days:0, sv:{ secs:0 }, es:{ secs:0 } }); }
  const sel = S.moMonth && data.some(o => o.ym === S.moMonth) ? S.moMonth : null;
  const total = data.reduce((a, o) => a + o.sv.secs + o.es.secs, 0);
  // Schnitt über volle Monate: ohne den laufenden und ohne einen angefangenen ersten
  const full = data.filter(o => o.ym !== t && !(o.ym === first && lifeTotals().first.slice(8) !== '01'));
  const avg = full.length >= 2 ? full.reduce((a, o) => a + o.sv.secs + o.es.secs, 0) / full.length / 3600 : 0;
  const act = data.filter(o => o.sv.secs + o.es.secs > 0 || o.days > 0).length;
  const kp = [[hrsTxt(total), `Stunden seit ${MONTHS[Number(first.slice(5)) - 1]} ${first.slice(0, 4)}`], [`${act} von ${data.length}`, 'Monaten geübt'], [avg ? hrsTxt(avg * 3600) : '–', 'Stunden pro Monat']];
  const key = `<p class="legend keyrow mkey">${activeLangs().length > 1 ? '<span><i class="sq m-sv"></i>Schwedisch</span><span><i class="sq m-es"></i>Spanisch</span>' : ''}${avg ? '<span><i class="mavgk"></i>Schnitt pro Monat</span>' : ''}</p>`;
  return `<div class="kpis mk">${kp.map(([v, lab]) => `<div><b>${v}</b><span>${lab}</span></div>`).join('')}</div>${monthChart(pad, sel, avg)}${key.includes('<span>') ? key : ''}${sel ? monthDetail(data.find(o => o.ym === sel)) : ''}`;
}
function minutesHtml(){
  const first = lifeTotals().first;
  // Je Monat nach acht Wochen (seit 24.144.0; vorher gab es die Lernzeit über Monate nur als „Stärkster Monat“ in „Jahr für Jahr“)
  const canM = !!first && dayDiff(today(), first) >= 56, mo = canM ? monthStats() : [], modeM = canM && S.minMode === 'm';
  const mseg = canM ? `<div class="seg2 pcr" role="radiogroup" aria-label="Zeitraum">${[['d', 'Letzte 14 Tage'], ['m', 'Je Monat']].map(([v, l]) => `<button type="button" role="radio" aria-checked="${(modeM ? 'm' : 'd') === v}" data-a="minmode" data-v="${v}">${l}</button>`).join('')}</div>` : '';
  if (modeM) return `<h2 class="grp">Lernzeit</h2>${mseg}<div class="chart mins">${monthsHtml(mo)}</div>`;
  const data = minSpan().map(x => Object.assign(x, { pre:!!first && x.key < first, act:Object.fromEntries(MIN_LANGS.map(l => [l, actOf(x.days, l)])) }));
  if (!data.some(x => minTasks(x) > 0) && !Object.keys(DB.log).some(k => MIN_LANGS.some(l => (dayLog(k, l).secs || 0) > 0))) return '';
  const sel = minPicked(data), t = today();
  // Summe aus den angezeigten Tageswerten. Es zählen die Tage ab dem ersten Übungstag (wie im Kalender), heute erst,
  // wenn schon geübt wurde: Der Tag läuft noch. Der Schnitt teilt durch alle diese Tage, auch die ohne Übung.
  const total = data.reduce((a, x) => a + minShown(x), 0) * 60, big = bigTime;
  const span = data.filter(x => !x.pre && (x.key !== t || minTasks(x) > 0 || minShown(x) > 0)).length;
  const prDays = data.filter(x => minTasks(x) > 0 || minShown(x) > 0).length, measured = data.some(x => minSecs(x) > 0);
  const avg = span ? total / span : 0, ch = minChart(data, sel, span >= 3 && total ? avg / 60 : 0);
  const [tv, tu] = big(total), [av, au] = big(avg);
  const none = !prDays && !measured;
  const kp = [[measured || none ? tv : '–', tu], [`${prDays} von ${span}`, span === 1 ? 'Tag geübt' : 'Tagen geübt'], [measured || none ? av : '–', `${au} pro Tag`]];
  // Vergleich mit den 14 Tagen davor, wenn damals schon geübt wurde
  let prevTxt = '';
  const f = first, pStart = addDays(t, -27);
  if (f && f <= pStart) {
    let ps = 0; for (let k = 0; k < 14; k++) MIN_LANGS.forEach(l => { ps += minRound(dayLog(addDays(pStart, k), l).secs || 0) * 60; });
    const [pv, pu] = big(ps);
    prevTxt = ps ? `Die 14 Tage davor: ${pv} ${pu}.` : 'Die 14 Tage davor: nicht geübt.';
  }
  const avgKey = span >= 3 && total ? '<span><i class="mavgk"></i>Schnitt pro Tag</span>' : '';
  // Gestrichelte Säule = Pausetag wie im Kalender; bis 24.73 dort ohne Erklärung
  const free = streakData().free, freeKey = data.some(x => !x.pre && free.has(x.key) && !minTasks(x)) ? '<span><i class="sq c0 fr"></i>Pausetag</span>' : '';
  const key = none ? '' : activeLangs().length > 1 ? `<p class="legend keyrow mkey"><span><i class="sq m-sv"></i>Schwedisch</span><span><i class="sq m-es"></i>Spanisch</span>${avgKey}${freeKey}</p>` : avgKey || freeKey ? `<p class="legend keyrow mkey">${avgKey}${freeKey}</p>` : '';
  const unm = data.some(x => minTasks(x) > 0 && !minSecs(x)) ? '<p class="legend">„–“: geübt, noch ohne Zeitmessung.</p>' : '';
  return `<h2 class="grp">${canM ? 'Lernzeit' : 'Lernminuten, letzte 14 Tage'}</h2>${mseg}<div class="chart mins">
    <div class="kpis mk">${kp.map(([v, lab]) => `<div><b>${v}</b><span>${lab}</span></div>`).join('')}</div>
    ${prevTxt ? `<p class="legend mprev">${prevTxt}</p>` : ''}
    ${ch}${key}${unm}
    ${sel ? dayCard(sel) : none ? '<p class="legend mhint">In den letzten 14 Tagen nicht geübt.</p>' : ''}
  </div>`;
}
// Wiederholungen und neue Sätze je Tag (seit 24.127.0, Gestalt seit 24.128.0 wie die Lernminuten): links die letzten sieben Tage
// aus dem Tageslog (rev: fällige Sätze beim ersten Versuch, revOk: davon gewusst, fresh: neue), rechts die sieben der Vorschau
// (reviewPlan: n kommt dran, fresh neu; wait wartet und steht nicht in der Säule, es kommt an diesem Tag ja nicht dran).
// Gestapelt von unten: wiederholt, davon vergessen (rot), neu (heller). Die Zahl darüber zählt die Sätze des Tages.
// Skala: voll ist ein volles Tagwerk, Obergrenze der Wiederholungen und die neuen Sätze der Länge (bei „Normal“ 20 + 6), höher
// nur, wenn ein Tag mehr hatte (Extrarunden). Die Obergrenze als Linie über alle Säulen wie der Schnitt bei den Lernminuten,
// nur wenn ein Tag sie erreicht. Antippen zeigt den Tag als Karte wie bei den Lernminuten; ein zweiter Tipp schließt.
const FC_H = 96;
function pastDays(lang, from){
  return Array.from({ length:7 }, (_, k) => { const ds = addDays(from, k - 7), x = dayLog(ds, lang);
    return { ds, past:true, rev:x.rev || 0, bad:Math.max(0, (x.rev || 0) - (x.revOk || 0)), fresh:x.fresh || 0 }; });
}
const fcDayName = (ds, cap) => { const t = today(), k = dayDiff(ds, t), w = k === 0 ? 'heute' : k === 1 ? 'morgen' : k === -1 ? 'gestern' : '';
  return w ? (cap ? w[0].toUpperCase() + w.slice(1) : w) : Math.abs(k) < 7 && k > 0 ? WDAYS_FULL[dateOf(ds).getDay()] : fmtDayLong(ds); };
function fcDayText(f, first){
  const rev = f.past ? f.rev : f.n, parts = [];
  if (rev) parts.push(`${first || f.past ? '' : 'etwa '}${plural(rev, 'Wiederholung', 'Wiederholungen')}${f.bad ? `, davon ${f.bad} vergessen` : ''}${f.wait ? `, ${f.wait} ${f.wait === 1 ? 'wartet' : 'warten'}` : ''}`);
  else if (f.wait) parts.push(`${f.wait} ${f.wait === 1 ? 'wartet' : 'warten'}`);
  if (f.fresh) parts.push(`${!parts.length && !first && !f.past ? 'etwa ' : ''}${plural(f.fresh, 'neuer Satz', 'neue Sätze')}`);
  return `${fcDayName(f.ds, true)}: ${parts.length ? parts.join('; ') : f.past ? 'nicht geübt' : 'nichts fällig'}`;
}
// Karte zum angetippten Tag, wie dayCard bei den Lernminuten: Titel, Datum, eine Zeile Zahlen
function fcDayCard(f, first){
  const title = fcDayName(f.ds, true), long = fmtDayLong(f.ds), how = f.past ? 'geübt' : first ? 'geplant' : 'geplant, geschätzt';
  // Steht der Wochentag schon im Titel, darunter nur das Datum
  const cols = f.past ? [['wiederholt', f.rev], ['davon vergessen', f.bad], ['neu', f.fresh]] : [['wiederholt', f.n], ['neu', f.fresh], ['warten', f.wait]];
  const sub = title === long ? how : WDAYS_FULL.includes(title) ? `${fmtDayShort(f.ds)} · ${how}` : `${long} · ${how}`;
  return `<div class="dcard" aria-live="polite"><p class="dc-h">${esc(title)}</p><p class="dc-s">${esc(sub)}</p>${f.past && !f.rev && !f.fresh ? '<p class="dc-n">Nicht geübt.</p>'
    : `<table class="dt"><thead><tr><th scope="col"><span class="sr-only">Sätze</span></th>${cols.map(([l]) => `<th scope="col">${l}</th>`).join('')}</tr></thead><tbody><tr><th scope="row">Sätze</th>${cols.map(([, v]) => `<td>${v}</td>`).join('')}</tr></tbody></table>`}</div>`;
}
function forecastHtml(fc, past){
  past = past || [];
  const cols = past.concat(fc), t = today();
  if (cols.every(f => !(f.n || f.rev || f.wait || f.fresh))) return '<div class="chart"><p class="stat">In den nächsten sieben Tagen ist nichts fällig.</p></div>';
  const cap = fc[0].max, rev = f => (f.past ? f.rev : f.n), sum = f => rev(f) + f.fresh;
  const full = Math.max(cap + size().newPer, ...cols.map(sum)), sel = S.fcDay && cols.some(f => f.ds === S.fcDay) ? S.fcDay : null;
  const seg = (cls, v) => (v > 0 ? `<i class="${cls}" style="height:${Math.max(3, v / full * FC_H).toFixed(1)}px"></i>` : '');
  const html = cols.map((f, i) => {
    // Von oben, damit das oberste Segment gerundet ist (.mcb > i:first-child): neu, vergessen, gewusst
    const bar = seg('k-new', f.fresh) + seg('k-bad', f.bad || 0) + seg('k-rev', rev(f) - (f.bad || 0));
    const cls = `mc${f.ds === sel ? ' sel' : ''}${f.ds === t ? ' now' : ''}${i === past.length && past.length ? ' f0' : ''}`;
    return `<button type="button" class="${cls}" data-a="fcpick" data-k="${f.ds}" aria-pressed="${f.ds === sel}" aria-label="${esc(fcDayText(f, f === fc[0]))}"><span class="mcv">${sum(f) || ''}</span><span class="mcb">${bar}</span><span class="mcl">${WDAYS[dateOf(f.ds).getDay()]}</span></button>`;
  }).join('');
  const capHit = cols.some(f => rev(f) >= cap);
  const line = capHit ? `<span class="mavg" style="top:${(17 + (1 - cap / full) * FC_H).toFixed(1)}px" aria-hidden="true"></span>` : '';
  const anyBad = past.some(f => f.bad), anyNew = cols.some(f => f.fresh), last = fc[fc.length - 1];
  const key = `<p class="legend keyrow mkey"><span><i class="sq k-rev"></i>wiederholt</span>${anyBad ? '<span><i class="sq k-bad"></i>davon vergessen</span>' : ''}${anyNew ? '<span><i class="sq k-new"></i>neu</span>' : ''}${capHit ? `<span><i class="mavgk"></i><span class="kt">${termBtn('obergrenze', 'Obergrenze')} ${cap} Wiederholungen</span></span>` : ''}</p>`;
  // Rückstand: was fällig ist und nicht drankommt (Obergrenze, je Thema ein Viertel), am ersten geplanten Tag, am Tag mit dem
  // meisten (wenn er dazwischen liegt) und am letzten. Nicht „über der Obergrenze“: Das Viertel je Thema hält auch darunter zurück.
  const when = f => (f.ds === addDays(t, 7) ? 'in einer Woche' : `am ${WDAYS_FULL[dateOf(f.ds).getDay()]}`);
  const peak = fc.reduce((a, f) => (f.wait > a.wait ? f : a), fc[0]), mid = peak !== fc[0] && peak !== last && peak.wait > last.wait;
  const wait = fc.some(f => f.wait) ? `<p class="legend">Fällig, aber noch nicht dran: ${fcDayName(fc[0].ds)} ${fc[0].wait ? plural(fc[0].wait, 'Satz', 'Sätze') : 'keine Sätze'}, ${mid ? `${when(peak)} etwa ${peak.wait}, ` : ''}${when(last)} ${last.wait ? `${mid ? 'noch ' : ''}etwa ${last.wait}` : 'keine mehr'}.</p>` : '';
  const pick = sel ? cols.find(f => f.ds === sel) : null;
  return `<div class="chart"><div class="mchart fchart" role="group" aria-label="Wiederholungen und neue Sätze, letzte und nächste sieben Tage">${line}${html}</div>${key}${wait}${pick ? fcDayCard(pick, pick === fc[0]) : ''}</div>`;
}
// Die nächsten sieben Tagwerke (reviewPlan): ab heute, ist das heutige erledigt, ab morgen. n kommt dran, wait wartet.
function forecast(lang){
  const t = today(), from = doneIn(t, lang) ? addDays(t, 1) : t;
  return reviewPlan(lang, from, 7).map(p => Object.assign(p, {
    label:p.ds === t ? 'heute' : p.ds === addDays(t, 1) ? 'morgen' : WDAYS[dateOf(p.ds).getDay()],
    long:p.ds === t ? 'Heute' : p.ds === addDays(t, 1) ? 'Morgen' : WDAYS_FULL[dateOf(p.ds).getDay()]
  }));
}
/* ---------- Behalten (neu gegliedert in 24.141.0) ---------- */
// Oben die Quote der letzten 30 Tage mit dem Urteil gegen das Ziel 90 % in einer Zeile, darunter was sie zählt. Dann je Woche
// eine Säule seit Beginn (mehr als acht Wochen: zum Wischen, die jüngste im Bild), mit dem, was der Plan erwartet, als Strich.
// Darunter eine Tabelle: frei übersetzt und Lücke/Wortkästchen, gefestigt und im Aufbau, zusammen; je fällig, gewusst, erwartet.
// Antippen einer Woche zeigt sie in der Tabelle, ein zweiter Tipp wieder die 30 Tage. Bis 24.140 stand unter den Säulen ein Absatz
// mit allgemeinen Gründen („Am Umfang des Tagwerks liegt das kaum …“, „Meine ist auch richtig“); jetzt zeigen die Zahlen, wo es
// hakt. Übungsform und Erwartung zählt die App seit 24.141.0 (revR, revF in DB.log), für frühere Tage fehlen sie.
// Summen über Tage. full: Jeder Tag mit Wiederholungen hat die neuen Felder; sonst stehen Übungsform und Erwartung nicht da,
// statt nur über einen Teil der Tage gerechnet zu werden.
function retSum(lang, days){
  const z = { n:0, ok:0, m:0, mOk:0, R:0, f:0, fOk:0, fR:0, mR:0, full:true };
  days.forEach(d => {
    const x = dayLog(d, lang); if (!x.rev) return;
    z.n += x.rev; z.ok += x.revOk || 0; z.m += x.revM || 0; z.mOk += x.revMOk || 0;
    if (x.revR == null) { z.full = false; return; }
    z.R += x.revR; z.f += x.revF || 0; z.fOk += x.revFOk || 0; z.fR += x.revFR || 0; z.mR += x.revMR || 0;
  });
  if (!z.n) z.full = false;
  return z;
}
const daysFrom = (from, n) => Array.from({ length:n }, (_, k) => addDays(from, k));
// Wochen seit der ersten Woche mit Wiederholungen im Protokoll (400 Tage), mindestens acht Plätze; davor blass wie bei den Lernminuten
function retWeeks(lang){
  const mo = mondayOf(today()), first = Object.keys(DB.log).filter(d => dayLog(d, lang).rev).sort()[0];
  const start = first ? mondayOf(first) : mo, from = start < addDays(mo, -49) ? start : addDays(mo, -49), out = [];
  for (let w = from; w <= mo; w = addDays(w, 7)) out.push({ mon:w, pre:w < start, z:retSum(lang, daysFrom(w, 7)) });
  return out;
}
const RT_H = 96, RT_MIN = 10;
const retWeekLabel = mon => { const d = dateOf(mon); return `${d.getDate()}.${d.getMonth() + 1}.`; };
const retWeekName = mon => { const mo = mondayOf(today()); return mon === mo ? 'Diese Woche' : mon === addDays(mo, -7) ? 'Letzte Woche' : `Woche ab ${fmtDM(mon)}`; };
// Säulen je Woche wie bei den Lernminuten (seit 24.128.0 ab 0 %, grün ab 80, darunter gelb, Ziel als Linie); seit 24.141.0 antippbar,
// mit „erwartet“ als Strich in der Säule, und über acht Wochen hinaus zum Wischen statt nur der letzten acht
function retChart(W, sel){
  const mo = mondayOf(today());
  const cols = W.map(w => {
    const lab = retWeekLabel(w.mon), z = w.z;
    if (w.pre) return `<span class="mc pre" aria-hidden="true"><span class="mcv"></span><span class="mcb"></span><span class="mcl">${lab}</span></span>`;
    const p = z.n ? z.ok / z.n : 0, few = z.n < RT_MIN, E = z.full ? z.R / 1000 / z.n : null;
    const aria = `${retWeekName(w.mon)}: ${few ? (z.n ? `nur ${plural(z.n, 'Wiederholung', 'Wiederholungen')}` : 'keine Wiederholungen') : `${pct(p)} gewusst, ${z.ok} von ${z.n}${E != null ? `, erwartet ${pct(E)}` : ''}`}`;
    const bar = few ? '' : `<i class="${p < 0.8 ? 'k-low' : 'k-ok'}" style="height:${(p * RT_H).toFixed(1)}px"></i>${E != null ? `<b class="rexp" style="bottom:${(E * RT_H).toFixed(1)}px"></b>` : ''}`;
    const tag = z.n ? 'button' : 'span';
    return `<${tag}${z.n ? ` type="button" data-a="rtpick" data-k="${w.mon}" aria-pressed="${w.mon === sel}"` : ''} class="mc${w.mon === sel ? ' sel' : ''}${w.mon === mo ? ' now' : ''}" aria-label="${esc(aria)}"><span class="mcv">${few ? '–' : Math.round(p * 100)}</span><span class="mcb">${bar}</span><span class="mcl">${lab}</span></${tag}>`;
  }).join('');
  // Zum Wischen: achteinhalb Säulen breit im Bild, die halbe links zeigt, dass es weitergeht
  const long = W.length > 8, chart = `<div class="mchart rtchart" role="group" aria-label="Behalten je Woche"${long ? ` style="width:${(W.length / 8.5 * 100).toFixed(2)}%"` : ''}><span class="mavg" style="top:${(17 + 0.1 * RT_H).toFixed(1)}px" aria-hidden="true"></span>${cols}</div>`;
  return long ? `<div class="rtscroll" id="rtscroll">${chart}</div>` : chart;
}
// Tabelle: Zeilen nur mit Wiederholungen; Übungsform und „erwartet“ nur, wenn die Tage vollständig sind
function retTable(z, title, always){
  const col = z.full, row = (label, n, ok, R, cls) => (n ? `<tr${cls ? ` class="${cls}"` : ''}><th scope="row">${label}</th><td>${n}</td><td>${pct(ok / n)}</td>${col ? `<td>${pct(R / 1000 / n)}</td>` : ''}</tr>` : '');
  // Je eine Aufteilung nur, wenn beide Teile Wiederholungen haben; sonst stünde dieselbe Zeile zweimal da
  const form = col && z.f && z.n - z.f, stand = z.m && z.n - z.m;
  // Ohne Aufteilung stünde nur „Zusammen“ da, dieselben Zahlen wie oben: dann keine Tabelle (außer für eine gewählte Woche)
  if (!form && !stand && !always) return '';
  const body = (form ? row('Frei übersetzt', z.f, z.fOk, z.fR) + row('Lücke, Wortkästchen', z.n - z.f, z.ok - z.fOk, z.R - z.fR) : '')
    + (stand ? row(termBtn('gefestigt', 'Gefestigt'), z.m, z.mOk, z.mR, form ? 'rt-g' : '') + row('Im Aufbau', z.n - z.m, z.ok - z.mOk, z.R - z.mR) : '')
    + row('Zusammen', z.n, z.ok, z.R, form || stand ? 'rt-sum' : '');
  return `<div class="rtdet" aria-live="polite"><p class="dc-h">${esc(title)}</p><table class="dt rtt"><thead><tr><th scope="col"><span class="sr-only">Wiederholungen</span></th><th scope="col">fällig</th><th scope="col">gewusst</th>${col ? `<th scope="col">${termBtn('erwartet', 'erwartet')}</th>` : ''}</tr></thead><tbody>${body}</tbody></table></div>`;
}
// Urteil (seit 24.135.0): mit der Wahrscheinlichkeit, dass die wahre Quote unter 90 % liegt (pLow, Beta-Verteilung mit
// Jeffreys-Prior), ab 95 % Sicherheit in eine Richtung. Seit 24.141.0 eine Zeile neben der Zahl statt eines Absatzes.
function retVerdict(ret, pLow){
  if (pLow >= 0.95) return `${ret < 0.8 ? 'deutlich ' : ''}unter dem Ziel von 90 %`;
  if (pLow <= 0.05 && ret > 0.95) return 'deutlich über dem Ziel von 90 %';
  if (pLow > 0.05 && (ret < 0.8 || ret > 0.95)) return 'Ziel 90 %, für ein Urteil noch zu wenige';
  return 'im Plan, Ziel 90 %';
}
function retHtml(lang, ret, n, ok, pLow){
  const W = retWeeks(lang), cur = W.find(w => w.mon === S.rtWeek && w.z.n), t = today();
  // Tabelle: die gewählte Woche, sonst die letzten 30 Tage; fehlen dort an einem Teil der Tage die neuen Felder, ab dem ersten Tag mit ihnen
  let tab;
  if (cur) tab = retTable(cur.z, retWeekName(cur.mon), true);
  else {
    const d30 = daysFrom(addDays(t, -29), 30), z = retSum(lang, d30), firstR = d30.find(d => dayLog(d, lang).revR != null);
    const zs = !z.full && firstR ? retSum(lang, d30.filter(d => d >= firstR)) : null;
    tab = zs && zs.full && zs.n >= RT_MIN ? retTable(zs, `Seit ${fmtDM(firstR)}`) : retTable(z, 'Letzte 30 Tage');
  }
  const showChart = W.filter(w => !w.pre && w.z.n >= RT_MIN).length >= 2, anyE = W.some(w => !w.pre && w.z.full && w.z.n >= RT_MIN);
  const key = showChart ? `<p class="legend keyrow mkey"><span><i class="mavgk"></i>Ziel 90 %</span>${anyE ? `<span><i class="rexpk"></i>${termBtn('erwartet', 'erwartet')}</span>` : ''}</p>` : '';
  const more = pLow <= 0.05 && ret > 0.95 ? '<p class="legend rtmore">Ein längeres Tagwerk würde dich nicht überfordern.</p>' : '';
  const k = restCount(lang), rest = k ? `<p class="legend">${k === 1 ? 'Ein Satz über deinem Stand ruht' : `${k} Sätze über deinem Stand ruhen`} gerade und ${k === 1 ? 'zählt' : 'zählen'} hier nicht mit.</p>` : '';
  return `<div class="chart rtcard"><p class="pcstat"><b>${pct(ret)}</b> ${retVerdict(ret, pLow)}</p><p class="rtsub">${ok} von ${n} fälligen Sätzen beim ersten Versuch gewusst.</p>${more}${showChart ? retChart(W, cur ? cur.mon : null) + key : ''}${tab}${rest}</div>`;
}
// Neue Sätze, die noch kommen (seit 24.160.0, statt der Minuten der letzten 14 Tage, die „Lernzeit“ im Überblick zeigt): alle
// ungesehenen Sätze, aus denen pickNew wählt, wie bei „Weitere neue Sätze lernen“. Reichweite nach deinem Tempo der letzten
// 28 Tage (neue Sätze je Kalendertag, auch Tage ohne Übung), erst ab 14 Tagen mit Daten; grob, damit es nicht genauer wirkt,
// als es ist: Tage, Wochen, sonst Monat und Jahr.
function newLeft(lang){
  const left = BANK[lang].filter(i => !stOf(i.id)).length, t = today(), first = lifeTotals().first;
  const span = first ? Math.min(28, dayDiff(t, first) + 1) : 0;
  let fresh = 0; for (let k = 0; k < span; k++) fresh += dayLog(addDays(t, -k), lang).fresh || 0;
  if (!left || span < 14 || !fresh) return { left, reach:'' };
  const days = Math.round(left / (fresh / span));
  const end = dateOf(addDays(t, days));
  return { left, days, reach:days < 21 ? `für etwa ${days} Tage` : days < 70 ? `für etwa ${Math.round(days / 7)} Wochen` : `bis etwa ${MONTHS_FULL[end.getMonth()]} ${end.getFullYear()}` };
}
// Zuwachs an gefestigten Sätzen seit dem Tagesstand vor 7 bis 10 Tagen (der nächste, den es gibt): { d, days } oder null
function matureGain(lang){
  const t = today();
  for (let k = 7; k <= 10; k++) { const x = DB.snap && DB.snap[addDays(t, -k)]; if (x && x[lang] && x[lang].m != null) return { d:matureCount(lang) - x[lang].m, days:k }; }
  return null;
}
function viewProgress(){
  const tab = S.ptab || 'all';
  const lang = tab === 'all' ? S.lang : tab, L = LANG[lang];
  const sd = streakData(), tot = lifeTotals();
  const cal = calendarSvg();
  const items = BANK[lang];
  const practiced = items.filter(i => stOf(i.id)).length;
  // Nächstes Ziel wie in Dein Weg und am Rundenende (wayEvents): über dem höchsten erreichten Stand
  const mature = matureCount(lang), hiM = matureHigh(lang), nm = wayEvents().next.find(n => n.k === 'mature' && n.l === lang), nextM = nm ? nm.v : nextMilestone(hiM), prevM = prevMilestone(hiM);
  const known = Math.round(knownEstimate(lang));
  const rev30 = sumLog(lang, 30, 'rev'), revOk30 = sumLog(lang, 30, 'revOk');
  const fc = forecast(lang);
  const collected = DB.own[lang].map(o => ({ id:o.id, de:o.de, target:o.target })).concat(DB.tat[lang].filter(o => !o.auto).map(o => ({ id:o.id, de:o.de, target:o.target })));
  const firstDate = tot.first ? dateOf(tot.first) : null;
  const ret = rev30 >= 10 ? revOk30 / rev30 : null;
  // „Deutlich darüber/darunter“ nur, wenn es mit 95 % Wahrscheinlichkeit stimmt: Beta(richtig + ½, falsch + ½) gegen die
  // geplanten 90 % (bis 24.72 schon ab 10 Wiederholungen; 10 von 10 sind mit dem Plan noch gut vereinbar)
  const pLow = ret != null ? ibeta(0.9, revOk30 + 0.5, rev30 - revOk30 + 0.5) : 0.5;
  const tabs = `<div class="ptabs" role="tablist">${[['all', 'Überblick'], ['sv', 'Schwedisch'], ['es', 'Spanisch']].map(([k, l]) => `<button type="button" role="tab" aria-selected="${tab === k}" data-a="ptab" data-t="${k}">${l}</button>`).join('')}</div>`;
  if (tab === 'all') {
    const tw = activeLangs().reduce((a, l) => a + tagwerkCount(l), 0);
    const summary = ['sv', 'es'].map(l => {
      const n = BANK[l].filter(i => stOf(i.id)).length; if (!n) return '';
      const r30 = sumLog(l, 30, 'rev'), ok30 = sumLog(l, 30, 'revOk');
      const lastDay = Object.keys(DB.log).filter(k => dayPracticed(k, l)).sort().pop();
      const ago = lastDay ? dayDiff(today(), lastDay) : null;
      // Zuwachs an gefestigten Sätzen (seit 24.160.0) statt „heute geübt“, das der Kalender darüber schon zeigt; ohne Tagesstand von
      // vor einer Woche (die ersten Tage, lange Pause) wie bisher, wann zuletzt geübt wurde
      const g = matureGain(l), gain = g ? `${g.d > 0 ? `<span class="up">+${g.d}</span>` : g.d < 0 ? `−${-g.d}` : '±0'} in ${g.days} Tagen` : '';
      const when = ago != null ? (ago === 0 ? 'heute geübt' : ago === 1 ? 'gestern geübt' : `vor ${ago} Tagen geübt`) : '';
      return `<button type="button" class="langsum" data-a="ptab" data-t="${l}"><span class="ls-h">${LANG[l].deName}</span><span class="ls-n">${matureCount(l)}</span><span class="ls-l">gefestigte Sätze</span><span class="ls-s">${[gain || when, r30 >= 10 ? `Behalten ${pct(ok30 / r30)}` : `${n} Sätze geübt`].filter(Boolean).join('<br>')}</span></button>`;
    }).filter(Boolean).join('');
    return `<div class="topline"><h1 class="vt">Fortschritt</h1>${gearBtn()}</div>${noticeHtml()}${tabs}
  <section class="today">
    <p class="num">${plural(sd.current, 'Tag', 'Tage')} in Folge</p>
    <p class="breakdown">Längste Serie: ${plural(sd.longest, 'Tag', 'Tage')}.</p>
    ${firstDate ? `<div class="kpis k4"><div><b>${tot.dayCount.toLocaleString('de-DE')}</b><span>${tot.dayCount === 1 ? 'Übungstag' : 'Übungstage'}</span></div><div><b>${tw.toLocaleString('de-DE')}</b><span>${tw === 1 ? 'Tagwerk' : 'Tagwerke'}</span></div><div><b>${tot.n.toLocaleString('de-DE')}</b><span>${tot.n === 1 ? 'Aufgabe' : 'Aufgaben'}</span></div><div><b>${bigTime(tot.secs)[0]}</b><span>${bigTime(tot.secs)[1]}</span></div></div>${activeLangs().length > 1 ? `<p class="kmeta"><span>Tagwerke:</span>${activeLangs().map(l => `<span class="kmi"><i class="sq rl-${l}-sq"></i>${LANG[l].deName} ${tagwerkCount(l).toLocaleString('de-DE')}</span>`).join('')}</p>` : ''}<p class="kmeta">seit ${firstDate.getDate()}. ${MONTHS[firstDate.getMonth()]} ${firstDate.getFullYear()}</p>` : ''}
  </section>
  <h2 class="grp">Übungstage</h2>
  <div class="chart">${cal.svg}
    <p class="legend calleg"><span><i class="sq ds"></i>Tagwerk Schwedisch</span><span><i class="sq de"></i>Tagwerk Spanisch</span><span><i class="sq db"></i>beide Sprachen</span><span><i class="sq pb"></i>nur etwas geübt</span><span><i class="sq c0 fr"></i>Pausetag, Serie hält</span></p>
    ${S.calDay ? dayCard(S.calDay) : `<p class="legend chint">${cal.first ? `${cal.active} von ${cal.total} Tagen geübt.` : 'Noch keine Übungstage.'}</p>`}</div>
  ${minutesHtml()}
  ${hoursHtml()}

  ${summary ? `<h2 class="grp">Sprachen</h2><div class="langsums${(summary.match(/class="langsum"/g) || []).length === 1 ? ' one' : ''}">${summary}</div>` : ''}
  ${wayHtml()}${yearsHtml()}`;
  }
  return `<div class="topline"><h1 class="vt">Fortschritt</h1>${gearBtn()}</div>${noticeHtml()}${tabs}
  <section class="today">
    <p class="eyebrow">${L.deName}</p>
    <p class="num">${mature} <button type="button" class="term" data-a="term" data-k="gefestigt">${mature === 1 ? 'gefestigter Satz' : 'gefestigte Sätze'}</button></p>
    <div class="mbar" aria-hidden="true"><span style="width:${Math.max(0, Math.round((mature - prevM) / Math.max(1, nextM - prevM) * 100))}%"></span></div>
    <p class="hint mt-8">Nächstes Ziel: ${nextM}${mature ? `, ${nm ? nm.rest : `noch ${nextM - mature}`}` : ''}.</p>
    ${practiced ? (() => { const v = vocabCount(lang), ag = snapAgoAt(lang, 30), ago = ag && ag.s, dv = ago && ago.w != null ? v.all - ago.w : null;
      return `<div class="kpis">
        <div><b>${known}</b><span>von ${practiced} <button type="button" class="term" data-a="term" data-k="abrufbar">abrufbar</button></span></div>
        <div><b>${v.all.toLocaleString('de-DE')}</b><span>Wörter${dv > 0 ? `, <span class="up">+${dv}</span> in ${ag.d} Tagen` : ''}</span></div>
        ${(() => { const nl = newLeft(lang); return `<div><b>${nl.left.toLocaleString('de-DE')}</b><span>neue Sätze übrig${nl.reach ? `, ${nl.reach}` : ''}</span></div>`; })()}
      </div>`; })() : ''}
  </section>
  ${progressChart(lang)}
  ${ret != null ? `<h2 class="grp">Behalten, letzte 30 Tage</h2>${retHtml(lang, ret, rev30, revOk30, pLow)}` : ''}
  <h2 class="grp">Wiederholungen und neue Sätze</h2>
  <p class="lead-s grp-lead">Sätze je Tag, links geübt, rechts geplant.</p>
  ${forecastHtml(fc, pastDays(lang, fc[0].ds))}
  ${topicListHtml(lang)}
  ${errorWaysHtml(lang)}
  ${writingTrendHtml(lang)}
  ${(() => { const gl = (DB.genus && DB.genus[lang]) || {}, traps = Object.keys(gl).filter(w => gl[w].last === 0);
    return traps.length ? `<p class="legend below">Genus-Fallen: ${esc(traps.slice(0, 6).map(w => { const it = GENUS[lang].find(x => x[0] === w), g = gl[w].g || (it && it[1]); return g ? `${g} ${w}` : w; }).join(', '))}. <button type="button" class="link inl" data-a="form" data-g="genus_${lang}">Genus üben</button></p>` : ''; })()}
  ${collected.length ? `<h2 class="grp">Gesammelte Sätze (${collected.length})</h2><div class="rows">${collected.slice().reverse().slice(0, S.colAll ? 9999 : 5).map(o => `<div class="row static"><span class="txt"><span class="rt" lang="${lang}">${esc(o.target)}</span><span class="rd">${esc(o.de)}</span></span><button type="button" class="link${S.armed === 'del:' + o.id ? ' armed' : ''}" data-a="coldel" data-id="${o.id}">${S.armed === 'del:' + o.id ? 'Wirklich entfernen?' : 'Entfernen'}</button>${S.armed === 'del:' + o.id ? '<span class="armnote">Der Lernstand geht verloren.</span>' : ''}</div>`).join('')}</div>${collected.length > 5 ? `<div class="btnrow"><button type="button" class="ghost" data-a="colall">${S.colAll ? 'Weniger anzeigen' : `Alle ${collected.length} anzeigen`}</button></div>` : ''}` : ''}

`;
}

function popupHtml(){
  const P = S.pop; if (!P) return '';
  if (P.type === 'topic') return topicSheetHtml(P);
  if (P.type === 'term') return termSheetHtml(P);
  if (P.type === 'post') return postSheetHtml(P);
  const e = P.entry;
  let body;
  const exs = examplesFor(P.lang, P.w);
  // Erst, was das Wort hier heißt (Wendung, Bedeutung an dieser Stelle), dann der Eintrag für alle Stellen (seit 24.136.0)
  const ctx = `${P.phrase ? `<p class="pophere"><span class="pophk">Wendung</span> <b lang="${P.lang}">${esc(P.phrase.text)}</b> = ${esc(P.phrase.de)}</p>` : ''}${P.here ? `<p class="pophere"><span class="pophk">Hier</span> ${esc(P.here)}</p>` : ''}`;
  const entryHtml = e ? `${e.l ? `<p class="popl">Grundform: <b lang="${P.lang}">${esc(e.l)}</b></p>` : ''}<p class="popde">${termify(e.de)}</p>${exs.length ? `<p class="pop-sub">In deinen Sätzen</p><ul class="exl">${exs.map(x => `<li><span lang="${P.lang}" class="exs">${esc(x.target)}</span><span class="exg">${esc(x.de)}</span></li>`).join('')}</ul>` : ''}` : '';
  if (e) body = ctx ? `${ctx}<p class="pop-sub">Im Wörterbuch</p>${entryHtml}` : entryHtml;
  else if (ctx) body = `${ctx}<button type="button" class="go" data-a="popweb">Online nachsehen</button>`;
  else if (P.status === 'loading') body = '<p class="popl"><span class="dots">Suche bei Wiktionary</span></p>';
  else if (P.status === 'web') body = P.web.length ? `<ul class="popweb">${P.web.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="src">Aus dem englischen Wiktionary</p>` : '<p class="popl">Auch bei Wiktionary nichts gefunden.</p>';
  else if (P.status === 'error') body = `<p class="popl">${esc(P.err)}</p>`;
  else body = `<p class="popl">Nicht im eingebauten Wörterbuch.</p><button type="button" class="go" data-a="popweb">Online nachsehen</button>`;
  return `<div class="popov" data-a="popclose"></div><div class="pop" role="dialog" aria-label="Wörterbuch">
    <div class="pophead"><span class="popw" lang="${P.lang}">${esc(P.w)}</span>${speakBtn(P.w, P.lang)}</div>
    ${body}
    ${P.si != null && S.view === 'text' ? `<button type="button" class="ghost icon popsay" data-a="tsay" data-i="${P.si}">${ICON} Ganzen Satz anhören</button>` : ''}
    <div class="popfoot"><button type="button" class="ghost" data-a="popclose">Schließen</button><span class="poplinks"><button type="button" class="link" data-a="popext">Bei ${P.lang === 'es' ? 'LEO' : 'dict.cc'}</button></span></div>
  </div>`;
}
// Neu gezeichnet, ohne dass das Blatt wieder hereingleitet: Ein Reiterwechsel tauscht nur den Inhalt (bis 24.139 sprang das ganze
// Blatt bei jedem Tipp auf „Regel“ oder „Deine Zahlen“ von unten herein). Diagramme darin lassen sich antippen.
// Ein anderes Blatt (Begriff, Wort) gleitet weiter herein.
let popKey = '';
function renderPopup(){
  const el = document.getElementById('pop'), key = S.pop ? `${S.pop.type}|${S.pop.trap || S.pop.k || S.pop.w || ''}` : '', same = !!(el && el.querySelector('.pop')) && key === popKey;
  if (el) { el.innerHTML = popupHtml(); if (same) el.querySelectorAll('.pop, .popov').forEach(x => x.classList.add('stay')); }
  popKey = key;
  document.body.classList.toggle('has-pop', !!S.pop); armBack(); armVerlauf();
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
  ${(z => `<p class="setl-n">Bis zu ${z.newPer} neue Sätze, bis zu ${z.maxRev} Wiederholungen und bis zu ${z.gen} Grammatik-Aufgaben. Was falsch war, kommt in der Runde noch einmal.</p>`)(size())}
  <h2 class="grp">Sprache beim Start</h2>
  <div class="seg2" role="radiogroup">${[['auto', 'Nach Bedarf'], ['last', 'Zuletzt gewählte']].map(([k, l]) => `<button type="button" role="radio" aria-checked="${(DB.settings.langMode || 'auto') === k}" data-a="langmode" data-v="${k}">${l}</button>`).join('')}</div>
  ${(DB.settings.langMode || 'auto') === 'auto' ? '<p class="setl-n">Die Sprache, in der mehr fällig ist.</p>' : ''}
  <h2 class="grp">Mein Niveau</h2>
  ${['sv', 'es'].map(l => `<p class="setl-l">${LANG[l].deName}</p><div class="seg3" role="radiogroup" aria-label="Niveau ${LANG[l].deName}">${NIVS.map(k => `<button type="button" role="radio" aria-checked="${niveau(l) === k}" data-a="niveau" data-l="${l}" data-v="${k}">${NIV_NAME[k]}</button>`).join('')}</div>`).join('')}
  <p class="setl-n">Neue Themen beginnen bei „Grundlagen“ auf A2, bei „Mittel“ auf B1, bei „Fortgeschritten“ auf B2; dort stehen auch die Aufgaben in der Sprache selbst. Je Thema werden neue Sätze danach leichter oder schwerer, je nachdem, wie sie dir beim ersten Mal gelingen. Ein Wechsel lässt jedes Thema auf seiner Stufe.${['sv', 'es'].some(l => niveau(l) === 'fort') && !DB.settings.refill ? ' Bei „Fortgeschritten“ reichen die eingebauten Sätze etwa zwei Wochen, danach hilft „Neue Sätze automatisch von Tatoeba holen“.' : ''}</p>
  <h2 class="grp">Vorlesen</h2>
  <div class="rows">
    <button type="button" class="row toggle" role="switch" aria-checked="${!!DB.settings.autoplay}" data-a="autoplay"><span class="txt"><span class="rt">Lösung nach dem Prüfen vorlesen</span></span><span class="sw" aria-hidden="true"></span></button>
  </div>
  ${navigator.vibrate ? `<h2 class="grp">Vibration</h2>
  <div class="rows">
    <button type="button" class="row toggle" role="switch" aria-checked="${DB.settings.haptics !== false}" data-a="haptics"><span class="txt"><span class="rt">Kurz vibrieren nach dem Prüfen</span></span><span class="sw" aria-hidden="true"></span></button>
  </div>` : ''}
  <h2 class="grp">Nachschub</h2>
  <div class="rows">
    <button type="button" class="row toggle" role="switch" aria-checked="${!!DB.settings.refill}" data-a="refill"><span class="txt"><span class="rt">Neue Sätze automatisch von Tatoeba holen</span>${autoN ? `<span class="rd">Bisher ${autoN} Sätze für ${L.deName}.</span>` : ''}</span><span class="sw" aria-hidden="true"></span></button>
  </div>
  <h2 class="grp">Daten</h2>
  <div class="rows">
    ${storeRow()}
    <button type="button" class="row" data-a="export"><span class="txt"><span class="rt">Backup exportieren</span><span class="rd">Dein Fortschritt liegt nur auf diesem Gerät. ${DB.lastBackup ? `Letztes Backup am ${dateOf(DB.lastBackup).getDate()}. ${MONTHS_FULL[dateOf(DB.lastBackup).getMonth()]} ${dateOf(DB.lastBackup).getFullYear()}.` : 'Noch kein Backup gemacht.'}</span></span></button>
    ${canShareBackup() ? '<button type="button" class="row" data-a="shareBackup"><span class="txt"><span class="rt">Backup teilen</span></span></button>' : ''}
    <label class="row"><span class="txt"><span class="rt">Backup einspielen</span><span class="rd">Ersetzt den aktuellen Stand. Danach lässt es sich rückgängig machen.</span></span><input type="file" id="importFile" hidden></label>
    ${['sv', 'es'].map(l => `<button type="button" class="row danger${S.armed === 'reset:' + l ? ' armed' : ''}" data-a="reset" data-l="${l}"><span class="txt"><span class="rt">${S.armed === 'reset:' + l ? 'Wirklich zurücksetzen?' : `${LANG[l].deName} zurücksetzen`}</span><span class="rd">${S.armed === 'reset:' + l ? 'Löscht Fortschritt, Statistik und gesammelte Sätze dieser Sprache. Nicht rückgängig zu machen.' : 'Löscht Fortschritt und gesammelte Sätze dieser Sprache'}</span></span></button>`).join('')}
  </div>
  <h2 class="grp">Über Tagwerk</h2>
  <p class="src mt0">Version ${esc(APP_VERSION)}</p>`;
}
function render(){
  if (S.view !== 'radio' && S.radio) stopRadio();
  if (S.view !== 'text' && S.text && S.text.playing) stopReading();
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
        if (how === 'item') playItem(itemById(ex.id), 0.9, true); else speak(ex.data.say, run.lang, 0.9);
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
  if (S.view === 'runDone' && S.run) S.run.stamped = true;
  if (S.view === 'home' && S.justDone) S.justDone = null;
  if (S.focus) { S.focus = false; const el = $('#answer'); if (el && !el.readOnly) { try { el.focus({ preventScroll:true }); } catch (e) {} caretToEnd(el); } }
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
function scrollFb(){ const f = $('#fb'); if (f && f.innerHTML) { try { f.scrollIntoView({ block:'nearest', behavior:'smooth' }); } catch (e) {} } }
