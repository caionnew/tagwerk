/* ---------- Nachschlagen: Themenblatt, Listen, Beispiele im Wörterbuch ---------- */
// Ein typischer Fehler zum Thema, aus denselben Bausteinen wie „Fehler finden“, seit 26.12.6 mit seiner Erklärung: Ohne sie stand
// „Lena och ~~sin~~ bror“ neben der Regel „sin, wenn der Besitzer das Subjekt ist“ und schien ihr zu widersprechen
function typicalError(lang, trap){
  const c = bankSpots(lang).filter(f => f.trap === trap);
  if (c.length) return pick(c)();
  const gen = SPOT_CATS[lang][trap];
  if (!gen) return null;
  for (let k = 0; k < 40; k++) { const d = gen(); if (d.trap === trap) return d; }
  return null;
}
// Drei kurze Beispiele aus der Satzbank, möglichst mit verschiedener Lösung (Grundform des letzten Lückenworts):
// bei „werden“ also ponerse, hacerse, quedarse statt dreimal quedarse, bei por/para beide. Ohne Lücke (Wortstellung) zählt nur die Kürze.
function topicExamples(lang, trap){
  const items = BANK[lang].filter(i => i.trap === trap);
  const seen = items.filter(i => stOf(i.id)), pool = (seen.length >= 3 ? seen : items).slice().sort((a, b) => a.target.length - b.target.length);
  // Schlüssel für „verschiedene Lösung“: Bei einer Auswahl zwischen festen Möglichkeiten (Hinweis „(por/para)“, „(ser/estar)“)
  // entscheidet das erste Wort der Lücke, sonst die Grundform des letzten Worts, das das Wörterbuch kennt (se ha quedado → quedar).
  // Reflexive Grundformen zählen wie die einfachen (quedarse = quedar).
  const lem = w => { const e = lookupWord(lang, w); return e && e.l ? e.l.toLowerCase().replace(/([aei]r)se$/, '$1') : ''; };
  const key = i => {
    const forms = [i.gap].concat(i.gapAlts || []).filter(Boolean).map(g => String(g).toLowerCase().split(' '));
    if (!forms.length) return i.id;
    if (/^\(\S+\/\S+\)$/.test(i.hint || '')) return lem(forms[0][0]) || forms[0][0];
    for (const ws of forms) for (const w of ws.slice().reverse()) { const l = lem(w); if (l) return l; }
    return forms[0][0];
  };
  // Zuerst unter den kürzesten zehn, fehlt dort eine andere Lösung, unter den nächsten zwanzig; erst dann dürfen sich Lösungen wiederholen
  const cand = shuffle(pool.slice(0, 10)).concat(shuffle(pool.slice(10, 30))), out = [], keys = new Set();
  cand.forEach(i => { if (out.length < 3 && !keys.has(key(i))) { out.push(i); keys.add(key(i)); } });
  cand.slice(0, 10).forEach(i => { if (out.length < 3 && !out.includes(i)) out.push(i); });
  return out.map(i => ({ target:i.target, de:i.de }));
}
function openTopic(lang, trap, tab){
  const tr = trapMeta(lang, trap); if (!tr) return;
  let examples;
  if (tr.kind === 'gen' && tr.gen) examples = Array.from({ length:3 }, () => { const d = GENS[tr.gen].make(); return { target:d.full || d.answers[0], de:d.deLine || d.clock || d.dig || (d.num != null ? String(d.num) : '') || (d.gap ? '' : d.prompt) || '' }; });
  else examples = topicExamples(lang, trap);
  S.pop = { type:'topic', lang, trap, examples, err:typicalError(lang, trap), tab:tab || 'rule', enter:tab === 'num' };
  renderPopup();
}
// Am Zeitstrahl (seit 24.167.0): dieselben Bilder wie in der Übung, mit der Lösung im Bild und der Bedeutung darunter
function strahlSheetHtml(lang, trap){
  const list = (STRAHL_SHEET[lang] || {})[trap];
  if (!list) return '';
  return `<p class="pop-sub">Am Zeitstrahl</p><ul class="tlsheet">${list.map(([tl, de]) => `<li>${strahlSvg(tl, de, lang, { done:true, mini:true })}<span class="tl-de">${esc(de)}</span></li>`).join('')}</ul>`;
}
// Regeltexte (seit 24.174.0): ‹…› markiert Wörter der Zielsprache. Sie stehen in der Schrift der Beispiele, so trennt das Auge
// Erklärung und Sprache, ohne Anführungszeichen. Gilt für short, rule und die mittlere Spalte von table.
const TL_MARK = /‹([^‹›]+)›/g;
// Endungen (‹-or›, -ción) brechen nicht nach dem Bindestrich um: geschützter Bindestrich am Wortanfang
const endHyph = s => String(s).replace(/(^|[\s(])-(?=\p{L})/gu, '$1\u2011');
function ruleHtml(text, lang){ return termify(text).replace(TL_MARK, (m, x) => `<span class="tlw" lang="${lang}">${endHyph(x)}</span>`); }
function rulePlain(text){ return String(text || '').replace(TL_MARK, '$1'); }
// rule: Punkte, jeder ein Satz oder [Satz, Beispiel, Übersetzung]; das Beispiel steht in einer eigenen Zeile, die Übersetzung
// dahinter in Anführungszeichen. Ein einzelner Punkt ohne Aufzählungszeichen.
const rulePoints = tr => [].concat(tr.rule || []).filter(Boolean);
// Nach Satzbau oder Übersicht stehen die Punkte unter „Gut zu wissen“, sonst direkt unter dem Kernsatz.
function rulePointsHtml(tr, lang){
  const pts = rulePoints(tr);
  if (!pts.length) return '';
  const one = p => { const [t, ex, de] = Array.isArray(p) ? p : [p]; return `${ruleHtml(t, lang)}${ex ? `<span class="rpx"><span lang="${lang}">${esc(ex)}</span>${de ? ` <span class="rpg">„${esc(de)}“</span>` : ''}</span>` : ''}`; };
  const head = tr.table || tr.schema ? '<p class="pop-sub">Gut zu wissen</p>' : '';
  return head + (pts.length === 1 ? `<p class="pop-t">${one(pts[0])}</p>` : `<ul class="rpts${head ? ' m0' : ''}">${pts.map(p => `<li>${one(p)}</li>`).join('')}</ul>`);
}
// Satzbau (seit 24.174.0) für Themen der Wortstellung: Spalten sind die Stellen im Satz, Zeilen Beispielsätze. Die Spalte, um die
// es im Thema geht (hi), ist farbig; eine leere Stelle zeigt einen Strich. Eine echte Tabelle: Spalten richten sich nach dem längsten Wort.
function schemaHtml(sc, lang){
  if (!sc) return '';
  const hi = i => (i === sc.hi ? ' class="sc-hi"' : '');
  const cell = (x, i) => `<td${i === sc.hi ? ` class="sc-hi${x ? '' : ' sc-0'}"` : x ? '' : ' class="sc-0"'}>${x ? esc(x) : '–'}</td>`;
  return `<div class="schema"><table aria-label="Satzbau"><thead><tr>${sc.cols.map((c, i) => `<th scope="col"${hi(i)}>${esc(c)}</th>`).join('')}</tr></thead>`
    + `<tbody lang="${lang}">${sc.rows.map(r => `<tr>${r.map(cell).join('')}</tr>`).join('')}</tbody></table></div>`;
}
// Themenblatt mit zwei Reitern (seit 24.75): „Regel“ (Erklärung, Beispiele, typischer Fehler) und „Deine Zahlen“. Aus der
// Themenliste in Fortschritt öffnet es auf „Deine Zahlen“, sonst auf „Regel“.
// Reihenfolge (seit 24.174.0): Kernsatz, Satzbau, Übersicht, Punkte, Zeitstrahl, Beispiele, typischer Fehler
function topicSheetHtml(P){
  const tr = trapMeta(P.lang, P.trap), lang = P.lang, num = P.tab === 'num', err = P.err;
  const seg = `<div class="minseg dseg" role="radiogroup">${[['rule', 'Regel'], ['num', 'Deine Zahlen']].map(([k, l]) => `<button type="button" role="radio" aria-checked="${(P.tab || 'rule') === k}" data-a="toptab" data-t="${k}">${l}</button>`).join('')}</div>`;
  const rule = `<p class="popde"><b>${ruleHtml(tr.short, lang)}</b></p>
    ${schemaHtml(tr.schema, lang)}
    ${tr.table ? `<div class="ttab">${tr.table.map(([v, when, ex]) => `<div class="tt-r"><span class="tt-v" lang="${lang}">${esc(endHyph(v))}</span><span class="tt-d">${ruleHtml(when, lang)}<span class="tt-x" lang="${lang}">${esc(ex)}</span></span></div>`).join('')}</div>` : ''}
    ${rulePointsHtml(tr, lang)}
    ${strahlSheetHtml(lang, P.trap)}
    ${P.examples.length ? `<p class="pop-sub">Beispiele</p><ul class="exl">${P.examples.map(x => `<li><span class="wordrow" lang="${lang}">${linkWords(x.target, lang)}</span>${x.de ? `<span class="exg">${esc(x.de)}</span>` : ''}</li>`).join('')}</ul>` : ''}
    ${err ? `<p class="pop-sub">Typischer Fehler</p><p class="errx" lang="${lang}">${err.words.map((w, i) => err.wrong.includes(i) ? `<span class="w-bad">${esc(w)}</span>` : esc(w)).join(' ')}</p><p class="okx" lang="${lang}">${esc(err.full)}</p>${err.note ? `<p class="pop-t errwhy">${noteHtml(lang, err.note, `${err.full} ${err.words.join(' ')}`)}</p>` : ''}` : ''}`;
  // Einblenden nur beim ersten Zeichnen nach dem Öffnen des Reiters, nicht bei jedem weiteren (Nachschlagen, Begriff)
  const body = num ? topicNumbersHtml(lang, P.trap, P.enter) : rule; P.enter = false;
  return `<div class="popov" data-a="popclose"></div><div class="pop tall" role="dialog" aria-label="${esc(tr.label)}">
    <p class="find-k">${P.trap === focusTrap(lang) ? 'Thema · Schwerpunkt der Woche' : 'Thema'}</p><p class="pop-h">${esc(keepHyph(tr.label))}</p>${seg}
    ${body}
    <div class="popfoot"><button type="button" class="ghost" data-a="popclose">Schließen</button>${S.view === 'run' ? '' : `<button type="button" class="primary" data-a="trapgo" data-l="${lang}" data-t="${P.trap}">10 Aufgaben üben</button>`}</div>
  </div>`;
}
// „Deine Zahlen“ (neu gegliedert in 24.140.0): oben die Schätzung mit Streifen, darunter ihre Zahlen als kleine Tabelle (Bereich,
// Schnitt, Wahrscheinlichkeit darüber, letzte 30 Tage, seit Beginn); die Veränderung als zwei Zeiträume untereinander (die Quelle
// des Pfeils in der Themenliste); der Verlauf über die ganze Zeit zum Antippen, mit den Aufgaben je Abschnitt; der Stand der Sätze
// als Balken; Etappen; Sätze, die du bei Wiederholungen nicht wusstest. Bis 24.139 standen Bereich und Wahrscheinlichkeit in einem
// Satz, die 30 Tage in einem zweiten in anderer Farbe, der Verlauf zeigte fest zwölf Wochen und rohe Wochenquoten als Punkte
// (1 von 3 falsch stand als 33 % weit über allem). enter: beim Öffnen des Reiters einmal einblenden (Verlauf, Stand).
const kvRow = (k, v) => `<div class="dkv"><span class="dk">${k}</span><span class="dv">${v}</span></div>`;
const ofWrong = (k, n) => `<b>${k}</b> von ${n} falsch`;
// „Seit“ mit Tag, nach 120 Tagen mit Monat (dort liegen nur noch Wochensummen); fremdes Jahr dazu
const sinceText = ds => { const x = dateOf(ds); return dayDiff(today(), ds) > 120 ? `${MONTHS_FULL[x.getMonth()]} ${x.getFullYear()}` : fmtDM(ds); };
function topicNumbersHtml(lang, trap, enter){
  const M = topicModel(lang), x = M.topics.find(t => t.id === trap), clear = clearSet(lang).has(trap), est = !!(M.fitted && x && x.n >= MODEL.MIN_N);
  const T = topicTotals(lang, trap);
  let h = '';
  if (est) {
    const max = modelScale([x], M.mu);
    h += `<p class="dbig">${pctPill(x.mean, clear)}<span>geschätzt falsch${clear ? ', klar über Schnitt' : ''}</span></p>${modelStripHtml(x, M.mu, max)}${modelAxisHtml(max)}`;
  } else h += '<p class="dtxt">Noch zu wenige Aufgaben für eine Schätzung.</p>';
  const kv = [];
  if (est) kv.push(kvRow('95-%-Bereich', `${Math.round(x.lo * 100)}–${pct(x.hi)}`), kvRow(`Dein ${termBtn('schaetzung', 'Schnitt')}`, pct(M.mu)), kvRow('Wahrscheinlichkeit darüber', probPct(x.pAbove)));
  if (x && x.n30) kv.push(kvRow('Letzte 30 Tage', ofWrong(x.k30, x.n30)));
  // Seit Beginn nur, wenn es mehr ist als die letzten 30 Tage
  if (T.n && T.n > (x ? x.n30 : 0)) kv.push(kvRow(`Seit ${sinceText(T.first)}`, ofWrong(T.k, T.n)));
  if (kv.length) h += `<div class="dkvs">${kv.join('')}</div>`;
  // Verbformen: die Muster mit ihren letzten Antworten, zum Antippen (nicht in einer Runde)
  const vg = (trapMeta(lang, trap) || {}).gen;
  if (vg && GENS[vg] && GENS[vg].vf && S.view !== 'run') h += verbMapHtml(lang, vg);
  // Veränderung: dieselben Zahlen wie der Pfeil, montags neu, erst ab acht Wochen Protokoll. Keine Ankündigung, ab wann.
  const C = topicChange(lang), c = C.topics[trap];
  if (C.ready) {
    const per = (from, to, v) => kvRow(`${fmtDM(from)} bis ${fmtDM(to)}`, v && v.n ? `${ofWrong(v.k, v.n)} · ${pct(v.k / v.n)}` : 'keine Aufgaben');
    const verdict = !c || c.p == null ? 'Zu wenige Aufgaben für einen Vergleich.'
      : c.lvl ? `<b class="dchg"><span class="nobr">${arrowSvg(c.better, c.lvl)}${changeWord(c).replace(' ', '</span> ')}</b>.`
      : Math.round(Math.max(c.p, 1 - c.p) * 100) === 50 ? 'Besser und schlechter gleich wahrscheinlich, kein Pfeil.' : `${capFirst(changeWord(c))}, zu unsicher für einen Pfeil.`;
    h += `<p class="pop-sub">Veränderung</p><div class="dkvs">${per(C.bFrom, addDays(C.aFrom, -1), c && c.B)}${per(C.aFrom, addDays(C.mon, -1), c && c.A)}</div><p class="dverd">${verdict}</p>`;
  }
  h += topicTrendHtml(lang, trap, enter);
  // Stand der Sätze (Satz-Themen) als Balken wie im Verlauf „Sätze“: verankert, gefestigt, im Aufbau, noch nicht geübt
  const items = BANK[lang].filter(i => i.trap === trap);
  if (items.length) {
    const sts = items.map(i => stOf(i.id)).filter(Boolean), seen = sts.length, anc = sts.filter(st => (st.ivl || 0) >= ANCHORED).length;
    const mat = sts.filter(st => (st.ivl || 0) >= MATURE).length, ago = snapAgo(lang, 30), d = ago && ago.t ? mat - (ago.t[trap] || 0) : 0;
    const parts = [['a', anc, termBtn('verankert', 'verankert')], ['m', mat - anc, termBtn('gefestigt', 'gefestigt')], ['y', seen - mat, 'im Aufbau'], ['o', items.length - seen, 'noch nicht geübt']].filter(q => q[1] || q[0] === 'm');
    const w = v => `${(v / items.length * 100).toFixed(1)}%`;
    const bar = `<div class="sbar${enter ? ' enter' : ''}" role="img" aria-label="${esc(parts.map(q => `${q[1]} ${q[2].replace(/<[^>]+>/g, '')}`).join(', '))} von ${items.length} Sätzen"><span class="sfill">${parts.filter(q => q[0] !== 'o' && q[1]).map(q => `<i class="s-${q[0]}" style="width:${w(q[1])}"></i>`).join('')}</span></div>`;
    const key = `<p class="legend skey">${parts.map(q => `<span class="nobr"><i class="sq k-${q[0]}"></i><b>${q[1]}</b> ${q[2]}</span>`).join(' ')}</p>`;
    // Stufe neuer Sätze nach der Leiter des Themas (seit 24.133.0), solange es neue gibt
    const sx = stairFor(lang)[trap], fresh = items.some(i => !stOf(i.id) && !i.own && !i.tat);
    // Für neue Sätze erledigt (seit 26.12.2, topicsDone): statt der Stufe; auf der obersten Sprosse, solange es noch nicht so weit
    // ist, die Messungen dort und was fehlt
    const hx = String((((DB.stair || {})[lang] || {})[trap] || {}).h || ''), ones = hx.split('1').length - 1, isDone = topicsDone(lang).has(trap);
    // Oben genug richtig, aber bei den Wiederholungen klar über dem Schnitt (clearSet): sagen, warum es nicht erledigt ist
    const meets = hx.length >= DONE_N && doneShare(hx) >= DONE_P, why = meets ? ', aber bei den Wiederholungen liegt das Thema klar über deinem Fehlerschnitt' : `, erledigt ab ${DONE_N} Versuchen mit mindestens ${pct(DONE_P)}`;
    const next = isDone ? `Für neue Sätze erledigt: Auf der obersten Stufe waren ${ones} der letzten ${hx.length} ersten Versuche richtig. Neue kommen erst wieder, wenn andere Themen keine mehr haben.`
      : sx && fresh ? `Neue Sätze kommen auf ${LVL_LABEL[sx.lvl]}${sx.r === RUNG_TOP ? `, frei übersetzt schon nach einer Lücke${hx ? `; erste Versuche dort: ${ones} von ${hx.length} richtig${why}` : ''}` : ''}.` : '';
    // Ruhende Sätze (seit 24.135.0, syncRest): wie viele und ab welcher Stufe sie wiederkommen
    const rest = items.filter(i => stOf(i.id) && stOf(i.id).rest), rl = [...new Set(rest.map(itemLvl))].sort();
    const restTxt = !rest.length ? '' : `${rest.length === 1 ? 'Ein Satz' : `${rest.length} Sätze`} auf ${rl.map(v => LVL_LABEL[v]).join(' und ')} ${rest.length === 1 ? 'ruht' : 'ruhen'}, bis neue wieder auf ${rl.length > 1 ? 'ihrer Stufe' : rl[0] < 3 ? `${LVL_LABEL[rl[0]]} oder höher` : LVL_LABEL[rl[0]]} kommen.`;
    const txt = [d ? `${signed(d)} gefestigt in 30 Tagen.` : '', next, restTxt].filter(Boolean).join(' ');
    h += `<p class="pop-sub">Stand, ${items.length} Sätze</p>${bar}${key}${txt ? `<p class="dtxt">${txt}</p>` : ''}`;
  }
  // Etappen des Themas (part_stats.js), erst wenn es eine gibt. Wie oft geprüft wird, ist ein Verfahren und steht nicht hier.
  const et = (Array.isArray(DB.etap) ? DB.etap : []).filter(e => e.l === lang && e.k === trap);
  if (et.length) h += `<p class="pop-sub">Etappen</p><ul class="dlist">${et.map(e => `<li><span class="dl-d">${fmtDM(e.d)}</span>${e.s === 2 ? 'Thema sitzt' : 'Fehler halbiert'}${e.b && e.c ? `: ${pct(e.b[1] / e.b[0], true)} → ${pct(e.c[1] / e.c[0], true)}` : ''}</li>`).join('')}</ul>`;
  // Sätze des Themas, die du bei Wiederholungen nicht wusstest (lapses), die häufigsten zuerst; die Zahl rechts wie in
  // „Wie du Fehler machst“, Reiter „Sätze“
  const miss = items.filter(i => (stOf(i.id) || {}).lapses >= 1).sort((p, q) => stOf(q.id).lapses - stOf(p.id).lapses || String(stOf(q.id).last || '').localeCompare(String(stOf(p.id).last || ''))).slice(0, 3);
  if (miss.length) h += `<p class="pop-sub">Bei Wiederholungen nicht gewusst</p><ul class="exl">${miss.map(i => `<li class="exn"><span class="wordrow" lang="${lang}">${linkWords(i.target, lang)}</span><span class="exc" aria-label="${stOf(i.id).lapses}-mal nicht gewusst">${stOf(i.id).lapses}×</span><span class="exg">${esc(i.de)}</span></li>`).join('')}</ul>`;
  return h;
}
// Abschnitt einer Stützstelle als Text: ein Tag wie im Verlauf („Heute“, „11. Dez“), sonst von–bis („7.–13. Dez“, „28. Nov–4. Dez“,
// der letzte „7. Dez bis heute“); fremdes Jahr am Ende
function spanLabel(p, step){
  if (step === 1) return pcDate(p.ds);
  const a = dateOf(p.from), b = dateOf(p.ds), yr = p.ds.slice(0, 4) !== today().slice(0, 4) ? ` ${p.ds.slice(0, 4)}` : '';
  if (p.ds === today()) return `${a.getDate()}. ${MONTHS[a.getMonth()]} bis heute`;
  return a.getMonth() === b.getMonth() ? `${a.getDate()}.–${b.getDate()}. ${MONTHS[b.getMonth()]}${yr}` : `${a.getDate()}. ${MONTHS[a.getMonth()]}–${b.getDate()}. ${MONTHS[b.getMonth()]}${yr}`;
}
// Verlauf eines Themas (seit 24.140.0 wie die Diagramme im Sprach-Tab, vorher eigenes Bild über zwölf Wochen): Schätzung als rote Linie
// mit 50-%-Bereich, dein Schnitt gestrichelt, darunter die Aufgaben je Abschnitt als Säulen (grau, Fehler rot von unten), ohne eigene
// Achse: Antippen und Ziehen zeigt die Zahlen. Ab drei Stellen mit Schätzung. Rohe Quoten je Abschnitt stehen nicht als Punkte da:
// Bei 1 bis 3 Aufgaben sind sie fast nur Zufall, als Anzahl unter der Linie lesen sie sich richtig.
const TV = { H:26, GAP:10 };
function topicTrendHtml(lang, trap, enter){
  const R = topicTrend(lang, trap); if (!R) return '';
  const pts = R.pts, n = pts.length, lastI = n - 1;
  if (pts.filter(p => p.mean != null).length < 3) return '';
  const X = i => PC.L + (n === 1 ? 0 : i / (n - 1)) * (PC.W - PC.L - PC.R), base = PC.H - PC.B, rb = base - TV.H - TV.GAP;
  const max = Math.max(0.05, ...pts.map(p => Math.max(p.hi50 || 0, p.mu || 0)));
  const st = [0.05, 0.1, 0.2, 0.25].find(v => Math.ceil(max * 1.1 / v) <= 4) || 0.25, top = Math.ceil(max * 1.1 / st) * st, Y = v => PC.T + (1 - v / top) * (rb - PC.T);
  let grid = '';
  for (let v = 0; v <= top + 1e-9; v += st) grid += `<line x1="${PC.L}" x2="${PC.W - PC.R}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" class="gl"/><text x="${PC.L - 6}" y="${(Y(v) + 3).toFixed(1)}" class="yl">${Math.round(v * 100)} %</text>`;
  grid += `<line x1="${PC.L}" x2="${PC.W - PC.R}" y1="${base}" y2="${base}" class="gl"/>`;
  // Säulen: höchstens 10 Einheiten breit, bei vielen Stellen schmaler
  const nMax = Math.max(1, ...pts.map(p => p.n)), bw = Math.min(10, (PC.W - PC.L - PC.R) / Math.max(1, n - 1) * 0.6), hv = v => v / nMax * TV.H;
  let inner = pts.map((p, i) => (p.n ? `<rect x="${(X(i) - bw / 2).toFixed(1)}" y="${(base - hv(p.n)).toFixed(1)}" width="${bw.toFixed(1)}" height="${hv(p.n).toFixed(1)}" rx="1.5" class="vb"/>${p.k ? `<rect x="${(X(i) - bw / 2).toFixed(1)}" y="${(base - hv(p.k)).toFixed(1)}" width="${bw.toFixed(1)}" height="${hv(p.k).toFixed(1)}" rx="1.5" class="vk"/>` : ''}` : '')).join('');
  runsOf(pts, p => p.mu != null).forEach(idx => { if (idx.length > 1) inner += `<path d="${linePath(idx, idx.map(i => pts[i].mu), X, Y)}" class="pcl l-mu"/>`; });
  runsOf(pts, p => p.mean != null).forEach(idx => {
    const lv = stackLevels(pts, idx, [p => p.lo50, p => p.hi50 - p.lo50]);
    inner += `<path d="${bandPath(idx, lv[1], lv[2], X, Y)}" class="pca a-bad"/><path d="${linePath(idx, idx.map(i => pts[i].mean), X, Y)}" class="pcl l-bad"/>`;
  });
  const cells = [{ v:pts.map(p => (p.mean == null ? null : pct(p.mean))), key:'lk l-bad', label:'Schätzung' },
    { v:pts.map(p => (p.lo50 == null ? null : `${Math.round(p.lo50 * 100)}–${pct(p.hi50)}`)), key:'sq k-bad', label:'50-%-Bereich' },
    { v:pts.map(p => (p.mu == null ? null : pct(p.mu))), key:'lk l-mu', label:'dein Schnitt' },
    { v:pts.map(p => (p.n ? `${p.k} von ${p.n}` : '0')), key:'sq k-vol', label:'Aufgaben falsch' }];
  const D = { pts:pts.map(p => Object.assign({ label:spanLabel(p, R.step) }, p)), cells, span:dayDiff(pts[lastI].ds, pts[0].ds), enter, cols:2 };
  const dots = [{ y:pts.map(p => (p.mean == null ? null : Y(p.mean))), cls:'d-bad' }];
  const since = sinceText(R.totals.first);
  return `<p class="pop-sub">Verlauf seit ${since}</p><div class="tpchart">${pcSvg(D, inner, grid, dots, `Geschätzte Fehlerquote seit ${since}: jetzt ${pct(pts[lastI].mean)}, dazu die Aufgaben je Abschnitt`, 'tpsvg')}${pcCells(Object.assign({}, D, { cells }))}</div>`;
}
// Wo kommt das Wort sonst noch vor? Bevorzugt Sätze, die du schon geübt hast
function examplesFor(lang, w){
  const k = String(w).toLowerCase();
  const hits = BANK[lang].filter(i => tokens(i.target).some(t => t.toLowerCase() === k));
  return hits.sort((a, b) => (stOf(b.id) ? 1 : 0) - (stOf(a.id) ? 1 : 0) || a.target.length - b.target.length).slice(0, 2);
}
// Nächster Termin eines Fests ab heute
function nextDateOf(ev){
  const t = today(), y = dateOf(t).getFullYear();
  for (const yy of [y, y + 1]) { const dt = ev[1](yy); if (dt && dayDiff(ymd(dt), t) >= 0) return dt; }
  return null;
}
function viewRef(){
  const lang = S.lang, kind = S.ref, back = S.refFrom || 'extra';
  if (kind === 'topics') {
    return backBar('Grammatik kurz erklärt', back) + `<div class="rows">${TRAPS[lang].map(tr => `<button type="button" class="row" data-a="topic" data-t="${tr.id}"><span class="txt"><span class="rt">${esc(tr.label)}</span><span class="rd">${esc((x => (x.length > 90 ? x.slice(0, 88).replace(/\s\S*$/, '') + ' …' : x))(rulePlain(tr.short)))}</span></span></button>`).join('')}</div>`;
  }
  if (kind === 'kultur') return viewKultur(back);
  if (kind === 'post') return viewPost(back);
  if (kind === 'terms') {
    return backBar('Grammatik-Begriffe', back) + `<div class="rows">${termsFor(lang).sort((a, b) => a.t.localeCompare(b.t, 'de')).map(t => `<button type="button" class="row" data-a="term" data-k="${t.k}"><span class="txt"><span class="rt">${esc(t.t)}</span><span class="rd">${esc(t[lang][0].split('. ')[0].replace(/\.$/, ''))}.</span></span></button>`).join('')}</div>
      <h2 class="grp">Begriffe der App</h2><div class="rows">${TERMS.filter(t => t.app).sort((a, b) => a.t.localeCompare(b.t, 'de')).map(t => `<button type="button" class="row" data-a="term" data-k="${t.k}"><span class="txt"><span class="rt">${esc(t.t)}</span><span class="rd">${esc(t.app[0].split(/[.:] /)[0].replace(/\.$/, ''))}.</span></span></button>`).join('')}</div>`;
  }
  if (kind === 'friends') {
    return backBar('Falsche Freunde', back) + `<div class="rows">${FALSE_FRIENDS[lang].map(f => `<div class="row static ffrow"><span class="txt"><span class="rt"><span class="wordrow" lang="${lang}">${linkWords(f[0], lang)}</span> = ${esc(f[1])}</span><span class="rd">${esc(capFirst(f[2]))}.</span></span></div>`).join('')}</div>`;
  }
  const list = EVENTS[lang].map(ev => ({ ev, dt:nextDateOf(ev) })).filter(x => x.dt).sort((a, b) => a.dt - b.dt);
  return backBar(lang === 'sv' ? 'Feste in Schweden' : 'Feste in der spanischsprachigen Welt', back) + `<div class="rows">${list.map(({ ev, dt }) => { const n = dayDiff(ymd(dt), today()); return `<div class="row static feast"><span class="txt"><span class="rt">${esc(ev[0])}<span class="find-d"> · ${dt.getDate()}. ${MONTHS_FULL[dt.getMonth()]}${n === 0 ? ' · heute' : n === 1 ? ' · morgen' : n < 60 ? ` · in ${n} Tagen` : ''}</span></span><span class="rd">${esc(ev[2])}</span><span class="feast-p"><span class="wordrow" lang="${lang}">${linkWords(ev[3], lang)}</span> <span class="find-g">${esc(ev[4])}</span></span></span>${speakBtn(ev[3], lang)}</div>`; }).join('')}</div>`;
}

// Land & Leute: Karte und Sammlung. Der Beispielsatz lässt sich in die eigenen Sätze übernehmen, passende Lesetexte sind verlinkt.
function kulturBody(e, lang, small){
  const owned = (DB.own[lang] || []).some(o => o.target === e.ex[0]);
  const add = owned ? '<span class="kadd on">✓ Im Tagwerk</span>' : `<button type="button" class="kadd" data-a="kultadd" data-id="${e.id}" aria-label="Beispielsatz ins Tagwerk übernehmen">Ins Tagwerk</button>`;
  const texts = small ? [] : (e.txt || []).map(id => textById(lang, id)).filter(Boolean);
  return `<div class="khead"><p class="find-h"><span class="wordrow" lang="${lang}">${linkWords(e.title, lang)}</span></p>${add}</div>
    <p class="find-t">${esc(e.text)}</p>
    ${e.map ? mapSvg(e.map, mapLabel(e), small) : ''}
    ${e.vars ? `<div class="kvars">${e.vars.map((v, i) => `<div class="kvar${v[0] ? '' : ' nf'}">${v[0] ? `<span class="kf" aria-hidden="true">${v[0]}</span>` : ''}<span class="kw" lang="${lang}">${e.map && e.map.g && i < e.map.g.length ? `<span class="kdot mg${mapCol(e.map, i)}${(e.map.soft || []).includes(i) ? ' msoft' : ''}" aria-hidden="true"></span>` : ''}${esc(v[1])}</span><span class="kr">${esc(v[2])}</span></div>`).join('')}</div>` : ''}
    <div class="find-p"><span class="wordrow" lang="${lang}">${hangLead(linkWords(e.ex[0], lang))}</span>${speakBtn(e.ex[0], lang)}<span class="find-g">${esc(e.ex[1])}</span></div>
    ${texts.length ? `<p class="kmore">${texts.length > 1 ? 'Lesetexte' : 'Lesetext'}: ${texts.map(t => `<button type="button" class="link" data-a="textopen" data-id="${t.id}" data-back="ref">${esc(t.title)}</button>`).join(' · ')}</p>` : ''}`;
}
// Übersicht: Filter nach Kategorie (mit Anzahl), Kategorien mit den Karten zuerst
function viewKultur(back){
  const lang = S.lang, list = KULTUR[lang], cats = Object.keys(KULTUR_CATS).filter(c => list.some(e => e.cat === c));
  const cur = cats.includes(S.kultCat) ? S.kultCat : 'alle';
  const chip = (c, label, n) => `<button type="button" role="radio" aria-checked="${cur === c}" data-a="kultcat" data-c="${c}">${label}<span class="kn">${n}</span></button>`;
  const cards = items => items.map(e => `<section class="find kcard">${kulturBody(e, lang)}</section>`).join('');
  return backBar('Land & Leute', back) + `<p class="lead-s">${lang === 'sv' ? 'Schweden und das Schwedische' : 'Spanien, Lateinamerika und das Spanische'} in ${list.length} Einblicken.</p>`
    + `<div class="kchips" role="radiogroup" aria-label="Kategorie">${chip('alle', 'Alle', list.length)}${cats.map(c => chip(c, KULTUR_CATS[c], list.filter(e => e.cat === c).length)).join('')}</div>`
    + (cur === 'alle' ? cats.map(c => `<h2 class="grp">${KULTUR_CATS[c]}</h2>${cards(list.filter(e => e.cat === c))}`).join('') : cards(list.filter(e => e.cat === cur)));
}

// Karten: Länder in Gruppenfarben, passend zu den Punkten an den Zeilen darunter. Daten aus geo.js (Natural Earth).
// Farbe einer Gruppe: sonst ihre Nummer; col gibt zwei Gruppen dieselbe Farbe, etwa vos in Mittelamerika voll und regional heller
// (soft), seit 24.161.0
const mapCol = (m, i) => (m.col && m.col[i] != null ? m.col[i] : i);
let mapSeq = 0;
function mapSvg(m, label, small){
  const g = GEO[m.v]; if (!g) return '';
  const col = {}; (m.g || []).forEach((keys, i) => keys.forEach(k => { col[k] = i; }));
  // soft: ganze Gruppe heller (Minderheit), half: einzelne Gebiete heller (gilt dort nur in einem Teil); Farbe der Gruppe: mapCol
  const cls = k => col[k] != null ? `mg${mapCol(m, col[k])}${(m.soft || []).includes(col[k]) || (m.half || []).includes(k) ? ' msoft' : ''}` : (m.ctx || []).includes(k) ? 'mctx' : 'mland';
  let extra = '';
  if (m.norrland && g.c.SWE) { const id = 'nc' + (++mapSeq); extra += `<clipPath id="${id}"><path d="${g.norrClip}"/></clipPath><path d="${g.c.SWE}" clip-path="url(#${id})" class="mnorr"/>`; }
  // Ein Teil eines Landes in Gruppenfarbe, etwa Schonen: das Land, beschnitten auf die Region
  if (m.clip && g.c[m.clip.k] && g[m.clip.p]) { const id = 'kc' + (++mapSeq); extra += `<clipPath id="${id}"><path d="${g[m.clip.p]}"/></clipPath><path d="${g.c[m.clip.k]}" clip-path="url(#${id})" class="mg${mapCol(m, m.clip.g)}"/>`; }
  if (m.polar && g.polar) extra += `<path d="${g.polar}" class="mpolar"/><text x="6" y="${(g.pts.Kiruna ? g.pts.Kiruna[1] + 12 : 40)}" class="mlab mlab-s">Polarkreis</text>`;
  // Ortsname rechts vom Punkt, mit „<“ am Ende links davon
  (m.pts || []).forEach(raw => { const left = raw.endsWith('<'), n = raw.replace(/[<>]$/, ''), p = g.pts[n]; if (!p) return; const right = raw.endsWith('>') || (!left && p[0] < g.w * 0.62); extra += `<circle cx="${p[0]}" cy="${p[1]}" r="2.6" class="mpt"/><text x="${p[0] + (right ? 5 : -5)}" y="${p[1] + 3.5}" text-anchor="${right ? 'start' : 'end'}" class="mlab">${n}</text>`; });
  return `<svg class="map${small ? ' map-sm' : ''} map-${m.v}" viewBox="0 0 ${g.w} ${g.h}" role="img" aria-label="${esc(label)}"><path d="${g.base}" class="mland"/>${g.frame ? `<path d="${g.frame}" class="mframe"/>` : ''}${Object.keys(g.c).map(k => `<path d="${g.c[k]}" class="${cls(k)}"/>`).join('')}${extra}</svg>`;
}
function mapLabel(e){
  if (e.vars && e.map && e.map.g && e.map.g.length) return 'Karte: ' + e.vars.slice(0, e.map.g.length).map(v => `${v[1]}: ${v[2]}`).join('; ');
  return 'Karte zu ' + e.title;
}
