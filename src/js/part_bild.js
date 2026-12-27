/* ---------- Bilder zu Land & Leute zeichnen (seit 26.12.31) ---------- */
// Szenen und Druckfarben in data/bilder.js. Der stehende Teil wird je Breite, Helligkeit und Mond einmal gezeichnet und aufgehoben
// (höchstens neun), bewegt werden nur die Ebenen davor und dahinter: auf „Heute“ (live), zwölfmal je Sekunde, solange das Bild zu sehen ist.
const BILD_MEM = new Map();
let bildRaf = 0, bildIO = null;
const bildHtml = (id, live) => (BILDER[id] ? `<canvas class="kbild" data-bild="${id}"${live ? ' data-live="1"' : ''} role="img" aria-label="${esc(BILD_DESC[id])}"></canvas>` : '');
function bildInk(){
  const k = document.documentElement.dataset.sky === 'dark' ? 'dark' : 'light', css = getComputedStyle(document.documentElement);
  return Object.assign({ art:k, serif:css.getPropertyValue('--serif').trim() || 'serif' }, BILD_INK[k]);
}
const bildAuf = (cv, w) => { cv.width = w; cv.height = w / 2; const x = cv.getContext('2d'); x.scale(w / 320, w / 320); return x; };
// Stehende Ebene (grund oder davor), einmal gezeichnet
function bildSteht(id, w, C, ebene){
  const m = id === 'mangata' && ebene === 'grund' ? bildMond() : null, key = `${id}|${ebene}|${w}|${C.art}|${m ? `${m.lit.toFixed(2)},${Math.round(m.a / 4)}` : ''}`;
  let cv = BILD_MEM.get(key);
  if (cv) BILD_MEM.delete(key); else { cv = document.createElement('canvas'); BILDER[id][ebene](bildStift(bildAuf(cv, w)), C, m || undefined); }
  BILD_MEM.set(key, cv); if (BILD_MEM.size > 9) BILD_MEM.delete(BILD_MEM.keys().next().value);
  return cv;
}
function bildDraw(cv, C, t = 0){
  const id = cv.dataset.bild, B = BILDER[id], w = 2 * Math.round(cv.clientWidth * Math.min(3, window.devicePixelRatio || 1) / 2); if (!w) return;
  const x = cv.width === w ? cv.getContext('2d') : bildAuf(cv, w), p = bildStift(x);
  x.clearRect(0, 0, 320, 160);
  if (B.hinten) B.hinten(p, C, t);
  x.drawImage(bildSteht(id, w, C, 'grund'), 0, 0, 320, 160);
  if (B.vorn) B.vorn(p, C, t);
  if (B.davor) x.drawImage(bildSteht(id, w, C, 'davor'), 0, 0, 320, 160);
  cv.dataset.art = C.art;
}
// Nach jedem Zeichnen der Seite und jede Minute mit dem Himmel (skyRender): was noch leer ist oder die falschen Farben hat. Bilder weiter
// unten (Sammlung) erst, wenn sie in die Nähe kommen.
function bildPaint(){
  const C = bildInk(), all = [...document.querySelectorAll('#app canvas.kbild')].filter(cv => cv.dataset.art !== C.art);
  if (!all.length) return;
  if (bildIO) bildIO.disconnect();
  bildIO = window.IntersectionObserver ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { bildIO.unobserve(e.target); bildDraw(e.target, bildInk()); } }), { rootMargin:'400px' }) : null;
  all.forEach(cv => { if (cv.dataset.live || !bildIO) bildDraw(cv, C); else bildIO.observe(cv); });
  const cv = all.find(x => x.dataset.live), B = cv && BILDER[cv.dataset.bild];
  cancelAnimationFrame(bildRaf);
  if (!cv || !(B.hinten || B.vorn) || calmMotion()) return;
  let last = 0, t = 0;
  const step = now => {
    if (!cv.isConnected) return;
    const r = cv.getBoundingClientRect();
    // t läuft nur, solange man es sieht: Kommt das Bild wieder ins Fenster, geht es an derselben Stelle weiter
    if (now - last >= 80) { if (r.bottom > 0 && r.top < window.innerHeight) { t += Math.min(0.1, (now - last) / 1000); bildDraw(cv, C, t); } last = now; }
    bildRaf = requestAnimationFrame(step);
  };
  bildRaf = requestAnimationFrame(step);
}
