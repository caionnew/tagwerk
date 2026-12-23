/* ---------- Bildschirmtastatur: Beim Prüfen und Weitergehen verschiebt sich nichts (seit 26.12.6) ---------- */
// Die Tastatur verkleinert die Seite (interactive-widget=resizes-content), und der Abstand zwischen Aufgabe und Antwort (.ex-sp)
// richtet sich nach der Höhe. Beim Prüfen verschwand das Eingabefeld, die Rückmeldung schob sich ins noch kleine Fenster und rollte
// ins Bild, einen Augenblick später ging die Tastatur zu, und alles sprang ein zweites Mal: das Flackern nach jeder Aufgabe.
// Jetzt behält der Abstand die Höhe, die er beim Tippen hatte (hold): Aufgabe und Antwort bleiben stehen, die Rückmeldung erscheint
// darunter, und die zugehende Tastatur gibt nur Platz frei. Gerollt wird erst danach und nur, wenn die Karte nicht ganz zu sehen ist.
// Umgekehrt bei der nächsten Aufgabe: Ging die Tastatur beim letzten Mal von selbst auf, wird die Seite gleich so angelegt, wie sie
// mit Tastatur aussieht (ahead).
const KB = { w:0, full:0, h:0, auto:false, asked:0, timer:0 };
const KB_MIN = 120; // so viel kleiner heißt Tastatur; die Adressleiste ist flacher
function kbMeasure(){
  const w = window.innerWidth || 0, h = window.innerHeight || 0;
  if (w !== KB.w) Object.assign(KB, { w, full:h, h:0, auto:false }); else KB.full = Math.max(KB.full, h);
  if (KB.full - h > KB_MIN) KB.h = h;
}
const kbOpen = () => KB.w === window.innerWidth && KB.full - window.innerHeight > KB_MIN;
// Vor dem Neuzeichnen nach dem Prüfen: den Abstand merken, nur mit offener Tastatur (sonst darf er wie bisher Platz machen)
function kbHold(){
  const r = S.run, sp = document.querySelector('.ex-sp');
  if (r && sp && kbOpen()) S.hold = { ex:r.queue[r.idx], h:Math.round(sp.getBoundingClientRect().height) };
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
// Neue Aufgabe mit Eingabefeld: schon so hoch wie mit Tastatur. Kommt sie nicht, steht nach einer guten halben Sekunde wieder alles
// in voller Höhe, und beim nächsten Mal wird nicht mehr vorgegriffen.
function kbAhead(){
  if (kbOpen()) return;
  KB.asked = Date.now(); clearTimeout(KB.timer);
  if (KB.auto && KB.h) { document.body.style.setProperty('--kbh', `${KB.h}px`); document.body.classList.add('kb-ahead'); }
  KB.timer = setTimeout(() => { if (!kbOpen()) KB.auto = false; kbDone(); }, 700);
}
function kbDone(){ document.body.classList.remove('kb-ahead'); }
function kbResize(){
  kbMeasure();
  if (kbOpen()) { if (KB.asked && Date.now() - KB.asked < 1200) KB.auto = true; KB.asked = 0; clearTimeout(KB.timer); kbDone(); }
}
