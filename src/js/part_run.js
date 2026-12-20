// Laufende Runde: Kopf und Fortschritt, Aufgabe (viewRun), Rückmeldung nach dem Prüfen (feedbackHtml), Zeitstrahl-Bild, Lesetipps.
// Aus part_views.js ausgelagert in 24.170.0; der Build hängt alle Dateien aneinander, die Namen sind überall sichtbar.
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
  const hide = tlPref(S.run ? S.run.lang : lang) === 'fort' && kind && !c.tip && c.state !== 'done';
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
    // Seit 26.12.1 das Deutsche ohne Artikel; bei „Welches Wort passt?“ beide Bedeutungen in der Folge der Knöpfe
    const fill = done ? `<span class="genus-fill${c.enter ? ' enter' : ''}">${esc(d.answer)}</span>` : '<span class="genus-gap">___</span>';
    const shownW = d.frame ? esc(d.frame).replace('___', fill) : done ? `${fill} ${esc(d.word)}` : esc(d.word), long = d.options.some(o => o.length > 6);
    body = `<p class="kicker">${kick(d.label, lang, c)}</p>
      <div class="genus${c.intro ? ' enter' : ''}"><p class="genus-w${d.frame ? ' genus-f' : ''}" lang="${lang}">${shownW}</p><p class="genus-de">${esc(d.optDe || genusBare(d.deLine))}</p></div>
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
      const list = a => esc(a.map(keepHyph).join(', '));
      out += `<p class="expl">${c.parts.ok.length ? `Stimmt schon: ${list(c.parts.ok)}. ` : ''}${c.parts.miss.length ? `Noch nicht: ${list(c.parts.miss)}.` : spotTxt || 'Der Unterschied liegt woanders.'}</p><p class="expl">${termify(ex.data.note)}</p>`;
    }
    else if (ex.type === 'gen') out += `<p class="expl">${termify(ex.data.note)}</p>`;
    // Nur eine Stelle anders, ohne geprüften Teil (der Satz hat keine Lücke): zuerst diese Stelle, dann die Regel des Satzes (seit 24.154.0)
    else if (tr && (item.note || tr.short)) { out += `${spotTxt && !vocabLine && !c.refl && !c.form ? `<p class="expl">${spotTxt.replace(/^Aber /, 'Nur ')}</p>` : ''}<p class="expl">${ruleHtml(noteOf(item) || tr.short, lang)}</p>${originLine}${tr.id !== 'eigene' ? `<button type="button" class="link more-l" data-a="topic" data-t="${tr.id}">Regel und Beispiele</button>` : ''}`; originShown = true; }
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
