// Himmel über Stockholm und Madrid (24.169.0; Konzept und Gründe in docs/IDEEN.md unter „Charakter und Ton“). Hinter den Ansichten
// steht der Himmel über dem Land der Lernsprache nach dem echten Sonnenstand: Farben nach der Sonnenhöhe, Schwedisch mit Polarlicht
// (September bis März, nachts), Morgennebel (Herbst) und See (Sommer, zwei Wellenkreise als Moiré), Spanisch mit der Sonne als
// Halbtonraster auf der Tageskarte (nachts der Mond in seiner Phase). Dazu die Glut des Tagwerks am unteren Rand der Tageskarte und
// an Festen Feuer, Kerzenschein oder Funken (aus den Zeichen der Feiertagsgrüße). Alles nur Schmuck: aria-hidden, keine Klicks,
// bewegt wird nur transform und opacity; bei „Bewegung reduzieren“ bleibt ein Standbild.

// Sonnenstand, Näherung wie beim NOAA (auf etwa 0,1° genau): Höhe über dem Horizont und Richtung (0 Nord, 90 Ost, 180 Süd), in Grad.
// Deutschland, Schweden und Spanien haben dieselbe Uhrzeit; gerechnet wird mit dem Zeitpunkt, die Uhrzeit spielt keine Rolle.
const SKY_CITY = { sv:[59.33, 18.07], es:[40.42, -3.70] };
function sunAt(ms, lat, lon){
  const rad = Math.PI / 180, d = ms / 864e5 - 10957.5, g = (357.529 + 0.98560028 * d) * rad, q = 280.459 + 0.98564736 * d;
  const L = (q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * rad, e = (23.439 - 0.00000036 * d) * rad;
  const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)), dec = Math.asin(Math.sin(e) * Math.sin(L));
  const gmst = ((18.697374558 + 24.06570982441908 * d) % 24 + 24) % 24, ha = (gmst * 15 + lon) * rad - ra;
  const h = Math.asin(Math.sin(lat * rad) * Math.sin(dec) + Math.cos(lat * rad) * Math.cos(dec) * Math.cos(ha)) / rad;
  const az = (Math.atan2(Math.sin(ha), Math.cos(ha) * Math.sin(lat * rad) - Math.tan(dec) * Math.cos(lat * rad)) / rad + 540) % 360;
  return { h, az };
}
// Mondalter in Tagen seit Neumond (0 bis 29,53), Bezug: Neumond am 6.1.2000 um 18:14 UTC
const SKY_MONTH = 29.530588853;
const moonAge = ms => (((ms - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % SKY_MONTH + SKY_MONTH) % SKY_MONTH;

// Farben der drei Wolken nach der Sonnenhöhe, morgens und abends verschieden, dazwischen gleitend. Tag je Sprache: Stockholm kühl,
// Madrid warm. Eigene Wahl, angelehnt an Fotos von Dämmerung und Blauer Stunde.
const SKY_NIGHT = ['#1B2466', '#2E2569', '#0D3F5C'];
const SKY_KEYS = {
  eve:[[-18, SKY_NIGHT], [-6, ['#3253B8', '#6A4FBF', '#2777A8']], [-1.5, ['#E06A5A', '#B8508C', '#5A4FBF']], [4, ['#F59A55', '#F2B077', '#E57A8A']]],
  mor:[[-18, SKY_NIGHT], [-6, ['#3B5CC0', '#6E62C9', '#3A8CC0']], [-1.5, ['#F08F86', '#F2B48A', '#A88AD6']], [4, ['#F7B26A', '#F4BE8E', '#9CC6EA']]]
};
// Dazwischen (Sonne um 9° hoch) blasse Töne: Vom goldenen Licht zum Tag wird der Himmel erst heller, dann blau. In Stockholm steht
// die Sonne im Dezember höchstens 7° hoch; dann bleibt es den ganzen Tag bei Pfirsich und Flieder.
const SKY_PALE = { sv:['#F5CDB4', '#EBD3E3', '#C9DDF3'], es:['#F4D3C2', '#F6D59C', '#F5BE9C'] };
const SKY_DAY = { sv:['#7DB8EC', '#86D0C4', '#B9D7F2'], es:['#7EC3F2', '#F6C86A', '#F4A26E'] };
const hexRgb = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
const rgbHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
function rgbHsl([r, g, b]){
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  if (!d) return [0, 0, l];
  const h = mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, d / (1 - Math.abs(2 * l - 1)), l];
}
function hslRgb([h, s, l]){
  h = ((h % 360) + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2;
  const [r, g, b] = [[c, x, 0], [x, c, 0], [0, c, x], [0, x, c], [x, 0, c], [c, 0, x]][Math.min(5, Math.floor(h / 60))];
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}
function skyColors(h, rising, lang){
  const K = SKY_KEYS[rising ? 'mor' : 'eve'].concat([[9, SKY_PALE[lang]], [14, SKY_DAY[lang]]]);
  if (h <= K[0][0]) return K[0][1].slice();
  for (let i = 1; i < K.length; i++) if (h <= K[i][0]) {
    const [h0, a] = K[i - 1], [h1, b] = K[i], f = (h - h0) / (h1 - h0);
    return a.map((c, j) => { const x = hexRgb(c), y = hexRgb(b[j]); return rgbHex(x.map((v, k) => v + (y[k] - v) * f)); });
  }
  return K[K.length - 1][1].slice();
}
// Leuchtdichte nach WCAG. Hinter Text steht der Himmel nur zu 40 % (SKY_ZONE: hinter Gruß und Datum, auf Üben und Fortschritt und in
// der Aufgabe ganz); dort bleibt der Hintergrund hell mindestens 0,80 und dunkel höchstens 0,036 hell, auch unter einer Wolke in voller
// Stärke. Damit hat das Datum mindestens 4,5 : 1 (geprüft in tests/e2e/himmel.spec.js); außerhalb dürfen die Farben kräftiger sein.
const lum = rgb => { const f = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(rgb[0]) + 0.7152 * f(rgb[1]) + 0.0722 * f(rgb[2]); };
const SKY_LIMIT = { light:0.74, dark:0.06 }, SKY_ZONE = 0.4;
function skyTint(hex, bg){
  const c = hexRgb(hex), dark = lum(bg) < 0.2, mix = (x, a) => x.map((v, i) => bg[i] * (1 - a) + v * a);
  if (dark) {
    // Im Dunkeln leuchten die Farben: satter und dunkler (blasse Töne würden grau), Gelb zu Bernstein (dunkles Gelb wirkt oliv),
    // so kräftig, wie es die Grenze erlaubt, höchstens zu 75 % deckend
    const [hh, ss, ll] = rgbHsl(c);
    c.splice(0, 3, ...hslRgb([hh > 35 && hh < 75 ? 30 + (hh - 35) * 0.1 : hh, Math.min(1, ss * 1.05 + 0.05), Math.min(ll, 0.46)]).map(Math.round));
    let lo = 0, hi = 0.75;
    if (lum(mix(c, hi * SKY_ZONE)) <= SKY_LIMIT.dark) lo = hi;
    else for (let k = 0; k < 18; k++) { const m = (lo + hi) / 2; if (lum(mix(c, m * SKY_ZONE)) <= SKY_LIMIT.dark) lo = m; else hi = m; }
    return `rgba(${c.join(',')},${lo.toFixed(3)})`;
  }
  // Im Hellen zu 70 % deckend, die Farbe so weit zu Weiß aufgehellt, wie die Grenze verlangt
  const a = 0.7, white = m => c.map(v => v + (255 - v) * m);
  let lo = 0, hi = 1;
  if (lum(mix(c, a * SKY_ZONE)) >= SKY_LIMIT.light) hi = 0;
  else for (let k = 0; k < 18; k++) { const m = (lo + hi) / 2; if (lum(mix(white(m), a * SKY_ZONE)) >= SKY_LIMIT.light) hi = m; else lo = m; }
  return `rgba(${white(hi).map(Math.round).join(',')},${a})`;
}

// Zustand zu einem Zeitpunkt: Sonne, Farben, was dazukommt. ds = Tag (JJJJ-MM-TT) für die Feste.
function skyState(ms, lang, ds){
  const [lat, lon] = SKY_CITY[lang] || SKY_CITY.sv, s = sunAt(ms, lat, lon), rising = sunAt(ms + 6e5, lat, lon).h > s.h;
  const m = Number(ds.slice(5, 7)), st = { lang, h:s.h, az:s.az, rising, m, moon:moonAge(ms), c:skyColors(s.h, rising, lang) };
  // Polarlicht: September bis März, sobald die Sonne tiefer als 7° steht, volle Stärke ab 13°
  st.aurora = lang === 'sv' && (m >= 9 || m <= 3) ? Math.max(0, Math.min(1, (-s.h - 7) / 6)) : 0;
  // Morgennebel im Herbst, solange die Sonne tief im Osten steht
  st.fog = lang === 'sv' && m >= 9 && m <= 11 && rising && s.h > -7 && s.h < 9 ? 1 : 0;
  // See im Sommer, wenn die Sonne hoch steht
  st.lake = lang === 'sv' && m >= 5 && m <= 8 && s.h > 18 ? 1 : 0;
  st.sun = lang === 'es';
  st.heat = lang === 'es' && m >= 6 && m <= 9 && s.h > 35 ? 1 : 0;
  // Feste aus den Zeichen der Grüße: Kerze (Advent, Lucia) den ganzen Tag, Feuer (Valborg, Fallas, San Juan) und Funken (Silvester,
  // Neujahr) ab Sonnenuntergang
  const orn = (holidayGreet(lang, ds) || {}).orn;
  st.fest = orn === 'candle' ? 'candle' : (orn === 'fire' || orn === 'spark') && s.h < 2 ? orn : '';
  return st;
}
// Fortschritt des Tagwerks in der gezeigten Sprache: 0 bis 1
function skyProgress(lang){
  if (doneIn(today(), lang)) return 1;
  const od = openDaily();
  return od && od.lang === lang && od.queue.length ? od.idx / od.queue.length : 0;
}
// Stärke der Glut: aus, solange nichts geschafft ist; an Festen fest
const glutLevel = (p, fest) => fest === 'candle' ? 0.8 : fest === 'fire' ? 1.25 : p <= 0 ? 0 : 0.3 + 0.7 * Math.min(1, p);

// Funken: Lage in Prozent, Dauer und Verzögerung in Sekunden, Seitwärtsdrift in px (fest, damit jedes Bild gleich aussieht)
const SKY_SPARKS = [[22, 3.1, 0, 14], [31, 2.6, 1.2, -10], [38, 3.8, 0.5, 18], [45, 2.9, 2.1, -6], [50, 3.4, 0.9, 8], [55, 2.4, 1.7, -16],
  [61, 3.6, 0.2, 12], [67, 2.8, 2.6, -8], [73, 3.2, 1.4, 6], [42, 4.1, 3.0, -20], [58, 3.9, 2.4, 22], [35, 2.7, 3.3, 4]];
let SKY = null;
// Schmuck der Tageskarte (in viewHome): eine Leinwand für Sonne, Mond oder See, dazu die Glut. Die Karte beginnt mit dem zuletzt
// gezeigten Stand der Glut (skyHeroStyle), skyRender stellt danach den neuen ein, damit sie sichtbar wächst.
function skyHeroStyle(lang){
  const p0 = SKY && SKY.lastP[lang] != null ? SKY.lastP[lang] : 0;
  return ` style="--gp:${p0};--gi:${glutLevel(p0, '')}"`;
}
function skyDecoHtml(){
  const sparks = SKY_SPARKS.map(([x, d, dl, sx]) => `<b style="--x:${x}%;--d:${d}s;--dl:${dl}s;--sx:${sx}px"></b>`).join('');
  return `<div class="sky-deco" aria-hidden="true"><canvas class="sky-art"></canvas><div class="sky-glut"><i class="sky-g1"></i><i class="sky-g2"></i><i class="sky-ember"></i>${sparks}</div></div>`;
}
function skyLayer(){
  if (SKY && SKY.el.isConnected) return SKY.el;
  const el = document.createElement('div');
  el.className = 'sky'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<div class="sky-clouds"><i></i><i></i><i></i></div><div class="sky-aurora"><i></i><i></i><i></i></div><div class="sky-fog"><i></i><i></i><i></i></div>';
  document.body.prepend(el);
  SKY = Object.assign(SKY || { lastP:{}, seen:{}, raf:0 }, { el });
  if (!SKY.timer) {
    // Jede Minute neu rechnen und sofort, wenn die App wieder in den Vordergrund kommt (nach Stunden steht die Sonne anders);
    // nach Größenänderung die Textflächen der Karte und die Lage des Grußes neu messen
    SKY.timer = setInterval(() => { if (!document.hidden) skyRender(true); }, 60000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) skyRender(true); });
    window.addEventListener('resize', () => { SKY.mask = null; skyZone(); });
  }
  return el;
}
// Hinter Text steht der Himmel zu 40 % (SKY_ZONE): auf „Heute“ hinter Gruß und Datum, darunter wieder ganz (hinter dem Milchglas der
// Karte); auf Üben und Fortschritt ab der ersten Überschrift bis unten, in der Aufgabe ganz. Darüber ist er überall gleich stark,
// so bleibt beim Wechsel der Reiter der obere Rand gleich (seit 24.169.2; vorher Üben und Fortschritt insgesamt nur zu 40 %).
function skyZone(){
  if (!SKY) return;
  const s = SKY.el.style, mode = SKY.el.dataset.mode, y = window.scrollY || 0, far = '700px';
  const z = mode === 'home' ? $('#app .hello') : mode === 'tab' ? [...document.querySelectorAll('#app h1, #app h2, #app .notice, #app .row, #app section')].filter(e => e.getBoundingClientRect().height)[0] : null;
  // Auf „Heute“ endet der Himmel unter der Tageskarte (--sky-t2, seit 24.171.0): Die Karte ist kürzer geworden, die Überschrift
  // darunter lag sonst noch im Himmel (hell 4,4 : 1). Sonst blendet er über die untere Hälfte der Ebene aus.
  const hero = mode === 'home' && $('#app .today.hero');
  if (hero) s.setProperty('--sky-t2', `${Math.round(hero.getBoundingClientRect().bottom + y + 24)}px`); else s.removeProperty('--sky-t2');
  if (mode === 'strip' || !z) { s.setProperty('--sky-t0', '0px'); s.setProperty('--sky-t1', far); return; }
  const r = z.getBoundingClientRect();
  s.setProperty('--sky-t0', `${Math.round(r.top + y)}px`); s.setProperty('--sky-t1', mode === 'home' ? `${Math.round(r.bottom + y)}px` : far);
}
// Statusleiste im Himmel (24.172.0), seit 24.172.1 abgeschaltet: Firefox für Android übernimmt `theme-color` der Seite in der
// installierten App nicht (Bugzilla 1538943, offen am 20.12.2026), die Leiste bleibt dort in der Farbe des Manifests. Der Code bleibt;
// auf true setzen, sobald Firefox es kann, dann den Test zur Statusleiste in wischen.spec.js umdrehen.
const SKY_STATUSBAR = false;
// Farbe am oberen Rand des Himmels für die Statusleiste: der Grund mit der Mischung der beiden oberen Wolken zu 47 %,
// abgelesen an Bildschirmfotos zu sechs Tageszeiten (Polarlicht macht den Rand in Wirklichkeit etwas heller). Ohne Himmel leer.
function skyTopMix(a, b, bg){
  if (!a || !b || !/^#[0-9a-f]{6}$/i.test(bg)) return '';
  const p = v => (v.match(/[\d.]+/g) || []).slice(0, 3).map(Number), x = p(a), y = p(b), g = hexRgb(bg);
  if (x.length < 3 || y.length < 3) return '';
  return '#' + g.map((v, i) => Math.round(v + 0.47 * ((x[i] + y[i]) / 2 - v)).toString(16).padStart(2, '0')).join('');
}
function skyTopColor(){
  const root = document.documentElement;
  return skyTopMix(root.style.getPropertyValue('--sk1'), root.style.getPropertyValue('--sk2'), getComputedStyle(root).getPropertyValue('--bg').trim());
}
function skyRender(tick){
  const lang = document.body.dataset.lang || S.lang, now = Date.now(), st = skyState(now, lang, today()), el = skyLayer();
  const bg = hexRgb((getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#F3F5F4').padEnd(7, '0'));
  const root = document.documentElement;
  root.dataset.sky = lum(bg) < 0.2 ? 'dark' : 'light';
  st.c.forEach((c, i) => root.style.setProperty(`--sk${i + 1}`, skyTint(c, bg)));
  syncThemeColor();
  el.dataset.mode = S.view === 'home' ? 'home' : FOCUS_VIEWS.includes(S.view) ? 'strip' : 'tab';
  el.style.setProperty('--au', st.aurora.toFixed(2)); el.style.setProperty('--fog', st.fog);
  SKY.st = st;
  // Lage von Gruß oder Überschrift jedes Mal neu (nach dem Laden der Schrift oder einem Hinweis kann sie sich verschoben haben)
  skyZone();
  if (!tick) SKY.mask = null;
  const deco = $('#app .sky-deco');
  if (!deco) { cancelAnimationFrame(SKY.raf); return; }
  const p = skyProgress(lang), prev = SKY.lastP[lang] != null ? SKY.lastP[lang] : 0;
  const cv = deco.querySelector('.sky-art'), art = st.sun || !!st.lake;
  cv.classList.toggle('on', art);
  SKY.acc = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
  // Glut: im nächsten Bild auf den neuen Stand, damit der Übergang greift; Funken, wenn das Tagwerk geschafft ist (nach dem Wachsen)
  // oder an Feuer- und Funkenabenden
  const sparks = st.fest === 'fire' || st.fest === 'spark' || p >= 1;
  const hero = deco.parentElement;
  hero.dataset.fest = st.fest;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    hero.style.setProperty('--gp', p.toFixed(3)); hero.style.setProperty('--gi', glutLevel(p, st.fest).toFixed(3));
  }));
  if (sparks && p >= 1 && prev < 1 && !st.fest && !calmMotion()) setTimeout(() => deco.classList.add('sky-sparks'), 1300);
  else deco.classList.toggle('sky-sparks', sparks);
  SKY.lastP[lang] = p;
  if (art) skyArtLoop(cv, lang); else cancelAnimationFrame(SKY.raf);
}

// Leinwand der Tageskarte. Spanisch: Sonne (Tag) oder Mond (Nacht) als Punktraster, Punktgröße nach Helligkeit, Wellen laufen von
// der Sonne weg. Schwedisch im Sommer: See, zwei Kreise von Wellen, deren Mitten kreisen (ihre Überlagerung ist das Moiré). Text und
// Knopf bleiben frei (wie im Druck ausgespart). Beim ersten Zeigen je Sprache wächst das Bild von der Sonne oder vom Ufer aus.
// Gezeichnet höchstens 20-mal je Sekunde und nur, solange die Karte zu sehen ist.
function skyArtLoop(cv, lang){
  cancelAnimationFrame(SKY.raf);
  const still = calmMotion(), first = !SKY.seen[lang];
  SKY.seen[lang] = true;
  let t0 = null, last = -1e9;
  const step = t => {
    if (!cv.isConnected) return;
    if (t0 == null) t0 = t;
    if (t - last >= 50 && cv.getBoundingClientRect().bottom > 0) { last = t; skyArtDraw(cv, t, first ? t - t0 : 1e9); }
    SKY.raf = requestAnimationFrame(step);
  };
  if (still) skyArtDraw(cv, 0, 1e9); else SKY.raf = requestAnimationFrame(step);
}
// Maske der Schrift: jedes Wort der Karte mit seiner Schrift an seiner Stelle nachgezeichnet, dick nachgezogen und weich gemacht
// (Schatten). Punkte und Ringe weichen dort aus, die Aussparung folgt den Buchstaben. Bis 24.169.2 waren es die Rechtecke der Zeilen,
// auch mit weichem Rand als Kästen zu sehen (Hinweis vom 19.12.). Neu gerechnet, wenn sich Größe oder Text der Karte ändern.
function skyTextMask(cv, r){
  const hero = cv.closest('.today'), sig = `${Math.round(r.width)}x${Math.round(r.height)}:${hero.textContent.length}`;
  if (SKY.mask && SKY.mask.sig === sig) return SKY.mask;
  const W = Math.max(1, Math.ceil(r.width)), H = Math.max(1, Math.ceil(r.height)), m = document.createElement('canvas');
  m.width = W; m.height = H;
  const x = m.getContext('2d'), tw = document.createTreeWalker(hero, NodeFilter.SHOW_TEXT), rg = document.createRange();
  x.fillStyle = x.strokeStyle = x.shadowColor = '#000'; x.lineJoin = 'round'; x.shadowBlur = 8;
  for (let n; (n = tw.nextNode());) {
    if (!n.textContent.trim() || n.parentElement.closest('.sky-deco')) continue;
    const cs = getComputedStyle(n.parentElement), px = parseFloat(cs.fontSize) || 16, up = cs.textTransform === 'uppercase';
    x.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    x.lineWidth = Math.max(9, px * 0.7);
    for (const w of n.textContent.matchAll(/\S+/g)) {
      rg.setStart(n, w.index); rg.setEnd(n, w.index + w[0].length);
      const b = rg.getBoundingClientRect(); if (!b.width) continue;
      const word = up ? w[0].toUpperCase() : w[0], tm = x.measureText(word);
      const asc = tm.fontBoundingBoxAscent || px * 0.8, desc = tm.fontBoundingBoxDescent || px * 0.2, base = b.top - r.top + (b.height - asc - desc) / 2 + asc;
      x.strokeText(word, b.left - r.left, base); x.fillText(word, b.left - r.left, base);
    }
  }
  // Kästchen der Woche und Felder der Leiste sind keine Schrift, bleiben aber auch frei (seit 24.171.0; vorher lag die Sonne darüber)
  x.lineWidth = 6;
  for (const el of hero.querySelectorAll('.wk i, .tbar .seg')) {
    const b = el.getBoundingClientRect(); if (!b.width) continue;
    x.strokeRect(b.left - r.left, b.top - r.top, b.width, b.height); x.fillRect(b.left - r.left, b.top - r.top, b.width, b.height);
  }
  const d = x.getImageData(0, 0, W, H).data, a = new Uint8Array(W * H);
  for (let i = 0; i < a.length; i++) a[i] = d[i * 4 + 3];
  SKY.mask = { sig, W, H, a, cv:m };
  return SKY.mask;
}
// Wie frei die Stelle ist: 1 fern der Schrift, 0 auf ihr, dazwischen weich
const skyFree = (mk, x, y) => { if (x < 0 || y < 0 || x >= mk.W || y >= mk.H) return 1; const v = 1 - mk.a[Math.floor(y) * mk.W + Math.floor(x)] / 255; return v * v * (3 - 2 * v); };
function skyArtDraw(cv, t, grow){
  const st = SKY.st, r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1, W = r.width, H = r.height;
  if (!W || !H) return;
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); SKY.mask = null; }
  if (!SKY.mask || t - (SKY.boxAt || 0) > 1500) { skyTextMask(cv, r); SKY.boxAt = t; }
  const mk = SKY.mask;
  const x = cv.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
  const dark = document.documentElement.dataset.sky === 'dark', night = st.h < -7;
  if (st.lake) {
    // Zwei Wellenkreise in Akzentfarbe und Türkis; Mitten kreisen in 9 und 13 s, Ringe alle 7 px, blasser mit dem Abstand
    const a1 = 2 * Math.PI * t / 9000, a2 = 2 * Math.PI * t / 13000, R = 230;
    const C = [[W - 12 + 18 * Math.cos(a1), 12 + 14 * Math.sin(a1), SKY.acc || '#2367A3'], [W - 52 + 16 * Math.cos(a2 + 2), 40 + 18 * Math.sin(a2 + 2), dark ? '#3CC8B4' : '#1C9A88']];
    const reach = grow >= 1e9 ? R : R * Math.max(0, Math.min(1, grow / 1100));
    x.lineWidth = 1.2;
    for (const [cx, cy, col] of C) {
      x.strokeStyle = col;
      for (let r = 7; r < reach; r += 7) { x.globalAlpha = (dark ? 0.42 : 0.36) * Math.pow(1 - r / R, 1.3); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); }
    }
    // Text frei: die Maske der Schrift radiert die Ringe weich aus
    x.globalAlpha = 1; x.globalCompositeOperation = 'destination-out'; x.drawImage(mk.cv, 0, 0, mk.W, mk.H); x.globalCompositeOperation = 'source-over';
    return;
  }
  const ease = v => 1 - Math.pow(1 - Math.max(0, Math.min(1, v)), 3);
  const dot = (cx, cy, rd, tone, col, alpha, dist) => {
    rd *= (grow >= 1e9 ? 1 : ease((grow - dist * 1.4) / 700)) * skyFree(mk, cx, cy);
    if (rd < 0.35) return;
    x.fillStyle = `rgba(${col},${(alpha * Math.min(1, 0.3 + tone)).toFixed(3)})`; x.beginPath(); x.arc(cx, cy, rd, 0, 7); x.fill();
  };
  if (night) {
    // Mond (seit 24.171.0 als Kugel): sechseckiges Raster, Punktgröße nach Helligkeit wie bei der Sonne, weiche Grenze zwischen Licht
    // und Schatten, schwacher Erdschein auf dem dunklen Teil, Meere grob nach der Mondkarte, Hof nur auf der hellen Seite. Bis 24.170
    // ein grobes quadratisches Raster mit gleich großen Punkten und eckigem Hof, das wie eine Raute aussah (Hinweis vom 19.12.).
    // Er steht rechts auf der Höhe der Zahlen (oben rechts ist die Woche), so groß, wie dort neben der Schrift Platz ist (Radius 14
    // bis 24 px, gemessen wie die Maske höchstens alle 1,5 s); im Dunkeln dazu Sterne, die leise funkeln.
    if (!SKY.moonPos || t - (SKY.moonAt || 0) > 1500 || SKY.moonPos.W !== W) {
      const hero = cv.closest('.today'), row = hero && (hero.querySelector('.today-kpis') || hero.querySelector('.num'));
      let right = W * 0.7, cy = 70;
      if (row) {
        const rb = row.getBoundingClientRect(), rg = document.createRange(); right = 0;
        for (const el of row.querySelectorAll('b, span').length ? row.querySelectorAll('b, span') : [row]) { rg.selectNodeContents(el); right = Math.max(right, rg.getBoundingClientRect().right - r.left); }
        cy = rb.top - r.top + rb.height / 2;
      }
      const rad = Math.max(14, Math.min(24, (W - right - 8) / 2));
      SKY.moonPos = { W, mr:rad, mx:W - 4 - rad, my:Math.max(rad + 6, Math.min(H - rad - 6, cy)) }; SKY.moonAt = t;
    }
    const { mr, mx, my } = SKY.moonPos, g = Math.max(2.2, 2.9 * mr / 26);
    const ph = st.moon / SKY_MONTH * 2 * Math.PI, Lx = Math.sin(ph), Lz = -Math.cos(ph), lit0 = (1 - Math.cos(ph)) / 2;
    const col = dark ? '226,232,245' : '110,122,165', alpha = dark ? 0.62 : 0.52, moving = grow >= 1e9 && t;
    if (dark) {
      // Sterne: je Tag dieselben Stellen (Zufall aus dem Datum), nicht beim Mond; Schrift bleibt frei (skyFree in dot)
      let seed = [...today()].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483647, 7) || 7;
      const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
      for (let i = 0; i < 14; i++) {
        const sx = 8 + rnd() * (W - 16), sy = 8 + rnd() * (H - 16), big = rnd() > 0.72, ph2 = rnd() * 6.3;
        if (Math.hypot(sx - mx, sy - my) < mr * 1.9) continue;
        const tw = moving ? 0.65 + 0.35 * Math.sin(t / 1300 + ph2) : 0.85;
        dot(sx, sy, (big ? 1.15 : 0.75) * tw, tw, col, big ? 0.75 : 0.5, Math.hypot(sx - mx, sy - my) * 2);
      }
    }
    const MARIA = [[-0.32, -0.38, 0.30], [0.18, -0.30, 0.20], [0.30, -0.02, 0.22], [0.62, -0.18, 0.12], [-0.55, 0.05, 0.32], [-0.18, 0.38, 0.18], [0.30, 0.30, 0.16]];
    const rows = Math.ceil(mr * 1.7 / (g * 0.866));
    for (let j = -rows; j <= rows; j++) {
      const y = my + j * g * 0.866, off = j & 1 ? g / 2 : 0;
      for (let xx = mx - mr * 1.7 + off; xx < mx + mr * 1.7; xx += g) {
        const u = (xx - mx) / mr, v = (y - my) / mr, rr = u * u + v * v, dd = Math.sqrt(rr);
        let tone;
        if (rr > 1) tone = 0.18 * (0.6 * lit0 + 0.5 * Math.max(0, (u / dd) * Lx)) * Math.exp(-Math.pow((dd - 1) / 0.26, 2));
        else {
          const z = Math.sqrt(1 - rr);
          let lit = Math.max(0, Math.min(1, (u * Lx + z * Lz) * 4 + 0.15));
          MARIA.forEach(([a, b, w]) => { lit *= 1 - 0.38 * Math.exp(-(Math.pow(u - a, 2) + Math.pow(v - b, 2)) / (w * w)); });
          tone = Math.max(0.08, lit * (1 - 0.18 * Math.pow(dd, 4)));
        }
        if (moving) tone *= 0.94 + 0.06 * Math.sin(t / 900 + xx * 0.7 + y * 1.1);
        dot(xx, y, g * 0.5 * Math.sqrt(tone), tone, col, alpha, Math.hypot(xx - mx, y - my) * 3);
      }
    }
    return;
  }
  // Sonne: waagrecht nach der Richtung (Osten links, Westen rechts), senkrecht nach der Höhe; unter dem Horizont sinkt sie
  const g = 8.5, f = Math.max(0, Math.min(1, (st.az - 60) / 240)), sx = W * (0.1 + 0.8 * f);
  const sy = st.h >= 0 ? H * (0.4 - Math.min(st.h, 72) / 72 * 0.42) : H * (0.4 + Math.min(-st.h, 7) / 7 * 0.25);
  const R = W * (st.h > 0 ? 0.34 : 0.42), amp = st.heat ? 0.34 : 0.16, lam = 34, per = st.heat ? 2600 : 5200;
  const dim = Math.max(0.25, Math.min(1, (st.h + 7) / 9));
  const col = st.h < 6 ? (dark ? '247,150,90' : '235,120,60') : (dark ? '246,190,80' : '232,150,30'), alpha = dark ? 0.6 : 0.46;
  const toneAt = (px, py) => { const dd = Math.hypot(px - sx, (py - sy) * 1.15); return (Math.exp(-Math.pow(dd / R, 2) * 2.4) + amp * Math.sin(2 * Math.PI * (dd / lam - t / per)) * Math.exp(-dd / (R * 1.1))) * dim; };
  for (let y = g / 2; y < H; y += g) for (let xx = g / 2; xx < W; xx += g) {
    const tone = toneAt(xx, y);
    dot(xx, y, Math.min(g * 0.47, g * 0.5 * Math.max(0, tone)), tone, col, alpha, Math.hypot(xx - sx, (y - sy) * 1.15));
  }
}
