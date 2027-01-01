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
// Mondstand (Näherungsformel des Astronomical Almanac, geprüft gegen eine Ephemeride): Höhe und Richtung wie bei sunAt, dazu, woher
// das Licht kommt, gesehen vom Betrachter: L = [nach rechts, nach oben, zum Betrachter]. Daraus folgen Phase und Neigung zugleich
// (über Madrid liegt die Sichel am Abend fast auf dem Rücken). n = Richtung der Nordseite des Mondes, lit = beleuchteter Anteil.
function moonAt(ms, lat, lon, sun = sunAt(ms, lat, lon)){
  const rad = Math.PI / 180, d = ms / 864e5 - 10957.5, T = d / 36525, S = (a, b) => Math.sin((a + b * T) * rad);
  const L = (218.32 + 481267.881 * T + 6.29 * S(135, 477198.87) - 1.27 * S(259.3, -413335.36) + 0.66 * S(235.7, 890534.22) + 0.21 * S(269.9, 954397.74) - 0.19 * S(357.5, 35999.05) - 0.11 * S(186.5, 966404.03)) * rad;
  const B = (5.13 * S(93.3, 483202.02) + 0.28 * S(228.2, 960400.89) - 0.28 * S(318.3, 6003.15) - 0.17 * S(217.6, -407332.21)) * rad, e = (23.439 - 0.00000036 * d) * rad;
  const ra = Math.atan2(Math.sin(L) * Math.cos(e) - Math.tan(B) * Math.sin(e), Math.cos(L)), dec = Math.asin(Math.sin(B) * Math.cos(e) + Math.cos(B) * Math.sin(e) * Math.sin(L));
  const ha = skySid(ms, lon) * rad - ra, la = lat * rad;
  // Der Mond ist nah: vom Boden aus steht er bis zu 1° tiefer als vom Erdmittelpunkt aus
  let h = Math.asin(Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(ha)); h -= 0.95 * rad * Math.cos(h);
  const az = Math.atan2(Math.sin(ha), Math.cos(ha) * Math.sin(la) - Math.tan(dec) * Math.cos(la)) + Math.PI;
  const vec = (hh, a) => [Math.cos(hh) * Math.sin(a), Math.cos(hh) * Math.cos(a), Math.sin(hh)], dp = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const m = vec(h, az), s = vec(sun.h * rad, sun.az * rad), r = [Math.cos(az), -Math.sin(az), 0], u = [-Math.sin(h) * Math.sin(az), -Math.sin(h) * Math.cos(az), Math.cos(h)];
  const pole = [0, Math.cos(la), Math.sin(la)], nx = dp(pole, r), ny = dp(pole, u), nn = Math.hypot(nx, ny) || 1, lz = -dp(s, m);
  return { h:h / rad, az:(az / rad + 360) % 360, L:[dp(s, r), dp(s, u), lz], n:[nx / nn, ny / nn], lit:(1 + lz) / 2 };
}

// Farben der drei Wolken nach der Sonnenhöhe, morgens und abends verschieden, dazwischen gleitend. Tag je Sprache: Stockholm kühl,
// Madrid warm. Eigene Wahl, angelehnt an Fotos von Dämmerung und Blauer Stunde.
const SKY_NIGHT = ['#1B2466', '#2E2569', '#0D3F5C'];
/** @type {Record<string, any[][]>} */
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
/** @param {number[]} rgb */
function rgbHsl(rgb){
  let [r, g, b] = rgb;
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
  const m = Number(ds.slice(5, 7));
  /** @type {any} */
  const st = { lang, ms, h:s.h, az:s.az, rising, m, moon:moonAt(ms, lat, lon, s), c:skyColors(s.h, rising, lang) };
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
  const s = SKY.el.style, mode = SKY.el.dataset.mode, far = '700px';
  // In der Aufgabe hängt nichts an der Lage: nicht danach fragen, sonst ordnet der Browser die Seite zweimal an
  if (mode === 'strip') { s.removeProperty('--sky-t2'); s.setProperty('--sky-t0', '0px'); s.setProperty('--sky-t1', far); return; }
  const y = window.scrollY || 0;
  const z = mode === 'home' ? $('#app .hello') : mode === 'tab' ? [...document.querySelectorAll('#app h1, #app h2, #app .notice, #app .row, #app section')].filter(e => e.getBoundingClientRect().height)[0] : null;
  // Auf „Heute“ endet der Himmel unter der Tageskarte (--sky-t2, seit 24.171.0): Die Karte ist kürzer geworden, die Überschrift
  // darunter lag sonst noch im Himmel (hell 4,4 : 1). Sonst blendet er über die untere Hälfte der Ebene aus.
  const hero = mode === 'home' && $('#app .today.hero');
  if (hero) s.setProperty('--sky-t2', `${Math.round(hero.getBoundingClientRect().bottom + y + 24)}px`); else s.removeProperty('--sky-t2');
  if (!z) { s.setProperty('--sky-t0', '0px'); s.setProperty('--sky-t1', far); return; }
  const r = z.getBoundingClientRect();
  s.setProperty('--sky-t0', `${Math.round(r.top + y)}px`); s.setProperty('--sky-t1', mode === 'home' ? `${Math.round(r.bottom + y)}px` : far);
}
// Farbe am oberen Rand des Himmels für die Statusleiste (seit 24.172.0; in 24.172.1 kurz abgeschaltet): der Grund mit der Mischung der beiden oberen Wolken zu 47 %,
// abgelesen an Bildschirmfotos zu sechs Tageszeiten (Polarlicht macht den Rand in Wirklichkeit etwas heller). Ohne Himmel leer.
// Firefox für Android übergeht `theme-color` in einer installierten App (Bugzilla 1538943 offen am 20.12.2026); dort gilt seit 26.12.24
// sein eigenes Hell/Dunkel, weil im Manifest `theme_color` fehlt (ARCHITECTURE, „Leisten des Handys“). Chrome folgt `theme-color`.
function skyTopMix(a, b, bg){
  if (!a || !b || !/^#[0-9a-f]{6}$/i.test(bg)) return '';
  const p = v => (v.match(/[\d.]+/g) || []).slice(0, 3).map(Number), x = p(a), y = p(b), g = hexRgb(bg);
  if (x.length < 3 || y.length < 3) return '';
  return '#' + g.map((v, i) => Math.round(v + 0.47 * ((x[i] + y[i]) / 2 - v)).toString(16).padStart(2, '0')).join('');
}
function skyTopColor(){
  const root = document.documentElement;
  return skyTopMix(root.style.getPropertyValue('--sk1'), root.style.getPropertyValue('--sk2'), rootVar('--bg'));
}
// Farben aus style.css (--bg, --accent) hängen nur an hell oder dunkel: einmal gelesen statt bei jedem Zeichnen. getComputedStyle
// rechnet gleich nach dem Zeichnen die Stile der ganzen Seite, und ein neuer Wert an der Wurzel macht das sofort wieder ungültig;
// darum setzt varTo nur, was sich geändert hat (seit 27.1.14)
const ROOT_VARS = {};
function rootVar(name){ const k = name + matchMedia('(prefers-color-scheme: dark)').matches + (document.documentElement.dataset.theme || ''); return ROOT_VARS[k] || (ROOT_VARS[k] = getComputedStyle(document.documentElement).getPropertyValue(name).trim()); }
const varTo = (el, name, v) => { if (el.style.getPropertyValue(name) !== String(v)) el.style.setProperty(name, v); };
function skyRender(tick){
  const lang = document.body.dataset.lang || S.lang, now = Date.now(), st = skyState(now, lang, today()), el = skyLayer();
  const bg = hexRgb((rootVar('--bg') || '#F3F5F4').padEnd(7, '0'));
  const root = document.documentElement;
  const tone = lum(bg) < 0.2 ? 'dark' : 'light'; if (root.dataset.sky !== tone) root.dataset.sky = tone;
  st.c.forEach((c, i) => varTo(root, `--sk${i + 1}`, skyTint(c, bg)));
  syncThemeColor();
  el.dataset.mode = S.view === 'home' ? 'home' : FOCUS_VIEWS.includes(S.view) ? 'strip' : 'tab';
  varTo(el, '--au', st.aurora.toFixed(2)); varTo(el, '--fog', st.fog);
  SKY.st = st;
  // Lage von Gruß oder Überschrift jedes Mal neu (nach dem Laden der Schrift oder einem Hinweis kann sie sich verschoben haben)
  skyZone();
  if (!tick) SKY.mask = null;
  bildPaint();
  const deco = $('#app .sky-deco');
  if (!deco) { cancelAnimationFrame(SKY.raf); return; }
  const p = skyProgress(lang), prev = SKY.lastP[lang] != null ? SKY.lastP[lang] : 0;
  const cv = deco.querySelector('.sky-art'), art = st.sun || !!st.lake;
  cv.classList.toggle('on', art);
  SKY.acc = rootVar('--accent');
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
function skyTextMask(cv, r, hero = cv.closest('.today')){
  const sig = `${Math.round(r.width)}x${Math.round(r.height)}:${hero.textContent.length}`;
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
// Ein Punkt des Rasters: weicht der Schrift aus und wächst beim ersten Zeigen von der Mitte (dist) her. ghost: So stark bleibt er
// hinter der Schrift stehen (0 = ausgespart), damit eine Scheibe dort nicht in Stücke fällt.
const skyDot = (x, mk, grow, ghost = 0) => (cx, cy, rd, tone, col, alpha, dist) => {
  const fr = skyFree(mk, cx, cy), e = grow >= 1e9 ? 1 : 1 - Math.pow(1 - clamp01((grow - dist * 1.4) / 700), 3);
  rd *= e * (ghost ? 0.65 + 0.35 * fr : fr);
  if (rd < 0.3) return;
  x.fillStyle = `rgba(${col},${(alpha * (ghost + (1 - ghost) * (ghost ? fr : 1)) * Math.min(1, 0.3 + tone)).toFixed(3)})`; x.beginPath(); x.arc(cx, cy, rd, 0, 7); x.fill();
};
const clamp01 = v => Math.max(0, Math.min(1, v)), smooth01 = v => { v = clamp01(v); return v * v * (3 - 2 * v); };

// Nacht über Madrid (Mond bis 26.12.6 klein neben den Zahlen, das wirkte gequetscht): Er zieht jetzt wie die Sonne über die Karte,
// Osten links, Westen rechts, groß und hinter der Schrift, an seinem echten Platz und in echter Phase und Neigung. Tief am Horizont
// ist er orange. Ist er nicht aufgegangen (gut die Hälfte aller Abende), stehen dort Milchstraße und Sterne, wie sie gerade über
// Madrid stehen: dieselbe Abbildung für alles, die Karte ist ein Fenster nach Süden.
const skyX = (az, W) => W * (0.1 + 0.8 * (az - 60) / 240), skyAz = (x, W) => 60 + (x / W - 0.1) * 300;
const skyY = (h, W, H) => H * 0.72 - h * W / 240, skyAlt = (y, W, H) => (H * 0.72 - y) * 240 / W;
// Meere des Mondes, grob nach der Mondkarte: Mitte (rechts, unten) und Größe in Mondradien, Norden oben
const SKY_MARIA = [[-0.32, -0.38, 0.30], [0.18, -0.30, 0.20], [0.30, -0.02, 0.22], [0.62, -0.18, 0.12], [-0.55, 0.05, 0.32], [-0.18, 0.38, 0.18], [0.30, 0.30, 0.16]];
// Die hellsten Sterne, die man in Madrid sieht: Rektaszension (Stunden), Deklination (Grad), Helligkeit (Hipparcos, für 2027)
const SKY_STARS = [
  [6.77,-16.8,-1.4], [14.28,19.0,-0.1], [18.63,38.8,0.0], [5.31,46.0,0.1], [5.26,-8.2,0.2], [7.68,5.2,0.4], [5.94,7.4,0.5], [19.87,8.9,0.8],
  [4.62,16.6,0.9], [13.44,-11.3,1.0], [16.52,-26.5,1.1], [7.78,28.0,1.2], [22.99,-29.5,1.2], [20.71,45.4,1.2], [10.16,11.8,1.4], [6.99,-29.0,1.5],
  [7.61,31.8,1.6], [17.59,-37.1,1.6], [5.44,6.4,1.6], [5.47,28.6,1.6], [5.63,-1.2,1.7], [5.70,-1.9,1.7], [12.92,55.8,1.8], [18.43,-34.4,1.8],
  [3.44,50.0,1.8], [11.09,61.6,1.8], [7.16,-26.4,1.8], [13.81,49.2,1.9], [6.03,44.9,1.9], [6.65,16.4,1.9], [6.40,-18.0,2.0], [9.48,-8.8,2.0],
  [10.36,19.7,2.0], [2.15,23.6,2.0], [0.75,-17.8,2.0], [18.95,-26.3,2.0], [14.14,-36.5,2.1], [0.16,29.2,2.1], [14.84,74.0,2.1], [1.19,35.8,2.1],
  [5.82,-9.7,2.1], [17.60,12.5,2.1], [3.17,41.1,2.1], [2.09,42.5,2.1], [11.84,14.4,2.1], [15.60,26.6,2.2], [13.42,54.8,2.2], [20.39,40.3,2.2],
  [17.95,51.5,2.2], [0.70,56.7,2.2], [5.56,-0.3,2.2], [0.18,59.3,2.3], [11.06,56.2,2.3], [14.77,27.0,2.4], [21.76,10.0,2.4], [11.92,53.5,2.4],
  [17.20,-15.8,2.4], [23.08,28.2,2.4], [21.32,62.7,2.5], [23.10,15.4,2.5], [3.06,4.2,2.5], [5.57,-17.8,2.6], [12.29,-17.7,2.6], [15.76,6.3,2.6],
  [19.79,10.7,2.7], [14.87,-16.2,2.8], [17.75,4.6,2.8], [17.26,14.4,2.8], [5.49,-20.7,2.8], [0.24,15.3,2.8], [3.82,24.2,2.9], [13.06,10.8,2.9],
  [22.12,-0.2,3.0], [0.95,60.7,2.2], [1.43,60.2,2.7], [12.26,57.0,3.3], [16.01,-22.6,2.3], [16.09,-19.8,2.6]];
// Sternzeit in Grad und Lage eines Punktes (Rektaszension und Deklination in Grad) am Himmel
const skySid = (ms, lon) => (((18.697374558 + 24.06570982441908 * (ms / 864e5 - 10957.5)) % 24 + 24) % 24) * 15 + lon;
function skyAltAz(ra, dec, sid, lat){
  const r = Math.PI / 180, ha = (sid - ra) * r, la = lat * r, d = dec * r;
  return { h:Math.asin(Math.sin(la) * Math.sin(d) + Math.cos(la) * Math.cos(d) * Math.cos(ha)) / r, az:(Math.atan2(Math.sin(ha), Math.cos(ha) * Math.sin(la) - Math.tan(d) * Math.cos(la)) / r + 540) % 360 };
}
// Helligkeit der Milchstraße an einer Stelle des Himmels (0 bis 1): Band um den galaktischen Äquator, am hellsten und breitesten zum
// Zentrum (Schütze, im Sommer im Süden), dort mit dunklem Staubband, dazu Wolken
function milkyWay(h, az, sid, lat){
  const r = Math.PI / 180, la = lat * r, a = az * r, hh = h * r, sd = Math.sin(la) * Math.sin(hh) + Math.cos(la) * Math.cos(hh) * Math.cos(a), d = Math.asin(sd);
  const ha = Math.atan2(-Math.sin(a) * Math.cos(hh), Math.sin(hh) * Math.cos(la) - Math.cos(hh) * Math.cos(a) * Math.sin(la)), ra = sid * r - ha - 192.859 * r, dg = 27.128 * r;
  const b = Math.asin(sd * Math.sin(dg) + Math.cos(d) * Math.cos(dg) * Math.cos(ra)) / r, l = 122.932 * r - Math.atan2(Math.cos(d) * Math.sin(ra), sd * Math.cos(dg) - Math.cos(d) * Math.sin(dg) * Math.cos(ra));
  const c = (1 + Math.cos(l)) / 2, w = 8 + 5 * c * c, cloud = 0.72 + 0.28 * Math.sin(l * 9 + b * 0.35) * Math.cos(l * 23 - b * 0.5);
  return Math.exp(-(b * b) / (w * w)) * (0.42 + 0.58 * c * c) * cloud * (1 - 0.6 * c * c * Math.exp(-Math.pow((b - 1.5) / 2.6, 2)));
}
function skyNightDraw(x, st, mk, o){
  const { W, H, dark, dpr, t, grow } = o, fade = smooth01((-1.5 - st.h) / 6), M = st.moon, [lat, lon] = SKY_CITY[st.lang];
  const mr = Math.min(110, W * 0.235), mx = skyX(M.az, W), my = skyY(M.h, W, H), up = smooth01((M.h + 1) / 4), sid = skySid(st.ms, lon);
  // Mondlicht überstrahlt die Milchstraße und die schwachen Sterne; ganz dunkel ist es erst, wenn die Sonne 15° tief steht
  const glare = 1 - up * Math.min(1, M.lit * 1.6), deep = smooth01((-7 - st.h) / 8) * glare;
  const between = (a, b, f) => a.map((v, i) => Math.round(v + (b[i] - v) * clamp01(f))), pale = dark ? '222,228,242' : '104,116,162';
  // Bläuliches Mondlicht, am Horizont orange, dazwischen elfenbein (gerade gemischt ergäben Blau und Orange Grau)
  const [hi, mid, lo] = dark ? [[206, 218, 250], [240, 226, 200], [245, 150, 70]] : [[104, 116, 162], [150, 130, 120], [210, 120, 60]];
  const moonCol = (M.h > 9 ? between(mid, hi, (M.h - 9) / 13) : between(lo, mid, M.h / 9)).join(',');
  const layer = (c, gr) => {
    const g = 6, dy = g * 0.866;
    if (deep > 0.02) {
      const dot = skyDot(c, mk, gr);
      for (let j = 0, y = dy / 2; y < H; j++, y += dy) for (let xx = j & 1 ? g : g / 2; xx < W; xx += g) {
        const h = skyAlt(y, W, H); if (h < 0 || h > 100) continue;
        const v = milkyWay(h, skyAz(xx, W), sid, lat) * smooth01(h / 14);
        dot(xx, y, g * 0.42 * Math.sqrt(v), v, pale, (dark ? 0.42 : 0.4) * deep, Math.abs(xx - W / 2) * 1.5);
      }
    }
    if (up > 0) {
      const dot = skyDot(c, mk, gr, 0.28), [Lx, Ly, Lz] = M.L, [nx, ny] = M.n, maria = SKY_MARIA.map(([a, b, w]) => [a * ny - b * nx, a * nx + b * ny, w]);
      const al = 0.36 * up * fade, R = mr * 1.9, rows = Math.ceil(R / dy);
      for (let j = -rows; j <= rows; j++) {
        const y = my + j * dy; if (y < -g || y > H + g) continue;
        for (let k = -Math.ceil(R / g); k <= R / g; k++) {
          const xx = mx + k * g + (j & 1 ? g / 2 : 0), u = (xx - mx) / mr, v = (y - my) / mr, rr = u * u + v * v, dd = Math.sqrt(rr); let tone;
          if (xx < -g || xx > W + g || dd > 1.9) continue;
          // Hof: schwächer mit dem Abstand, auf der hellen Seite stärker. Scheibe: weiche Grenze zwischen Licht und Schatten, Meere,
          // schwacher Erdschein auf dem dunklen Teil
          if (rr > 1) tone = 0.24 * M.lit * (0.55 + 0.45 * (u * Lx - v * Ly) / dd) * Math.exp(-(dd - 1) / 0.3);
          else {
            let lit = clamp01((u * Lx - v * Ly + Math.sqrt(1 - rr) * Lz) * 3 + 0.12);
            maria.forEach(([a, b, w]) => { lit *= 1 - 0.6 * Math.exp(-((u - a) * (u - a) + (v - b) * (v - b)) / (w * w)); });
            tone = Math.max(0.06, lit * (1 - 0.15 * rr * rr));
          }
          dot(xx, y, g * 0.5 * Math.sqrt(Math.max(0, tone)), tone, moonCol, al, dd * mr * 1.5);
        }
      }
    }
  };
  // Mond und Milchstraße ändern sich nur jede Minute: Sind sie gewachsen, kommt das Bild aus dem Zwischenspeicher, gezeichnet werden
  // je Bild nur die Sterne
  if (grow < 1300) layer(x, grow);
  else {
    const N = SKY.night;
    if (!N || N.st !== st || N.mk !== mk || N.cv.width !== x.canvas.width || N.dark !== dark) {
      const cv = document.createElement('canvas'); cv.width = x.canvas.width; cv.height = x.canvas.height;
      const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); layer(c, 1e9); SKY.night = { st, mk, cv, dark };
    }
    x.drawImage(SKY.night.cv, 0, 0, W, H);
  }
  if (!dark) return;
  const dot = skyDot(x, mk, grow), moving = grow >= 1e9 && t;
  SKY_STARS.forEach(([ra, dec, m], i) => {
    const { h, az } = skyAltAz(ra * 15, dec, sid, lat), sx = skyX(az, W), sy = skyY(h, W, H);
    if (h < 2 || sx < 3 || sx > W - 3 || sy < 3 || (up > 0 && Math.hypot(sx - mx, sy - my) < mr * 1.08)) return;
    const tw = moving ? 0.8 + 0.2 * Math.sin(t / 1300 + i * 2.4) : 0.9, faint = m > 1.3 ? 0.45 + 0.55 * glare : 1;
    dot(sx, sy, Math.max(0.6, 1.75 - 0.36 * m) * tw, tw, pale, 0.9 * fade * faint * smooth01(h / 12), Math.abs(sx - W / 2) * 2);
  });
}
function skyArtDraw(cv, t, grow){
  const st = SKY.st, r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1, W = r.width, H = r.height;
  if (!W || !H) return;
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); SKY.mask = null; }
  if (!SKY.mask || t - (SKY.boxAt || 0) > 1500) { skyTextMask(cv, r); SKY.boxAt = t; }
  const mk = SKY.mask;
  const x = cv.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
  const dark = document.documentElement.dataset.sky === 'dark';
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
  if (st.h < -1.5) skyNightDraw(x, st, mk, { W, H, dark, dpr, t, grow });
  if (st.h < -7) return;
  const dot = skyDot(x, mk, grow);
  // Sonne: waagrecht nach der Richtung (Osten links, Westen rechts), senkrecht nach der Höhe; unter dem Horizont sinkt sie
  const g = 8.5, sx = skyX(Math.max(60, Math.min(300, st.az)), W);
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

/* ---------- Aufleuchten: Der Himmel antwortet auf das Tagwerk (seit 26.12.31) ---------- */
// Einmal, wenn das Tagwerk geschafft ist, kurz nach dem Stempel, gut vier Sekunden: Polarlicht, wenn über Stockholm gerade welches stehen
// kann (Herbst bis Frühling, dunkel), sonst nachts Sterne und eine Sternschnuppe, am Tag und in der Dämmerung Sonnenwellen im
// Punktraster, von dort, wo die Sonne steht. Jeden Tag etwas anders (seed). Nicht bei „Bewegung reduzieren“.
const FLARE = { wait:0.75, end:4.6, text:0.72 };
const flareKind = st => (st.h > -7 ? 'sol' : st.aurora > 0.2 ? 'aurora' : 'stern');
// Stärke: rasch hell, kurz voll, langsam aus
const flareGlow = t => { const u = t - FLARE.wait; return u <= 0 ? 0 : (1 - Math.pow(1 - clamp01(u / 0.55), 3)) * (1 - smooth01((u - 1) / 2.6)); };
// Polarlicht: weich, darum in kleiner Auflösung direkt in die Bildpunkte gerechnet (halbe Breite, ein Viertel der Höhe) und vom Browser
// vergrößert. Bis 26.12.34 waren es 390 Farbverläufe je Bild und höchstens 30 Bilder je Sekunde: Das ruckelte.
const AU_X = 2, AU_Y = 4;
// Zwischenspeicher über die Bilder eines Aufleuchtens hinweg; skyFlare räumt sie am Ende weg
/** @type {{ im:any, sum:any }} */
const auBuf = { im:null, sum:null };
/** @type {{ P:any }} */
const solBuf = { P:null };
function flareAurora(x, W, H, t, e, dark, seed, mask){
  const w = Math.ceil(W / AU_X), h = Math.ceil(H / AU_Y), im = auBuf.im && auBuf.im.width === w && auBuf.im.height === h ? auBuf.im : (auBuf.im = x.createImageData(w, h)), d = im.data, sum = auBuf.sum && auBuf.sum.length === w * h * 4 ? auBuf.sum.fill(0) : (auBuf.sum = new Float32Array(w * h * 4));
  const s0 = seed % 97, wave = (v, k) => 0.5 + 0.5 * Math.sin(v * 0.021 * k + 1.7 * k + s0 + t * 0.5 * k) * Math.sin(v * 0.013 + t * 0.35 + k + s0);
  const C = dark ? [[70, 235, 170], [40, 200, 190], [150, 110, 235]] : [[24, 170, 120], [20, 140, 160], [120, 90, 205]], top = dark ? [90, 90, 210] : [120, 100, 215], str = dark ? 0.46 : 0.3;
  [[112, 32, 150, 1, 0], [160, 26, 185, 0.72, 2.1], [80, 22, 120, 0.6, 4.4]].forEach(([y0, amp, ht, st, ph], q) => {
    const c = C[q], mid = c.map((v, k) => v * 0.6 + top[k] * 0.4);
    for (let i = 0; i < w; i++) {
      const u = i * AU_X, base = y0 * (0.55 + 0.45 * e) + amp * Math.sin(u * 0.012 + ph + s0 + t * 0.42) + 9 * Math.sin(u * 0.035 + ph * 2 - t * 0.6), hi = ht * (0.55 + 0.45 * wave(u, 1 + q)) * (0.35 + 0.65 * e), len = hi + 16;
      const al = str * st * e * (0.35 + 0.65 * Math.pow(wave(u, 3 + q), 1.4) * (0.75 + 0.25 * Math.sin(u * 0.55 + ph + t * 1.3)));
      const j0 = Math.max(0, Math.floor((base - hi) / AU_Y)), j1 = Math.min(h - 1, Math.ceil((base + 16) / AU_Y));
      // Von der Unterkante (g = 0) nach oben: rasch hell, dann langsam in die obere Farbe aus
      for (let j = j0; j <= j1; j++) {
        const g = (base + 16 - j * AU_Y) / len; if (g <= 0 || g >= 1) continue;
        let a, m; if (g < 0.12) { a = al * g / 0.12; m = 0; } else if (g < 0.45) { const f = (g - 0.12) / 0.33; a = al * (1 - 0.55 * f); m = f; } else { const f = (g - 0.45) / 0.55; a = al * 0.45 * (1 - f); m = 1 + f; }
        const k = (j * w + i) * 4, f2 = m > 1 ? m - 1 : 0, f1 = m > 1 ? 1 - f2 : m, f0 = m > 1 ? 0 : 1 - m;
        sum[k] += a * (c[0] * f0 + mid[0] * f1 + top[0] * f2); sum[k + 1] += a * (c[1] * f0 + mid[1] * f1 + top[1] * f2); sum[k + 2] += a * (c[2] * f0 + mid[2] * f1 + top[2] * f2); sum[k + 3] += a;
      }
    }
  });
  for (let k = 0, n = 0; k < sum.length; k += 4, n++) { const a = sum[k + 3]; d[k + 3] = 0; if (a < 0.002) continue; d[k] = sum[k] / a; d[k + 1] = sum[k + 1] / a; d[k + 2] = sum[k + 2] / a; d[k + 3] = 255 * Math.min(1, a) * (mask ? 1 - FLARE.text * mask[n] / 255 : 1); }
  x.putImageData(im, 0, 0);
}
// Sonnenwellen im Punktraster: Lage, Abstand und Strahl jedes Punkts stehen fest und werden einmal gerechnet, je Bild nur die Größe
function flareSol(x, W, H, t, e, dark, st){
  const u = t - FLARE.wait; if (u <= 0) return;
  const low = clamp01((8 - st.h) / 10), g = 6, mix = (a, b) => a.map((v, i) => Math.round(v + (b[i] - v) * low)).join(',');
  let P = solBuf.P;
  if (!P || P.st !== st) {
    const cx = Math.min(W * 0.9, Math.max(W * 0.1, skyX(st.az, W))), cy = -14, dots = [], hof = x.createRadialGradient(cx, cy, 0, cx, cy, 300);
    for (let j = 0, y = 0; y < H; j++, y += g * 0.866) for (let xx = j & 1 ? g / 2 : 0; xx < W + g; xx += g) {
      const d = Math.hypot(xx - cx, y - cy), w = Math.max(0, 1 - d / 500) * (1 - smooth01((y - H * 0.6) / (H * 0.38))); if (w > 0.02) dots.push([xx, y, d, w * (0.6 + 0.4 * Math.cos(Math.atan2(y - cy, xx - cx) * 18 + 0.6)), w * 0.8 * Math.max(0, 1 - d / 150)]);
    }
    hof.addColorStop(0, `rgba(${mix([255, 196, 84], [255, 140, 90])},.5)`); hof.addColorStop(1, `rgba(${mix([255, 180, 70], [255, 120, 80])},0)`);
    P = solBuf.P = { st, dots, hof, col:`rgb(${dark ? mix([246, 186, 78], [240, 132, 78]) : mix([222, 146, 24], [222, 104, 52])})` };
  }
  const R = 40 + 460 * (1 - Math.pow(1 - clamp01(u / 1.7), 3));
  x.globalAlpha = e; x.fillStyle = P.hof; x.fillRect(0, 0, W, 300); x.fillStyle = P.col; x.globalAlpha = dark ? 0.62 : 0.7; x.beginPath();
  for (const [px, py, d, ray, core] of P.dots) {
    const z = (d - R) / 58, v = ((z > 2.6 || z < -2.6 ? 0 : Math.exp(-z * z) * ray) + core) * e; if (v < 0.02) continue;
    const r = g * 0.5 * Math.sqrt(Math.min(1, v)); x.moveTo(px + r, py); x.arc(px, py, r, 0, 6.2832);
  }
  x.fill(); x.globalAlpha = 1;
}
function flareStern(x, W, t, e, dark, seed){
  const r = bildRnd(seed * 7 + 11), col = dark ? '255,240,214' : '70,80,150', dir = seed % 2 ? 1 : -1;
  for (let i = 0; i < 90; i++) {
    const px = r() * W, py = r() * 210, b = r(), a = e * (0.25 + 0.75 * b * (0.5 + 0.5 * Math.sin(t * (2 + 4 * r()) + 7 * r()))) * (1 - py / 230);
    if (a > 0.03) { x.fillStyle = `rgba(${col},${a.toFixed(3)})`; x.beginPath(); x.arc(px, py, 0.5 + 1.1 * b, 0, 7); x.fill(); }
  }
  // Die Sternschnuppe: Kopf, Schweif, kurzes Nachleuchten
  const q = (t - FLARE.wait - 0.35) / 0.85; if (q <= 0 || q > 1.6) return;
  const h = Math.min(1, q), X0 = dir > 0 ? W * (0.04 + 0.12 * r()) : W * (0.96 - 0.12 * r()), Y0 = 12 + 26 * r(), sx = dir * W * 0.78, sy = 92 + 40 * r(), n = Math.hypot(sx, sy), X = X0 + sx * h, Y = Y0 + sy * h, L = 160 * Math.min(1, q * 2.2), a = q > 1 ? 1 - (q - 1) / 0.6 : 1;
  const g = x.createLinearGradient(X, Y, X - sx / n * L, Y - sy / n * L); g.addColorStop(0, `rgba(${dark ? '255,248,228' : '60,70,160'},${a})`); g.addColorStop(0.25, `rgba(${dark ? '255,214,140' : '90,100,190'},${0.55 * a})`); g.addColorStop(1, `rgba(${dark ? '255,190,90' : '120,130,210'},0)`);
  x.strokeStyle = g; x.lineWidth = 2.2; x.lineCap = 'round'; x.beginPath(); x.moveTo(X, Y); x.lineTo(X - sx / n * L, Y - sy / n * L); x.stroke();
  const gl = x.createRadialGradient(X, Y, 0, X, Y, 12); gl.addColorStop(0, `rgba(${dark ? '255,250,235' : '60,70,160'},${a})`); gl.addColorStop(1, `rgba(${col},0)`); x.fillStyle = gl; x.fillRect(X - 12, Y - 12, 24, 24);
}
// mask: Hinter der Schrift bleibt es deutlich schwächer, weich verlaufend (die Maske der Tageskarte, stark verkleinert): als Bild für
// Sonne und Sterne, als Werte im Raster des Polarlichts
function flareDraw(x, kind, W, H, t, dark, st, seed, mask){
  const e = flareGlow(t);
  if (kind === 'aurora') return flareAurora(x, W, H, t, e, dark, seed, mask);
  x.clearRect(0, 0, W, H);
  if (kind === 'sol') flareSol(x, W, H, t, e, dark, st); else flareStern(x, W, t, e, dark, seed);
  if (mask) { x.globalCompositeOperation = 'destination-out'; x.globalAlpha = FLARE.text; x.drawImage(mask, 0, 0, W, H); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; }
}
function flareMask(cv, W, H, w, h, values){
  const box = $('#app .donebox'); if (!box) return null;
  SKY.mask = null; const m = skyTextMask(cv, cv.getBoundingClientRect(), box).cv; SKY.mask = null;
  const small = document.createElement('canvas'); small.width = Math.ceil(W / 12); small.height = Math.ceil(H / 12); const y = small.getContext('2d'); y.imageSmoothingQuality = 'high'; y.drawImage(m, 0, 0, small.width, small.height);
  if (!values) return small;
  const big = document.createElement('canvas'); big.width = w; big.height = h; const z = big.getContext('2d'); z.imageSmoothingQuality = 'high'; z.drawImage(small, 0, 0, w, h);
  return z.getImageData(0, 0, w, h).data.filter((v, k) => k % 4 === 3);
}
function skyFlare(lang){
  if (calmMotion() || !window.requestAnimationFrame) return;
  document.querySelectorAll('.sky-flare').forEach(e => e.remove());
  const st = skyState(Date.now(), lang, today()), kind = flareKind(st), dark = document.documentElement.dataset.sky === 'dark', seed = dayIndex(today());
  const cv = document.createElement('canvas'), W = document.documentElement.clientWidth, H = 420, au = kind === 'aurora', z = Math.min(1.5, window.devicePixelRatio || 1);
  cv.className = 'sky-flare'; cv.dataset.kind = kind; cv.setAttribute('aria-hidden', 'true'); cv.width = au ? Math.ceil(W / AU_X) : W * z; cv.height = au ? Math.ceil(H / AU_Y) : H * z; document.body.append(cv);
  const x = cv.getContext('2d'); if (!au) x.scale(z, z);
  // Solange es leuchtet, steht der Himmel darunter still: Zwei weiche Bewegungen übereinander sieht niemand, sie kosten aber beide
  const calm = on => { if (SKY && SKY.el) SKY.el.classList.toggle('hold', on); }; calm(true);
  let t0 = 0, mask = null;
  const step = now => {
    // Die Aussparung der Schrift erst nach dem ersten Bild des Ergebnisses, nicht davor; gebraucht wird sie ab dem Stempel
    if (!t0) { t0 = now; setTimeout(() => { if (cv.isConnected) mask = flareMask(cv, W, H, cv.width, cv.height, au); }, 0); }
    const t = (now - t0) / 1000;
    // Wer weitergeht, nimmt es nicht mit
    if (t > FLARE.end || S.view !== 'runDone') { calm(false); auBuf.im = auBuf.sum = solBuf.P = null; return cv.remove(); }
    // Vor dem Stempel ist nichts zu sehen und nichts zu rechnen; danach jedes Bild, das der Bildschirm hergibt
    if (t > FLARE.wait && mask) flareDraw(x, kind, W, H, t, dark, st, seed, mask);
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
