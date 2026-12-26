/* ---------- Bildschirmtastatur: Beim Prüfen und Weitergehen verschiebt sich nichts (seit 26.12.6) ---------- */
// Die Tastatur verkleinert die Seite (interactive-widget=resizes-content), und der Abstand zwischen Aufgabe und Antwort (.ex-sp)
// richtet sich nach der Höhe. Beim Prüfen verschwand das Eingabefeld, die Rückmeldung schob sich ins noch kleine Fenster und rollte
// ins Bild, einen Augenblick später ging die Tastatur zu, und alles sprang ein zweites Mal: das Flackern nach jeder Aufgabe.
// Jetzt behält der Abstand die Höhe, die er beim Tippen hatte (hold): Aufgabe und Antwort bleiben stehen, die Rückmeldung erscheint
// darunter, und die zugehende Tastatur gibt nur Platz frei. Gerollt wird erst danach und nur, wenn die Karte nicht ganz zu sehen ist.
// Umgekehrt bei der nächsten Aufgabe: Ging die Tastatur beim letzten Mal von selbst auf, wird die Seite gleich so angelegt, wie sie
// mit Tastatur aussieht (ahead), und dabei bleibt es (freeze, seit 26.12.7): Bis dahin rechnete der Browser den Abstand neu, sobald
// die Tastatur offen war, und jede Kleinigkeit (Vorschlagsleiste, Rand unten, ein Zwischenstand der Animation als gemerkte Höhe)
// verschob den Satz noch einmal. Die Höhe der Tastatur gilt erst, wenn sie steht, und bleibt auf dem Gerät gemerkt, damit auch die
// erste Aufgabe nach dem Öffnen der App gleich richtig liegt.
const KB = { w:0, full:0, h:0, auto:false, asked:0, timer:0, still:0 };
const KB_MIN = 120, KB_KEY = 'tagwerk-tastatur'; // so viel kleiner heißt Tastatur; die Adressleiste ist flacher
function kbMeasure(){
  const w = window.innerWidth || 0, h = window.innerHeight || 0;
  if (w === KB.w) { KB.full = Math.max(KB.full, h); return; }
  Object.assign(KB, { w, full:h, h:0, auto:false });
  try { const o = JSON.parse(localStorage.getItem(KB_KEY)); if (o && o.w === w && Math.abs(o.full - h) < 60 && o.h > 0 && h - o.h > KB_MIN) Object.assign(KB, { h:o.h, auto:true }); } catch (e) {}
}
const kbKeep = () => { try { if (KB.auto && KB.h) localStorage.setItem(KB_KEY, JSON.stringify({ w:KB.w, full:KB.full, h:KB.h })); else localStorage.removeItem(KB_KEY); } catch (e) {} };
const kbOpen = () => KB.w === window.innerWidth && KB.full - window.innerHeight > KB_MIN;
// Abstand der laufenden Aufgabe auf eine feste Höhe setzen, auch für ihr nächstes Zeichnen; ohne Höhe richtet er sich wieder nach
// dem Fenster
function kbFreeze(h){
  const r = S.run, sp = document.querySelector('.ex-sp');
  if (!r || !sp) return;
  if (h == null) { S.hold = null; sp.removeAttribute('data-hold'); sp.style.removeProperty('--hold'); return; }
  S.hold = { ex:r.queue[r.idx], h }; sp.style.setProperty('--hold', `${S.hold.h}px`); sp.setAttribute('data-hold', '1');
}
// Vor dem Neuzeichnen nach dem Prüfen: den Abstand merken, nur mit offener Tastatur (sonst darf er wie bisher Platz machen)
function kbHold(){
  const sp = document.querySelector('.ex-sp');
  if (sp && kbOpen()) { KB.h = window.innerHeight; kbKeep(); kbFreeze(sp.getBoundingClientRect().height); }
}
// Die Tastatur ist zu und die Karte (el) ragt unten hinaus: Zuerst gibt der gemerkte Abstand Platz her, gerollt wird nur der Rest
// (seit 26.12.39). Antwort und Karte rücken hoch wie beim Rollen, aber die Aufgabe bleibt stehen, statt oben aus dem Bild zu gehen.
// Rückgabe: spielt die Bewegung ab, nach dem Messen.
const KB_GAP = 18; // so viel bleibt zwischen Aufgabe und Antwort, wie .ex-sp ohne Tastatur mindestens hat
function kbYield(el){
  const sp = document.querySelector('.ex-sp[data-hold]'), none = () => {};
  if (!sp || kbOpen()) return none;
  const h = sp.getBoundingClientRect().height, dy = Math.min(el.getBoundingClientRect().bottom - viewEdge(), h - KB_GAP);
  if (dy <= 0) return none;
  const below = [...sp.parentElement.children].slice([...sp.parentElement.children].indexOf(sp) + 1);
  kbFreeze(h - dy);
  return () => { if (!calmMotion()) below.forEach(x => { if (x.animate) x.animate([{ transform:`translateY(${dy}px)` }, { transform:'none' }], { duration:MOTION.base, easing:MOTION.ease }); }); };
}
const kbSpacer = ex => `<div class="ex-sp${S.hold && S.hold.ex === ex ? `" style="--hold:${S.hold.h}px" data-hold="1` : ''}" aria-hidden="true"></div>`;
// Erst wenn die Tastatur zu ist (oder nach einer halben Sekunde, falls sie offen bleibt)
function kbSettled(fn){
  if (!kbOpen()) { fn(); return; }
  let done = false;
  const go = () => { if (done) return; done = true; window.removeEventListener('resize', on); fn(); };
  const on = () => { if (!kbOpen()) requestAnimationFrame(go); };
  window.addEventListener('resize', on); setTimeout(go, 500);
}
// Neue Aufgabe mit Eingabefeld: schon so hoch wie mit Tastatur. Kommt sie nicht, steht nach gut einer Sekunde wieder alles in
// voller Höhe, und beim nächsten Mal wird nicht mehr vorgegriffen.
function kbAhead(){
  if (kbOpen()) { kbHold(); return; }
  KB.asked = Date.now(); clearTimeout(KB.timer);
  if (KB.auto && KB.h) {
    document.body.style.setProperty('--kbh', `${KB.h}px`); document.body.classList.add('kb-ahead');
    const sp = document.querySelector('.ex-sp'); if (sp) kbFreeze(sp.getBoundingClientRect().height);
  }
  KB.timer = setTimeout(() => { if (kbOpen()) return; if (KB.auto) { KB.auto = false; kbKeep(); kbFreeze(null); } kbDone(); }, 1100);
}
function kbDone(){ document.body.classList.remove('kb-ahead'); }
function kbResize(){
  kbMeasure(); clearTimeout(KB.still);
  if (!kbOpen()) return;
  clearTimeout(KB.timer);
  if (KB.asked && Date.now() - KB.asked < 1200) KB.auto = true;
  KB.asked = 0;
  // Erst wenn die Tastatur steht: Höhe merken. Ist sie höher als gedacht und verdeckt etwas, rückt die Antwort genau so weit hoch
  KB.still = setTimeout(() => {
    if (!kbOpen()) return;
    const c = S.run && S.run.cur;
    // Nach dem Prüfen geht sie gerade zu: Stockt das (volles Gerät), wäre die halbe Höhe gemerkt und der nächste Satz rückte nach
    if (!c || c.state === 'answer') { KB.h = window.innerHeight; kbKeep(); }
    kbDone();
    const sp = document.querySelector('.ex-sp[data-hold]'), over = document.documentElement.scrollHeight - window.innerHeight;
    if (sp && c && c.state === 'answer' && over > 0) kbFreeze(Math.max(18, sp.getBoundingClientRect().height - over));
  }, 180);
}
