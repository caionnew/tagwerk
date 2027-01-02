/* ---------- Ereignisse ---------- */
function nextPrompt(){
  DB.used = DB.used || {}; let used = DB.used.write || [];
  let pool = WRITE_PROMPTS.filter(p => !used.includes(p));
  if (!pool.length) { used = []; pool = WRITE_PROMPTS.slice(); }
  const p = pick(pool); used.push(p); DB.used.write = used; save();
  return p;
}
// Tag antippen (Lernminuten, Kalender): Das erste Mal merken, danach fällt der Hinweis „Tipp auf einen Tag“ weg.
// Die Karte ganz ins Bild holen, falls sie unter der Leiste verschwindet; die Säulen bleiben dabei möglichst sichtbar.
const dayHost = where => (where === 'cal' ? (document.querySelector('.calwrap') || {}).parentElement : document.querySelector('.chart.mins'));
function cardIntoView(open, where){
  if (!open) return;
  const host = dayHost(where); intoView(host && host.querySelector(':scope > .dcard'));
}
// Etwas Aufgeklapptes ganz ins Bild holen, ohne seinen Kopf (head, sonst es selbst) oben hinauszuschieben.
// Unten begrenzen die Knöpfe der Ansicht oder die Leiste.
function viewEdge(){
  const bar = document.querySelector('#app .actionbar'), nav = document.getElementById('tabs');
  return (bar ? bar.getBoundingClientRect().top : nav && !nav.hidden ? nav.getBoundingClientRect().top : innerHeight) - 12;
}
function intoView(el, head){
  if (!el) return;
  const r = el.getBoundingClientRect(), dy = Math.min(r.bottom - viewEdge(), (head || el).getBoundingClientRect().top - 70);
  if (dy > 0) window.scrollBy({ top:dy, behavior:calmMotion() ? 'auto' : 'smooth' });
}
// Nur als Antwort aufs Antippen: Die Karte blendet mit einer kleinen Bewegung nach oben ein, beim Wechsel zu einem
// anderen Tag nur kurz der Inhalt; die Markierung der Säule blendet ein. Schließen ohne Bewegung.
function dayAnim(open, where, switched){
  if (!open || calmMotion()) return;
  const host = dayHost(where), card = host && host.querySelector(':scope > .dcard'); if (!card || !card.animate) return;
  card.animate(switched ? [{ opacity:.3 }, { opacity:1 }] : [{ opacity:0, transform:'translateY(6px)' }, { opacity:1, transform:'none' }], { duration:switched ? MOTION.fast : MOTION.base, easing:MOTION.ease });
  const pill = where === 'mins' && host.querySelector('.mc.sel');
  if (pill) pill.animate([{ backgroundColor:'transparent' }, { backgroundColor:getComputedStyle(pill).backgroundColor }], { duration:MOTION.base, easing:MOTION.ease });
}
function saveDraft(){ if (!S.write) return; DB.draft = DB.draft || {}; DB.draft[S.write.lang] = { prompt:S.write.prompt, text:S.write.text, id:S.write.id, extra:S.write.extra }; save(); }
// Säulen wachsen von der Höhe, die sie vor dem Umschalten hatten (old, je Bahn und Sprache), sonst vom Boden (seit 27.1.6): So sieht man, was
// sich ändert, statt zwei Bilder zu vergleichen
const barHeights = sel => [...document.querySelectorAll(sel)].map(t => Object.fromEntries([...t.querySelectorAll('i')].map(i => [i.className, i.getBoundingClientRect().height])));
function barsGrow(sel, old){
  if (calmMotion()) return;
  document.querySelectorAll(sel).forEach((t, n) => t.querySelectorAll('i').forEach(i => {
    const h = i.getBoundingClientRect().height, h0 = (old && old[n] && old[n][i.className]) || 0; if (!i.animate || Math.abs(h - h0) < 0.5) return;
    i.animate([{ height:`${h0.toFixed(1)}px` }, { height:`${h.toFixed(1)}px` }], { duration:MOTION.base + 60, easing:MOTION.ease });
  }));
}
// Im Rückblick blättern: Der Inhalt kommt aus der Richtung, in die es geht; zwischen Jahr und Monat von unten (hinein) oder oben (heraus)
function spanSlide(from, to){
  const inn = document.querySelector('#pop .pop .popin'); if (!inn || !inn.animate || calmMotion()) return;
  const d = from.length === to.length ? `translateX(${to > from ? 16 : -16}px)` : `translateY(${to.length > from.length ? 10 : -10}px)`;
  // Die Pfeile bleiben stehen: Wer weiterblättert, tippt noch einmal auf dieselbe Stelle
  inn.querySelectorAll(':scope > :not(.sp-h), .sp-h .pop-h').forEach(x => x.animate([{ opacity:.2, transform:d }, { opacity:1, transform:'none' }], { duration:MOTION.base, easing:MOTION.ease }));
}
// Neue Schreibaufgabe: eigene Kennung fürs Archiv, Extra-Aufgabe (falls gewünscht) und Wörter zum Einbauen (Grundform, gebeugt zählt auch)
function newWrite(lang, prompt, text, keep){
  return Object.assign({ lang, prompt, text:text || '', copied:false, lt:null, prof:null, id:'w' + Date.now().toString(36), extra:DB.settings.wextra === false ? '' : pickExtra(lang) }, suggWords(lang), keep || {});
}
let draftTimer = null;
function saveDraftSoon(){ clearTimeout(draftTimer); draftTimer = setTimeout(saveDraft, 800); }
// Ein Kästchen gleitet von seiner alten an die neue Stelle; bei „Bewegung reduzieren“ springt es wie bisher
function flyFrom(from, sel){
  const el = document.querySelector(sel); if (!el || !el.animate) return;
  if (calmMotion()) return;
  const to = el.getBoundingClientRect(), dx = from.left - to.left, dy = from.top - to.top;
  if (Math.abs(dx) + Math.abs(dy) < 2) return;
  el.animate([{ transform:`translate(${dx}px, ${dy}px)` }, { transform:'none' }], { duration:MOTION.base, easing:MOTION.ease });
}
function goView(v){ S.view = v; render(); window.scrollTo(0, 0); }
// Sonderzeichen nehmen dem Feld den Fokus nicht. Seit 26.12.16 auch der Abspieler (Hördiktat, Zahlen) nicht, solange man schreibt:
// Wer mitten im Satz noch einmal hören will, behält die Tastatur; vorher ging sie bei jedem Abspielen zu
document.addEventListener('pointerdown', e => {
  if (e.target.closest('[data-c]') || (e.target.closest('.dplayer button') && document.activeElement && document.activeElement.matches('input, textarea'))) e.preventDefault();
});
/* Berührung (seit 26.12.15): Der Browser zeigt :active unter einem Finger erst nach rund 100 ms, damit beim Scrollen nichts
   aufblitzt; bei einem kurzen Tipp ist die Ansicht dann schon neu gezeichnet und die Taste hat sich nie bewegt. In den festen
   Leisten (Knopfleiste, Leiste unten, Fuß eines Blatts) beginnt kein Scrollen, dort antwortet die Taste deshalb schon beim
   Aufsetzen. .pressed sieht aus wie :active (style.css, „Berührung“). Mit der Maus ist :active ohnehin sofort da. */
let pressedEl = null;
function unpress(){ if (pressedEl) { pressedEl.classList.remove('pressed'); pressedEl = null; } }
document.addEventListener('pointerdown', e => {
  unpress();
  if (e.pointerType === 'mouse' || !e.isPrimary) return;
  const b = e.target.closest('.actionbar button, .bottomnav button, .popfoot button');
  if (b && !b.disabled) { pressedEl = b; b.classList.add('pressed'); }
}, { passive:true });
['pointerup', 'pointercancel'].forEach(t => document.addEventListener(t, unpress, { passive:true }));
/* Kein verschluckter Mausklick (seit 27.1.15): Liest die App vor, zeichnet sie bei jeder Zeile neu. Fällt das zwischen Drücken und
   Loslassen, gibt es die gedrückte Taste nicht mehr, und der Browser meldet keinen Klick. Dann bekommt ihn ihr Nachfolger an
   derselben Stelle. Ein Finger braucht das nicht: Dort entsteht der Klick erst beim Abheben. */
let mouseBtn = null;
const btnKey = b => JSON.stringify(Object.assign({}, b.dataset));
document.addEventListener('mousedown', e => { mouseBtn = e.button === 0 ? e.target.closest('[data-a]') : null; }, true);
document.addEventListener('mouseup', e => {
  const old = mouseBtn, b = old && !old.isConnected && e.target.closest('[data-a]'); mouseBtn = null;
  if (b && btnKey(b) === btnKey(old)) b.click();
}, true);
// Sprache wählen (Schalter oben, Wischen): gilt als Wahl für heute; Fortschritt: Ansicht Alle, SV oder ES, SV und ES setzen die Sprache
function setLang(l){ S.lang = l; DB.settings.lang = S.lang; DB.dayLang = { d:today(), l:S.lang, manual:true }; S.notice = null; save(); render(); }
function setPtab(t){ S.ptab = t; if (t !== 'all') { S.lang = t; DB.settings.lang = t; save(); } S.calDay = null; S.minDay = null; S.fcDay = null; S.rtWeek = null; S.rtScroll = null; render(); }
// Wischen zwischen den Sprachen (seit 24.172.0; Wunsch vom 19.12.: nicht immer den kleinen Schalter oben treffen müssen). Auf Heute,
// Üben und Fortschritt folgt die ganze Ansicht dem Finger zur Seite; ab einem Viertel der Breite oder schnell gewischt kommt die
// nächste Sprache (Fortschritt: Alle, SV, ES), in beide Richtungen, am Ende wieder von vorn. Ein Schild am Rand sagt, wohin es geht.
// Nicht vom Rand aus (Zurück-Geste des Systems), nicht auf Eingabefeldern, Blättern und der Leiste unten, nicht auf Diagrammen, die
// selbst waagrecht reagieren (touch-action), und Streifen, die waagrecht scrollen; erst, wenn die Bewegung klar waagrecht ist.
const SWIPE_VIEWS = ['home', 'extra', 'progress'];
let swipe = null;
const swipeOrder = () => (S.view === 'progress' ? ['all', 'sv', 'es'] : ['sv', 'es']);
const swipeNext = dir => { const o = swipeOrder(), i = Math.max(0, o.indexOf(S.view === 'progress' ? S.ptab || 'all' : S.lang)); return o[(i + dir + o.length) % o.length]; };
function swipeFree(t){
  for (let el = t; el && el.nodeType === 1 && el !== document.body; el = el.parentElement) {
    if (el.matches('input, textarea, select, [contenteditable], .pop, .popov, #tabs')) return false;
    const cs = getComputedStyle(el);
    if (/pan-y|none/.test(cs.touchAction) || (/auto|scroll/.test(cs.overflowX) && el.scrollWidth > el.clientWidth + 1)) return false;
  }
  return true;
}
// Im Fortschritt bleibt beim Wischen derselbe Abschnitt stehen (seit 27.1.9), so lassen sich die Sprachen vergleichen. Gibt es ihn drüben
// nicht, gilt der nächste darüber, sonst der Anfang der Seite. „Hören: B1“ und „Hören: A2+“ sind derselbe
const secKeys = () => [...document.querySelectorAll('#app .sec, #app .grp')].map(h => ({ k:h.textContent.replace(/[:(].*/, '').trim(), y:h.getBoundingClientRect().top }));
const secMark = () => (window.scrollY < 80 ? null : secKeys().filter(x => x.y < window.innerHeight * 0.4).reverse());
function secBack(m){
  const now = m && secKeys(), a = now && m.find(x => now.some(y => y.k === x.k));
  if (a) window.scrollBy(0, now.find(y => y.k === a.k).y - a.y); else window.scrollTo(0, 0);
}
function swipeHint(to, side){
  let h = $('.swipehint');
  if (!h) { h = document.createElement('div'); h.setAttribute('aria-hidden', 'true'); document.body.append(h); }
  if (h.dataset.l !== to || !h.classList.contains(side)) { h.className = `swipehint ${side}`; h.dataset.l = to; h.innerHTML = `<i></i>${to === 'all' ? 'Alle' : LANG[to].name}`; }
  return h;
}
document.addEventListener('touchstart', e => {
  swipe = null;
  if (!SWIPE_VIEWS.includes(S.view) || S.pop || e.touches.length !== 1) return;
  const t = e.touches[0], w = window.innerWidth;
  if (t.clientX < 24 || t.clientX > w - 24 || !swipeFree(e.target)) return;
  swipe = { x0:t.clientX, y0:t.clientY, t0:e.timeStamp, dx:0, on:false, w };
}, { passive:true });
document.addEventListener('touchmove', e => {
  const s = swipe;
  if (!s || e.touches.length !== 1) return;
  const t = e.touches[0], dx = t.clientX - s.x0, dy = t.clientY - s.y0;
  if (!s.on) {
    if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) { swipe = null; return; }
    if (Math.abs(dx) < 14 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
    s.on = true; s.app = $('#app'); s.app.style.transition = 'none';
  }
  e.preventDefault();
  s.dx = dx; s.to = swipeNext(dx < 0 ? 1 : -1);
  const p = Math.min(1, Math.abs(dx) / (s.w * 0.25));
  s.app.style.transform = `translateX(${dx}px)`; s.app.style.opacity = String(1 - Math.min(0.4, Math.abs(dx) / s.w * 0.6));
  const h = swipeHint(s.to, dx < 0 ? 'r' : 'l'); h.style.opacity = String(p); h.classList.toggle('go', p >= 1);
}, { passive:false });
document.addEventListener('touchend', e => swipeEnd(e.timeStamp));
document.addEventListener('touchcancel', () => swipeEnd(0, true));
function swipeEnd(ts, cancel){
  const s = swipe; swipe = null;
  if (!s || !s.on) return;
  const h = $('.swipehint'); if (h) h.remove();
  const app = s.app, calm = calmMotion(), fast = Math.abs(s.dx) > 40 && Math.abs(s.dx) / Math.max(1, ts - s.t0) > 0.5;
  if (cancel || !(Math.abs(s.dx) > s.w * 0.25 || fast)) {
    app.style.transition = calm ? 'none' : 'transform .2s var(--ease), opacity .2s var(--ease)'; app.style.transform = ''; app.style.opacity = '';
    return;
  }
  const sign = s.dx < 0 ? -1 : 1, go = () => { if (S.view !== 'progress') { setLang(s.to); return; } const m = secMark(); setPtab(s.to); secBack(m); };
  if (calm) { app.style.transition = 'none'; app.style.transform = ''; app.style.opacity = ''; go(); return; }
  // Hinaus in Wischrichtung, die neue Sprache kommt von der anderen Seite herein
  app.style.transition = 'transform .14s ease-in, opacity .14s ease-in'; app.style.transform = `translateX(${sign * s.w * 0.5}px)`; app.style.opacity = '0';
  setTimeout(() => {
    go();
    app.style.transition = 'none'; app.style.transform = `translateX(${-sign * s.w * 0.3}px)`; app.style.opacity = '0';
    void app.offsetWidth;
    app.style.transition = 'transform .22s var(--ease), opacity .22s var(--ease)'; app.style.transform = ''; app.style.opacity = '';
    setTimeout(() => { if (!swipe) app.style.transition = ''; }, 260);
  }, 140);
}
// Blatt nach unten wegwischen (seit 24.91.0, neu in 26.12.18): Es folgt dem Finger; ab 80 px oder bei schnellem Wischen schließt es
// wie „Schließen“, also zurück zum Blatt darunter, sonst federt es zurück. Am Griff und am Fuß geht es immer, im Inhalt nur, wenn er
// ganz oben steht (sonst wird gescrollt). Solange es folgt, verhindert preventDefault, dass der Browser die Seite durch Herunterziehen
// neu lädt; overscroll-behavior (style.css) hält das Scrollen im Blatt. v: Tempo der letzten Bewegung, damit ein Zug, der am Ende
// wieder nach oben geht, nicht schließt.
let popDrag = null;
document.addEventListener('touchstart', e => {
  const p = e.target.closest && e.target.closest('.pop'), inn = p && e.target.closest('.popin'), t = e.touches[0];
  popDrag = p && e.touches.length === 1 ? { p, inn, x0:t.clientX, y0:t.clientY, y:t.clientY, t:e.timeStamp, dy:0, v:0, on:false } : null;
}, { passive:true });
document.addEventListener('touchmove', e => {
  const d = popDrag;
  if (!d) return;
  const t = e.touches[0], dy = t.clientY - d.y0, dx = t.clientX - d.x0;
  // Im Rückblick blättert seitliches Wischen (seit 27.1.6), nicht vom Rand aus (Zurück-Geste des Systems)
  if (!d.on && d.inn && S.pop && S.pop.type === 'span' && (d.side || Math.abs(dx) > Math.abs(dy))) {
    if (d.x0 < 24 || d.x0 > window.innerWidth - 24) { popDrag = null; return; }
    if (!d.side && (Math.abs(dx) < 12 || Math.abs(dx) < Math.abs(dy) * 1.6)) return;
    e.preventDefault(); d.side = true; d.dx = dx; d.to = spanArrow(dx); d.ts = e.timeStamp;
    if (!calmMotion()) { const x = d.to ? Math.max(-60, Math.min(60, dx * 0.4)) : Math.max(-14, Math.min(14, dx * 0.12)); d.inn.style.transition = 'none'; d.inn.style.transform = `translateX(${x.toFixed(1)}px)`; d.inn.style.opacity = String(d.to ? 1 - Math.min(0.5, Math.abs(dx) / 240) : 1); }
    return;
  }
  if (!d.on) {
    // Nach oben, im gescrollten Inhalt oder zur Seite (Verlauf zum Ziehen): nicht das Blatt
    if (dy < 0 || (d.inn && d.inn.scrollTop > 0) || Math.abs(t.clientX - d.x0) > Math.max(6, dy)) { popDrag = null; return; }
    if (dy < 6) return;
    d.on = true; d.y0 += dy; d.p.style.transition = 'none';
  }
  e.preventDefault();
  d.dy = Math.max(0, t.clientY - d.y0);
  const ms = e.timeStamp - d.t;
  if (ms > 0) { d.v = (t.clientY - d.y) / ms; d.y = t.clientY; d.t = e.timeStamp; }
  d.p.style.transform = `translateY(${d.dy}px)`;
  const ov = [...document.querySelectorAll('.popov')].pop(); if (ov) ov.style.opacity = String(Math.max(0.2, 1 - d.dy / 400));
}, { passive:false });
// Der Pfeil im Kopf des Blatts, zu dem eine Wischrichtung gehört: nach links gewischt kommt das Spätere; null am Anfang und am Ende
const spanArrow = dx => { const b = document.querySelectorAll('#pop .pop .sp-h .iconbtn')[dx < 0 ? 1 : 0]; return b && !b.disabled ? b : null; };
const popDrop = (cancel, ts) => {
  const d = popDrag; popDrag = null;
  if (d && d.side) {
    const go = !cancel && d.to && (Math.abs(d.dx) > 70 || (Math.abs(d.dx) > 30 && Math.abs(d.dx) / Math.max(1, ts - d.t) > 0.45));
    if (go) { d.to.click(); return; }
    d.inn.style.transition = calmMotion() ? 'none' : 'transform var(--dur-2) var(--ease), opacity var(--dur-2) var(--ease)'; d.inn.style.transform = ''; d.inn.style.opacity = '';
    return;
  }
  if (!d || !d.on) return;
  const fast = d.dy > 24 && d.v > 0.6;
  if (!cancel && d.v > -0.1 && (d.dy > 80 || fast)) { popClose(d.dy); return; }
  d.p.style.transition = 'transform var(--dur-2) var(--ease)'; d.p.style.transform = '';
  const ov = [...document.querySelectorAll('.popov')].pop(); if (ov) ov.style.opacity = '';
};
document.addEventListener('touchend', e => popDrop(false, e.timeStamp));
document.addEventListener('touchcancel', e => popDrop(true, e.timeStamp));
// Der weiche Rand folgt dem Scrollen, der Bildschirmgröße und Bildern, die später kommen (Postkarte)
document.addEventListener('scroll', e => { if (e.target.classList && e.target.classList.contains('popin')) popEdge(); }, { capture:true, passive:true });
document.addEventListener('load', e => { if (S.pop && e.target.closest && e.target.closest('.pop')) popEdge(); }, true);
window.addEventListener('resize', popEdge);
// Handler je data-a (seit 24.170.0 eine Tabelle statt eines switch mit 124 Fällen in einer Funktion von 400 Zeilen): b ist das
// angetippte Element, e das Ereignis, r die laufende Runde (S.run beim Antippen), a der Name. Mehrere Namen für einen Handler stehen
// unten in ACTION_ALIAS.
const ACTIONS = {
  'tab'(b, e, r, a){
    S.notice = null;
    if (S.view === 'write' && S.write && S.write.text.trim()) saveDraft();
    if (S.view === 'tell') { tellKeep(); save(); }
    // Zurück zur Auswertung: Die Runde bleibt, und zwar an der Stelle, von der man kam
    if (b.dataset.v === 'runDone') { goView('runDone'); window.scrollTo(0, S.endY || 0); return; }
    if (r && r.finished) S.run = null;
    goView(b.dataset.v);
  },
  'lang'(b, e, r, a){ setLang(b.dataset.l); },
  'langmode'(b, e, r, a){ DB.settings.langMode = b.dataset.v === 'last' ? 'last' : 'auto'; save(); render(); },
  'daily'(b, e, r, a){ const d = openDaily(); if (d && d.lang === S.lang) { resumeDaily(); render(); window.scrollTo(0, 0); } else startRun('daily'); },
  'quick'(b, e, r, a){ startRun('quick'); },
  'pickTopic'(b, e, r, a){ goView('pickTopic'); },
  'trapgo'(b, e, r, a){ if (b.dataset.l && b.dataset.l !== S.lang) S.lang = b.dataset.l; startRun('trap', { trap:b.dataset.t }); },
  'forms'(b, e, r, a){ const g = genIds(S.lang); if (g.length === 1) startRun('gen', { gen:g[0] }); else goView('pickGen'); },
  'gengo'(b, e, r, a){ startRun('gen', { gen:b.dataset.g }); },
  'dict'(b, e, r, a){ startRun('dict'); },
  'tal'(b, e, r, a){ startRun('dict', { tal:true }); },
  'again'(b, e, r, a){ if (r) { S.lang = r.lang; startRun(r.kind, { trap:r.trap, gen:r.gen, tal:r.tal, k:r.vfk, text:r.text, body:r.wiki && r.wiki.body, title:r.wiki && r.wiki.title }); } },
  // Verbformen: ein Muster üben (Rundenende, Themenblatt)
  'vfgo'(b, e, r, a){ const g = GENS[b.dataset.g]; if (!g) return; S.lang = g.lang; startRun('trap', { trap:g.trap, k:b.dataset.k }); },
  'check'(b, e, r, a){ check(); },
  'giveup'(b, e, r, a){ giveUp(); setTimeout(() => { DB.used = DB.used || {}; DB.used.gaveup = true; save(); }, 0); },
  'accept'(b, e, r, a){ selfAccept(); },
  'knew'(b, e, r, a){ knewToggle(); },
  'hesithelp'(b, e, r, a){ hesitHelped(); },
  'hesitsel'(b, e, r, a){ selectSlip(); },
  'next'(b, e, r, a){ next(); },
  'endrun'(b, e, r, a){
    if (r) { r.ended = true; if (r.cur && r.cur.state === 'done') { r.endless = false; r.queue = r.queue.slice(0, r.idx + 1); next(); } else finishRun(); }
  },
  'quit'(b, e, r, a){
    if (!r) return;
    if (r.kind === 'daily') {
      S.dailyRun = r; persistRun();
      S.view = 'home'; render(); window.scrollTo(0, 0); return;
    }
    // Beenden ist nie verlustreich: Antworten sind schon gespeichert, offene Aufgaben entfallen einfach
    if (r.cur && r.cur.state === 'done') { r.ended = true; r.queue = r.queue.slice(0, r.idx + 1); next(); return; }
    r.ended = true;
    if (r.kind === 'extraNew') r.leftNew = r.queue.slice(r.idx).filter(ex => ex.id && !stOf(ex.id)).length;
    finishRun();
  },
  'pickt'(b, e, r, a){
    const ex = r.queue[r.idx]; const i = Number(b.dataset.i), from = b.getBoundingClientRect();
    ex.picked.push(i); render(); flyFrom(from, `.tiles-ans [data-i="${i}"]`);
    if (DB.settings.autoplay && !r.quiet) { const p = ex.pool.find(x => x.i === i); if (p) speak(p.t, r.lang); }
  },
  'unpick'(b, e, r, a){
    const ex = r.queue[r.idx]; const i = Number(b.dataset.i), from = b.getBoundingClientRect(); ex.picked = ex.picked.filter(x => x !== i); render(); flyFrom(from, `.tiles-pool [data-a=pickt][data-i="${i}"]`);
  },
  'resetTiles'(b, e, r, a){ r.queue[r.idx].picked = []; render(); },
  'play'(b, e, r, a){ dictPlay({ slow:b.dataset.slow === '1' }); },
  'dall'(b, e, r, a){ dictPlay({ all:true }); },
  'dfrom'(b, e, r, a){ dictPlay({ from:Number(b.dataset.k) }); },
  'dspot'(b, e, r, a){ const it = itemById(b.dataset.id); if (it) dictSpeak(it, Number(b.dataset.k), Number(b.dataset.z), 0.9, false, ''); },
  'speakItem'(b, e, r, a){ playItem(itemById(b.dataset.id)); },
  'speak'(b, e, r, a){ speak(b.dataset.text, b.dataset.lang); },
  'hoergo'(b, e, r){ const ex = r && r.queue[r.idx]; if (!ex || ex.type !== 'hoer') return; if (/^dlg-/.test(ex.t)) dlgOpen(r.lang, ex.t.slice(4), 'run'); else openText(r.lang, ex.t, 'listen', 'run'); },
  'hoerskip'(b, e, r){ if (r) hearLeave(r, true); },
  'hoerdone'(b, e, r){ if (r) hearLeave(r, false); },
  // Verstehen auch verschliffen, nachsprechen deutlich: Spanisch nimmt die deutliche Fassung (docs/HOEREN.md)
  'shtal'(b, e, r){ const ids = [...new Set((r.res || []).map(x => String(x.id || '').replace(/d$/, '')).filter(x => /^tal-/.test(x)))].map(x => { const o = itemById(x + 'd'); return r.lang === 'es' && o && talHas('es', o.tal.p, o.tal.k, true) ? x + 'd' : x; }).slice(0, 8); if (!ids.length) return; shStart(r.lang, ids); shAutoHear(); goView('shadow'); },
  'talsay'(b){ const it = itemById(b.dataset.id); if (SND.text === it.id) { stopSound(); return; } talPlay(it, 0, null, false, it.id); },
  'postsay'(b){ postSay(b.dataset.lang, b.dataset.text); },
  'char'(b, e, r, a){
    // Auch das Feld einer Lücke (.gapin): Bis 26.12.11 suchte die Leiste nur .tw, bei Lücken schrieb sie nichts
    const box = document.querySelector('#app .tw:not([readonly]), #app .gapin:not([readonly])'); if (!box) return;
    // Ohne Fokus im Feld (oder Schreibmarke nie gesetzt) ans Ende schreiben, nicht an Position 0
    const focused = document.activeElement === box || box.dataset.touched === '1';
    const s0 = !focused || box.selectionStart == null ? box.value.length : box.selectionStart;
    const s1 = !focused || box.selectionEnd == null ? box.value.length : box.selectionEnd;
    let ch = b.dataset.c;
    const before = box.value.slice(0, s0).trim();
    if (box.tagName === 'TEXTAREA' && /[a-zåäöéáíóúñü]/.test(ch) && (!before || new RegExp(`${rxSet(P_STOP + P_INV)}$`).test(before))) ch = ch.toUpperCase();
    box.value = box.value.slice(0, s0) + ch + box.value.slice(s1);
    box.selectionStart = box.selectionEnd = s0 + ch.length;
    box.focus(); box.dispatchEvent(new Event('input', { bubbles:true }));
  },
  'radio'(b, e, r, a){ startRadio(); },
  'texts'(b, e, r, a){ stopReading(); tonClose(S.text); S.text = null; goView('texts'); },
  'textopen'(b, e, r, a){ const end = b.dataset.back === 'runDone' && r; if (end) S.endY = window.scrollY; openText(end ? r.lang : S.lang, b.dataset.id, end ? 'read' : null, b.dataset.back); },
  'sopen'(b, e, r, a){ seriesCmd(b.dataset.a, b); },
  'kultcat'(b, e, r, a){ S.kultCat = b.dataset.c; render(); },
  'wiki'(b, e, r, a){ openWiki(); },
  'tplayall'(b, e, r, a){ readCmd(b.dataset.a, b); },
  'tdefmode'(b, e, r, a){ DB.settings.textMode = b.dataset.v === 'listen' ? 'listen' : 'read'; save(); render(); },
  'rplay'(b, e, r, a){ radioCmd(b.dataset.a); },
  'shadow'(b, e, r, a){ shadowCmd(a, b, e); },
  'write'(b, e, r, a){
    const dr = DB.draft && DB.draft[S.lang];
    S.write = dr && dr.text ? newWrite(S.lang, dr.prompt, dr.text, Object.assign({ restored:true }, dr.id ? { id:dr.id } : {}, dr.extra != null ? { extra:dr.extra } : {})) : newWrite(S.lang, nextPrompt());
    goView('write');
  },
  'tell'(b, e, r, a){ tellCmd(a); },
  'dlgs'(b, e, r, a){ dlgCmd(a, b); },
  'wsugg'(b, e, r, a){
    const w = S.write, wt = $('#wtext'); if (!w) return; if (wt) w.text = wt.value; Object.assign(w, suggWords(w.lang, (w.sugg || []).map(x => x.base))); render();
  },
  'wnew'(b, e, r, a){
    const wt = $('#wtext'); const keepText = wt ? wt.value : S.write.text; S.write = newWrite(S.write.lang, nextPrompt(), keepText); saveDraft(); render();
  },
  'weval'(b, e, r){
    const wt = $('#wtext'); if (wt) S.write.text = wt.value;
    const a = analyzeText(S.write.lang, S.write.text); S.write.prof = a;
    if (a.words >= 8) saveText(S.write, a);
    saveDraft(); render();
    const pr = $('.wprof'); if (pr) pr.scrollIntoView({ block:'start', behavior:'smooth' });
  },
  'wextra'(b, e, r, a){
    const wt = $('#wtext'); if (wt) S.write.text = wt.value; S.write.extra = pickExtra(S.write.lang, S.write.extra); DB.settings.wextra = true; save(); render();
  },
  'wextraoff'(b, e, r, a){ const wt = $('#wtext'); if (wt) S.write.text = wt.value; S.write.extra = ''; DB.settings.wextra = false; save(); render(); },
  'wopen'(b, e, r, a){ const wt = $('#wtext'); if (wt) S.write.text = wt.value; S.write.openId = S.write.openId === b.dataset.id ? null : b.dataset.id; render(); },
  'wcopy'(b, e, r, a){
    const t = $('#wtext').value; S.write.text = t;
    if (!t.trim()) return;
    const done = () => { S.write.copied = true; logAct(S.write.lang); save(); render(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, () => { $('#wtext').select(); try { document.execCommand('copy'); } catch (err) {} done(); });
    else { $('#wtext').select(); try { document.execCommand('copy'); } catch (err) {} done(); }
  },
  'wlt'(b, e, r, a){
    const wt = $('#wtext'); const w = S.write; w.text = wt.value;
    if (!w.text.trim()) return;
    if (navigator.onLine === false) { w.lt = offlineMsg; render(); return; }
    w.lt = 'loading'; render();
    languageTool(w.text, w.lang).then(m => { if (S.write === w) { w.lt = m; logAct(w.lang); save(); render(); } })
      .catch(() => { if (S.write === w) { w.lt = 'LanguageTool ist gerade nicht erreichbar. Versuch es in einer Minute noch einmal.'; render(); } });
  },
  'wfix'(b, e, r, a){
    const w = S.write; if (!Array.isArray(w.lt)) return;
    const m = w.lt[Number(b.dataset.k)];
    w.text = w.text.slice(0, m.offset) + b.dataset.r + w.text.slice(m.offset + m.length);
    w.lt = 'Übernommen. Noch einmal prüfen, um den Rest zu sehen.'; render();
  },
  'ltfree'(b, e, r, a){
    const c = r.cur; if (!c) return;
    if (navigator.onLine === false) { c.lt = offlineMsg; render(); return; }
    c.lt = 'loading'; render();
    languageTool(c.input, r.lang).then(m => { if (S.run === r && r.cur === c) { c.lt = m; render(); } })
      .catch(() => { if (S.run === r && r.cur === c) { c.lt = 'LanguageTool ist gerade nicht erreichbar.'; render(); } });
  },
  'tat'(b, e, r, a){
    S.notice = null; S.tat = { lang:S.lang, mode:'topic', trap:(TRAPS[S.lang].find(x => TAT_Q[S.lang][x.id]) || {}).id, word:'', status:'idle', results:[], picked:{} }; goView('tat');
  },
  'tatmode'(b, e, r, a){ const t = S.tat; const sel = $('#tatTrap'); if (sel) t.trap = sel.value; t.mode = b.dataset.m; t.status = 'idle'; t.results = []; render(); },
  'tatgo'(b, e, r, a){
    const t = S.tat; S.notice = null;
    const sel = $('#tatTrap'); if (sel) t.trap = sel.value;
    const wf = $('#tatWord'); if (wf) t.word = wf.value.trim();
    if (t.mode === 'word' && !t.word) return;
    if (navigator.onLine === false) { t.status = 'error'; t.err = offlineMsg; render(); return; }
    t.status = 'loading'; t.results = []; t.picked = {}; render();
    tatoebaFetch(t.lang, t.trap, t.mode === 'word' ? t.word : '').then(list => {
      if (S.tat !== t) return;
      t.results = list; t.picked = {}; list.forEach((x, i) => { t.picked[i] = true; }); t.status = 'done'; render();
    }).catch(() => { if (S.tat !== t) return; t.status = 'error'; t.err = 'Tatoeba ist gerade nicht erreichbar. Versuch es später noch einmal.'; render(); });
  },
  'tatpick'(b, e, r, a){ const i = Number(b.dataset.i); S.tat.picked[i] = !S.tat.picked[i]; render(); },
  'tatplay'(b, e, r, a){
    const x = S.tat.results[Number(b.dataset.i)];
    if (x && x.audio) { stopSound(); const el = audioEl = new Audio(x.audio.url), off = soundOn(x.target); el.onended = el.onpause = el.onerror = off; el.play().catch(() => { off(); speak(x.target, S.tat.lang); }); }
  },
  'tatadd'(b, e, r, a){
    const t = S.tat; const trap = t.mode === 'word' ? 'eigene' : t.trap;
    let n = 0;
    t.results.forEach((x, i) => {
      if (!t.picked[i]) return;
      const id = t.lang + ':tat:' + x.tid;
      if (DB.tat[t.lang].some(o => o.id === id)) return;
      DB.tat[t.lang].push({ id, trap, de:x.de, target:x.target, owner:x.owner, license:x.license, audio:x.audio, created:today() }); n++;
    });
    if (DB.tat[t.lang].length > 400) DB.tat[t.lang] = DB.tat[t.lang].slice(-400);
    save(); buildBank();
    note(n === 1 ? '1 Satz übernommen.' : `${n} Sätze übernommen.`, 'ok');
    t.status = 'idle'; t.results = []; t.picked = {}; render(); window.scrollTo(0, 0);
  },
  'own'(b, e, r, a){ S.notice = null; if (!S.own || S.own.lang !== S.lang) S.own = { lang:S.lang, de:'', t:'' }; goView('own'); },
  'ownsave'(b, e, r, a){
    const de = $('#ownDe').value.trim(), t = $('#ownT').value.trim();
    if (!de || !t) { S.own.de = de; S.own.t = t; note('Bitte beide Felder ausfüllen.', 'warn'); render(); return; }
    const id = S.own.lang + ':own:' + hash(t);
    if (!DB.own[S.own.lang].some(o => o.id === id)) DB.own[S.own.lang].push({ id, de, target:t, created:today() });
    save(); buildBank(); note('Gespeichert.', 'ok'); S.own = { lang:S.own.lang, de:'', t:'' }; render();
  },
  'coldel'(b, e, r, a){
    const id = b.dataset.id;
    if (S.armed === 'del:' + id) {
      DB.own[S.lang] = DB.own[S.lang].filter(o => o.id !== id);
      DB.tat[S.lang] = DB.tat[S.lang].filter(o => o.id !== id);
      delete DB.st[id]; S.armed = null; save(); buildBank();
    } else S.armed = 'del:' + id;
    render();
  },
  'size'(b, e, r, a){ DB.settings.size = b.dataset.s; save(); render(); },
  'niveau'(b, e, r, a){ if (setTlPref(b.dataset.l || S.lang, b.dataset.v)) save(); render(); },
  'undoimport'(b, e, r, a){
    if (S.undoDB) { DB = JSON.parse(S.undoDB); S.undoDB = null; save(); buildBank(); runsFromDB(); note('Vorheriger Stand wiederhergestellt.', 'ok'); render(); }
  },
  'reload'(b, e, r, a){ location.reload(); },
  'bonus'(b, e, r, a){
    if (!r) return;
    r.bonus = Object.assign({ k:0, text:'' }, r.bonus, { open:true }); render();
    const t = $('#bonusText'); if (t) { t.scrollIntoView({ block:'center' }); try { t.focus({ preventScroll:true }); } catch (e) {} }
  },
  'bonusnext'(b, e, r, a){ if (r && r.bonus) { const t = $('#bonusText'); if (t) r.bonus.text = t.value; r.bonus.k++; r.bonus.res = null; r.bonus.lt = undefined; render(); } },
  'bonuscheck'(b, e, r, a){
    const bo = r && r.bonus, t = $('#bonusText'); if (!bo || !t) return;
    bo.text = t.value; bo.lt = undefined;
    const cands = bonusCands(r); if (!cands.length) return;
    bo.res = bonusCheck(r.lang, bo.text, cands[bo.k % cands.length]);
    if (bo.res.ok && !bo.logged) { bo.logged = true; logAct(r.lang); save(); }
    // Eigener Satz: gleich mit LanguageTool prüfen (Grammatik, Rechtschreibung), nicht erst auf Nachfrage
    if (bo.res.own) {
      if (navigator.onLine === false) bo.lt = 'Ohne Internet nur die Grundprüfung.';
      else {
        // Nur die neueste Prüfung zählt. Wurde inzwischen weitergetippt, fällt die Antwort weg (kein „Wird geprüft“, das hängen bleibt)
        const text = bo.text, req = bo.req = (bo.req || 0) + 1; bo.lt = 'loading';
        const apply = v => {
          if (S.run !== r || bo.req !== req) return;
          // Weitergetippt: nur die Zeile „Wird geprüft“ entfernen, nicht neu zeichnen (die Tastatur bliebe sonst nicht offen)
          if (bo.text !== text) { bo.lt = undefined; const d = document.querySelector('.bonus .dots'); if (d) d.closest('p').remove(); return; }
          bo.lt = v; bo.ltText = text; render();
        };
        // Die Meldung bleibt deutsch, nennt den Knopf aber so, wie er dasteht (bei „Fortgeschritten“ „Kontrollera“, „Comprobar“)
        languageTool(text, r.lang).then(apply).catch(() => apply(`LanguageTool ist gerade nicht erreichbar. Tipp in einer Minute noch einmal auf „${uiText('Prüfen', r.lang, bo)}“.`));
      }
    }
    render();
  },
  'persist'(b, e, r, a){
    navigator.storage.persist().then(p => { STORE.persisted = !!p; note(p ? 'Der Browser behält deine Daten jetzt dauerhaft.' : 'Der Browser hat abgelehnt. Ein Backup schützt deinen Stand trotzdem.', p ? 'ok' : 'warn'); render(); }).catch(() => {});
  },
  'nagoff'(b, e, r, a){ DB.used = DB.used || {}; DB.used.backupNag = today(); save(); render(); },
  'dictate'(b, e, r, a){
    if (S.listening || !r || !r.cur) return;
    S.listening = true; render();
    listen(r.lang, res => {
      S.listening = false;
      if (res.ok && r.cur && r.cur.state === 'answer') { const t = res.alts[0].trim(); r.cur.input = t.charAt(0).toUpperCase() + t.slice(1); S.focus = true; }
      else if (!res.ok) note(LISTEN_ERR[res.err] || 'Die Spracherkennung hat nicht geklappt.', 'warn');
      render();
    });
  },
  'haptics'(b, e, r, a){ DB.settings.haptics = DB.settings.haptics === false; save(); render(); if (DB.settings.haptics !== false) buzz('ok'); },
  'form'(b, e, r, a){ startRun('form', { gen:b.dataset.g }); },
  'spotpick'(b, e, r, a){ choose(b.dataset.i); },
  'spotnone'(b, e, r, a){ choose('none'); },
  'genuspick'(b, e, r, a){ choose(b.dataset.v); },
  'tplay'(b, e, r, a){ const ex = r && r.queue[r.idx]; if (!ex || !ex.data) return; if (ex.data.kind === 'pair') pairSay(ex.data, r.lang, Number(b.dataset.rate)); else numSpeak(ex.data.say, r.lang, Number(b.dataset.rate)); },
  'parsay'(b, e, r){ if (SND.text === b.dataset.text) { stopSound(); return; } talPlay(parItem((r && r.lang) || S.lang, Number(b.dataset.i), Number(b.dataset.s), Number(b.dataset.v)), 0); },
  'tquiet'(b, e, r, a){ if (r) { goQuiet(r); S.focus = true; render(); } },
  'ptab'(b, e, r, a){ setPtab(b.dataset.t); window.scrollTo(0, 0); },
  'term'(b, e, r, a){ popOver({ type:'term', k:b.dataset.k, lang:(S.pop && S.pop.lang) || (S.view === 'run' && S.run && S.run.lang) || S.lang }); },
  'topic'(b, e, r, a){ openTopic(b.dataset.l || ((S.view === 'run' || S.view === 'runDone') && S.run && S.run.lang) || S.lang, b.dataset.t, b.dataset.z ? 'num' : 'rule'); },
  'toptab'(b, e, r, a){ if (S.pop && S.pop.type === 'topic') { S.pop.enter = b.dataset.t === 'num' && S.pop.tab !== 'num'; S.pop.tab = b.dataset.t; const inn = document.querySelector('.popin'); if (inn) inn.scrollTop = 0; renderPopup(); } },
  'ref'(b, e, r, a){ S.ref = b.dataset.r; S.kultCat = null; S.refFrom = ['home', 'extra', 'progress'].includes(S.view) ? S.view : 'extra'; goView('ref'); },
  // Rückblick (part_rueck.js): Blatt öffnen; im Blatt blättern tauscht nur den Inhalt und beginnt oben
  'span'(b){
    const k = b.dataset.k, P = S.pop && S.pop.type === 'span' ? S.pop : null, was = P && P.k;
    if (P) { P.k = k; P.day = null; const inn = document.querySelector('#pop .pop .popin'); if (inn) inn.scrollTop = 0; } else S.pop = { type:'span', k, enter:true };
    renderPopup(); S.pop.enter = false; if (was) spanSlide(was, k);
  },
  // Ein Tag im Monat: seine Karte darunter, ein zweiter Tipp schließt sie (wie im Kalender)
  'spday'(b){
    const P = S.pop, had = P.day; P.day = had === b.dataset.d ? null : b.dataset.d; renderPopup();
    const c = document.querySelector('#pop .pop .dcard'); if (!c) return;
    if (!calmMotion() && c.animate) c.animate(had ? [{ opacity:.3 }, { opacity:1 }] : [{ opacity:0, transform:'translateY(6px)' }, { opacity:1, transform:'none' }], { duration:had ? MOTION.fast : MOTION.base, easing:MOTION.ease });
    const inn = c.closest('.popin'), dy = c.getBoundingClientRect().bottom + 12 - inn.getBoundingClientRect().bottom; if (dy > 0) inn.scrollBy({ top:dy, behavior:calmMotion() ? 'auto' : 'smooth' });
  },
  'yrtab'(b){ const old = barHeights('.yrs .yb > span'); S.yrTab = b.dataset.k; render(); barsGrow('.yrs .yb > span', old); const el = /** @type {HTMLElement} */ (document.querySelector(`[data-a=yrtab][data-k="${S.yrTab}"]`)); if (el) el.focus({ preventScroll:true }); },
  'wayfold'(b, e, r, a){
    const y = b.dataset.y; S.wayOpen = Object.assign({}, S.wayOpen, { [y]:!(S.wayOpen && S.wayOpen[y]) }); S.wayAnim = S.wayOpen[y] ? y : null; render(); const el = document.querySelector(`[data-a=wayfold][data-y="${y}"]`); if (el && el.scrollIntoView) el.scrollIntoView({ block:'nearest' });
  },
  'mileall'(b, e, r, a){ S.mileAll = !S.mileAll; render(); },
  'topicopen'(b, e, r, a){
    const k = b.dataset.k, y0 = b.getBoundingClientRect().top;
    S.topicOpen = S.topicOpen === k ? null : k; S.topicEnter = !!S.topicOpen; render();
    const row = [...document.querySelectorAll('.trow')].find(x => x.dataset.k === k);
    if (row) { const dy = row.getBoundingClientRect().top - y0; if (dy) window.scrollBy({ top:dy, behavior:'auto' }); }
    const head = S.topicOpen && document.querySelector('.trow.open'); if (head) intoView(head.nextElementSibling, head);
  },
  // „Auch richtig“ (part_also.js): ohne neu zu zeichnen, damit die Höhe weich wächst; immer nur ein Satz offen
  'alsoopen'(b, e, r, a){
    const i = Number(b.dataset.i), c = r && r.cur, open = b.getAttribute('aria-expanded') !== 'true', x = b.nextElementSibling;
    if (!c) return;
    c.alsoOpen = open ? i : null;
    b.parentElement.querySelectorAll('.al-r').forEach(y => y.setAttribute('aria-expanded', y === b && open ? 'true' : 'false'));
    if (!open) return;
    if (calmMotion()) intoView(x, b); else x.addEventListener('transitionend', () => { if (x.isConnected) intoView(x, b); }, { once:true });
  },
  'toway'(b, e, r, a){
    if (r && r.finished) S.run = null; S.ptab = 'all'; S.calDay = null; S.minDay = null; goView('progress'); const el = document.getElementById('way'); if (el) el.scrollIntoView({ block:'start' });
  },
  'toerr'(b, e, r, a){
    S.notice = null; S.ptab = S.lang; S.calDay = null; S.minDay = null; S.fcDay = null; goView('progress'); const el = document.getElementById('themen'); if (el) el.scrollIntoView({ block:'start' });
  },
  'textgap'(b, e, r, a){
    if (b.dataset.id === 'wiki') { const w = S.text && S.text.wiki; if (w) startRun('textgap', { body:w.body, title:w.title }); } else startRun('textgap', { text:b.dataset.id });
  },
  'otherdaily'(b, e, r, a){
    const l = b.dataset.l; S.lang = l; DB.settings.lang = l; DB.dayLang = { d:today(), l, manual:true }; save(); const d = openDaily(); if (d && d.lang === l) { resumeDaily(); render(); window.scrollTo(0, 0); } else startRun('daily');
  },
  'showtip'(b, e, r, a){ if (S.run && S.run.cur) { S.run.cur.tip = true; render(); const a = document.getElementById('answer'); if (a) a.focus(); } },
  'pcrange'(b, e, r, a){ S.pcAll = b.dataset.v === '1'; render(); },
  'pctab'(b, e, r, a){ S.pcTab = b.dataset.t; S.pcEnter = true; render(); },
  'focusnext'(b, e, r, a){
    const c = focusCandidates(S.lang), cur = focusTrap(S.lang), nx = c[(c.indexOf(cur) + 1) % c.length]; DB.focus[S.lang] = { trap:nx, week:mondayOf(today()) }; save(); render();
  },
  'errtab'(b, e, r, a){ S.errTab = b.dataset.t; render(); },
  'wcopen'(b, e, r, a){ S.wcOpen = S.wcOpen === b.dataset.t ? null : b.dataset.t; render(); },
  'etopen'(b, e, r, a){ S.etOpen = S.etOpen === b.dataset.t ? null : b.dataset.t; render(); },
  'postflip'(b, e, r, a){
    const id = b.dataset.id, side = S.postSide && S.postSide[id] === 'front' ? 'back' : 'front';
    S.postSide = Object.assign({}, S.postSide, { [id]:side });
    const card = b.closest('.ppost, .postpop'); const el = card && card.querySelector(`.pcard[data-id="${id}"]`);
    if (el) {
      el.classList.toggle('flipped', side === 'front'); el.classList.remove('arrive', 'go', 'turn-f', 'turn-b'); el.classList.add(side === 'front' ? 'turn-f' : 'turn-b');
      const f = el.querySelector('.pf'), k = el.querySelector('.pb'), btn = card.querySelector(`.pflip[data-id="${id}"]`);
      if (f) f.setAttribute('aria-hidden', String(side !== 'front')); if (k) k.setAttribute('aria-hidden', String(side === 'front')); if (btn) btn.setAttribute('aria-pressed', String(side === 'front'));
    }
    else render();
  },
  'postopen'(b, e, r, a){ S.pop = { type:'post', lang:S.lang, id:b.dataset.id }; renderPopup(); },
  // Rundenende des heutigen Tagwerks noch einmal; ein offenes Tagwerk der anderen Sprache bleibt offen (openDaily)
  'tagend'(b, e, r, a){ const x = tagEnd(S.lang); if (!x) return; if (r && !r.finished && r.kind === 'daily') S.dailyRun = r; S.run = x; S.mileAll = false; S.topicOpen = null; goView('runDone'); },
  'himmel'(b, e, r, a){ S.pop = { type:'himmel', lang:S.lang }; renderPopup(); },
  'uvas'(b, e, r, a){ S.pop = { type:'uvas', lang:'es', eat:uvasDone() ? UVA_POS.map((x, i) => i) : [] }; renderPopup(); },
  'uva'(b, e, r, a){ uvaEat(Number(b.dataset.i)); },
  'posttab'(b, e, r, a){ S.postTab = b.dataset.t; render(); },
  'postadd'(b, e, r, a){
    const lang = (S.view === 'runDone' && S.run && S.run.lang) || (S.pop && S.pop.type === 'post' && S.pop.lang) || S.lang;
    const c = postCard(lang, b.dataset.id); if (!c) return;
    const id = lang + ':own:' + hash(c.ex[0]);
    if (!DB.own[lang].some(o => o.id === id)) DB.own[lang].push({ id, de:c.ex[1].replace(/\s*\([^)]*\)\s*$/, ''), target:c.ex[0], created:today(), src:'post' });
    save(); buildBank(); if (!postCtlRedraw(b)) render();
  },
  'kultadd'(b, _e, r, a){
    const lang = S.lang, e = KULTUR[lang].find(x => x.id === b.dataset.id); if (!e) return;
    const id = lang + ':own:' + hash(e.ex[0]);
    if (!DB.own[lang].some(o => o.id === id)) DB.own[lang].push({ id, de:e.ex[1].replace(/\s*\([^)]*\)\s*$/, ''), target:e.ex[0], created:today(), src:'kultur' });
    save(); buildBank(); render();
  },
  'voiceoff'(b, e, r, a){ DB.used = DB.used || {}; DB.used.voiceWarn = today(); save(); render(); },
  'introok'(b, e, r, a){ DB.used = DB.used || {}; DB.used.intro = true; save(); render(); },
  'refill'(b, e, r, a){ DB.settings.refill = !DB.settings.refill; save(); render(); if (DB.settings.refill) { refill('sv'); refill('es'); } },
  'moreNew'(b, e, r, a){ startRun('extraNew', { n:Number(b.dataset.n) || 0 }); },
  'lookup'(b, e, r, a){
    const w = (b.dataset.w || '').trim(); if (!w || /^\d+$/.test(w)) return;
    const under = S.pop;
    const lang = b.dataset.l || (under && under.lang) || ((S.view === 'run' || S.view === 'runDone') && S.run && S.run.lang) || (S.view === 'write' && S.write && S.write.lang) || (S.view === 'text' && S.text && S.text.lang) || (S.view === 'shadow' && S.shadow && S.shadow.lang) || S.lang;
    const sent = S.view === 'text' && b.closest('.rs-s[data-i]');
    if (S.view === 'text' && S.text && S.text.looked && !S.text.looked.includes(w)) { S.text.looked.push(w); setTimeout(render, 0); }
    // Für Lesetext-Lücken merken (nur eingebaute Texte, Wikipedia-Fundstücke haben keine feste Kennung)
    // und nur Wörter aus dem Text, nicht aus den Fragen dazu
    if (S.view === 'text' && S.text && S.text.id && !b.closest('.tq')) rememberLooked(lang, S.text.id, w);
    save();
    // Zusammenhang (seit 24.136.0): die Wörter daneben für Wendungen, die Stelle (Postkarte, Lesetext) für die Bedeutung hier
    const row = b.parentElement ? [...b.parentElement.children].filter(x => x.dataset && x.dataset.a === 'lookup') : [b], zone = b.closest('[data-here]');
    popOver({ lang, w, entry:lookupWord(lang, w), status:'idle', web:[], si:sent ? Number(sent.dataset.i) : null, sent:sent ? sent.textContent.trim() : '',
      here:zone ? hereAt(zone.dataset.here, w) : null, phrase:phraseAt(lang, row.map(x => x.textContent), Math.max(0, row.indexOf(b))) });
  },
  'popclose'(b, e, r, a){ popClose(); },
  'kickde'(b, e, r, a){
    if (S.view === 'write' && S.write) { const wt = $('#wtext'); if (wt) S.write.text = wt.value; S.write.kickDe = true; }
    else if (S.view === 'runDone' && S.run && S.run.bonus) { const bt = $('#bonusText'); if (bt) S.run.bonus.text = bt.value; S.run.bonus.kickDe = true; }
    else if (S.run && S.run.cur) S.run.cur.kickDe = true;
    else return;
    render();
  },
  'popext'(b, e, r, a){
    const P = S.pop; if (!P) return; window.open(P.lang === 'es' ? `https://dict.leo.org/spanisch-deutsch/${encodeURIComponent(P.w)}` : `https://sv-de.dict.cc/?s=${encodeURIComponent(P.w)}`, '_blank', 'noopener');
  },
  'popweb'(b, e, r, a){
    const P = S.pop; if (!P) return;
    if (navigator.onLine === false) { P.status = 'error'; P.err = 'Keine Verbindung.'; renderPopup(); return; }
    P.status = 'loading'; renderPopup();
    wiktionary(P.lang, P.w).then(list => { if (S.pop === P) { P.status = 'web'; P.web = list; renderPopup(); } })
      .catch(() => { if (S.pop === P) { P.status = 'web'; P.web = []; renderPopup(); } });
  },
  'autoplay'(b, e, r, a){ DB.settings.autoplay = !DB.settings.autoplay; save(); render(); },
  'calday'(b, e, r, a){ const was = S.calDay; S.calDay = was === b.dataset.d ? null : b.dataset.d; render(); dayAnim(S.calDay, 'cal', !!was); cardIntoView(S.calDay, 'cal'); },
  'fcpick'(b, e, r, a){ S.fcDay = S.fcDay === b.dataset.k ? null : b.dataset.k; render(); },
  'rtpick'(b, e, r, a){
    S.rtWeek = S.rtWeek === b.dataset.k ? null : b.dataset.k; render(); const d = $('.rtdet'); if (d && d.animate && !calmMotion()) d.animate([{ opacity:0.3 }, { opacity:1 }], { duration:MOTION.fast, easing:MOTION.ease });
  },
  'minmode'(b, e, r, a){ S.minMode = b.dataset.v; S.minDay = null; render(); barsGrow('.mins .mcb'); },
  'mpick'(b, e, r, a){
    const was = S.minDay; S.minDay = was === b.dataset.k ? null : b.dataset.k; render(); dayAnim(S.minDay, 'mins', !!was); cardIntoView(S.minDay, 'mins');
  },
  'toSettings'(b, e, r, a){ S.notice = null; S.settingsFrom = ['home', 'extra', 'progress'].includes(S.view) ? S.view : 'home'; goView('settings'); },
  'colall'(b, e, r, a){ S.colAll = !S.colAll; render(); },
  'findopen'(b, e, r, a){ S.findOpen = b.dataset.id; render(); },
  'export'(b, e, r, a){
    flushSave();
    const name = backupName(), blob = new Blob([backupText()], { type:'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob); link.download = name;
    document.body.appendChild(link); link.click();
    DB.lastBackup = today(); save();
    // Firefox für Android lädt erst nach seiner Rückfrage herunter; die Adresse muss so lange gültig bleiben
    setTimeout(() => { URL.revokeObjectURL(link.href); link.remove(); }, 120000);
    note(`Backup ${name} wird gespeichert, meist im Ordner „Downloads“.`, 'ok'); render();
  },
  'shareBackup'(b, e, r, a){
    flushSave();
    const file = backupFile();
    navigator.share({ files:[file], title:'Tagwerk-Backup' })
      .then(() => { DB.lastBackup = today(); save(); note('Backup geteilt.', 'ok'); render(); })
      .catch(err => { if (!err || err.name !== 'AbortError') { note('Teilen hat nicht geklappt. Nimm „Backup exportieren“.', 'warn'); render(); } });
  },
  // Zurücksetzen und Wiederherstellen (part_reset.js): Die Zeile öffnet ein Blatt, gelöscht wird erst dort
  'reset'(b, e, r, a){ openReset(b.dataset.l, 'weg'); },
  'resetback'(b, e, r, a){ const l = b.dataset.l; if (langSum(l).n) return openReset(l, 'zurueck'); if (restoreLang(l)) { backNote(l); render(); } },
  'resetgo'(b, e, r, a){
    const P = S.pop; if (!P || P.type !== 'reset' || !P.ready) return;
    if (P.how === 'zurueck') { if (restoreLang(P.lang)) backNote(P.lang); }
    else if (resetLang(P.lang, !P.hard)) { if (P.hard) note(`${LANG[P.lang].deName} ist zurückgesetzt.`, 'ok'); else resetNote(P.lang); }
    else return openReset(P.lang, 'weg', true);
    S.pop = null; render(); window.scrollTo(0, 0);
  }
};
const ACTION_ALIAS = { dlgopen:'dlgs', dlgstep:'dlgs', dlgplay:'dlgs', dlgslow:'dlgs', dlgshow:'dlgs', dlgquiz:'dlgs', dlgde:'dlgs', dlgpick:'dlgs', dlgnext:'dlgs', dlgsay:'dlgs', dlgkeep:'dlgs', dlgpeek:'dlgs', dlggo:'dlgs', dlgask:'dlgs', dlgre:'dlgs', dlgorig:'dlgs', dlgsh:'dlgs', tellplay:'tell', tellslow:'tell', tellread:'tell', tellkey:'tell', tellhear:'tell', tellwrite:'tell', tellback:'tell', tellother:'tell', tellnext:'tell', tellcmp:'tell', telllt:'tell', spart:'sopen', snext:'sopen', sde:'sopen', treplay:'tplayall', tslow:'tplayall', tshowall:'tplayall', treveal:'tplayall', tsay:'tplayall', tquiz:'tplayall', tqnext:'tplayall', tqde:'tplayall', tpick:'tplayall', tkeep:'tplayall', tnexttext:'tplayall', rnext:'rplay', rprev:'rplay', rde:'rplay', rshow:'rplay', rslow:'rplay', shhear:'shadow', shalong:'shadow', shrec:'shadow', shstop:'shadow', shcancel:'shadow', shslow:'shadow', shhints:'shadow', shpo:'shadow', shpm:'shadow', shpab:'shadow', shseek:'shadow', shnext:'shadow', shquit:'shadow', shone:'shadow', shall:'shadow', shmine:'shadow', pron:'shadow', settings:'toSettings' };
Object.entries(ACTION_ALIAS).forEach(([k, v]) => { ACTIONS[k] = ACTIONS[v]; });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]');
  if (!b || b.disabled) return;
  const a = b.dataset.a;
  if (a !== 'coldel') S.armed = null;
  if (S.pop && !['popclose', 'popext', 'popweb', 'lookup', 'speak', 'postsay', 'span', 'spday', 'topic', 'toptab', 'term', 'postflip', 'postadd', 'uva', 'export', 'resetgo'].includes(a)) { S.pop = null; renderPopup(); }
  const r = S.run;
  const fn = ACTIONS[a];
  if (fn) fn(b, e, r, a);
});
// Beim ersten Antippen eines Felds mit vorgegebenem Satzanfang: Schreibmarke ans Ende.
// Android setzt sie sonst an die Stelle des Fingers, oft vor das erste Wort.
// Nur eine einfache Marke: Eine Auswahl (alles markiert, um es zu ersetzen) bleibt. Vorher fiel sie beim Fokussieren in sich
// zusammen, und das Getippte kam hinter den Satzanfang („Jag tror att zzz qqq“, CI zu 24.128.0).
document.addEventListener('focusin', e => {
  const el = e.target;
  if (el.classList && (el.classList.contains('tw') || el.classList.contains('gapin'))) el.dataset.touched = '1';
  if (el.id !== 'answer' || el.readOnly || !S.run || !S.run.cur) return;
  const ex = S.run.queue && S.run.queue[S.run.idx], start = ex && ex.data && ex.data.start;
  if (!start) return;
  const fix = () => { if (document.activeElement === el && el.value === start && el.selectionStart === el.selectionEnd) caretToEnd(el); };
  fix(); setTimeout(fix, 0); setTimeout(fix, 120);
});
document.addEventListener('input', e => {
  const r = S.run;
  if (e.target.id === 'answer' && r && r.cur) { r.cur.input = e.target.value; sizeGap(e.target); dictTick(); }
  if (e.target.id === 'wtext' && S.write) { S.write.text = e.target.value; saveDraftSoon(); }
  if (e.target.id === 'ttext' && S.tell) { S.tell.text = e.target.value; clearTimeout(tellSave); tellSave = setTimeout(() => { tellKeep(); save(); }, 800); }
  if (e.target.id === 'dtext' && S.dlg) S.dlg.text[2 * S.dlg.k + 1] = e.target.value;
  if (e.target.id === 'bonusText' && r && r.bonus) r.bonus.text = e.target.value;
  if (e.target.id === 'ownDe' && S.own) S.own.de = e.target.value;
  if (e.target.id === 'ownT' && S.own) S.own.t = e.target.value;
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter' || e.shiftKey || e.isComposing) return;
  if (e.target.id === 'answer' && S.run && S.run.cur) {
    e.preventDefault();
    if (S.run.cur.state === 'answer') check(); else next();
  }
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.id === 'tatTrap' && S.tat) S.tat.trap = el.value;
  // Stimme gewählt: merken und gleich hören
  if (el.dataset && el.dataset.voice) { const l = el.dataset.voice; DB.settings.voice = Object.assign({}, DB.settings.voice, { [l]:el.value }); save(); render(); speak(VOICE_TRY[l], l); }
  if (el.id === 'importFile' && el.files && el.files[0]) {
    const fr = new FileReader();
    fr.onload = () => {
      const d = parseBackup(String(fr.result || ''));
      if (!d) note('Diese Datei ist kein Tagwerk-Backup.', 'warn');
      else {
        S.undoDB = JSON.stringify(DB);
        applyBackup(d);
        S.notice = { text:`Backup eingespielt: ${backupSummary()}.`, kind:'ok', action:{ label:'Rückgängig', a:'undoimport' } };
      }
      el.value = '';
      render();
    };
    fr.onerror = () => { el.value = ''; note('Die Datei ließ sich nicht lesen.', 'warn'); render(); };
    fr.readAsText(el.files[0]);
  }
});

window.addEventListener('pagehide', () => { tellKeep(); if (S.write && S.view === 'write') { DB.draft = DB.draft || {}; DB.draft[S.write.lang] = { prompt:S.write.prompt, text:S.write.text }; } flushSave(); });
/* ---------- Zurück-Geste (Android, auch Firefox): innerhalb der App einen Schritt zurück ----------
   Solange es in der App ein „zurück“ gibt, liegt ein Eintrag im Browserverlauf darüber. Die Geste nimmt ihn weg (popstate),
   die App geht einen Schritt zurück, über dieselben Knöpfe wie in der Oberfläche, und legt bei Bedarf wieder einen an.
   Auf „Heute“ ohne offenes Fenster verlässt die Geste die App wie gewohnt. */
let navArmed = false;
const atRoot = () => S.view === 'home' && !S.pop;
function armBack(){
  if (navArmed || atRoot()) return;
  try { history.pushState({ tw:1 }, ''); navArmed = true; } catch (e) {}
}
function inAppBack(){
  if (S.pop) { popClose(); return true; }
  const q = sel => { const b = document.querySelector(sel); return b && !b.disabled ? b : null; };
  if (S.view === 'shadow' && S.shadow && shBusy(S.shadow)) { shadowCmd('shcancel'); return true; }
  const b = q('#app .backbar .x') || q('#app .runbar .x') || (S.view === 'runDone' ? q('#app .actionbar [data-a=tab][data-v=home]') || q('#app .actionbar [data-a=tab]') : null);
  if (b) { b.click(); return true; }
  if (S.view !== 'home') { goView('home'); return true; }
  return false;
}
window.addEventListener('resize', tabResize);
window.addEventListener('resize', kbResize); kbMeasure();
// Die App setzt die Scrollstelle selbst, etwa zurück im Tagwerk-Ende. Ohne „manual“ setzt der Browser nach der Geste die Stelle
// seines Verlaufseintrags darüber, also meist den Seitenanfang.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.addEventListener('popstate', () => {
  navArmed = false;
  // Nichts mehr zurückzunehmen (alter Eintrag nach Neustart oder Tab-Wechsel): wie der Browser weiter zurück, also die App verlassen
  if (!inAppBack()) { try { history.back(); } catch (e) {} return; }
  armBack();
});
// Verbindung kommt oder geht: Menüs mit Online-Diensten zeigen es gleich an
['online', 'offline'].forEach(ev => window.addEventListener(ev, () => { if (['extra', 'texts'].includes(S.view)) render(); }));
document.addEventListener('visibilitychange', () => { if (document.hidden) { tellKeep(); if (S.shadow) { shRecStop(); shStopPlay(); } if (S.write && S.view === 'write') { DB.draft = DB.draft || {}; DB.draft[S.write.lang] = { prompt:S.write.prompt, text:S.write.text }; } flushSave(); } });
// Hell/Dunkel: Statusleiste in der Farbe der App und neu zeichnen, wenn das System umschaltet (auch mitten in einer Übung)
// Seit 24.172.0 die Farbe am oberen Rand des Himmels (skyTopColor), damit die Statusleiste des Handys in ihn übergeht
function syncThemeColor(){
  try {
    const c = skyTopColor() || rootVar('--bg');
    if (c) document.querySelectorAll('meta[name="theme-color"]').forEach(m => { m.removeAttribute('media'); if (m.getAttribute('content') !== c) m.setAttribute('content', c); });
  } catch (e) {}
}
try {
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  const onScheme = () => { syncThemeColor(); render(); };
  if (mq.addEventListener) mq.addEventListener('change', onScheme); else if (mq.addListener) mq.addListener(onScheme);
} catch (e) {}
/* ---------- Start ---------- */
load();
// Wörterbuch vor der Satzbank: Die Fassungen auf -se (lloviese) erkennt die Satzbank am Verb aus dem Wörterbuch
buildGloss();
buildBank();
// Zu schwere Sätze ruhen lassen oder wecken (seit 24.135.0), vor der Sprache des Tages: Sie zählt die fälligen Wiederholungen
const restBoot = syncRestAll();
if (restBoot.n && !S.notice) note(`${plural(restBoot.n, 'schwerer Satz ruht', 'schwere Sätze ruhen')}, bis neue Sätze ihres Themas wieder auf ihrer Stufe kommen.`, 'ok');
// Sprache des Tages erst nach dem Aufbau der Satzbank, sonst zählen die fälligen Wiederholungen nicht
S.lang = dayLang(); DB.settings.lang = S.lang; save();
// Erreichte Etappen festhalten, bevor Tagesstände und Fehlerprotokoll ausgedünnt werden (Daten bleiben so stabil)
persistWay();
seedHard();
seedHear();
pruneTlog();
compactSnaps();
// Den Browser bitten, die Daten dauerhaft zu behalten und nicht bei Speicherknappheit zu löschen
measureStore(); keptSweep();
try { if (navigator.storage && navigator.storage.persist) navigator.storage.persisted().then(p => p || navigator.storage.persist()).then(p => { STORE.persisted = !!p; if (S.view === 'settings') render(); }).catch(() => {}); } catch (e) {}
restoreRun();
syncThemeColor();
if (!handleLaunch()) render(); else if (S.view === 'own') render();
// Nach dem ersten Bild, in Häppchen (part_pause.js): zuerst die Verbformen des Wörterbuchs. Danach (seit 24.134.0) gespeicherte falsche
// Antworten gegen die Alternativen dieser Version prüfen, einmal je Version. Dann, was sonst mitten in der Runde stockt: „Fehler finden“ aus der Satzbank,
// die deutschen Wörter für die Erklärungen. Dann der Tagesstand (erst jetzt seit 26.12.23): Er zählt deinen Wortschatz und braucht
// dafür die Verbformen, die sonst doch vor dem ersten Bild entstünden. Am Ende jeder Runde wird er ohnehin geschrieben.
// Zuletzt zwei Verzeichnisse für die Rückmeldung und das Rundenende
// Wie lange das erste Bild auf diesem Gerät braucht, die letzten 30 Starts mit Version (seit 27.1.14): steht nur im Backup. Auf dem Rechner
// gemessen sagt es wenig über ein Handy
function startTook(){
  const f = performance.getEntriesByName && performance.getEntriesByName('first-contentful-paint')[0]; if (!f) return;
  DB.used = DB.used || {}; DB.used.start = (Array.isArray(DB.used.start) ? DB.used.start : []).concat([[APP_VERSION, Math.round(f.startTime)]]).slice(-30); save();
}
const once = f => ({ step(){ f(); return true; } });
setTimeout(() => inRest([glossRun(), once(() => {
  applyNachtrag();
  const n = rejudgeStored();
  if (n) { syncRestAll(); save(); note(`${plural(n, 'frühere Antwort gilt', 'frühere Antworten gelten')} nach dem Update als richtig.`, 'ok'); if (S.view !== 'run') render(); }
}), raRun(), inSteps(() => spotSteps(S.lang)), DE_RUN, inSteps(() => spotSteps(S.lang === 'es' ? 'sv' : 'es')), once(snapshot), once(() => svFormsOf('vara')), once(() => wordFreq(S.lang)), once(startTook)]), 100);
setTimeout(() => { refill('sv'); refill('es'); }, 1500);
// Verzeichnis der Aufnahmen: Das Tagwerk muss beim Start wissen, ob es Sätze in Alltagssprache gibt
setTimeout(tonList, 1800);
if (canSpeak()) { window.speechSynthesis.getVoices(); window.speechSynthesis.onvoiceschanged = () => { if (S.view === 'extra' || S.view === 'settings') render(); }; }
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  // Nach einem Update: Hinweis, sobald die neue Version bereitsteht (nicht beim allerersten Installieren)
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController) return;
    S.notice = { text:'Eine neue Version ist da.', kind:'ok', action:{ label:'Neu laden', a:'reload' } };
    if (S.view !== 'run') render();
  });
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
