/* ---------- Dialoge (seit 26.12.59) ----------
   Ein Gespräch zwischen zwei Leuten (data/dialoge.js), drei Schritte, jeder für sich wählbar:
   hear   Zuhören: Der Text bleibt verborgen, danach drei Fragen. Zählt für deine Hörstufe, beim ersten Mal.
   react  Reagieren: Das Gespräch hält an, bevor du dran bist. Drei richtig gebaute Sätze, einer passt; zu den anderen steht, warum nicht.
   role   Deine Rolle: ein Auftrag auf Deutsch, du sprichst oder schreibst, danach kommt das Original. Kein Urteil, denn es gibt zu viele
          richtige Fassungen: Die App zeigt beide nebeneinander und weist nur auf sichere Fehler hin (textHints).
   Nur mit Aufnahme, eine Datei je Dialog mit dem Anfang jeder Zeile. Geschriebenes wird nicht gespeichert. Ergebnis:
   DB.used.texts['sv:dlg-buss'] = { best, n, last, heard } wie bei den Lesetexten, dazu r (auf Anhieb gepasst) und me (Tag der Rolle). */
const dlgById = (lang, id) => DIALOGE[lang].find(d => d.id === id) || null;
const dlgRaw = d => d.s.join('\n'), dlgLine = (lang, d, i) => talParse(d.s[i], lang), dlgBody = (lang, d) => d.s.map((_, i) => dlgLine(lang, d, i).target).join(' ');
const dlgEntry = (lang, d) => { const e = tonEntry(`${lang}:dlg-${d.id}`, dlgRaw(d)); return e && e.t.length === d.s.length + 1 ? e : null; };
const dlgList = lang => DIALOGE[lang].filter(d => dlgEntry(lang, d));
const dlgReady = lang => tonCan() && dlgList(lang).length > 0;
// Schwierigkeit: Text, Tempo, Sprechweise, dazu ein Zuschlag für zwei Stimmen (docs/HOEREN.md)
const DLG_TWO = 0.25;
const dlgDiff = (lang, d) => { const e = dlgEntry(lang, d), b = dlgBody(lang, d), x = textDiff(lang, 'dlg-' + d.id, b, false, d.level); return { s:x.s, v:(e ? paceShift(tonTempo(lang, b, e)) : 0) + (STYLE[d.style] || 0) + DLG_TWO }; };
const dlgLevel = (lang, d) => { const x = dlgDiff(lang, d); return levelName(x.s + x.v); };
// Als Hörstück im Tagwerk (part_hoer.js): dieselben Felder wie ein Lesetext
const dlgText = (lang, d) => ({ id:'dlg-' + d.id, title:d.title, topic:d.topic, level:d.level, body:dlgRaw(d), q:d.q, keep:d.keep, dlg:d });
const pieceById = (lang, id) => { if (!/^dlg-/.test(id || '')) return textById(lang, id); const d = dlgById(lang, id.slice(4)); return d && dlgText(lang, d); };
const pieceDiff = (lang, t) => (t.dlg ? dlgDiff(lang, t.dlg) : textDiff(lang, t.id, t.body, true, t.level));
const dlgRec = (lang, d) => ((DB.used && DB.used.texts) || {})[`${lang}:dlg-${d.id}`] || null;
function dlgSave(D, d, f){ DB.used = DB.used || {}; const all = DB.used.texts = DB.used.texts || {}, k = `${D.lang}:dlg-${d.id}`; all[k] = Object.assign({}, all[k], f); logDay(D.lang, { secs:Math.min(900, Math.round((Date.now() - D.t0) / 1000)) }); D.t0 = Date.now(); save(); }
// Deine Zeile als Satz zum Nachsprechen: dlg-sv-buss-3
const DLG_ITEMS = new Map();
function dlgItem(id){
  const m = /^dlg-(sv|es)-(\w+)-(\d+)$/.exec(id || ''), d = m && dlgById(m[1], m[2]), i = m && Number(m[3]); if (!d || !d.s[i]) return undefined;
  if (!DLG_ITEMS.has(id)) DLG_ITEMS.set(id, { id, lang:m[1], target:dlgLine(m[1], d, i).target, de:d.de[i] || '', kind:'cloze', trap:'', dlg:{ d, i } });
  return DLG_ITEMS.get(id);
}

/* ----- Öffnen und abspielen ----- */
const DLG_STEPS = [['hear', 'Zuhören'], ['react', 'Reagieren'], ['role', 'Deine Rolle']];
const newDlg = (lang, id, step, back) => ({ lang, id, step, back:back || 'dlgs', slow:!!DB.settings.slowRead, on:-1, at:0, max:0, playing:false, show:false, quiz:false, end:false, qi:0, qde:-1, picks:{}, k:-1, first:[], tried:[], ok:false, ask:false, peek:false, open:false, text:{}, enter:false, t0:Date.now() });
// Weiter, wo du aufgehört hast; aus dem Tagwerk immer mit dem Zuhören
function dlgOpen(lang, id, back){
  const d = dlgById(lang, id); if (!d) return; dlgStop();
  const c = dlgRec(lang, d) || {}, step = back === 'run' || c.best == null ? 'hear' : c.r == null ? 'react' : c.me ? 'hear' : 'role';
  S.dlg = newDlg(lang, id, step, back); const e = dlgEntry(lang, d); if (e) clipPcm(e).catch(() => {}); goView('dlg');
}
let dlgTok = 0, dlgTimer = null;
function dlgStop(){ dlgTok++; if (dlgTimer) { clearInterval(dlgTimer); clearTimeout(dlgTimer); dlgTimer = null; } tellAwake(false); const D = S.dlg; if (!D || !D.playing) return; D.playing = false; D.on = -1; pauseClip(); try { if (canSpeak()) speechSynthesis.cancel(); } catch (e) {} }
const dlgDraw = () => { if (S.view === 'dlg') render(); };
/* Zeilen from bis vor to. Fehlt die Datei (ohne Netz, nie geladen), liest die Stimme des Geräts, dann eben eine für beide. */
function dlgPlay(from, to, after){
  const D = S.dlg, d = dlgById(D.lang, D.id), e = dlgEntry(D.lang, d); stopSound(); dlgStop();
  const tok = ++dlgTok, live = () => tok === dlgTok && S.dlg === D && D.playing, line = i => { D.on = D.at = i; D.max = Math.max(D.max, i); dlgDraw(); };
  const end = () => { clearInterval(dlgTimer); D.playing = false; D.on = -1; D.at = to; D.max = Math.max(D.max, to); tellAwake(false); if (after) after(); dlgDraw(); };
  const dev = i => { if (!live()) return; if (i >= to) { end(); return; } line(i); sayThen(dlgLine(D.lang, d, i).target, LANG[D.lang].tts, D.slow ? VOICE_SLOW : voiceRate(D.lang), () => { if (live()) dlgTimer = setTimeout(() => dev(i + 1), 350); }); };
  D.playing = true; tellAwake(true); line(from);
  (e ? clipPart(e, from, to, dlgLine(D.lang, d, from).target) : Promise.reject(new Error('keine Aufnahme'))).then(({ el, a, b, off }) => {
    if (!live()) return; let on = false; const t = e.t;
    audioEl = el; el.onended = null; el.playbackRate = D.slow ? TON_SLOW : 1; el.currentTime = a;
    // Am Ende des Ausschnitts meldet der Browser auch eine Pause; sonst von außen angehalten: Anruf, Kopfhörer
    el.onpause = () => { if (!on || !el.paused || !live()) return; if (el.ended) { on = false; end(); return; } dlgStop(); dlgDraw(); };
    return el.play().then(() => {
      if (!live()) return; on = true; clearInterval(dlgTimer);
      dlgTimer = setInterval(() => {
        if (!live()) return; const now = el.currentTime + off; if (el.currentTime >= b || el.ended) { on = false; el.pause(); end(); return; }
        let i = D.on; while (i < to - 1 && now >= t[i + 1] - 0.03) i++; if (i !== D.on) line(i);
      }, 40);
    });
  }).catch(err => { if (!live() || (err && err.name === 'AbortError')) return; if (err && err.name === 'NotAllowedError') { dlgStop(); dlgDraw(); return; } if (canSpeak()) dev(D.at); else { dlgStop(); D.show = true; dlgDraw(); } });
}

/* ----- Ansichten ----- */
const dlgState = c => (!c ? '' : c.me ? 'alle drei Schritte' : c.r != null ? 'zwei Schritte' : c.best != null ? `${c.best} von 3` : '');
function viewDlgs(){
  const lang = S.lang; if (!TON.list) tonList().then(() => { if (S.view === 'dlgs') render(); });
  const far = d => hearFit(lang, dlgDiff(lang, d)), list = dlgList(lang).sort((a, b) => far(a) - far(b));
  return backBar('Dialoge') + `<p class="lead-s">Zuhören, reagieren, eine Rolle übernehmen. Du kannst nach jedem Schritt aufhören.</p><div class="tgrid2">${list.map(d => { const st = dlgState(dlgRec(lang, d));
    return `<button type="button" class="tcard" data-a="dlgopen" data-id="${d.id}"><span class="tchips"><span class="tag">${esc(d.topic)}</span><span class="tag">${dlgLevel(lang, d)}</span>${st ? `<span class="tstate">${st}</span>` : ''}</span><span class="ttitle" lang="${lang}">${esc(d.title)}</span><span class="tteaser dl-sit">${esc(d.sit)}</span></button>`; }).join('')}</div>`;
}
// Spur: ein Balken je Zeile, oben der andere, unten du
const dlgTrack = (D, d) => d.s.map((s, i) => `<i class="dp ${i % 2 ? 'dl-me' : 'dl-you'}${D.on === i ? ' on' : i < D.max ? ' t' : ''}" style="--n:${s.split(' ').length}"></i>`).join('');
const dlgPlayer = (D, d, sub) => `<div class="dplayer"><button type="button" class="pbtn play" data-a="dlgplay" aria-label="${D.playing ? 'Pause' : 'Abspielen'}">${D.playing ? PICO.pause : PICO.play}</button><div class="dmid"><div class="dtrack dl-track" aria-hidden="true">${dlgTrack(D, d)}</div><p class="dsub">${sub}</p></div><button type="button" class="pbtn" data-a="dlgslow" aria-pressed="${D.slow}" aria-label="Langsam">${PICO.slow}</button></div>`;
const dlgSayBtn = (D, i) => `<button type="button" class="speak${D.on === i ? ' on' : ''}" data-a="dlgsay" data-i="${i}" aria-label="Zeile anhören">${ICON}</button>`;
const dlgSaid = (lang, P) => (P.say.size ? `<p class="dl-said"><span class="lbl-s">Gesprochen</span> <span lang="${lang}">${P.html}</span></p>` : '');
// Das ganze Gespräch zum Nachlesen; mit deinen Fassungen darunter, wo du geschrieben hast
function dlgScript(D, d){
  const lang = D.lang;
  return `<ul class="nz dl-all" data-here="text:${lang}:dlg-${d.id}">${d.s.map((_, i) => { const P = dlgLine(lang, d, i), u = (D.text[i] || '').trim(), [mo, mu] = u ? tellMarks(P.target, u) : [new Set(), new Set()];
    return `<li${i % 2 ? ' class="dl-me"' : ''}>${dlgSayBtn(D, i)}<div class="nz-b"><p class="dl-n">${esc(d.who[i % 2])}${i % 2 ? ' (du)' : ''}</p><p class="nz-o" lang="${lang}">${tellText(P.target, lang, mo)}</p>${dlgSaid(lang, P)}${u ? `<p class="nz-u"><span class="nz-du">Du</span><span lang="${lang}">${tellText(u, lang, mu)}</span></p>` : ''}</div></li>`; }).join('')}</ul>`;
}
const dlgHints = (lang, text) => { const hs = text ? textHints(lang, text) : []; return hs.length ? `<p class="pop-sub">Prüf mal</p><ul class="whints">${hs.map(h => `<li><span class="wh-at" lang="${lang}">${esc(h.at)}</span><span class="wh-m">${termify(h.msg)}</span>${trapMeta(lang, h.topic) ? `<button type="button" class="link" data-a="topic" data-t="${h.topic}">Regel ansehen</button>` : ''}</li>`).join('')}</ul>` : ''; };
const dlgDots = (n, k, cls) => `<span class="sdots">${Array.from({ length:n }, (_, i) => `<i class="${cls(i) || (i === k ? 'on' : '')}"></i>`).join('')}</span>`;
const dlgBar = (l, r) => `<div class="actionbar"><div class="in">${l}${r}</div></div>`;
const dlgBtn = (a, t, main, x) => `<button type="button" class="${main ? 'primary' : 'ghost'}" data-a="${a}"${x || ''}>${t}</button>`;
// Am Ende eines Schritts: aufhören oder der nächste. Im Tagwerk ist „Weiter“ der Hauptweg, mehr ist freiwillig
function dlgOut(D, next){
  const go = next && DLG_STEPS.find(x => x[0] === next), more = go && dlgBtn('dlgstep', D.back === 'run' ? go[1] : `Weiter: ${go[1]}`, D.back !== 'run', ` data-v="${next}"`);
  if (D.back === 'run') return dlgBar(more || '', dlgBtn('hoerdone', 'Weiter', true));
  return dlgBar(dlgBtn('tab', 'Fertig', !more, ` data-v="${D.back}"`), more || '');
}
function dlgHearHtml(D, d){
  const lang = D.lang, n = d.q.length, score = Object.values(D.picks).filter(i => i === 0).length;
  if (D.end) {
    const own = new Set((DB.own[lang] || []).map(o => o.id));
    return `<section class="tdone${D.enter ? ' enter' : ''}"><p class="tdone-h">${score === n ? 'Alles verstanden.' : `${score} von ${n} richtig.`}</p><p class="keep-h">Zum Merken</p><div class="rows mt-8">${d.keep.map(([s, de], i) => `<div class="row static"><span class="txt"><span class="rt" lang="${lang}">${esc(s)}</span><span class="rd">${esc(de)}</span></span>${own.has(lang + ':own:' + hash(s)) ? '<span class="kadd on">✓ Im Tagwerk</span>' : `<button type="button" class="kadd" data-a="dlgkeep" data-k="${i}" aria-label="Satz ins Tagwerk übernehmen">Ins Tagwerk</button>`}</div>`).join('')}</div></section>
      <h2 class="grp">Zum Nachlesen</h2>${dlgScript(D, d)}${dlgOut(D, 'react')}`;
  }
  const player = dlgPlayer(D, d, `<span>${D.quiz ? 'Noch einmal hören' : D.max >= d.s.length ? 'Gehört' : `${esc(d.who[0])} und ${esc(d.who[1])}`}</span>${D.quiz ? '' : `<button type="button" class="link" data-a="dlgshow">${D.show ? 'Verbergen' : 'Text zeigen'}</button>`}`);
  if (!D.quiz) return player + (D.show ? dlgScript(D, d) : '<p class="hint nz-how">Hör zuerst nur zu: Worum geht es, was wollen die beiden? Danach kommen drei Fragen.</p>') + dlgBar('', dlgBtn('dlgquiz', D.max >= d.s.length ? 'Zu den Fragen' : 'Fragen jetzt', D.max >= d.s.length));
  const k = D.qi, { q, opts, tl } = textQ(d.q[k], lang, D.qde === k), picked = D.picks[k], src = d.s.findIndex((_, i) => dlgLine(lang, d, i).target.includes(d.q[k][2]));
  return player + `<section class="tq${picked == null ? '' : ' answered'}${D.enter ? ' enter' : ''}" aria-live="polite" data-here="text:${lang}:dlg-${d.id}">
      <div class="tq-head"><span>Frage ${k + 1} von ${n}${tl ? ' <button type="button" class="link dim" data-a="dlgde">Auf Deutsch</button>' : ''}</span>${dlgDots(n, k, i => (D.picks[i] == null ? '' : D.picks[i] === 0 ? 'ok' : 'bad'))}</div>
      <p class="tq-q${tl ? ' wordrow' : ''}"${tl ? ` lang="${lang}"` : ''}>${tl ? linkWords(q, lang) : esc(q)}</p>
      <div class="tq-o">${optionOrder('dlg-' + d.id, k, opts.length).map(i => (picked == null ? `<button type="button" class="tq-b" data-a="dlgpick" data-i="${i}"${tl ? ` lang="${lang}"` : ''}>${esc(opts[i])}</button>` : `<div class="tq-b${i === 0 ? ' right' : i === picked ? ' wrong' : ' dim'}${tl ? ' wordrow' : ''}"${tl ? ` lang="${lang}"` : ''}>${tl ? linkWords(opts[i], lang) : esc(opts[i])}</div>`)).join('')}</div>
      ${picked != null && src >= 0 ? `<div class="dl-src">${dlgSayBtn(D, src)}<p class="tq-src"><span class="lbl-s">${esc(d.who[src % 2])}</span> <span lang="${lang}">${linkWords(dlgLine(lang, d, src).target, lang)}</span></p></div>` : ''}
    </section>${picked == null ? '' : dlgBar('', dlgBtn('dlgnext', k + 1 < n ? 'Nächste Frage' : 'Ergebnis', true))}`;
}
// Was der andere gerade gesagt hat, erst auf Wunsch zu lesen
const dlgPeek = (D, d, i) => (D.peek ? `<div class="dl-src">${dlgSayBtn(D, i)}<p class="tq-src"><span class="lbl-s">${esc(d.who[0])}</span> <span lang="${D.lang}">${linkWords(dlgLine(D.lang, d, i).target, D.lang)}</span></p></div>` : `<p class="dl-peek"><button type="button" class="link" data-a="dlgpeek">Letzten Satz zeigen</button></p>`);
function dlgReactHtml(D, d){
  const lang = D.lang, n = d.pick.length, good = D.first.filter(Boolean).length;
  if (D.k < 0) return `<p class="lead-s dl-lead">Das Gespräch hält an, wenn du dran bist. Wähl die Antwort, die passt. Die anderen beiden sind auch richtig gebaut, sie antworten nur auf etwas anderes.</p>${dlgBar('', dlgBtn('dlggo', 'Los', true))}`;
  if (D.end) return `<section class="tdone${D.enter ? ' enter' : ''}"><p class="tdone-h">${good === n ? 'Alle drei auf Anhieb.' : `${good} von ${n} auf Anhieb.`}</p></section><h2 class="grp">Zum Nachlesen</h2>${dlgScript(D, d)}${dlgOut(D, 'role')}`;
  const { at, no } = d.pick[D.k], opts = [dlgLine(lang, d, at).target, no[0][0], no[1][0]], last = D.k + 1 === n;
  const head = `<div class="tq-head"><span>Antwort ${D.k + 1} von ${n}</span>${dlgDots(n, D.k, i => (D.first[i] == null ? '' : D.first[i] ? 'ok' : 'bad'))}</div>`;
  const opt = i => (D.ok && i === 0 ? `<div class="tq-b right wordrow" lang="${lang}">${linkWords(opts[0], lang)}</div>` : D.tried.includes(i) ? `<div class="tq-b wrong" data-n="${i}"><span class="wordrow" lang="${lang}">${linkWords(opts[i], lang)}</span><span class="dl-why">${termify(no[i - 1][1])}</span></div>` : D.ok ? `<div class="tq-b dim wordrow" lang="${lang}">${linkWords(opts[i], lang)}</div>` : `<button type="button" class="tq-b" data-a="dlgre" data-i="${i}" lang="${lang}">${esc(opts[i])}</button>`);
  return dlgPlayer(D, d, `<span>${D.playing && !D.ok ? `${esc(d.who[Math.max(0, D.on) % 2])} spricht …` : D.ok ? 'Passt' : 'Du bist dran'}</span>`) + (D.ask
    ? `<section class="tq${D.enter ? ' enter' : ''}" aria-live="polite" data-here="text:${lang}:dlg-${d.id}">${head}<p class="tq-q">Was antwortest du?</p>${dlgPeek(D, d, at - 1)}<div class="tq-o">${optionOrder(`dlg-${d.id}-r`, D.k, 3).map(opt).join('')}</div></section>${D.ok ? dlgBar('', dlgBtn('dlgnext', last ? 'Ergebnis' : 'Weiter hören', true)) : ''}`
    : dlgBar('', dlgBtn('dlgask', 'Jetzt antworten', false)));
}
function dlgRoleHtml(D, d){
  const lang = D.lang, me = d.s.map((_, i) => i).filter(i => i % 2), n = me.length, i = me[D.k];
  if (D.k < 0) return `<p class="lead-s dl-lead">Du bist ${esc(d.who[1])}. ${esc(d.who[0])} spricht, du antwortest, laut oder schriftlich. Bewertet wird nichts: Danach steht das Original neben deiner Fassung.</p>${dlgBar('', dlgBtn('dlggo', 'Los', true))}`;
  if (D.end) {
    const wrote = me.some(x => (D.text[x] || '').trim()), rest = dlgList(lang).filter(x => x.id !== d.id && !(dlgRec(lang, x) || {}).me);
    return `<p class="lead-s nz-sum">${wrote ? 'Kräftig ist, was nur in einer der beiden Fassungen steht. Anders heißt nicht falsch.' : 'Das ganze Gespräch zum Nachlesen.'}</p>${dlgScript(D, d)}<h2 class="grp">Weiter üben</h2><div class="rows">${canSpeak() || dlgEntry(lang, d) ? row('dlgsh', 'Deine Zeilen nachsprechen', 'Mit Aussprachehilfen', '', 'shadow') : ''}${rest.length && !fromRun(D.back) ? row('dlgopen', 'Nächster Dialog', rest[0].title, ` data-id="${rest[0].id}"`, 'dlg') : ''}</div>${dlgOut(D)}`;
  }
  const P = dlgLine(lang, d, i), u = (D.text[i] || '').trim(), [mo, mu] = D.open && u ? tellMarks(P.target, u) : [new Set(), new Set()];
  return dlgPlayer(D, d, `<span>${D.playing ? `${esc(d.who[Math.max(0, D.on) % 2])} spricht …` : D.open ? 'Das Original' : 'Du bist dran'}</span>`) + `<section class="tq${D.enter ? ' enter' : ''}" data-here="text:${lang}:dlg-${d.id}"><div class="tq-head"><span>Zeile ${D.k + 1} von ${n}</span>${dlgDots(n, D.k, x => (x < D.k ? 'past' : ''))}</div>
      ${dlgPeek(D, d, i - 1)}<p class="tq-q">${esc(d.cue[i])}</p>
      ${D.open ? `<div class="dl-src">${dlgSayBtn(D, i)}<div class="nz-b"><p class="nz-o" lang="${lang}">${tellText(P.target, lang, mo)}</p>${dlgSaid(lang, P)}${u ? `<p class="nz-u"><span class="nz-du">Du</span><span lang="${lang}">${tellText(u, lang, mu)}</span></p>` : ''}</div></div>${dlgHints(lang, u)}`
        : `<textarea id="dtext" class="tw" lang="${lang}" rows="2" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" aria-label="Deine Antwort" placeholder="Sag es laut oder schreib es hier">${esc(D.text[i] || '')}</textarea>${charbar(lang)}`}
    </section>` + (D.open ? dlgBar('', dlgBtn('dlgnext', D.k + 1 < n ? 'Weiter' : 'Ganzes Gespräch', true)) : dlgBar('', dlgBtn('dlgorig', 'Original hören', true)));
}
function viewDlg(){
  const D = S.dlg, d = D && dlgById(D.lang, D.id); if (!d) return backBar('Dialoge', 'dlgs') + '<p class="lead">Kein Dialog geöffnet.</p>';
  const lang = D.lang, c = dlgRec(lang, d) || {}, done = { hear:c.best != null, react:c.r != null, role:!!c.me };
  const h = backBar(fromRun(D.back) ? 'Zuhören' : 'Dialoge', D.back) + `<header class="rhero"><div class="tchips"><span class="tag">${esc(d.topic)}</span><span class="tag">${dlgLevel(lang, d)}</span></div><h1 class="rtitle" lang="${lang}">${hangLead(esc(d.title))}</h1>${D.quiz || D.k >= 0 ? '' : `<p class="hint dl-sit">${esc(d.sit)}</p>`}</header>
    <div class="seg3 dl-steps" role="radiogroup" aria-label="Schritt">${DLG_STEPS.map(([k, l]) => `<button type="button" role="radio" aria-checked="${D.step === k}" data-a="dlgstep" data-v="${k}"${done[k] ? ' class="dl-done"' : ''}>${l}${done[k] ? '<span class="sr-only">, erledigt</span>' : ''}</button>`).join('')}</div>
    ${D.step === 'hear' ? dlgHearHtml(D, d) : D.step === 'react' ? dlgReactHtml(D, d) : dlgRoleHtml(D, d)}`;
  D.enter = false; return h;
}

/* ----- Tippen ----- */
function dlgCmd(a, b){
  if (a === 'dlgs') { goView('dlgs'); return; }
  if (a === 'dlgopen') {
    const end = b.dataset.back === 'runDone' && S.run; if (end) S.endY = window.scrollY;
    dlgOpen(end ? S.run.lang : S.lang, b.dataset.id, end ? 'runDone' : null); return;
  }
  const D = S.dlg, d = D && dlgById(D.lang, D.id), ta = $('#dtext'); if (!d) return;
  const n = d.s.length, me = 2 * D.k + 1, from = () => (D.k ? d.pick[D.k - 1].at + 1 : 0), top = sel => { render(); followSentence(sel || '.tq'); };
  if (ta && D.step === 'role') D.text[me] = ta.value;
  // Bis zu deiner Stelle abspielen, dann bist du dran
  const lead = () => { if (D.step === 'react') dlgPlay(from(), d.pick[D.k].at, () => { if (!D.ask) D.enter = D.ask = true; }); else dlgPlay(2 * D.k, 2 * D.k + 1); }; // D.k kann sich seit dem Tippen geändert haben, me nicht
  if (a === 'dlgplay') {
    if (D.playing) { dlgStop(); render(); return; }
    if (D.step === 'hear') { dlgPlay(D.at >= n ? 0 : D.at, n, () => { if (!D.quiz && !D.end) { D.quiz = D.enter = true; setTimeout(() => { if (S.dlg === D && S.view === 'dlg') followSentence('.tq'); }, 0); } }); return; }
    if (D.step === 'react' && D.ok) dlgPlay(d.pick[D.k].at, d.pick[D.k].at + 1); else if (D.step === 'role' && D.open) dlgPlay(me - 1, me + 1); else lead();
    return;
  }
  if (a === 'dlgsay') { const i = Number(b.dataset.i), at = D.at, on = D.playing && D.on === i; dlgStop(); if (on) { render(); return; } dlgPlay(i, i + 1, () => { D.at = at; }); return; }
  if (a === 'dlgslow') { D.slow = !D.slow; DB.settings.slowRead = D.slow; save(); if (D.playing && audioEl && !audioEl.paused) audioEl.playbackRate = D.slow ? TON_SLOW : 1; render(); return; }
  if (a === 'dlgpeek') { D.peek = true; render(); return; }
  if (a === 'dlgkeep') {
    const kp = d.keep[Number(b.dataset.k)], id = D.lang + ':own:' + hash(kp[0]);
    if (!DB.own[D.lang].some(o => o.id === id)) DB.own[D.lang].push({ id, de:kp[1], target:kp[0], created:today(), src:'text' });
    save(); buildBank(); render(); return;
  }
  dlgStop();
  if (a === 'dlgstep') { S.dlg = Object.assign(newDlg(D.lang, D.id, b.dataset.v, D.back), { t0:D.t0 }); render(); window.scrollTo(0, 0); }
  else if (a === 'dlgsh') { shStart(D.lang, d.s.map((_, i) => `dlg-${D.lang}-${d.id}-${i}`).filter((_, i) => i % 2)); shAutoHear(); goView('shadow'); }
  else if (a === 'dlgshow') { D.show = !D.show; if (D.show) D.seen = true; render(); }
  else if (a === 'dlgquiz') { D.quiz = D.enter = true; top(); }
  else if (a === 'dlgde') { D.qde = D.qi; render(); }
  else if (a === 'dlgpick') {
    if (D.picks[D.qi] != null) return; D.picks[D.qi] = Number(b.dataset.i); buzz(D.picks[D.qi] === 0 ? 'ok' : 'bad');
    if (D.qi + 1 === d.q.length) {
      const score = Object.values(D.picks).filter(i => i === 0).length, c = dlgRec(D.lang, d) || {};
      // Nur gehört, zum ersten Mal: sagt etwas über dein Hören (wie readCmd)
      if (!c.n && !D.seen) hearNote(D.lang, dlgDiff(D.lang, d), score / d.q.length, 1 / 3, 1.5);
      dlgSave(D, d, { best:Math.max(c.best || 0, score), n:(c.n || 0) + 1, last:today(), heard:true });
    }
    render(); keepAboveBar('.tq .dl-src');
  }
  else if (a === 'dlggo') { D.k = 0; D.enter = true; lead(); }
  else if (a === 'dlgask') { D.ask = D.enter = true; top(); }
  else if (a === 'dlgre') {
    const i = Number(b.dataset.i), at = d.pick[D.k].at; if (D.ok || D.tried.includes(i)) return;
    if (D.first[D.k] == null) D.first[D.k] = i === 0; buzz(i === 0 ? 'ok' : 'bad');
    if (i) { D.tried.push(i); render(); keepAboveBar(`.tq-b.wrong[data-n="${i}"]`); return; }
    D.ok = true; if (D.k + 1 === d.pick.length) { const c = dlgRec(D.lang, d) || {}; dlgSave(D, d, { r:Math.max(c.r || 0, D.first.filter(Boolean).length) }); }
    dlgPlay(at, D.k + 1 === d.pick.length ? n : at + 1); keepAboveBar('.tq-b.right');
  }
  else if (a === 'dlgorig') { D.open = D.peek = true; dlgPlay(me, me + 1); }
  else if (a === 'dlgnext') {
    if (D.step === 'hear') { if (D.qi + 1 < d.q.length) { D.qi++; D.enter = true; top(); } else { D.end = D.enter = true; render(); window.scrollTo(0, 0); } return; }
    const last = D.step === 'react' ? D.k + 1 === d.pick.length : me + 2 > n - 1;
    if (last) { D.end = D.enter = true; if (D.step === 'role') dlgSave(D, d, { me:today() }); render(); window.scrollTo(0, 0); return; }
    D.k++; Object.assign(D, { ok:false, ask:false, open:false, peek:false, tried:[], enter:true }); lead(); window.scrollTo(0, 0);
  }
}
