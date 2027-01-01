// Rundenende (viewRunDone): Themen der Runde, Schätzung bis „klar“, Bonus, Meilensteine, Monatsbilanz, Stempel und Zuruf.
// Aus part_views.js ausgelagert in 24.170.0.
// Themen der Runde: je Thema ein Punkt pro Aufgabe (erster Versuch). Sätze nach ihrem Thema, erzeugte Aufgaben nach Generator.
// Ein Fehler neben richtig gesetztem Thema (off) zählt wie in den Fehlerquellen nicht als Fehler des Themas: Ring statt Punkt.
// Reihenfolge: Fehler im Thema, andere Fehler, Zahl der Aufgaben; bei Gleichstand die höhere geschätzte Fehlerquote (rate), sonst wie in der Runde
function roundTopics(r, rate = t => 0){
  const lang = r.lang, map = new Map();
  (r.res || []).forEach(x => {
    let key, label, trap = null;
    if (x.ty === 'dict') return; // verhört ist kein Fehler im Thema des Satzes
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
  return [...map.values()].sort((a, b) => b.bad - a.bad || b.off - a.off || b.dots.length - a.dots.length || rate(b) - rate(a));
}
// Nach einer fehlerfreien Übungsrunde: das Thema klar über deinem Schnitt (clearSet) mit der höchsten Schätzung, das in der Runde
// nicht vorkam. Noch eine Runde vom selben bringt dann am wenigsten. Ohne solches Thema kein Vorschlag.
function nextTopicHtml(r){
  if (r.kind === 'daily' || r.kind === 'dict' || r.bad || (r.ok || 0) < 3) return '';
  const lang = r.lang, here = new Set(roundTopics(r).map(t => t.trap).filter(Boolean)), M = topicModel(lang), cl = clearSet(lang);
  const x = M.topics.find(y => y.id !== 'eigene' && trapMeta(lang, y.id) && !here.has(y.id) && cl.has(y.id));
  if (!x) return '';
  return `<h2 class="grp">Als Nächstes</h2><p class="hint bundle"><b>${esc(keepHyph(trapLabel(lang, x.id)))}</b>: geschätzte Fehlerquote ${pct(x.mean)}, dein Schnitt ${pct(M.mu)}. <button type="button" class="link inl" data-a="trapgo" data-t="${x.id}">Thema üben</button></p>`;
}
// Fehler finden: ein Satz, die falschen Wörter gestrichen, die richtigen an ihrer Stelle
function shownFixHtml(shown, want){
  const a = shown.split(' '), b = want.split(' '), out = [];
  let i = 0, j = 0;
  lcsPairs(a, b, (x, y) => x === y).concat([[a.length, b.length]]).forEach(([m, n]) => {
    while (i < m) out.push(`<span class="w-extra">${esc(a[i++])}</span>`);
    while (j < n) out.push(`<b class="w-fix">${esc(b[j++])}</b>`);
    if (m < a.length) out.push(esc(a[m]));
    i = m + 1; j = n + 1;
  });
  return out.join(' ');
}
// Eine Aufgabe der Runde (seit 26.12.6): links das Zeichen des Ergebnisses wie in der Rückmeldung, daneben die Frage und ein Satz mit
// beidem, deine falschen Wörter gestrichen und die richtigen grün an ihrer Stelle (vorher „Du: …“ und darunter die Lösung, zweimal
// fast derselbe Satz). Darunter eine Erklärung oder der Vergleich der Wörter, dann der zweite Versuch und die Regel, wenn der Fehler
// zu einem anderen Thema gehört. Runden aus älteren Fassungen ohne diese Felder zeigen, was sie haben.
function roundTaskHtml(x, lang, i = 0){
  const want = x.best || x.target, kind = !x.good ? (x.off ? 'off' : 'bad') : x.near ? 'near' : 'ok';
  const q = x.tl ? strahlSvg(x.tl, x.alt, lang, { mini:true }) : x.q ? `<span class="rk-q">${esc(x.q)}</span>` : '';
  const mark = `<span class="rk-m ${kind === 'ok' ? 'v-ok' : kind === 'near' ? 'v-mid' : 'v-bad'}" role="img" aria-label="${kind === 'ok' ? 'Richtig' : kind === 'near' ? 'Fast richtig' : 'Falsch'}"></span>`;
  const li = (body, say) => `<li class="rk ${kind}" style="--i:${Math.min(i, 8)}">${mark}<div class="rk-b">${say ? speakBtn(say, lang) : ''}${body}</div></li>`;
  if (kind === 'ok') return li(`${q}<span class="rk-s" lang="${lang}">${esc(x.target)}</span>`);
  const typed = ['free', 'tiles', 'dict', 'trans', 'pair'].includes(x.ty), missed = x.shown && !x.tap && x.ans === 'Kein Fehler';
  const gap = x.ty === 'cloze', full = gap && x.full ? x.full : x.target;
  let sol;
  // „Kein Fehler“ ist ein Knopf, keine eigene Antwort: Dann steht da, dass der Fehler übersehen wurde (Runden vor 26.12.4 ohne den Satz)
  const none = !x.shown && x.ans === 'Kein Fehler';
  if (x.shown) sol = shownFixHtml(x.shown, want);
  else if (x.gu || !x.ans || none) sol = gap && x.at != null ? `${esc(full.slice(0, x.at))}<b class="w-fix">${esc(x.fix)}</b>${esc(full.slice(x.at + x.fix.length))}` : esc(gap ? full : want);
  else if (gap) sol = x.at != null ? `${esc(full.slice(0, x.at))}<s class="w-extra">${esc(x.ans)}</s> <b class="w-fix">${esc(x.fix)}</b>${esc(full.slice(x.at + x.fix.length))}` : `<s class="w-extra">${esc(x.ans)}</s> ${x.best ? boldIn(x.target, x.best) : esc(x.target)}`;
  else sol = typed ? mergedHtml(x.ans, want, lang) : `<s class="w-extra">${esc(x.ans)}</s> <b class="w-fix">${esc(want)}</b>`;
  const tag = x.gu ? 'Weiß ich nicht' : missed || none ? 'Übersehen' : x.tap ? `Angetippt: „<span lang="${lang}">${esc(x.ans)}</span>“` : '';
  const why = x.why ? `<span class="rk-why">${ruleHtml(x.why, lang)}${endsSentence(x.why) || /…$/.test(x.why) ? '' : '.'}</span>` : diffRowsHtml((x.cmp || []).filter(g => g.some(z => z[2])), lang);
  // Verbformen: Die zweite Aufgabe kam mit einem anderen Verb desselben Musters
  const again = x.again == null ? '' : `<span class="rk-2 ${x.again ? 'ok' : 'bad'}">${x.sib ? `Danach mit <span lang="${lang}">${esc(x.sib)}</span> ${x.again ? 'richtig' : 'auch falsch'}` : x.again ? 'Im zweiten Versuch richtig' : 'Auch im zweiten Versuch falsch'}</span>`;
  const tr = x.tp && trapMeta(lang, x.tp), rule = tr && tr.short ? `<span class="rk-r">Regel: <button type="button" class="link inl" data-a="topic" data-t="${x.tp}">${esc(keepHyph(tr.label))}</button></span>` : '';
  return li(`${q}<span class="rk-s" lang="${lang}">${sol}</span>${tag ? `<span class="rk-miss">${tag}</span>` : ''}${why}${again || rule ? `<span class="rk-x">${again}${rule}</span>` : ''}`, gap ? full : want);
}
// Falsche und fast richtige zuerst, darunter die richtigen kurz
function roundTasksHtml(list, lang){
  const rank = x => (!x.good ? 0 : x.near ? 1 : 2);
  return `<ul class="rks">${list.slice().sort((a, b) => rank(a) - rank(b)).map((x, i) => roundTaskHtml(x, lang, i)).join('')}</ul>`;
}
const topicGo = t => (t.trap && t.trap !== 'eigene' ? `data-a="trapgo" data-t="${t.trap}"` : t.gen ? `data-a="form" data-g="${t.gen}"` : '');
// Thema im Fehlermodell zu einem Thema der Runde: das eigene, bei Uhrzeiten und Genus das der Aufgaben (zeit, zahl, genus), wenn es nur eins ist
function modelIdOf(t){
  const own = [...new Set(t.list.map(y => y.trap).filter(Boolean))];
  return t.trap || (own.length === 1 ? own[0] : null) || (t.gen && GENS[t.gen] && GENS[t.gen].trap) || null;
}
const modelX = (M, id) => (id && M.fitted ? M.topics.find(y => y.id === id && y.n >= MODEL.MIN_N) : null);
// Veränderung der Schätzung durch die Runde (seit 26.12.20): „13,4 → 14,7 %“ und als Zahl „+1,3“. Vor den Zahlen stehen die Zeichen des
// Streifens, Ring für vorher und Punkt für jetzt (seit 26.12.26; dazwischen in Worten, „von 13,4 auf 14,7 %“, so liest es nur noch der
// Screenreader). Mit einer Nachkommastelle, sonst stünde in der Hälfte der Fälle zweimal dieselbe Zahl. Die Differenz ist die der
// gezeigten Zahlen, in der Zeile ohne Pfeil: Der heißt in der Themenliste „vier Wochen gegen die vier davor“.
const pt1 = n => n.toLocaleString('de-DE', { minimumFractionDigits:1, maximumFractionDigits:1 });
// Zehntel so gerundet, dass sie zur ganzen Zahl passen: 34,49 % steht in der Zeile als 34 %, also hier 34,4 und nicht 34,5
const tenths = v => { const n = Math.round(v * 1000), w = Math.round(v * 100); return Math.round(n / 10) > w ? n - 1 : n; };
function estShift(prev, now){
  if (prev == null) return null;
  const a = tenths(prev), b = tenths(now), d = b - a;
  return { d, text:d ? `von ${pt1(a / 10)} auf\u00a0${pt1(b / 10)}\u00a0%` : `unverändert ${pt1(b / 10)}\u00a0%`,
    was:d ? `<i class="mk-ring"></i>${pt1(a / 10)}` : 'unverändert', num:d ? `${d > 0 ? '+' : '\u2212'}${pt1(Math.abs(d) / 10)}` : '±0' };
}
// Die Zahlen am Rundenende in zwei Spalten, überall gleich: rechts die Quote, davor, was sich geändert hat (Differenz oder Quote von
// vorher). Alle mit einer Nachkommastelle, Komma unter Komma (seit 26.12.36, dein Hinweis). Bis dahin stand 41 % neben +0,9 und über
// 41,1 %, und je Stelle endeten die Zahlen woanders.
const rateCols = (left, mean, clear, arrow) => `<span class="rcols">${left ? `<span class="rc-a">${left}</span><span class="rc-m">${arrow ? '→' : ''}</span>` : ''}<span class="rc-b"><span class="mpct${clear ? ' cl' : ''}">${pt1(tenths(mean) / 10)}\u00a0%</span></span></span>`;
const estBefore = (r, id) => (r.est0 && r.est0[id] != null ? r.est0[id] : null);
// Schätzung eines Themas am Rundenende (Runde mit einem Thema, Wechsel bei „klar über Schnitt“, aufgeklapptes Thema): Quote, von wo
// nach wo, Streifen mit einem Ring für vorher
function estParts(r, id, x, M){
  const lang = r.lang, prev = estBefore(r, id), sh = estShift(prev, x.mean), clear = clearSet(lang).has(id);
  const aria = `${modelAria('', x).replace(/^: /, '')}${clear ? ', klar über Schnitt' : ''}${sh ? `, durch ${r.kind === 'daily' ? 'dieses Tagwerk' : 'diese Runde'} ${sh.text}` : ''}`;
  return { aria, line:pill => mLine(`<span class="rc-l">${sh ? 'Fehlerquote' : 'Geschätzte Fehlerquote'}</span>`, rateCols(sh ? sh.was : '', x.mean, pill && clear, !!(sh && sh.d))), strip:modelStripHtml(x, M.mu, rateScale(Math.max(M.mu, x.hi, prev || 0)), prev) };
}
// Tipp öffnet „Deine Zahlen“, wo es ein Themenblatt gibt (Genus und Uhrzeiten haben keins)
const numsAttr = (lang, id) => (id && trapMeta(lang, id) ? `data-a="topic" data-t="${id}" data-z="1"` : '');
// Zeile mit Namen, darunter „Fehlerquote 13,4 → 14,7 %“ und Streifen. Bis 26.12.35 stand die Quote oben gerundet und darunter noch einmal
function estRowHtml(r, t, id, x, M){
  const e = estParts(r, id, x, M), at = numsAttr(r.lang, id), tag = at ? 'button' : 'div';
  return `<${tag}${at ? ` type="button" ${at}` : ''} class="row mrowh" aria-label="${esc(`${t.label}: ${e.aria}`)}"><span class="txt"><span class="rt">${esc(keepHyph(t.label))}</span>${e.line(true)}${e.strip}</span></${tag}>`;
}
// Wechsel bei „klar über Schnitt“ als Überschrift. Was „klar“ heißt (90 % hinein, unter 60 % heraus), erklärt der Begriff
// „Schätzung“ in der Legende; in der Legende selbst stand es in 24.78.1 doppelt.
const clearHead = on => (on ? 'Jetzt klar über Schnitt' : 'Nicht mehr klar über Schnitt');
// Runde mit einem Thema („Thema üben“, Grammatik-Training): Die Punkte je Aufgabe wiederholten die Leiste darüber, das Neue
// stand erst nach einem Tipp da. Stattdessen die Schätzung des Themas aus dem Fehlermodell mit ihrer Veränderung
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
    head = `${estRowHtml(r, t, id, x, M)}<p class="legend inrows">${modelKeyHtml(M.mu, { fine:pt1(tenths(M.mu) / 10), clear:clearSet(lang).has(id) && !chg })}</p>`;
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
  return groups.map(g => `<h2 class="grp">${clearHead(g[0].on)}</h2><div class="rows">${g.map(c => estRowHtml(r, tps.find(t => modelIdOf(t) === c.id), c.id, modelX(M, c.id), M)).join('')}<p class="legend inrows">${modelKeyHtml(M.mu, { fine:pt1(tenths(M.mu) / 10) })}</p></div>`).join('');
}
// Aufgeklapptes Thema (seit 24.78): über den Aufgaben die Schätzung, gebaut wie eine Zeile der Themenliste ohne Namen (der steht
// darüber): „Geschätzte Fehlerquote“, rechts von wo nach wo, darunter der Streifen; Tipp öffnet „Deine Zahlen“. Die Quote selbst und
// die Differenz stehen schon in der Zeile des Themas.
function estInnerHtml(r, t){
  const lang = r.lang, id = modelIdOf(t), M = topicModel(lang), x = modelX(M, id);
  if (!x) return '';
  const e = estParts(r, id, x, M), at = numsAttr(lang, id), tag = at ? 'button' : 'div';
  return `<${tag}${at ? ` type="button" ${at}` : ''} class="tdest" aria-label="${esc(capFirst(e.aria))}"><span class="txt">${e.line(false)}${e.strip}</span></${tag}>`;
}
function topicsHtml(r){
  const lang = r.lang, M = topicModel(lang), tps = roundTopics(r, t => { const x = modelX(M, modelIdOf(t)); return x ? x.mean : -1; });
  if (!tps.length) return '';
  if (tps.length === 1) return oneTopicHtml(r, tps[0]);
  // Fehler bündeln: Hakt es mindestens zweimal im selben Thema, ist das der nächste Schritt (andere Sätze, gleiche Regel)
  // Nur wenn ein Thema klar vorn liegt: mindestens zwei Fehler und mehr als jedes andere Thema
  // Ohne „2 von 3 Fehlern“ (bis 26.12.5): Gezählt waren nur Fehler im Thema, daneben standen aber auch Ringe, und die Zahlen passten
  // nicht zu dem, was man sah. Wie viele es sind, zeigen die Punkte.
  const worst = tps[0].bad >= 2 && tps[0].bad > tps[1].bad ? tps[0] : null;
  const go = topicGo;
  const bundle = worst && go(worst) ? `<p class="hint bundle">Die meisten Fehler: <b>${esc(worst.label)}</b>${worst.label.endsWith('.') ? '' : '.'} <button type="button" class="link inl" ${go(worst)}>Thema üben</button></p>` : '';
  const dot = d => `<i class="d-${d}"></i>`;
  // Alle Themen, die mit Fehlern zuerst (seit 26.12.20). Vorher standen fünf da und „und 6 weitere Themen ohne Fehler“ als Link:
  // weder gezeigt noch weg. Ein Tagwerk hat 9 bis 16 Themen.
  const ft = r.kind === 'trap' ? null : focusTrap(lang), cl = clearSet(lang);
  // Antippen klappt die Aufgaben des Themas auf (eins auf einmal); darin Regel und Üben
  // Rechts wie in der Themenliste die geschätzte Fehlerquote, davor statt des Pfeils ihre Veränderung durch diese Runde. Beides steht
  // seit 26.12.21 in der Zeile der Punkte: Neben dem Namen nahm es ihm die Breite, und lange Namen brachen um.
  let moved = false;
  const rows = tps.map((t, i) => {
    const ok = t.dots.length - t.bad - t.off, aria = `${ok} richtig${t.bad ? `, ${t.bad} falsch` : ''}${t.off ? `, ${t.off} mit Fehler außerhalb des Themas` : ''}`;
    const open = S.topicOpen === t.key, sheet = t.trap && t.trap !== 'eigene', id = modelIdOf(t), x = modelX(M, id), sh = x && estShift(estBefore(r, id), x.mean);
    if (sh) moved = true;
    const est = !x ? '' : rateCols(sh ? sh.num : '', x.mean, cl.has(id));
    const head = `<button type="button" class="row trow${open ? ' open' : ''}" data-a="topicopen" data-k="${esc(t.key)}" aria-expanded="${open}" aria-controls="tdet-${i}"><span class="txt"><span class="rt">${esc(keepHyph(t.label))}</span><span class="tline"><span class="tl-l"><span class="tdots" role="img" aria-label="${aria}">${t.dots.slice(0, 20).map(dot).join('')}${t.dots.length > 20 ? `<b>+${t.dots.length - 20}</b>` : ''}</span>${ft ? focusTag(lang, t.trap) : ''}</span>${est}</span></span></button>`;
    if (!open) return head;
    const links = (sheet ? `<button type="button" class="link" data-a="topic" data-t="${t.trap}">Regel und Beispiele</button>` : '') + (go(t) ? `<button type="button" class="link" ${go(t)}>Thema üben</button>` : '');
    return head + `<div class="tdet${S.topicEnter ? ' enter' : ''}" id="tdet-${i}">${estInnerHtml(r, t)}${roundTasksHtml(t.list, lang)}${links ? `<p class="rk-links">${links}</p>` : ''}</div>`;
  }).join('');
  S.topicEnter = false;
  const off = tps.some(t => t.off) ? '<p class="legend inrows dkey"><i class="dk d-bad"></i>Fehler im Thema<i class="dk d-off"></i>anderer Fehler im Satz</p>' : '';
  const key = moved ? `<p class="legend inrows">${termBtn('schaetzung', 'Geschätzte Fehlerquote')}, davor die Veränderung durch ${r.kind === 'daily' ? 'dieses Tagwerk' : 'diese Runde'} in Prozentpunkten</p>` : '';
  return `${clearChangeHtml(r, tps)}<h2 class="grp">Themen dieser Runde</h2>${bundle}<div class="rows">${rows}${off}${key}</div>`;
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
  return has ? { ok:true, own:true, msg:`‹${cand.expr}› steckt drin.` } : { ok:false, own:true, msg:`‹${cand.expr}› kommt noch nicht vor.` };
}
function bonusHtml(r){
  const cands = bonusCands(r), lang = r.lang;
  if (!cands.length) return '';
  const b = r.bonus, c = cands[(b ? b.k : 0) % cands.length];
  const ex = `<b lang="${lang}">${esc(c.expr)}</b>${c.hint ? ` <span class="bde">${esc(c.hint)}</span>` : c.de ? ` <span class="bde">– ${esc(c.de)}</span>` : ''}`;
  if (!b || !b.open) return `<h2 class="grp">Bonus</h2><div class="rows"><button type="button" class="row" data-a="bonus"><span class="txt"><span class="rt">Eigener Satz</span><span class="rd">Schreib einen Satz mit <span class="tlw" lang="${lang}">${esc(c.expr)}</span>, ohne Vorlage.</span></span></button></div>`;
  const item = itemById(c.id), tr = trapMeta(lang, c.trap);
  const lt = b.lt === 'loading' ? '<p class="hint"><span class="dots">Wird geprüft</span></p>'
    : typeof b.lt === 'string' ? `<p class="hint">${esc(b.lt)}</p>`
    : b.lt ? ltHtml(b.ltText || b.text, b.lt, lang, false) + `<p class="src">Geprüft von <a href="https://languagetool.org" target="_blank" rel="noopener">LanguageTool</a>.</p>` : '';
  const res = b.res ? `<p class="hint bres ${b.res.ok ? 'is-ok' : 'is-warn'}">${ruleHtml(b.res.msg, lang)}${b.res.ok ? ` ${speakBtn(b.text, lang)}` : ''}</p>` : '';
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
  const step = e => `${esc(e.st)}${e.b && e.c ? `<span class="mr-s">${rate(e.b)} → ${rate(e.c)}</span>` : ''}`;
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
  const links = `<p class="mr-links">${topic && m.trap ? `<button type="button" class="link" data-a="topic" data-l="${m.l}" data-t="${m.trap}">Regel und Beispiele</button>` : ''}<button type="button" class="link" data-a="toway">Dein Weg</button></p>`;
  return `<section class="mile" aria-label="Etappe"><p class="mile-eb">${miles.length > 1 ? 'Etappen' : 'Etappe'}</p>${head}${rail}${counts}${sents}${also}${links}</section>`;
}
// Monatsbilanz beim ersten Tagwerk eines Monats: drei Zahlen und der Vormonat als Kalender in derselben Kodierung wie „Übungstage“
function monthHtml(mo){
  if (!mo) return '';
  // Vormonat ohne Übung: nur das Vorjahr
  if (!mo.days && mo.year) return `<section class="month" aria-label="Rückblick ${mo.year.y}"><p class="mile-eb">Dein Jahr ${mo.year.y}</p><p class="legend">${spanText(mo.year).replace(/^an/, 'An')}</p></section>`;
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
    ${mo.year ? `<p class="month-year"><b>Dein Jahr ${mo.year.y}:</b> ${spanText(mo.year)}</p>` : ''}</section>`;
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
// Rundenende des Tagwerks aufheben, um es am selben Tag noch einmal anzusehen (seit 26.12.33, Tipp auf die Leiste der Tageskarte):
// nur, was viewRunDone braucht, ohne die Aufgaben selbst, rund 6 KB je Sprache; der nächste Tag überschreibt es. Schätzungen,
// Serie und „Morgen kommen …“ rechnet die Ansicht wie immer neu: Wer danach weiterübt, sieht den Stand von jetzt gegen den vor dem Tagwerk.
const END_KEYS = ['lang', 'ok', 'bad', 'res', 'secs', 'best', 'est0', 'clear0', 'miles', 'crossed', 'month', 'post', 'hoer'];
function keepEnd(r){
  const o = {}; END_KEYS.forEach(k => { if (r[k] != null) o[k] = r[k]; });
  DB.tagEnd = Object.assign(DB.tagEnd && DB.tagEnd.d === today() ? DB.tagEnd : { d:today() }, { [r.lang]:o });
  S.end = Object.assign(S.end && S.end.d === today() ? S.end : { d:today() }, { [r.lang]:r });
}
// In derselben Sitzung die Runde selbst (der Bonus-Satz bleibt stehen), nach einem Neustart aus dem Gespeicherten. Ohne Stempel, der
// sich zeichnet, und ohne Aufleuchten (stamped)
function tagEnd(lang){
  const live = S.end && S.end.d === today() && S.end[lang], o = DB.tagEnd && DB.tagEnd.d === today() && DB.tagEnd[lang];
  return live || (o && Array.isArray(o.res) ? Object.assign({ kind:'daily', queue:[], idx:0 }, JSON.parse(JSON.stringify(o)), { finished:true, stamped:true }) : null);
}
function viewRunDone(){
  const r = S.run, lang = r.lang;
  const daily = r.kind === 'daily';
  const total = r.ok + r.bad, res = r.res || [];
  // Antworten in der anderen Norm (Perfecto/Indefinido) sind richtiges Spanisch, aber nicht das Gefragte: kein „Fehlerfrei“
  const nNorm = res.filter(x => x.nrm).length;
  // Hördiktat: erst beim zweiten Hören richtig ist nicht „auf Anhieb“
  const first = r.kind === 'dict' ? res.filter(x => x.good && !x.near).length : r.ok - nNorm;
  const perfect = total > 0 && !r.bad && !nNorm && first === total;
  // Kopf: Titel klein (Tagwerk oder Runde), groß der Zuruf, darunter das Ergebnis, auf das der Zuruf antwortet (seit
  // 24.95.0 im Kopf, eine Textspalte neben dem Stempel; vorher stand es unter der Etappe an der Seitenkante). „Fehlerfrei“ sagen
  // schon Ergebnis und Zuruf.
  // Bei „Fortgeschritten“ Titel und Ergebnis in der Zielsprache (DONE_TL, seit 24.123.0); Zahlen und Auswertung darunter bleiben deutsch
  const D = tlTask(null, lang) && DONE_TL[lang];
  const title = D ? (daily ? D.daily : D.round) : daily ? 'Tagwerk erledigt' : 'Runde beendet';
  const lead = D ? (!total ? D.none : perfect ? (total === 1 ? D.one : D.all(total)) : D.some(first, total, nNorm))
    : !total ? 'Keine Aufgabe beantwortet.' : perfect ? (total === 1 ? 'Auf Anhieb richtig.' : `Alle ${total} auf Anhieb richtig.`) : `${first} von ${total} auf Anhieb richtig${nNorm ? `, ${nNorm} mit der Form der anderen Region` : ''}.`;
  const zl = tlPref(lang) === 'grund' ? 'de' : lang, la = D ? ` lang="${lang}"` : '';
  // Ergebnis je Aufgabe als Leiste: auf einen Blick, wo es gehakt hat
  const nOk = res.filter(x => x.good && !x.near).length, nNear = res.filter(x => x.near).length, nBad = res.length - nOk - nNear;
  const strip = res.length > 1 ? `<div class="rstrip${r.stamped ? '' : ' anim'}" role="img" aria-label="Ergebnis je Aufgabe: ${nOk} richtig${nNear - nNorm ? `, ${nNear - nNorm} fast richtig` : ''}${nNorm ? `, ${nNorm} richtig in der anderen Region` : ''}${nBad ? `, ${nBad} falsch` : ''}">${res.map((x, k) => `<i class="rs ${x.good ? (x.near ? 'rs-near' : 'rs-ok') : 'rs-bad'}" style="--i:${k}"></i>`).join('')}</div>` : '';
  // Kennzahlen nur, wenn sie etwas sagen
  const fresh = res.filter(x => x.fresh).length;
  const kp = [];
  const mins = Math.round((r.secs || 0) / 60);
  if (mins >= 1) kp.push([mins, mins === 1 ? 'Minute' : 'Minuten']);
  if (fresh) kp.push([fresh, fresh === 1 ? 'neuer Satz' : 'neue Sätze']);
  if ((r.best || 0) >= 3 && r.best < total) kp.push([r.best, 'richtig in Folge']);
  const kpis = kp.length >= 2 ? `<div class="kpis done-kpis" style="grid-template-columns:repeat(${Math.min(3, kp.length)}, 1fr)">${kp.slice(0, 3).map(([v, l]) => `<div><b>${esc(String(v))}</b><span>${l}</span></div>`).join('')}</div>` : '';
  // Was die Wiederholungsplanung daraus macht. Nur ohne die Zeile „Morgen kommen …“: Beides zusammen widersprach sich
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
  const inTopics = new Set(roundTopics(r).flatMap(t => t.list)), wrong = res.filter(x => !x.good && x.ty !== 'dict' && !inTopics.has(x));
  const missedHtml = wrong.length ? `<h2 class="grp">${inTopics.size ? 'Weitere Fehler' : 'Noch nicht sicher'}</h2><div class="rows rkbox">${roundTasksHtml(wrong.slice(0, 8), lang)}</div>
    ${wrong.length > 8 ? `<p class="legend">und ${wrong.length - 8} weitere</p>` : ''}` : '';
  const nudge = !daily && !DB.done[today()] && !S.dailyRun ? `<div class="notice ok"><span>Das Tagwerk für heute steht noch aus.</span><button type="button" class="link" data-a="daily">Starten</button></div>` : !daily && S.dailyRun && S.dailyRun.lang === lang ? `<div class="notice ok"><span>Dein Tagwerk ist noch offen.</span><button type="button" class="link" data-a="daily">Fortsetzen</button></div>` : '';
  const buttons = daily
    ? '<button type="button" class="ghost" data-a="tab" data-v="extra">Weiter üben</button><button type="button" class="primary" data-a="tab" data-v="home">Fertig</button>'
    : '<button type="button" class="ghost" data-a="tab" data-v="extra">Fertig</button><button type="button" class="primary" data-a="again">Noch eine Runde</button>';
  const reading = daily ? `<p class="hint readtip">Zum Lesen: ${READING[lang].map(readLink).join(', ').replace(/, ([^,]*)$/, ' oder $1')}.</p>` : '';
  const st = stampSvg(r, daily, !!(r.miles && r.miles.length), perfect && total >= 3);
  const z = zurufFor(zl, r.kind === 'dict' ? first + (r.ok - first) / 2 : first, total, perfect);
  const head = total ? `<div class="done-top">${st}<div class="done-tt"><h1 class="done-h done-st"${la}>${title}</h1><p class="done-z wordrow" lang="${zl}">${zl === 'de' ? esc(z) : hangLead(linkWords(z, lang))}</p><p class="done-r"${la}>${lead}</p></div></div>`
    : `${st}<h1 class="done-h"${la}>${title}</h1><p class="lead"${la}>${lead}</p>`;
  // Reihenfolge: Ergebnis (Kopf, Leiste je Aufgabe), dann die Etappe, dann Zahlen und Plan
  return `<div class="donebox">
    ${head}
    ${r.ended && r.kind === 'extraNew' && r.leftNew ? `<p class="hint mt0">${plural(r.leftNew, 'neuer Satz bleibt', 'neue Sätze bleiben')} für später.</p>` : ''}
    ${strip}
    ${mileHtml(r)}
    ${postDoneHtml(r)}
    ${kpis}${tomorrow ? '' : span}
    ${sk}${tomorrow}
    ${monthHtml(r.month)}
    ${hearDoneHtml(r)}
    ${dictRoundHtml(r)}
    ${topicsHtml(r)}
    ${verbRoundHtml(r)}
    ${nextTopicHtml(r)}
    ${missedHtml}
    ${bonusHtml(r)}
    ${nudge}
    ${reading}
  </div><div class="actionbar"><div class="in">${buttons}</div></div>`;
}
