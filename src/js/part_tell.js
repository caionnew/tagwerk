/* ---------- Nacherzählen (seit 26.12.45): Geschichte hören, aus dem Kopf aufschreiben, mit dem Original vergleichen ----------
   Drei Schritte in S.tell.step: hear (Text verborgen, „Lieber lesen“ zeigt ihn), write (nur das Feld), done (Satz für Satz nebeneinander).
   Kein Urteil über das Ganze: Ob eine freie Fassung stimmt, weiß die App nicht. Sie zeigt, was erzählt ist, und macht in Sätzen, die sich
   ähneln, die Wörter kräftig, die nur in einer der beiden Fassungen stehen.
   DB.tell[sprache] = { id, text, at:{ id:Tag } }: Entwurf und wann welche Geschichte zuletzt dran war. Der fertige Text wird nicht gespeichert. */
let tellToken = 0, tellTimer = null, tellSave = null, tellWake = null;
const tellDB = lang => { DB.tell = DB.tell || {}; return DB.tell[lang] = DB.tell[lang] || { at:{} }; };
const tellStory = T => TELL[T.lang].find(x => x.id === T.id);
// Nächste Geschichte: erst alle noch nicht erzählten in ihrer Reihenfolge, dann die am längsten vergangene. Sind alle aufgenommen, unter
// den gleich lange vergangenen die, deren Tempo zu deiner Stufe im Hördiktat passt: 1 die ruhigste, 5 die schnellste (je Sprache eigen)
const tellBody = s => s.s.join(' '), tellRec = (lang, s) => tonEntry(`${lang}:nz-${s.id}`, tellBody(s));
function tellNext(lang, not){
  const at = tellDB(lang).at || {}, list = TELL[lang], from = Math.max(0, list.findIndex(x => x.id === not) + 1);
  const some = list.slice(from).concat(list.slice(0, from)).filter(x => x.id !== not).sort((a, b) => (at[a.id] || '').localeCompare(at[b.id] || ''));
  const same = some.filter(x => (at[x.id] || '') === (at[some[0].id] || '')); if (!same.every(x => tellRec(lang, x))) return some[0].id;
  return same.map(x => [x.id, tonTempo(lang, tellBody(x), tellRec(lang, x))]).sort((a, b) => a[1] - b[1])[Math.round((dictLevel(lang) - 1) / 4 * (same.length - 1))][0];
}
const newTell = (lang, id, text) => ({ lang, id, step:text ? 'write' : 'hear', text:text || '', old:!!text, plays:0, si:0, heard:0, playing:false, slow:!!DB.settings.slowRead, read:!canSpeak(), key:false, lt:null, cmp:null, t0:Date.now(), logged:false });
// Geschichte öffnen; gibt es eine Aufnahme, lädt sie schon. Ohne Stimme auf dem Gerät macht erst sie das Hören möglich
function tellStart(lang, id, text){
  tonClose(S.tell); const T = S.tell = newTell(lang, id, text), s = tellStory(T).s;
  tonOpen(T, `${lang}:nz-${id}`, s.join(' '), s.length, () => S.tell === T, () => { if (T.read && !T.plays && T.step === 'hear' && !canSpeak()) { T.read = false; if (S.view === 'tell') render(); } });
}
function tellKeep(){
  const T = S.tell; clearTimeout(tellSave); if (!T || S.view !== 'tell' || T.step === 'done') return;
  Object.assign(tellDB(T.lang), { id:T.id, text:T.text });
}
// Der Bildschirm bleibt an, solange vorgelesen wird (gut 40 Sekunden ohne Antippen)
function tellAwake(on){
  if (!on) { try { if (tellWake) tellWake.release(); } catch (e) {} tellWake = null; return; }
  try { if (!tellWake && navigator.wakeLock) navigator.wakeLock.request('screen').then(l => { if (S.tell && S.tell.playing) tellWake = l; else l.release(); }).catch(() => {}); } catch (e) {}
}
function tellStop(){ tellAwake(false); tellToken++; clearTimeout(tellTimer); if (S.tell) { S.tell.playing = false; tonPause(S.tell); } try { if (canSpeak()) speechSynthesis.cancel(); } catch (e) {} }
// how 'tts': bei der Stimme des Geräts bleiben, auch wenn inzwischen eine Aufnahme da ist (wie readPlay)
function tellPlay(how){
  const T = S.tell, s = tellStory(T).s;
  T.playing = true; tellAwake(true);
  const tok = ++tellToken, live = () => tok === tellToken && S.tell === T && T.playing;
  if (S.view === 'tell') render();
  const end = () => { T.heard = s.length; T.si = 0; T.plays++; T.playing = false; tellAwake(false); render(); };
  if (how !== 'tts' && T.tonWait) { T.tonWait.then(() => { if (live()) tellPlay(); }); return; }
  if (how !== 'tts' && T.ton) {
    tonRun(T, tellStory(T).t, { live, step(i){ T.heard = Math.max(T.heard, i); if (S.view === 'tell') render(); }, end, lost(){ tellPlay('tts'); }, halt(){ tellStop(); if (S.view === 'tell') render(); } });
    return;
  }
  sayThen(s[T.si], LANG[T.lang].tts, T.slow ? 0.72 : 0.92, () => {
    if (!live()) return;
    clearTimeout(tellTimer);
    tellTimer = setTimeout(() => {
      if (!live()) return;
      T.si++; T.heard = Math.max(T.heard, T.si);
      if (T.si < s.length) tellPlay('tts'); else end();
    }, 650);
  });
}

/* ----- Vergleich ----- */
// Wörter, an denen man einen Satz erkennt: Grundformen ohne Funktionswörter und ohne Allerweltsverben (sig, ta, haber, tener)
const TELL_STOP = new Set('sig mig dig honom oss dem dess sedan sen då igen upp ut ner in fram ta få ha bli kunna skola vilja måste komma gå allt haber tener ser estar ir hacer poder querer nos les sus mis ella ellos otro todo ese este eso cuando donde ya solo luego'.split(' '));
const tellKeys = (lang, s) => new Set(wTokens(s).map(w => { const e = lookupWord(lang, w); return ((e && e.l) || w).toLowerCase(); }).filter(w => w.length > 2 && !W_STOP.has(w) && !TELL_STOP.has(w)));
// Ordnet jeden eigenen Satz einem oder mehreren Sätzen des Textes zu. Ein Wort zählt weniger, wenn es in vielen Sätzen des Textes steht (Namen).
// blocks: [{ o:[Satznummern], gap:[davon nicht erzählt], u:[eigene] }], extra: eigene ohne Gegenstück, told: wie viele Sätze des Textes erzählt sind
function tellCompare(lang, orig, text){
  const mine = sentSplit(text), O = orig.map(s => tellKeys(lang, s)), U = mine.map(s => tellKeys(lang, s));
  const w = k => 1 / Math.max(1, O.filter(o => o.has(k)).length), sum = ks => [...ks].reduce((a, k) => a + w(k), 0);
  const both = (u, o) => sum([...u].filter(k => o.has(k))), common = (u, o) => [...u].filter(k => o.has(k)).length;
  const best = U.map((u, j) => {
    let b = -1, top = 0.25;
    O.forEach((o, i) => { const sc = both(u, o) / Math.sqrt(Math.max(0.1, sum(u)) * Math.max(0.1, sum(o))) + 0.1 * (1 - Math.abs(i / Math.max(1, O.length - 1) - j / Math.max(1, U.length - 1))); if (both(u, o) >= 0.5 && sc > top && (common(u, o) > 1 || sc >= 0.4)) { top = sc; b = i; } }); // ein einzelnes gemeinsames Wort (dag) reicht nur in kurzen Sätzen
    return b;
  });
  // Ein eigener Satz ohne gemeinsame Wörter gehört in die Lücke, wenn zwischen seinen Nachbarn genau ein Satz fehlt
  best.forEach((b, j) => {
    if (b >= 0) return;
    const prev = j ? best[j - 1] : -1, next = j < best.length - 1 ? best[j + 1] : O.length;
    if ((j === 0 || prev >= 0) && next - prev === 2 && !best.includes(prev + 1)) best[j] = prev + 1;
  });
  // Fasst ein eigener Satz mehrere zusammen, gehören die dazu, die sonst niemand erzählt und von denen er genug enthält
  const into = O.map((_, i) => (best.includes(i) ? i : -1));
  O.forEach((o, i) => {
    if (into[i] >= 0) return;
    let top = 0.28;
    best.forEach((b, j) => { if (b < 0) return; const s = both(U[j], o), c = s / Math.max(0.1, sum(o)), n = common(U[j], o); if (c > top && (n > 1 || c >= 0.5)) { top = c; into[i] = b; } });
  });
  // Blöcke in der Folge des Textes; was dazwischen fehlt, bleibt an seiner Stelle und steht als nicht erzählt da (gap)
  const blocks = []; let at = 0;
  while (at < O.length) {
    let end = at; for (let i = at; i <= end; i++) if (into[i] >= 0) end = Math.max(end, into.lastIndexOf(into[i]), into[i]);
    const o = into.map((_, i) => i).slice(at, end + 1), heads = new Set(o.map(i => into[i]));
    blocks.push({ o, gap:o.filter(i => into[i] < 0), u:best.flatMap((b, j) => (b >= 0 && heads.has(b) ? [j] : [])) }); at = end + 1;
  }
  return { mine, blocks, extra:best.flatMap((b, j) => (b < 0 ? [j] : [])), told:into.filter(b => b >= 0).length, words:wTokens(text).length };
}
// Kräftig, was nur in einer Fassung steht; bei mehr als 60 % ist der Satz frei erzählt, dann bleibt er ruhig
function tellMarks(a, b){
  const A = wTokens(a), B = wTokens(b), miss = (x, y) => new Set(x.filter(w => !y.includes(w))), ma = miss(A, B), mb = miss(B, A);
  const free = A.filter(w => ma.has(w)).length > 0.6 * A.length;
  return free ? [new Set(), new Set()] : [ma, mb];
}
const tellText = (s, lang, marks) => s.split(' ').map(x => {
  const m = wordParts(x); if (!m.core) return esc(x);
  const on = wTokens(m.core).some(w => marks.has(w)), t = esc(m.core);
  return `${esc(m.pre)}<span data-a="lookup" data-w="${esc(m.core)}">${on ? `<b>${t}</b>` : t}</span>${esc(m.post)}`;
}).join(' ');
function tellDoneHtml(T, story){
  const lang = T.lang, C = T.cmp, hints = textHints(lang, T.text), names = properNames(lang), own = new Set(wTokens(story.s.join(' ')));
  const unknown = [...new Set(wTokens(T.text).filter(w => w.length > 2 && !own.has(w) && !names.has(w) && !lookupWord(lang, w)))].slice(0, 8);
  const li = x => {
    const o = x.o.map(i => story.s[i]).join(' '), u = x.u.map(j => C.mine[j]).join(' '), [mo, mu] = u ? tellMarks(x.o.filter(i => !x.gap.includes(i)).map(i => story.s[i]).join(' '), u) : [new Set(), new Set()];
    return `<li>${speakBtn(o, lang)}<div class="nz-b"><p class="nz-o" lang="${lang}">${x.o.map(i => (u && x.gap.includes(i) ? `<span class="nz-gap">${tellText(story.s[i], lang, new Set())}</span>` : tellText(story.s[i], lang, mo))).join(' ')}</p>${u ? `<p class="nz-u"><span class="nz-du">Du</span><span lang="${lang}">${tellText(u, lang, mu)}</span></p>` : '<p class="nz-u none">Nicht erzählt</p>'}</div></li>`;
  };
  const n = story.s.length;
  return `<p class="lead-s nz-sum">${C.told === n ? `Alle ${n} Sätze erzählt` : `${C.told} von ${n} Sätzen erzählt`}, ${plural(C.words, 'Wort', 'Wörter')}. Kräftig ist, was nur in einer der beiden Fassungen steht. Anders heißt nicht falsch.</p>
    <ul class="nz">${C.blocks.map(li).join('')}</ul>
    ${C.extra.length ? `<p class="pop-sub">Nur bei dir</p><ul class="nz-x" lang="${lang}">${C.extra.map(j => `<li>${tellText(C.mine[j], lang, new Set())}</li>`).join('')}</ul>` : ''}
    ${story.h ? `<p class="pop-sub">Hintergrund</p><p class="hint nz-h">${ruleHtml(story.h, lang)}</p>` : ''}
    ${hints.length ? `<p class="pop-sub">Prüf mal</p><ul class="whints">${hints.map(h => `<li><span class="wh-at" lang="${lang}">${esc(h.at)}</span><span class="wh-m">${termify(h.msg)}</span>${trapMeta(lang, h.topic) ? `<button type="button" class="link" data-a="topic" data-t="${h.topic}">Regel ansehen</button>` : ''}</li>`).join('')}</ul>` : ''}
    ${unknown.length ? `<p class="hint">Nicht im Wörterbuch, vielleicht vertippt: <span lang="${lang}">${esc(unknown.join(', '))}</span>.</p>` : ''}
    ${T.lt === 'loading' ? '<p class="hint"><span class="dots">Wird geprüft</span></p>' : typeof T.lt === 'string' ? `<p class="hint">${esc(T.lt)}</p>` : T.lt ? `<p class="pop-sub">Online geprüft</p>${ltHtml(T.text, T.lt, lang, false)}<p class="src">Geprüft von <a href="https://languagetool.org" target="_blank" rel="noopener">LanguageTool</a>. Dein Text wurde dafür an LanguageTool gesendet.</p>` : ''}
    <p class="vocab"><button type="button" class="link dim" data-a="telllt">Online prüfen</button><button type="button" class="link dim" data-a="tellback">Am Text weiterschreiben</button></p>`;
}
function viewTell(){
  const T = S.tell; if (!T) return backBar('Nacherzählen') + '<p class="lead">Keine Geschichte geöffnet.</p>';
  const story = tellStory(T), lang = T.lang, n = story.s.length, bar = (l, r) => `<div class="actionbar"><div class="in">${l}${r}</div></div>`;
  const head = kick => backBar('Nacherzählen') + `<p class="kicker">${kick}</p><h2 class="nz-t" lang="${lang}">${linkWords(story.t, lang)}</h2>`;
  if (T.step === 'done') return head('Der Text und deine Fassung') + tellDoneHtml(T, story) + bar('<button type="button" class="ghost" data-a="tab" data-v="extra">Fertig</button>', '<button type="button" class="primary" data-a="tellnext">Nächste Geschichte</button>');
  if (T.step === 'write') return head(T.old ? 'Dein Entwurf von vorhin' : `Schreib auf ${LANG[lang].deName}, was du noch weißt`) + `
    <p class="vocab nz-key">${T.key ? `<span lang="${lang}">${story.k.map(esc).join(' · ')}</span>` : '<button type="button" class="link" data-a="tellkey">Stichwörter zeigen</button>'}</p>
    <textarea id="ttext" class="tw" lang="${lang}" rows="9" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" aria-label="Deine Fassung" placeholder="${esc(LANG[lang].ph)}">${esc(T.text)}</textarea>
    ${charbar(lang)}${T.short ? '<p class="hint" role="status">Schreib erst ein paar Sätze, dann gibt es etwas zu vergleichen.</p>' : ''}
    ${bar(`<button type="button" class="ghost" data-a="tellhear">${T.read ? 'Noch einmal lesen' : 'Noch einmal hören'}</button>`, '<button type="button" class="primary" data-a="tellcmp">Vergleichen</button>')}`;
  const seg = story.s.map((s, i) => `<i class="dp${T.playing && i === T.si ? ' on' : i < T.heard ? ' t' : ''}" style="--n:${s.split(' ').length}"></i>`).join('');
  const state = T.plays ? `${T.plays === 1 ? 'Einmal' : T.plays === 2 ? 'Zweimal' : `${T.plays}-mal`} gehört` : `${n} Sätze${T.ton && tonPace(lang, tellBody(story), tellRec(lang, story)) ? `, ${tonPace(lang, tellBody(story), tellRec(lang, story))} gesprochen` : ''}`;
  return head(T.read ? 'Zweimal lesen, dann aus dem Kopf aufschreiben' : 'Zweimal hören, dann aus dem Kopf aufschreiben') + (T.read
    ? `<p class="nz-read" lang="${lang}">${linkWords(story.s.join(' '), lang)}</p>${T.ton || (canSpeak() && voiceFor(lang)) ? '<p class="vocab"><button type="button" class="link" data-a="tellread">Lieber hören</button></p>' : ''}`
    : `<div class="dplayer"><button type="button" class="pbtn play" data-a="tellplay" aria-label="${T.playing ? 'Pause' : 'Abspielen'}">${T.playing ? PICO.pause : PICO.play}</button><div class="dmid"><div class="dtrack">${seg}</div><p class="dsub"><span>${state}</span><button type="button" class="link" data-a="tellread">Lieber lesen</button></p></div><button type="button" class="pbtn" data-a="tellslow" aria-pressed="${T.slow}" aria-label="Langsam">${PICO.slow}</button></div>
      <p class="hint nz-how">Beim ersten Mal nur zuhören: Was passiert? Beim zweiten Mal auf die Wörter achten.</p>`)
    + bar(`<button type="button" class="ghost" data-a="tellother">${T.text.trim() ? 'Text verwerfen' : 'Andere Geschichte'}</button>`, `<button type="button" class="primary" data-a="tellwrite">${T.text ? 'Weiterschreiben' : 'Schreiben'}</button>`);
}
function tellCmd(a){
  const lang = S.lang;
  if (a === 'tell') {
    const d = tellDB(lang), keep = d.text && TELL[lang].some(x => x.id === d.id);
    tellStart(lang, keep ? d.id : tellNext(lang), keep ? d.text : ''); goView('tell'); return;
  }
  const T = S.tell, wt = $('#ttext'); if (!T) return;
  if (wt) T.text = wt.value;
  T.short = false;
  if (a === 'tellplay') { if (T.playing) { tellStop(); render(); } else tellPlay(); return; }
  if (a === 'tellslow') { T.slow = !T.slow; DB.settings.slowRead = T.slow; save(); if (T.playing && T.ton && !T.ton.el.paused) { T.ton.el.playbackRate = tonRate(T); render(); } else if (T.playing) { tellStop(); tellPlay(); } else render(); return; }
  tellStop();
  if (a === 'tellread') T.read = !T.read;
  else if (a === 'tellkey') T.key = true;
  else if (a === 'tellhear') { T.step = 'hear'; T.si = 0; T.heard = 0; }
  else if (a === 'tellwrite' || a === 'tellback') { T.step = 'write'; T.old = false; }
  else if (a === 'tellother' || a === 'tellnext') { tellKeepNone(T); tellStart(T.lang, tellNext(T.lang, T.id), ''); }
  else if (a === 'tellcmp') {
    if (wTokens(T.text).length < 8) { T.short = true; render(); return; }
    T.cmp = tellCompare(T.lang, tellStory(T).s, T.text); T.step = 'done'; T.lt = null;
    const d = tellDB(T.lang); d.at = Object.assign({}, d.at, { [T.id]:today() }); tellKeepNone(T);
    if (!T.logged) { T.logged = true; logDay(T.lang, { n:1, secs:Math.min(1800, Math.round((Date.now() - T.t0) / 1000)) }); }
  } else if (a === 'telllt') {
    if (navigator.onLine === false) { T.lt = offlineMsg; render(); return; }
    T.lt = 'loading'; render();
    const put = v => { if (S.tell === T) { T.lt = v; if (S.view === 'tell') render(); } };
    languageTool(T.text, T.lang).then(put).catch(() => put('LanguageTool ist gerade nicht erreichbar. Versuch es in einer Minute noch einmal.'));
    return;
  }
  save(); render(); if (a !== 'tellkey' && a !== 'tellread') window.scrollTo(0, 0);
}
// Entwurf leeren: nach dem Vergleichen und bei einer anderen Geschichte
function tellKeepNone(T){ const d = tellDB(T.lang); delete d.id; delete d.text; }
