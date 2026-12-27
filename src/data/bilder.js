/* ---------- Bilder zu Land & Leute (seit 26.12.3, neu gezeichnet in 26.12.31) ---------- */
// Gedruckt wie der Himmel der App: wenige Druckfarben, klare Formen, alle Töne im Punktraster (Punktgröße nach Helligkeit, wie Sonne und
// Mond auf der Tageskarte). Grund ist die Karte selbst; nach unten löst sich jedes Bild in Punkte auf. Hell und Dunkel haben eigene
// Druckfarben (BILD_INK). Raum 320 × 160. Ein Bild gehört zur Karte mit derselben id in kultur.js und hat bis zu vier Ebenen:
//   hinten(p, C, t)  hinter dem Bild, bewegt (Sonnenkranz)
//   grund(p, C, m)   das Bild, steht still und wird aufgehoben; Umrisse aus einer 3D-Szene stehen in data/bildvorlagen.js; m: Mond als { lit, a } für die mångata (Anteil hell, Winkel des Lichts
//                    in Grad, 0 rechts, 90 oben), sonst Vollmond
//   vorn(p, C, t)    davor, bewegt (Lichtstraße, Dampf, Lidschlag)
//   davor(p, C)      ganz vorn, steht still und wird aufgehoben (Steg und Kahn vor der Lichtstraße)
// t in Sekunden; steht das Bild, ist t = 0. Gezeichnet wird in part_bild.js.
const bildRnd = seed => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
const n1 = v => String(Math.round(v * 10) / 10);
const BILD_INK = {
  light:{ papier:'#FFFFFF', tief:'#1C2742', nacht:'#2B3B77', himmel:'#5F86C9', grau:'#9AA5C6', blau:'#2F74B5', gelb:'#E9A52B', glut:'#EB7A3E', rot:'#CC4335', gruen:'#4C8257', laub:'#86AF6B', creme:'#FFF6E0', haut:'#D98F62', braun:'#7A4526', kaffee:'#3E2318', lila:'#8B7FB5', schrift:'#1B4E80', vogel:'#1C2742', blech:'#6C7FB4', kruste:'#D8923C', stahl:'#C9D2E2', schriftES:'#7A4A00', wand:'#3F7FBD' },
  dark:{ papier:'#19211E', tief:'#0C1213', nacht:'#2C3C78', himmel:'#5C86C6', grau:'#66718F', blau:'#69ADEA', gelb:'#F1B449', glut:'#EE824A', rot:'#DB5142', gruen:'#5E9A6A', laub:'#94BF78', creme:'#F6EAD0', haut:'#D98F62', braun:'#A0623A', kaffee:'#3E2318', lila:'#6D659B', schrift:'#A9CFF3', vogel:'#8A93AD', blech:'#5A6CA3', kruste:'#D8923C', stahl:'#B9C3D6', schriftES:'#F3C366', wand:'#4B86BE' }
};
const bildS = v => { v = v < 0 ? 0 : v > 1 ? 1 : v; return v * v * (3 - 2 * v); };
const bildG = (x, m, s) => Math.exp(-(x - m) * (x - m) / (2 * s * s));
function bildStift(x){
  const P = d => (typeof d === 'string' ? new Path2D(d) : d);
  const vm = f => { x.save(); x.scale(0.25, 0.25); f(); x.restore(); };
  const S = {
    x,
    // Umriss aus einer Vorlage (Viertel der Einheit): füllen, mit w nur den Rand; in4: f zeichnet innerhalb
    vier(d, c, w){ vm(() => { const q = P(d); if (w) { x.strokeStyle = c; x.lineWidth = w * 4; x.lineJoin = 'round'; x.stroke(q); } else { x.fillStyle = c; x.fill(q); } }); },
    in4(d, f){ x.save(); x.scale(0.25, 0.25); x.clip(P(d)); x.scale(4, 4); f(); x.restore(); },
    fill(d, c, a = 1){ x.globalAlpha = a; x.fillStyle = c; x.fill(P(d)); x.globalAlpha = 1; },
    line(d, c, w = 1.2, a = 1){ x.globalAlpha = a; x.strokeStyle = c; x.lineWidth = w; x.lineCap = x.lineJoin = 'round'; x.stroke(P(d)); x.globalAlpha = 1; },
    // Fläche, die nach unten ins Raster und dann ins Papier übergeht (von y0 bis y1)
    weg(d, c, y0, y1, g = 4){ x.save(); x.beginPath(); x.rect(0, -20, 320, y0 + 20); x.clip(); S.fill(d, c); x.restore(); S.dots(d, c, (a, b) => (b < y0 - g ? 0 : 1 - bildS((b - y0) / (y1 - y0))), g, 0, [0, y0 - g, 320, 162]); },
    // Zum Schluss: Alles bis y0 bleibt, darunter löst sich das ganze Bild in Punkte auf
    aus(y0, y1, g = 4){ x.save(); x.globalCompositeOperation = 'destination-in'; S.dots(null, '#000', (a, b) => (b < y0 ? 1 : 0.95 * (1 - bildS((b - y0) / (y1 - y0)))), g, 0, [0, y0 - g, 320, 162], y0); x.restore(); },
    // Raster: Punktgröße nach Ton (0 bis 1), auf Wunsch in einer Form
    dots(d, c, f, g = 4, ang = 0, b = [0, 0, 320, 160], voll = 0){
      x.save(); if (d) x.clip(P(d)); x.fillStyle = c; x.beginPath(); if (voll) x.rect(-4, -4, 328, voll + 4);
      const co = Math.cos(ang), si = Math.sin(ang), dy = g * 0.866, cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, R = Math.hypot(b[2] - b[0], b[3] - b[1]) / 2 + g, n = Math.ceil(R / dy), k = Math.ceil(R / g);
      for (let j = -n; j <= n; j++) for (let i = -k; i <= k; i++) {
        const u = i * g + (j & 1 ? g / 2 : 0), v = j * dy, px = cx + u * co - v * si, py = cy + u * si + v * co;
        if (px < b[0] - g || px > b[2] + g || py < b[1] - g || py > b[3] + g) continue;
        const t = f(px, py); if (!(t >= 0.015)) continue;
        const r = g * (t < 0.88 ? 0.53 * Math.sqrt(t) : 0.497 + (Math.min(1, t) - 0.88) * 0.8);
        x.moveTo(px + r, py); x.arc(px, py, r, 0, 6.2832);
      }
      x.fill(); x.restore();
    }
  };
  return S;
}

// Rahmen eines Umrisses aus einer Vorlage, in Einheiten: Punkte rechnen nur dort
const bKasten = d => { let a = 999, b = 999, c = -999, e = -999; for (const m of d.split('M').slice(1)) { const n = m.match(/-?\d+/g).map(Number); let x = 0, y = 0; for (let i = 0; i < n.length; i += 2) { x += n[i]; y += n[i + 1]; a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); e = Math.max(e, y); } } return [a / 4, b / 4, c / 4, e / 4]; };

const BILDER = {};
const bEl = (x, y, a, b = a) => `M${x - a} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0z`;
// Fichte aus Aststufen, unregelmäßig
function bFir(x, y, h, r){
  const L = [], Rr = [], n = Math.max(4, Math.round(h / 4));
  for (let i = 1; i <= n; i++) { const f = i / n, yy = y - h + h * 0.95 * f, w = h * 0.19 * Math.pow(f, 0.85); L.push(`L${n1(x - w * (0.75 + r() * 0.45))} ${n1(yy + 1)}L${n1(x - w * 0.4)} ${n1(yy - h * 0.012)}`); Rr.unshift(`L${n1(x + w * 0.4)} ${n1(yy - h * 0.012)}L${n1(x + w * (0.75 + r() * 0.45))} ${n1(yy + 1)}`); }
  return `M${n1(x)} ${n1(y - h)}${L.join('')}L${n1(x - 0.6)} ${n1(y)}L${n1(x + 0.6)} ${n1(y)}${Rr.join('')}z`;
}
// In gedrehten eigenen Koordinaten zeichnen
const bAn = (p, x, y, a, s, f) => { p.x.save(); p.x.translate(x, y); p.x.rotate(a); p.x.scale(s, s); f(); p.x.restore(); };
// Licht aus der Vorlage: ein Netz über den Ausschnitt x0 y0 w h mit Schritt st, dazwischen gemittelt; ohne Angaben 160 × 80 Werte fürs ganze Bild
const bNetz = (s, x0 = 0, y0 = 0, w = 320, h = 160, st = 2) => {
  const nx = w / st, ny = h / st, v = new Uint8Array(nx * ny); let n = 0;
  for (const [, z, k] of s.matchAll(/(\d)([a-z]*)/g)) { let m = 1; if (k) { m = 0; for (const c of k) m = m * 26 + c.charCodeAt(0) - 97; } v.fill(+z, n, n += m); }
  const at = (i, j) => v[Math.max(0, Math.min(ny - 1, j)) * nx + Math.max(0, Math.min(nx - 1, i))];
  return (x, y) => { const a = (x - x0) / st - 0.5, b = (y - y0) / st - 0.5, i = Math.floor(a), j = Math.floor(b), u = a - i, q = b - j; return ((at(i, j) * (1 - u) + at(i + 1, j) * u) * (1 - q) + (at(i, j + 1) * (1 - u) + at(i + 1, j + 1) * u) * q) / 9; };
};
/* Haus, Schären, Fichten, Kahn und Steg stehen in einer 3D-Szene (tools/bildwerk); von dort kommen Umrisse, Spiegelung und wo Licht hinfällt.
   Himmel, Mond mit seiner Phase und die bewegte Straße aus Licht werden hier gerechnet. Der Steg führt als Straße ins Mondlicht. */
BILDER.mangata = { hz:76, mx:204, my:36, grund(p, C, m = { lit:1, a:0 }){
  const { fill, dots, vier } = p, { hz, mx, my } = BILDER.mangata, V = BILD_VORLAGE.mangata, F = V.f, mr = 24, r = bildRnd(11), mond = bNetz(V.t.mond), licht = bNetz(V.t.licht);
  // Himmel: zum Horizont heller; Hof um den Mond; Sterne
  fill('M0 0H320V160H0z', C.nacht);
  dots(null, C.himmel, (a, b) => b > hz ? 0 : 0.62 * Math.pow(b / hz, 2.4) * (0.45 + 0.55 * bildG(a, mx, 67)), 4);
  dots(null, C.creme, (a, b) => { const d = Math.hypot(a - mx, b - my) / mr; return b > hz - 1 || d < 1.04 ? 0 : 0.36 * Math.exp(-(d - 1) / 0.42); }, 4);
  for (let i = 0; i < 46; i++) { const a = r() * 320, b = Math.pow(r(), 1.3) * 58, q = r(); if (Math.hypot(a - mx, b - my) > 50) fill(bEl(a, b, 0.35 + 0.7 * q * q * q), C.creme, 0.6 + q * 0.4); }
  // Mond in seiner Phase, die Meere an ihren Orten, Raster in derselben Richtung wie überall
  const k = 1 - 2 * m.lit;
  bAn(p, mx, my, -m.a * Math.PI / 180, 1, () => fill(`M0-${mr}a${mr} ${mr} 0 0 1 0 ${2 * mr}a${n1(Math.abs(k) * mr)} ${mr} 0 0 ${k > 0 ? 0 : 1} 0-${2 * mr}z`, C.creme));
  const mar = [[-0.3, -0.4, 0.27, 0.26], [0.13, -0.38, 0.2, 0.18], [0.33, -0.13, 0.24, 0.2], [0.63, -0.24, 0.13, 0.16], [0.52, 0.1, 0.16, 0.2], [-0.58, 0.02, 0.26, 0.44], [-0.24, 0.36, 0.2, 0.16], [-0.5, 0.36, 0.13, 0.13], [0.4, 0.22, 0.14, 0.13]];
  dots(bEl(mx, my, mr * 0.97), C.himmel, (a, b) => { const u = (a - mx) / mr, v = (b - my) / mr; return 0.4 * mar.reduce((s, [q, w, y, z]) => Math.max(s, Math.exp(-Math.pow(((u - q) / y) ** 2 + ((v - w) / z) ** 2, 1.4))), 0); }, 2.4, 0, [mx - mr, my - mr, mx + mr, my + mr]);
  // Wasser: matter Schein, darauf die Spiegelung
  dots(null, C.himmel, (a, b) => b < hz + 1 ? 0 : 0.3 * Math.exp(-Math.pow((a - mx) / (12 + (b - hz) * 0.75), 2)), 4);
  vier(F.spD, C.tief); vier(F.spD, C.tief, 0.5); vier(F.spR, C.rot); vier(F.spG, C.gelb);
  // Land: alles dunkel, Mondlicht auf dem Fels blau, Fensterlicht gelb
  const L = (a, b) => bildS((mond(a, b) - 0.35) / 0.55), W = (a, b) => Math.min(1, licht(a, b) * 1.25);
  vier(F.land, C.tief); vier(F.land, C.tief, 0.4); p.in4(F.fels, () => { dots(null, C.himmel, (a, b) => 0.7 * L(a, b), 3, 0, [0, 80, 320, 118]); dots(null, C.gelb, (a, b) => 0.85 * bildS(W(a, b) * 1.1), 3, 0, [0, 80, 150, 118]); });
  // Haus: rot, wo kein Licht hinkommt dunkel gerastert; Ecken und Rahmen weiß, Fenster hell
  const matt = (a, b) => Math.max(0, 0.62 - 0.95 * W(a, b)), hb = [28, 48, 92, 88];
  vier(F.rot, C.rot); p.in4(F.rot, () => dots(null, C.tief, matt, 2.6, 0, hb)); vier(F.weiss, C.creme); p.in4(F.weiss, () => dots(null, C.grau, (a, b) => 0.8 * matt(a, b), 2.2, 0, hb)); vier(F.dach, C.tief); vier(F.glas, C.gelb);
  p.aus(136, 160);
}, vorn(p, C, t){
  const { fill } = p, { hz, mx } = BILDER.mangata, r = bildRnd(29);
  // Straße aus Lichtstrichen, zum Betrachter hin breiter, bis das Bild ausläuft
  for (let y = hz + 1.2, i = 0; y < 139; i++) {
    const f = (y - hz) / 80, w = 4 + f * 36, n = 2 + Math.floor(r() * (1.6 + f * 2.8)), h = 0.45 + f * 1.15;
    for (let q = 0; q < n; q++) { const c = mx + (r() + r() - 1) * w * 1.05, l = (2.4 + r() * 8) * (0.55 + f * 1.6), s = 0.5 + 0.5 * Math.sin(t * 1.9 + i * 1.3 + q * 2.1); fill(`M${n1(c - l)} ${n1(y)}Q${n1(c)} ${n1(y - h)} ${n1(c + l)} ${n1(y)}Q${n1(c)} ${n1(y + h)} ${n1(c - l)} ${n1(y)}z`, C.creme, t ? 0.3 + 0.7 * s : 1); }
    y += 1.5 + f * 2.9;
  }
}, davor(p, C){
  // Steg und Kahn: Holz blau, Schatten dunkel, zum Mond hin hell
  const { dots, vier } = p, F = BILD_VORLAGE.mangata.f, M = bNetz(BILD_VORLAGE.mangata.t.mond), hb = [180, 104, 246, 160], bb = [58, 110, 136, 160];
  vier(F.holz, C.himmel); p.in4(F.holz, () => { dots(null, C.tief, (a, b) => 0.95 * bildS((0.72 - M(a, b)) / 0.62), 2.6, 0, hb); dots(null, C.creme, (a, b) => 0.8 * bildS((M(a, b) - 0.5) / 0.4) * (1 - 0.75 * bildS((b - 98) / 40)), 2.6, 0, hb); }); vier(F.fuge, C.tief);
  vier(F.boot, C.grau); p.in4(F.boot, () => dots(null, C.tief, (a, b) => 0.1 + 0.42 * bildS((0.55 - M(a, b)) / 0.5) * (0.35 + 0.65 * bildS((b - 124) / 18)), 2.4, 0, bb));
  vier(F.innen, C.himmel); p.in4(F.innen, () => dots(null, C.tief, (a, b) => 0.3 + 0.65 * bildS((0.7 - M(a, b)) / 0.6), 2.4, 0, bb)); vier(F.kante, C.tief, 1.1); vier(F.kante, C.creme);
  p.aus(136, 160);
} };
// Sonne wie auf der Tageskarte: Die Scheibe steht (gehört zum grund), der Strahlenkranz ist bewegt, seine Wellen laufen nach außen.
// n Strahlen, weit: wie schnell sie ausklingen, unten: ab hier gegen den Boden aus
const bScheibe = (p, C, sx, sy, sr) => p.dots(null, C.gelb, (a, b) => (Math.hypot(a - sx, b - sy) < sr ? 0.98 : 0), 4);
const bKranz = (p, C, sx, sy, sr, n, weit, unten, t) => p.dots(null, C.gelb, (a, b) => { const d = Math.hypot(a - sx, b - sy) - sr; if (d < 0 || d > weit * 4 || b > unten + 32) return 0; const v = 0.56 * Math.exp(-d / weit) * (0.71 + 0.29 * Math.cos(Math.atan2(b - sy, a - sx) * n)) * (1 + 0.26 * Math.sin(d / 7 - t * 1.5)) * (1 - bildS((b - unten) / 32)); return v - 0.022; }, 4);
const bBlatt = (l, w) => `M0 0C${n1(l * 0.12)} ${-w} ${n1(l * 0.62)} ${-w} ${l} 0C${n1(l * 0.62)} ${w} ${n1(l * 0.12)} ${w} 0 0z`;
BILDER.gokotta = { hinten:(p, C, t) => bKranz(p, C, 92, 78, 46, 16, 24, 118, t), grund(p, C){
  const { fill, line, dots } = p, r = bildRnd(5);
  bScheibe(p, C, 92, 78, 46);
  // Zwei Waldkanten, unten in den Morgennebel aufgelöst
  const kante = (y, n, h, s) => { const q = bildRnd(s); const t = []; for (let i = 0; i < n; i++) t.push(bFir(-4 + i * 330 / n + q() * 8, y + 6 + Math.sin(i * 0.7) * 3, h * (0.6 + q() * 0.6), q)); return `M-6 ${y}V160H326V${y}z` + t.join(''); };
  dots(kante(112, 34, 26, 7), C.grau, (a, b) => 0.95 * bildS((136 - b) / 34), 3.4);
  dots(kante(130, 24, 34, 9), C.gruen, (a, b) => 1 * bildS((157 - b) / 34), 3.4);
  // Birke rechts: Rinde bleibt Papier, Schatten im Raster, dunkle Querrisse
  const st = 'M262 -2C260 40 263 90 257 162H296C290 100 292 40 291 -2z';
  fill(st, C.creme); dots(st, C.grau, (a, b) => 0.75 * bildS((a - 268) / 24), 3, 0.2, [255, 0, 298, 160]);
  for (let i = 0; i < 30; i++) { const y = 2 + i * 5.2 + r() * 4, w = 2 + r() * r() * 17, le = r() < 0.55, x0 = le ? 260.5 : 292 - w; fill(`M${n1(x0)} ${n1(y)}q${n1(w / 2)} ${n1(-0.8 - r() * 1.4)} ${n1(w)} ${n1(r() * 1.2)}q${n1(-w / 2)} ${n1(1.6 + r())} ${n1(-w)} ${n1(0.8)}z`, C.tief); }
  fill('M259 97c7-7 15-7 20-1c-4 7-13 9-20 8z', C.tief);
  // Ast
  const ast = 'M264 99C236 100 204 103 176 101C150 99 124 101 96 96C124 104 150 104 176 106C206 108 238 107 262 110z';
  fill(ast, C.tief); line('M206 104C214 112 222 116 234 119M132 101C124 107 116 110 106 112M150 101C146 94 138 88 128 86', C.tief, 1.5);
  // Kuckuck: graue Oberseite, gebänderter Bauch, langer Schwanz mit hellen Flecken
  const koerper = 'M117 53.5C122 45.5 133 42 143 46C151 49 158 56 170 60C186 65 200 71 214 78L196 93C186 98 172 101 160 99C144 97 131 88 127 75C125.5 69 123 64 118 60.5z';
  const bauch = 'M133 73C142 76 160 78 178 84C186 87 192 90 196 93C186 98 172 101 160 99C146 97.2 136 88 133 73z';
  fill('M192 72L262 83.5C265 84.2 265 86 263 87L254 92.5L196 90z', C.tief); for (let i = 0; i < 5; i++) fill(`M${214 + i * 10} ${n1(79 + i * 1.7)}l4 .8l-1.2 2.6l-4-.6z`, C.creme);
  fill(koerper, C.himmel); dots(koerper, C.tief, (a, b) => 0.52 * bildS((b - 40) / 34) * bildS((a - 118) / 40) , 2.6, 0.3, [110, 38, 220, 104]);
  fill(bauch, C.creme); p.x.save(); p.x.clip(new Path2D(bauch)); for (let i = 0; i < 11; i++) line(`M${130 + i * 7} ${70 + i * 1.2}q-5 15 1 34`, C.tief, 1.1); p.x.restore();
  // Flügel hängt leicht, wie beim Rufen
  const fl = 'M150 60C166 61 186 69 202 79C212 85 220 92 226 99.5C206 98 182 93 168 84C158 77.5 151 69 150 60z';
  fill(fl, C.himmel); dots(fl, C.tief, (a, b) => 0.25 + 0.7 * bildS((a - 158) / 60), 2.6, 0.3, [148, 58, 228, 101]); line('M163 73C178 82 198 91 218 96M172 71C186 79 204 87 219 94', C.tief, 0.8);
  // Kopf: offener Schnabel, gelber Augenring
  fill('M119 52C113 50.5 107 48.3 102.5 47.8C106 51.5 111 55 116.5 57z', C.tief); fill('M118 60.5C113 60.5 108 61.8 104.5 64.3C109 64.8 115 64.6 121 65z', C.tief); fill('M117 56.3L110.5 54.5L112 61.2L119 61z', C.glut);
  fill(bEl(129.5, 53, 3.3), C.gelb); fill(bEl(129.3, 53, 1.9), C.tief); fill(bEl(128.7, 52.4, 0.6), C.creme);
  line('M163 98.5V103M171 99V103.5', C.gelb, 2.2); line('M159 103.5H167M168 104H176', C.gelb, 1.8);
  // Junge Birkenblätter
  [[236, 119, 0.5, 15], [230, 117, 1.5, 13], [224, 115, 2.3, 12], [106, 112, 2.6, 14], [111, 110, 1.5, 12], [128, 86, 3.6, 13], [130, 87, 2.7, 11], [97, 96, 3.1, 14], [100, 97, 2.2, 12], [250, 108, 1.2, 14]].forEach(([x, y, a, l]) => bAn(p, x, y, a, 1, () => { fill(bBlatt(l, l * 0.42), C.laub); line(`M0 0H${l * 0.8}`, C.gruen, 0.7); }));
  p.aus(136, 160);
} };
BILDER.smultron = { grund(p, C){
  const { fill, line, dots } = p, r = bildRnd(3);
  // Sommerlicht hinter dem Halm
  dots(null, C.laub, (a, b) => { const d = Math.hypot((a - 176) / 1.45, b - 74); return 0.62 * (1 - bildS((d - 14) / 84)) * (1 - bildS((b - 118) / 36)); }, 4);
  // Blatt: drei gezähnte Teile, Rippen ausgespart
  const teil = (l, w) => { let u = '', o = ''; for (let i = 1; i <= 9; i++) { const f = i / 9, h = w * Math.sin(Math.PI * Math.pow(f, 0.72)) + (i < 9 ? 1.2 : 0), x = l * f; u += `L${n1(x - l * 0.035)} ${n1(-h - 1.8)}L${n1(x)} ${n1(-h + 0.6)}`; o = `L${n1(x)} ${n1(h - 0.6)}L${n1(x - l * 0.035)} ${n1(h + 1.8)}` + o; } return `M0 0${u}L${l} 0${o}z`; };
  const blatt = (x, y, a, s) => bAn(p, x, y, a, s, () => [-1.05, 1.05, 0].forEach((w, i) => bAn(p, 0, 0, w, i === 2 ? 1.08 : 0.94, () => { const d = teil(46, 14); fill(d, C.gruen); dots(d, i === 2 ? C.laub : C.tief, (q, v) => (i === 2 ? 0.75 : 0.5) * bildS((i === 2 ? 6 - v : v + 8) / 18), 2.6, 0.5, [0, -20, 50, 20]); line('M1 0H42', C.laub, 1); for (let k = 1; k < 6; k++) line(`M${k * 7 - 1} 0L${k * 7 + 6} ${-9 + k * 0.6}M${k * 7 - 1} 0L${k * 7 + 6} ${9 - k * 0.6}`, C.laub, 0.7); })));
  line('M-4 158C20 146 32 132 44 120M44 120C52 96 62 74 74 46', C.gruen, 1.8);
  blatt(42, 124, -0.42, 1.02); blatt(300, 146, -2.35, 0.82);
  // Blüte: fünf Blätter, gelbe Mitte
  bAn(p, 76, 38, 0.2, 1, () => { for (let i = 0; i < 5; i++) bAn(p, 0, 0, i * 1.2566, 1, () => { const d = 'M0 -4C-9 -6 -12 -17 -6 -21C-2 -23.5 2 -23.5 6 -21C12 -17 9 -6 0 -4z'; fill(d, C.creme); line(d, C.tief, 0.9); dots(d, C.grau, (a, b) => 0.55 * bildS((b + 15) / 12), 2, 0.3, [-12, -24, 12, 0]); }); fill(bEl(0, 0, 6), C.gelb); for (let i = 0; i < 14; i++) { const w = i * 0.449; fill(bEl(8 * Math.cos(w), 8 * Math.sin(w), 0.9), C.gelb); } dots(bEl(0, 0, 6), C.glut, (a, b) => 0.7 * bildS((a + b + 2) / 9), 1.8, 0.2, [-7, -7, 7, 7]); });
  // Timotej mit Ähre, darauf die Beeren
  line('M88 132C138 120 200 88 268 30', C.gruen, 2);
  bAn(p, 262, 35, -0.74, 1, () => { const d = 'M0 0C2 -5 8 -6 22 -5.5C36 -5 44 -3 47 0C44 3 36 5 22 5.5C8 6 2 5 0 0z'; fill(d, C.laub); dots(d, C.gruen, (a, b) => 0.3 + 0.55 * bildS((b + 3) / 7), 2.2, 0, [0, -7, 48, 7]); for (let i = 0; i < 22; i++) { const q = 2 + i * 2; line(`M${q} -5.2l2.4 -2.2M${q} 5.2l2.4 2.2`, C.gruen, 0.6); } });
  const auf = u => { const v = 1 - u, x = v * v * v * 88 + 3 * v * v * u * 138 + 3 * v * u * u * 200 + u * u * u * 268, y = v * v * v * 132 + 3 * v * v * u * 120 + 3 * v * u * u * 88 + u * u * u * 30; return [x, y]; };
  [[0.16, 1.16], [0.345, 1.32], [0.535, 1.25], [0.71, 1.1], [0.85, 0.92]].forEach(([u, s], i) => {
    const [x, y] = auf(u), [x2, y2] = auf(u + 0.02), a = Math.atan2(y2 - y, x2 - x) + Math.PI + (r() - 0.5) * 0.16;
    bAn(p, x, y, a, s, () => {
      const d = 'M-15 0C-16.5 -9 -11 -15 -4 -14.5C5 -14 15 -7.5 17.5 -1.5C18 -0.5 18 0.5 17.5 1.5C15 7.5 5 14 -4 14.5C-11 15 -16.5 9 -15 0z';
      fill(d, C.rot); dots(d, C.tief, (q, v) => 0.62 * bildS((-v + 1) / 17) * bildS((22 - Math.abs(q)) / 14), 2.3, 0.35, [-17, -16, 19, 16]); dots(d, C.creme, (q, v) => 0.5 * bildG(q, -5, 4.5) * bildG(v, 8.5, 2.6), 2, 0.35, [-17, -16, 19, 16]);
      for (let k = 0; k < 6; k++) for (let j = -3; j <= 3; j++) { const q = -11.5 + k * 5.2, v = (j + (k % 2 ? 0.5 : 0)) * 4.9, g = 14 * Math.sqrt(Math.max(0, 1 - Math.pow((q + 2) / 19.5, 2))) * (q > 4 ? 1 - (q - 4) * 0.032 : 1); if (Math.abs(v) < g - 1.8) fill(`M${n1(q - 1.3)} ${n1(v)}q1.2 -1.3 2.7 0q-1.5 1.3 -2.7 0z`, C.gelb); }
      fill('M-14.5 -5l-3.8 -2.6l1.4 4.2l-4.6 .6l4.2 2.6l-3.4 3.4l4.6 -.4l.8 4.2l2.6 -4z', C.laub);
    });
  });
} };
// Lichtfleck an der Wand: Abstand vom Rand (1 = Rand), leicht gedreht
const bFleck = (fx, fy) => (a, b) => { const c = Math.cos(-0.32), s = Math.sin(-0.32), u = (a - fx) * c - (b - fy) * s, v = (a - fx) * s + (b - fy) * c; return Math.max(Math.abs(u) / 25, Math.abs(v) / 16) * 0.75 + Math.hypot(u / 25, v / 16) * 0.32; };
// Katze von hinten, sie schaut zum Lichtfleck hoch
BILDER.solkatt = { grund(p, C){
  const { fill, line, dots } = p, fleck = bFleck(216, 46);
  // Tapete: Zweige im Wechsel, vom Raster der Wand eingefasst; um den Fleck bleibt es hell
  dots('M0 0H320V126H0z', C.wand, (a, b) => { const d = fleck(a, b); return d < 1 ? 0 : (0.34 + 0.4 * bildS((d - 1) / 5)) * bildS((a + 26) / 60) * bildS((346 - a) / 60); }, 4);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) { const x = 20 + i * 40 - (j % 2) * 20, y = 14 + j * 34, d = fleck(x, y); if (d < 1.25) continue; bAn(p, x, y, (i + j) % 2 ? 0.25 : -0.25, 1, () => { line('M0 11C1 4 0 -3 0 -9', C.nacht, 0.9, 0.75); [[-1, 5, 1], [1, 2, 1], [-1, -2, 0.85], [1, -5, 0.7]].forEach(([q, y0, s]) => fill(`M0 ${y0}C${q * 3 * s} ${y0 - 5 * s} ${q * 7 * s} ${y0 - 5 * s} ${q * 8 * s} ${y0 - 4 * s}C${q * 6 * s} ${y0} ${q * 3 * s} ${y0 + 1} 0 ${y0}z`, C.nacht, 0.75)); fill(bEl(0, -10.5, 1.7), C.glut); }); }
  // Boden und Sockelleiste
  fill('M0 126H320V131.5H0z', C.creme); line('M0 126H320M0 131.8H320', C.tief, 1); dots(null, C.braun, (a, b) => b < 132 ? 0 : 0.85 * (1 - bildS((b - 134) / 25)), 4); fill('M0 132.3H320V136H0z', C.braun);
  // Katze
  const k = 'M112 146C98 146 90 138 90 124C90 108 98 97 103 88C106 82 106 77 104.5 72C102 65 103 56 106 50L107 36.5C107.2 34.5 109 34 110.5 35.5L118.5 43.5C122 42.5 126 42.5 129.5 43.5L138.5 36.5C140 35.3 141.8 36 141.8 38L141.5 51.5C143.5 57 143.5 64 140.5 70C138.5 74 139 79 142 85C148 95 157 107 158 123C159 139 151 146 138 146z';
  fill('M150 140C166 145 184 144 194 136C202 129 201 118 194 115.5C189 114 185 117.5 187 121C188.5 123.5 192 122.5 192.5 120.5C196 123 195 129 190 132C180 138 166 137 154 130z', C.tief);
  fill(k, C.tief);
  // Lichtkante auf der Seite zum Fleck
  dots(k, C.gelb, (a, b) => { const rand = b < 72 ? 141.5 : b < 85 ? 140 : 140 + (b - 85) * 0.43; return 0.85 * bildS((a - rand + 10) / 10) * (1 - bildS((b - 92) / 36)); }, 2.4, 0.2, [100, 34, 160, 130]);
  line('M124 146C123 134 123 126 124.5 118', C.grau, 0.8, 0.6); line('M103 146C101 139 101 134 103 130M147 146C149 139 149 134 147 130', C.grau, 0.8, 0.6);
},
vorn(p, C, t){
  const { fill, dots } = p, fx = 216 + 5 * Math.sin(t * 0.7), fy = 46 + 3 * Math.sin(t * 1.1), fleck = bFleck(fx, fy);
  bAn(p, fx, fy, 0.32, 1, () => { fill('M-22 -13C-8 -16 10 -15.5 22 -12C25.5 -4 25 6 21 13.5C8 16.5 -9 16 -21.5 12C-25 4 -25 -5 -22 -13z', C.creme); });
  dots(null, C.gelb, (a, b) => { const d = fleck(a, b); return d < 0.98 ? 0.3 * bildS((d - 0.35) / 0.65) : 0.8 * Math.exp(-(d - 0.98) / 0.42); }, 3, 0.2, [fx - 80, 0, fx + 80, fy + 70]);
} };
// Jemand sitzt in der Fensternische, eine Tasse in den Händen, kein Licht an
BILDER.kura = { grund(p, C){
  const { fill, line, dots } = p, r = bildRnd(21), F = 'M58 8H284V128H58z';
  // Zimmer: dunkel, zum Fenster hin heller
  dots(null, C.nacht, (a, b) => { const d = Math.max(0, 58 - a, a - 284, b - 128); return (0.98 - 0.42 * Math.exp(-d / 16)) * (1 - bildS((b - 136) / 23)); }, 4);
  // Himmel in der Dämmerung: Nachtblau, Lila, Glut am Horizont
  fill(F, C.nacht); dots(F, C.himmel, (a, b) => 0.72 * bildS((b - 4) / 60) * (1 - bildS((b - 70) / 34)), 3.4); dots(F, C.lila, (a, b) => 0.98 * bildG(b, 66, 15), 3.4, 0.1); dots(F, C.glut, (a, b) => bildS((b - 52) / 44), 3.4, 0.26); dots(F, C.gelb, (a, b) => 0.95 * bildS((b - 84) / 24) * bildG(a, 196, 70), 3.4, 0.52);
  fill(bEl(238, 30, 1.5), C.creme); fill('M238 25.5L238.5 29.5L242.5 30L238.5 30.5L238 34.5L237.5 30.5L233.5 30L237.5 29.5z', C.creme); [[92, 20, 0.6], [154, 16, 0.7], [208, 21, 0.5], [264, 48, 0.6], [180, 40, 0.5]].forEach(([a, b, s]) => fill(bEl(a, b, s), C.creme));
  // Draußen: See, Waldrand, ein fernes Licht
  p.x.save(); p.x.clip(new Path2D(F)); for (let i = 0; i < 40; i++) fill(bFir(60 + i * 5.9 + r() * 3, 112 + Math.sin(i * 0.4) * 1.5, (i > 29 ? 4 : 9) + r() * (i > 29 ? 5 : 13), r), C.tief); fill('M58 110H284V129H58z', C.tief); fill(bEl(222, 109, 1.2), C.gelb); p.x.restore();
  // Rahmen und Sprossen
  line(F, C.tief, 4.5); line('M171 8V128M171 47H284M58 47H171', C.tief, 3); line('M60.5 10.5H168.5M173.5 10.5H281.5', C.himmel, 0.8, 0.5);
  fill('M46 126H298V134H46z', C.tief); line('M47 126.3H297', C.glut, 0.9, 0.85);
  // Topfpflanze
  bAn(p, 262, 126, 0, 1, () => { fill('M-9 -14H9L6.5 0H-6.5z', C.tief); [[-0.9, 26], [-0.45, 34], [0, 38], [0.4, 33], [0.85, 25]].forEach(([w, l]) => bAn(p, 0, -13, -Math.PI / 2 + w, 1, () => fill(bBlatt(l, 4.5), C.tief))); line('M-9 -14H9', C.glut, 0.8, 0.7); });
  // Gestalt im Profil
  const g = 'M84 128C78 118 77 104 80 91C81.5 82 85 74 91.5 69.5C89.5 66 88.5 61.5 88 56C86.5 47 87.5 38.5 93.5 34.5C89.5 32.5 88.5 27.5 91.5 24.5C94.5 21.5 100 22 102 25.5C103.2 28 102.6 30.6 101 32.2C107.5 32.6 112 37 113 43.5C113.2 46 113.6 47.6 114.6 49.4L117.2 53.2C117.8 54.3 117 55 115.2 55.2C115 56 115.2 56.6 115.9 57.2C115.9 58 115.5 58.5 115 58.8C115.5 59.4 115.4 60.2 114.8 60.7C115 62.8 113.5 64.3 110.5 64.2C108.5 64.2 107.3 65 107.3 67C112 68.5 116 72 119 77L134 86.5C136.5 88 137.5 90 137 92L133.5 95C140 86 147 79.5 153 78.5C158 78 161 81 162 86C164.5 97 168 110 170 119C174 120 181 121.5 184 123.5C186 125 185.5 128 183 128H160C157 121 153 111 150 104C144 112 136 121 128 128z';
  fill(g, C.tief);
  // Lichtkante: Gesicht, Arm, Knie
  line('M108.5 35.5C111 37.5 112.6 40.3 113 43.5C113.2 46 113.6 47.6 114.6 49.4L117.2 53.2C117.8 54.3 117 55 115.2 55.2C115 56 115.2 56.6 115.9 57.2C115.9 58 115.5 58.5 115 58.8C115.5 59.4 115.4 60.2 114.8 60.7C115 62.8 113.5 64.3 110.5 64.2', C.glut, 1); line('M107.8 67C112 68.5 116 72 119 77L132 85.3M153.5 78.3C158 78 161 81 162 86C164.5 97 168 110 170 119C174 120 181 121.5 184 123.5', C.glut, 1.1);
  dots(g, C.glut, (a, b) => 0.55 * bildS((a - 154) / 14) * bildS((122 - b) / 30), 2.4, 0.26, [140, 70, 190, 128]);
  // Tasse
  fill('M130 82H144.5L143 94C142.7 95.5 141.5 96 140 96H134.5C133 96 132 95.5 131.7 94z', C.creme); line('M144 85C149 84.5 149.5 91.5 143.5 92', C.creme, 1.6); fill('M128 90.5C129 87 134 86.5 136 89L137.5 92.5C135 95.5 130 95 128 90.5z', C.tief);
},
vorn:(p, C, t) => p.dots('M133 80C129 72 139 68 135 58C132 50 139 46 137 38L141 38C144 47 137 51 140 59C143 69 135 73 139 80z', C.creme, (a, b) => 0.5 * bildS((b - 38) / 24) * (1 + 0.6 * Math.sin(b / 4 + t * 2.2)), 2, 0.2, [126, 36, 148, 82]) };
// Drei Tassen von oben, dazu eine Zimtschnecke, die weniger wird
BILDER.tretar = { grund(p, C){
  const { fill, line, dots, x } = p, r = bildRnd(8);
  // Tischdecke: Rauten im Raster, zum Rand hin weg
  dots(null, C.blau, (a, b) => { const u = Math.abs(((a + b * 1) / 40) % 1 - 0.5) * 2, v = Math.abs(((a - b * 1 + 400) / 40) % 1 - 0.5) * 2, e = bildS(a / 46) * bildS((320 - a) / 46) * (1 - bildS((b - 122) / 34)); return e * (0.13 + 0.34 * (u > 0.5 ? 1 : 0) + 0.34 * (v > 0.5 ? 1 : 0)); }, 3.6);
  const tasse = (cx, cy, i) => bAn(p, cx, cy, 0, 1, () => {
    dots(bEl(7, 8, 41), C.tief, (a, b) => 0.75 * (1 - bildS((Math.hypot(a - 7, b - 8) - 34) / 8)), 3, 0.2, [-40, -36, 52, 52]);
    fill(bEl(0, 0, 38), C.creme); line(bEl(0, 0, 34.5), C.blau, 2.2); line(bEl(0, 0, 31.5), C.blau, 0.7); line(bEl(0, 0, 38), C.tief, 0.7);
    for (let k = 0; k < 28; k++) { const w = k * Math.PI / 14; fill(bEl(28.6 * Math.cos(w), 28.6 * Math.sin(w), 0.8), C.blau); }
    dots(bEl(3, 4, 26), C.grau, () => 0.7, 2.6, 0.3, [-24, -24, 32, 32]);
    bAn(p, 0, 0, [-0.5, 0.35, -0.9][i], 1, () => { fill('M19 -4.5C25 -6.5 33 -7 35.5 -3C37 0 37 3 35 5.5C32 9 24 7.5 19 5L20 1.5C24 3 29 4 30.5 2C31.5 0.5 31.3 -1.2 30 -2C28 -3 23.5 -2 20 -1z', C.creme); line('M19 -4.5C25 -6.5 33 -7 35.5 -3C37 0 37 3 35 5.5C32 9 24 7.5 19 5M20 1.5C24 3 29 4 30.5 2C31.5 0.5 31.3 -1.2 30 -2C28 -3 23.5 -2 20 -1', C.tief, 0.7); });
    fill(bEl(0, 0, 21.5), C.creme); line(bEl(0, 0, 21.5), C.tief, 0.8);
    fill(bEl(0, 0, 18), C.kaffee); dots(bEl(0, 0, 18), C.glut, (a, b) => 0.62 * bildS((Math.hypot(a, b) - 9) / 9) * bildS((b + a * 0.5 + 8) / 18), 2.1, 0.3, [-19, -19, 19, 19]);
    dots(bEl(0, 0, 18), C.tief, (a, b) => 0.6 * bildS((-b - a * 0.6 - 4) / 16), 2.1, 0.3, [-19, -19, 19, 19]);
    // Bläschen; in der zweiten ein Strudel vom Löffel, in der dritten nur noch ein Rest Milchschaum
    if (i === 1) line('M-1 0C2 -3 6 -1 5 3C4 8 -4 8 -7 3C-10 -3 -5 -10 3 -10C10 -10 14 -3 12 4', C.creme, 1.1, 0.8);
    if (i === 0) [[-7, 9, 1.3], [-4, 11.5, 0.8], [-10, 6, 0.8], [9, -8, 0.9]].forEach(([a, b, s]) => line(bEl(a, b, s), C.creme, 0.6, 0.85));
    if (i === 2) { fill('M-6 -2C-7 -8 -1 -10 2 -7C5 -10 11 -7 9 -1C8 4 3 7 1 9C-2 7 -5 3 -6 -2z', C.creme, 0.9); line('M1.5 -6C1.3 0 1.2 5 1 9', C.kaffee, 0.7); }
    // Schnecke: ganz, halb, Krümel
    const by = -23, bx = -22; if (i < 2) { x.save(); x.beginPath(); if (i === 0) x.rect(-60, -60, 120, 120); else { x.moveTo(-60, -60); x.lineTo(bx + 2, -60); [[0, -15], [5, -9], [-1, -4], [4, 2], [-2, 7], [2, 14]].forEach(([q, w]) => x.lineTo(bx + q, by + w)); x.lineTo(bx, 60); x.lineTo(-60, 60); } x.clip();
      dots(bEl(bx + 2, by + 3, 15), C.tief, () => 0.55, 2.4, 0.2, [bx - 14, by - 13, bx + 18, by + 19]); fill(bEl(bx, by, 14.5), C.gelb); dots(bEl(bx, by, 14.5), C.braun, (a, b) => 0.2 + 0.65 * bildS((a - bx + b - by + 8) / 24), 2.2, 0.1, [bx - 15, by - 15, bx + 15, by + 15]);
      let d = ''; for (let k = 0; k <= 60; k++) { const w = k * 0.265, q = 1 + k * 0.205; d += `${k ? 'L' : 'M'}${n1(bx + q * Math.cos(w))} ${n1(by + q * Math.sin(w))}`; } line(d, C.kaffee, 1.7); const q = bildRnd(4); for (let k = 0; k < 16; k++) { const w = q() * 6.28, z = 3 + q() * 9.5; fill(`M${n1(bx + z * Math.cos(w))} ${n1(by + z * Math.sin(w))}h1.7v1.5h-1.7z`, C.creme); } x.restore(); }
    else for (let k = 0; k < 11; k++) { const q = r() * 6.28, z = r() * 9; fill(bEl(bx + 3 + z * Math.cos(q), by + 3 + z * Math.sin(q) * 0.8, 0.6 + r() * 0.9), k % 3 ? C.braun : C.gelb); }
  });
  const O = [[64, 66], [160, 74], [256, 66]]; O.forEach(([a, b], i) => tasse(a, b, i));
  x.font = `italic 600 15px ${C.serif}`; x.textAlign = 'center'; x.fillStyle = C.schrift;
  ['tår', 'påtår', 'tretår'].forEach((w, i) => { const [a, b] = O[i]; x.lineWidth = 5; x.lineJoin = 'round'; x.strokeStyle = C.papier; x.strokeText(w, a, b + 63); x.fillText(w, a, b + 63); });
} };
// Wetterhahn vor der aufgehenden Sonne, ein Glockengiebel, Dächer
BILDER.madrugar = { hinten:(p, C, t) => bKranz(p, C, 232, 70, 64, 20, 44, 118, t), grund(p, C){
  const { fill, line, dots, weg } = p;
  bScheibe(p, C, 232, 70, 64); dots(bEl(232, 70, 64), C.glut, (a, b) => 0.95 * bildS((b - 48) / 80), 4, 0.4);
  // Ferne Hügel im Dunst
  dots('M0 112C34 98 70 100 104 108C140 96 176 98 210 108C250 98 286 102 320 110V160H0z', C.lila, (a, b) => 0.9 * (1 - bildS((b - 104) / 46)), 3.4, 0.2);
  // Dächer mit Ziegelreihen, Licht von rechts
  const ziegel = (d, x0, x1, y0, y1) => { p.x.save(); p.x.clip(new Path2D(d)); for (let y = y0, k = 0; y < y1; y += 5, k++) for (let a = x0 + (k % 2) * 3; a < x1; a += 6) line(`M${a} ${y}q3 3.4 6 0`, C.lila, 0.9, 0.85); p.x.restore(); };
  const d1 = 'M-6 113L36 98L96 113V162H-6z', d2 = 'M74 128L128 113L186 129V162H74z';
  weg(d1, C.tief, 134, 158); ziegel('M-6 113L36 98L96 113V127H-6z', -10, 100, 103, 126); line('M36 97.6L96 112.6', C.glut, 1.3);
  fill('M56 88H66V108H56z', C.tief); fill('M54.5 86H67.5V89.5H54.5z', C.tief); line('M66.3 90V104', C.glut, 0.9);
  fill('M20 121H28V131H20z', C.gelb); line('M24 121V131M20 126H28', C.tief, 0.8);
  weg(d2, C.tief, 140, 159); ziegel('M74 128L128 113L186 129V141H74z', 70, 190, 118, 140); line('M128 112.6L186 128.6', C.glut, 1.3); 
  // Glockengiebel: Wand mit zwei Bögen, durch die der Himmel scheint
  const wand = 'M204 162V112H208V92H214C216 82 224 76 233 75L236 70H242L245 75C254 76 262 82 264 92H270V112H274V162z', bogen = (a, b, w, h) => `M${a - w} ${b}V${b - h}A${w} ${w} 0 0 1 ${a + w} ${b - h}V${b}z`;
  weg(wand, C.tief, 138, 160); fill('M201 109.5H277V113.5H201zM205 90H273V93.5H205z', C.tief); line('M264.3 82C265.5 85 266 88 266.3 90M273.5 93.5V109M277.3 110V113.3M274.3 114V140', C.glut, 1.2);
  [[225, 107.5], [253, 107.5]].forEach(([a, b]) => { const d = bogen(a, b, 7, 5); fill(d, C.gelb); dots(d, C.glut, (q, v) => 0.4 + 0.5 * bildS((v - 94) / 14), 3, 0.4, [a - 8, 94, a + 8, 109]); fill(`M${a - 5} ${b - 2.5}C${a - 3.8} ${b - 4} ${a - 3.4} ${b - 6} ${a - 3} ${b - 8}C${a - 2.6} ${b - 10} ${a - 1.5} ${b - 11} ${a} ${b - 11}C${a + 1.5} ${b - 11} ${a + 2.6} ${b - 10} ${a + 3} ${b - 8}C${a + 3.4} ${b - 6} ${a + 3.8} ${b - 4} ${a + 5} ${b - 2.5}z`, C.tief); fill(bEl(a, b - 1.9, 1), C.tief); line(`M${a} ${b - 13}V${b - 10}`, C.tief, 1.2); });
  fill(bogen(239, 90, 4.5, 5), C.gelb); fill(bEl(211, 88.5, 1.8), C.tief); fill(bEl(267, 88.5, 1.8), C.tief);
  // Wetterfahne: Stange, Kreuz, Pfeil, Hahn
  bAn(p, -6, 5, 0, 1, () => {
    line('M245 68V40', C.tief, 1.8); fill(bEl(245, 61, 2.2), C.tief); line('M234 55.5H256', C.tief, 1.3); fill(bEl(234, 55.5, 1.5), C.tief); fill(bEl(256, 55.5, 1.5), C.tief);
    line('M212 46.5H276', C.tief, 1.8); fill('M203 46.5L214 41.5V51.5z', C.tief); fill('M272 46.5L279 41H285L279.5 46.5L285 52H279z', C.tief);
    fill('M228.5 45C230 39 226 33 224.5 26C223.8 22.5 224 18.5 226 15.5L219 16.5L225 12.8C224.5 9.5 226 8.5 227.5 10C227.8 6.5 230 6 231 8.5C232.3 5.5 234.8 6.2 234.6 9.5C236.8 8.2 238.2 10 236.8 12.2C239.5 17 239 21.5 242.5 24.5C248 28.5 254 26.5 257 21C259.5 16 259 9.5 265.5 5.5C272 2 280 5.5 281 13C277 8.5 272.5 9.5 271.5 13.5C276.5 12 281 16.5 280.5 22.5C277.5 18.5 273.5 19 272 22.5C275.5 23.5 277 28 275 32C272.5 29 269.5 29.5 267.5 32C263 38.5 256.5 41.5 250.5 42.5L250 45z', C.tief);
    fill('M225.5 17.5C223.5 19 222.8 22 224.2 23.5C226 23 226.8 20 226.5 18z', C.rot); fill('M224.7 12.9C224.2 9.5 226 8.5 227.5 10C227.8 6.5 230 6 231 8.5C232.3 5.5 234.8 6.2 234.6 9.5C236.8 8.2 238.2 10 236.8 12.2C233 10.8 228.5 10.8 224.7 12.9z', C.rot); fill(bEl(229.2, 14.5, 0.9), C.gelb);
  });
  // Mauersegler
  [[122, 40, 1], [146, 27, 0.72], [100, 24, 0.6]].forEach(([a, b, s]) => bAn(p, a, b, -0.15, s, () => fill('M-13 -4C-7 -5 -3 -2.5 0 0C3 -2.5 8 -5.5 14 -4.5C9 -3 5 0 2.5 2.5L1 6L0 3.5L-1.5 6L-2 2.5C-4.5 -0.5 -8 -3 -13 -4z', C.vogel)));
},
vorn:(p, C, t) => p.dots('M58 85C50 74 68 68 61 55C55 44 66 37 62 24L68 24C74 38 63 46 69 57C76 70 60 75 65 85z', C.lila, (a, b) => 0.62 * bildS((b - 22) / 44) * (1 + 0.45 * Math.sin(b / 5 + t * 1.6)), 2.6, 0.2, [46, 22, 80, 86]) };
// Gasse nachts um drei: Balkone, eine Laterne, nasses Pflaster, eine Katze
BILDER.madrugada = { grund(p, C){
  const { fill, line, dots } = p, r = bildRnd(17), lx = 118, ly = 52, vy = 104;
  const zu = b => 1 - bildS((b - 134) / 25);
  // Himmel zwischen den Dächern
  fill('M0 0H320V136H0z', C.nacht); dots(null, C.himmel, (a, b) => b > 112 ? 0 : 0.5 * bildS((b - 10) / 96), 4);
  for (let i = 0; i < 18; i++) fill(bEl(140 + r() * 84, r() * 62, 0.45 + r() * 0.7), C.creme, 0.9);
  fill('M180 24C186 33 198 34 205 26C203 37 193 43 184 38.5C178 35.5 177 29 180 24z', C.creme);
  // Häuserwände laufen auf den Fluchtpunkt zu
  const L = 'M0 -2H132L146 40L156 74L162 94V108L96 160H0z', Rr = 'M320 -2H226L212 44L202 76L196 94V108L250 160H320z';
  fill(L, C.tief); fill(Rr, C.tief); fill('M161 92L170 84L180 90L189 82L197 90V109H161z', C.tief); fill('M172 96H175V100H172z', C.gelb);
  // Laternenschein auf der Wand
  dots(L, C.gelb, (a, b) => { const d = Math.hypot(a - lx, (b - ly) * 0.92); return b > 134 ? 0 : 0.95 * Math.exp(-Math.pow(d / 46, 1.5)) * (b < ly - 6 ? 0.45 : 1); }, 3.4, 0.2);
  dots(Rr, C.glut, (a, b) => 0.55 * Math.exp(-Math.pow(Math.hypot(a - 206, b - 84) / 34, 2)), 3.4, 0.2);
  // Fenster und Balkone links und rechts, perspektivisch verkürzt
  const wand = (x0, x1, yt, yb, seite) => { // Punkt auf der Wand: u 0 vorn, 1 hinten; v Höhe am vorderen Rand
    const T = (u, v) => { const x = x0 + (x1 - x0) * u; return [x, v + (vy - v) * u * 0.86]; };
    const Q = pts => 'M' + pts.map(([u, v]) => T(u, v).map(n1).join(' ')).join('L') + 'z';
    for (const [v, h] of [[-6, 40], [58, 40]]) for (const u of seite) { fill(Q([[u, v], [u + 0.15, v], [u + 0.15, v + h], [u, v + h]]), C.nacht); line(Q([[u, v], [u + 0.15, v], [u + 0.15, v + h], [u, v + h]]), C.grau, 0.7, 0.8); const [a, b] = T(u + 0.075, v), [c, d] = T(u + 0.075, v + h); line(`M${n1(a)} ${n1(b)}L${n1(c)} ${n1(d)}`, C.grau, 0.6, 0.7);
      const o = v + h * 0.52, e = v + h + 1; line('M' + [[u - 0.05, o], [u + 0.2, o]].map(([q, w]) => T(q, w).map(n1).join(' ')).join('L'), C.grau, 1.3); line('M' + [[u - 0.05, e], [u + 0.2, e]].map(([q, w]) => T(q, w).map(n1).join(' ')).join('L'), C.grau, 1.7); for (let k = 0; k <= 9; k++) { const q = u - 0.05 + k * 0.0278, [a1, b1] = T(q, o), [c1, d1] = T(q, e); line(`M${n1(a1)} ${n1(b1)}L${n1(c1)} ${n1(d1)}`, C.grau, 0.7); } } };
  wand(0, 178, 0, 160, [0.1, 0.36]); wand(320, 178, 0, 160, [0.12, 0.4]);
  // Pflaster: Bögen, unter der Laterne im Licht
  const weg0 = 'M96 160L162 108H196L250 160z'; fill('M118 142L162 108H196L231 142z', C.nacht); dots('M0 134L112 134L96 160H0zM236 134H320V160H250z', C.tief, (a, b) => zu(b), 4); dots(weg0, C.nacht, (a, b) => (b < 138 ? 0 : zu(b)), 4);
  dots(weg0, C.gelb, (a, b) => 0.9 * Math.exp(-Math.pow((a - 156 + (b - 124) * 0.35) / 34, 2) - Math.pow((b - 124) / 17, 2)), 3, 0.2);
  p.x.save(); p.x.clip(new Path2D(weg0)); for (let k = 0; k < 9; k++) { const y = 110 + k * k * 0.62 + k, w = 2.4 + k * 0.95; for (let a = 80 + (k % 2) * w; a < 262; a += w * 2) line(`M${n1(a)} ${n1(y)}q${n1(w)} ${n1(-w * 0.42)} ${n1(w * 2)} 0`, C.tief, 0.7, 0.75 * zu(y)); } p.x.restore();
  // Geranien am Geländer
  [[14, 28], [22, 31], [77, 51], [85, 53], [18, 86], [28, 87], [287, 88], [296, 87]].forEach(([a, b]) => { for (let q = 0; q < 7; q++) fill(bEl(a + r() * 9, b - r() * 4, 0.9 + r()), q % 3 ? C.gruen : C.rot); });
  // Wandlaterne
  line('M94 44H112M94 60C102 60 106 52 112 46', C.grau, 1.5); fill('M111 42H125L122 39.5H120.5L118 35.5L115.5 39.5H114z', C.grau); fill('M111.5 42.5H124.5L122 61H114z', C.gelb); fill('M116.5 48C115 52 116 56 118 57C120 56 121 52 119.5 48L118 45.5z', C.creme); line('M111.5 42.5L114 61H122L124.5 42.5M118 42.5V46M118 58V61', C.grau, 1); fill('M113.5 61H122.5L120.5 64.5H115.5z', C.grau);
  // Katze mit langem Schatten
  bAn(p, 158, 134, 0, 0.32, () => { fill('M-22 18C-34 18 -40 10 -40 -2C-40 -16 -32 -26 -27 -35C-24 -41 -24 -46 -25.5 -51C-28 -58 -27 -67 -24 -73L-23 -86.5C-22.8 -88.5 -21 -89 -19.5 -87.5L-11.5 -79.5C-8 -80.5 -4 -80.5 -0.5 -79.5L8.5 -86.5C10 -87.7 11.8 -87 11.8 -85L11.5 -71.5C13.5 -66 13.5 -59 10.5 -53C8.5 -49 9 -44 12 -38C18 -28 27 -16 28 0C29 16 21 23 8 23z', C.tief); fill('M20 16C36 21 54 20 64 12C72 5 71 -6 64 -8.5C59 -10 55 -6.5 57 -3C66 0 60 8 54 10C44 14 34 12 24 6z', C.tief);  });
  p.aus(134, 159);
},
// Sie blinzelt
vorn:(p, C, t) => { if (t % 5 < 4.8) p.fill(bEl(153.5, 112.9, 1) + bEl(158.3, 112.9, 1), C.gelb); } };
// Hausfront um halb zwei: Rollläden unten, nur in einem Fenster ist noch Licht
BILDER.trasnochar = { grund(p, C){
  const { fill, line, dots, x } = p, r = bildRnd(6), W = 34, H = 41, lx = 4, ly = 1, X = i => 16 + i * 50, Y = j => 6 + j * 52, cx = X(lx) + W / 2, cy = Y(ly) + H / 2;
  fill('M0 0H320V162H0z', C.nacht);
  dots(null, C.himmel, (a, b) => 0.3 * (1 - bildS((b - 120) / 30)) * (0.4 + 0.6 * bildS((320 - a) / 320)), 4);
  dots(null, C.gelb, (a, b) => { return b > 140 ? 0 : 0.85 * Math.exp(-Math.pow(Math.max(0, Math.hypot(a - cx, b - cy) - 22) / 30, 1.25)); }, 3.6, 0.2);
  for (let j = 0; j < 2; j++) line(`M0 ${Y(j) + H + 7.5}H320`, C.tief, 1, 0.5);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) {
    const a = X(i), b = Y(j), an = i === lx && j === ly, F = `M${a} ${b}H${a + W}V${b + H}H${a}z`, blass = 1; x.save(); x.globalAlpha = 1;
    // Laibung
    fill(`M${a - 3} ${b - 3}H${a + W + 3}V${b + H}H${a - 3}z`, an ? C.creme : C.blech, blass);
    if (an) {
      fill(F, C.gelb); dots(F, C.creme, (q, v) => 0.9 * Math.exp(-Math.pow(Math.hypot(q - a - 25, v - b - 13) / 15, 2)), 2.6, 0.2, [a, b, a + W, b + H]); dots(F, C.glut, (q, v) => 0.8 * bildS((Math.hypot(q - a - 25, v - b - 13) - 12) / 22), 2.6, 0.3, [a, b, a + W, b + H]);
      // Leselampe, jemand mit Buch
      fill(`M${a + 21} ${b + 14}L${a + 23.5} ${b + 7}H${a + 28.5}L${a + 31} ${b + 14}z`, C.rot); line(`M${a + 26} ${b + 14}V${b + H}`, C.tief, 1);
      fill(`M${a + 2} ${b + H}C${a + 2} ${b + 30} ${a + 5} ${b + 25.5} ${a + 9.5} ${b + 24}C${a + 7} ${b + 22} ${a + 6} ${b + 19} ${a + 7} ${b + 16}C${a + 8} ${b + 13} ${a + 12} ${b + 12} ${a + 14.5} ${b + 13.8}C${a + 17} ${b + 15.5} ${a + 17} ${b + 18} ${a + 16.3} ${b + 19.5}L${a + 17.2} ${b + 21.3}L${a + 16} ${b + 22}C${a + 16} ${b + 23.5} ${a + 15} ${b + 24.3} ${a + 13.5} ${b + 24.3}C${a + 17} ${b + 26} ${a + 18.5} ${b + 29} ${a + 19} ${b + 32}L${a + 23} ${b + 33}V${b + 35.5}L${a + 18} ${b + 36}V${b + H}z`, C.tief);
      fill(`M${a + 20.5} ${b + 34.5}L${a + 22.5} ${b + 27.5}L${a + 28} ${b + 29}L${a + 26} ${b + 36}z`, C.creme); line(`M${a + 20.5} ${b + 34.5}L${a + 22.5} ${b + 27.5}L${a + 28} ${b + 29}L${a + 26} ${b + 36}z`, C.tief, 0.7);
      fill(`M${a} ${b}H${a + 4}C${a + 5} ${b + 14} ${a + 3.5} ${b + 24} ${a} ${b + 34}zM${a + W} ${b}H${a + W - 3.5}C${a + W - 4.5} ${b + 14} ${a + W - 3} ${b + 26} ${a + W} ${b + 36}z`, C.rot);
    } else {
      // Rollladen, verschieden weit herunter
      const z = r() < 0.55 ? H : r() < 0.6 ? H * 0.72 : H * 0.42; fill(F, C.tief, blass); if (z < H) { line(`M${a + W / 2} ${b + z}V${b + H}`, C.blech, 1.6, blass); dots(F, C.himmel, (q, v) => (v < b + z + 1 ? 0 : 0.5 * bildS((q - v * 0.6 - a + b * 0.6 + 14) / 40)), 2.6, 0.5, [a, b, a + W, b + H]); }
      fill(`M${a} ${b}H${a + W}V${b + z}H${a}z`, C.blech, blass); for (let v = 3; v < z; v += 3.2) line(`M${a + 0.5} ${n1(b + v)}H${a + W - 0.5}`, C.tief, 0.8, 0.75 * blass);
    }
    // Balkongitter
    const g = b + H - 13, c = C.tief; line(`M${a - 6} ${g}H${a + W + 6}`, c, 1.7, blass); line(`M${a - 6} ${b + H + 1}H${a + W + 6}`, c, 2.6, blass); for (let q = 0; q <= 11; q++) line(`M${n1(a - 6 + q * (W + 12) / 11)} ${g}V${b + H}`, c, 0.9, blass);
    if ((i * 7 + j * 3) % 5 === 1 && !an) { for (let q = 0; q < 9; q++) fill(bEl(a + 3 + q * 3.4, g - 0.5 - r() * 3.5, 1.6 + r()), q % 3 ? C.gruen : C.rot, blass); }
    x.restore();
  }
  p.aus(118, 158);
} };
// Wanduhr: rot, ohne Ziffern; h Stunde mit Bruchteil
function bUhr(p, C, x, y, r, h){
  const { fill, line, dots } = p, z = (w, a, b, d) => line(`M${n1(x + a * Math.sin(w))} ${n1(y - a * Math.cos(w))}L${n1(x + b * Math.sin(w))} ${n1(y - b * Math.cos(w))}`, C.tief, d);
  dots(bEl(x + r * 0.13, y + r * 0.17, r), C.tief, () => 0.6, 2.6, 0, [x - r, y - r, x + 1.3 * r, y + 1.3 * r]);
  fill(bEl(x, y, r), C.rot); line(bEl(x, y, r), C.tief, 0.9); fill(bEl(x, y, r * 0.82), C.creme); line(bEl(x, y, r * 0.82), C.tief, 0.8);
  for (let k = 0; k < 12; k++) z(k * Math.PI / 6, r * (k % 3 ? 0.68 : 0.6), r * 0.74, k % 3 ? 0.9 : 1.7);
  z(h * Math.PI / 6, -r * 0.1, r * 0.4, 2.3); z((h % 1) * 2 * Math.PI, -r * 0.12, r * 0.6, 1.4); fill(bEl(x, y, r * 0.075), C.rot);
}
// Schulkind im Profil, 27 hoch, Füße bei 0 0: Glieder als Striche, Ranzen in Farbe. g: [Knie, Fuß, Knie, Fuß], [Ellbogen, Hand, Ellbogen, Hand]
function bKind(p, C, x, y, s, ranzen, bein, arm, zopf){
  const { fill, line } = p, glied = (a, [k, f], w) => line(`M${a}L${k}L${f}`, C.tief, w);
  bAn(p, x, y, 0, s, () => {
    glied('-.4 -18', arm.slice(2), 2.1); glied('-.6 -10.5', bein.slice(2), 2.9);
    fill('M-2.6 -19.4C-6 -20 -7.9 -18.6 -8 -16V-11.4C-8 -10 -7.2 -9.4 -6 -9.4H-2z', ranzen); line('M-8 -14H-3', C.tief, 0.7);
    fill('M-2.9 -19.2C-1.2 -20.4 2 -20.2 2.9 -18.6C3.8 -16 3.6 -12.6 3 -9.4C1.4 -8.6 -1.8 -8.6 -3 -9.4C-3.6 -12.6 -3.7 -16.4 -2.9 -19.2z', C.tief);
    glied('.6 -10.5', bein, 2.9); bein.filter((_, i) => i % 2).forEach(f => { const [a, b] = f.split(' ').map(Number); fill(`M${a - 1.3} ${b - 1.2}H${a + 1}C${a + 2.8} ${b - 0.8} ${a + 3.6} ${b + 0.2} ${a + 3.4} ${b + 0.9}H${a - 1.5}z`, C.tief); });
    // Kopf: Stirn, Nase, Kinn; Haar hinten voller
    fill('M-.8 -19.5L-.6 -21C-3.4 -21.8 -4.3 -24.6 -3.6 -27C-2.8 -29.6 .2 -30.6 2.6 -29.4C4.3 -28.5 4.9 -26.9 4.8 -25.6L5.9 -23.9C6 -23.4 5.3 -23.3 5 -23.2C5.1 -21.9 4.6 -20.8 2.8 -21L2.2 -19.4z', C.tief);
    if (zopf) line('M-3.2 -26.5C-6.6 -27.5 -7.6 -24.6 -9.2 -23.4', C.tief, 2.2);
    glied('.6 -18', arm, 2.1);
  });
}
/* Zwischen dem späten Mittagessen und dem noch späteren Abendessen: Das Schokoladenbrot liegt als Brücke zwischen zwei Tischen, links halb drei,
   rechts halb zehn, und die Kinder laufen hinüber. Das Brot kommt aus einer 3D-Szene (tools/bildwerk), alles andere ist gezeichnet. */
BILDER.merendar = { grund(p, C){
  const { fill, line, dots, vier } = p, V = BILD_VORLAGE.merendar, F = V.f, licht = bNetz(V.t.licht);
  // Die Wand geht von Nachmittag nach Nacht
  dots(null, C.gelb, (a, b) => (0.86 - 0.5 * bildS((a - 70) / 160)) * bildS((a + 10) / 46) * (1 - bildS((b - 100) / 46)), 4);
  dots(null, C.glut, (a, b) => 0.8 * bildG(a, 220, 44) * (1 - bildS((b - 100) / 46)), 4);
  dots(null, C.nacht, (a, b) => 1.0 * bildS((a - 198) / 70) * (1 - 0.95 * bildS((b - 116) / 34)), 4);
  [[262, 14], [312, 66], [254, 60], [310, 12], [247, 38]].forEach(([a, b], i) => fill(bEl(a, b, i % 2 ? 0.7 : 1), C.creme));
  bUhr(p, C, 36, 36, 21, 14.5); bUhr(p, C, 284, 36, 21, 21.5);
  // Tische mit kariertem Tuch, unten in Zipfeln
  const tuch = (x0, x1, c) => { const d = `M${x0} 109H${x1}V112L${x1 + (x0 < 100 ? 3 : 0)} 162H${x0 - (x0 > 100 ? 3 : 0)}L${x0} 112z`; fill(d, C.creme); dots(d, c, (a, b) => { const u = Math.floor((a - x0 + 400) / 8) & 1, v = Math.floor((b - 109) / 8) & 1; return b < 111 ? 0 : u && v ? 0.95 : u || v ? 0.42 : 0; }, 2.6, 0, [x0 - 6, 106, x1 + 6, 162]); line(`M${x0 - (x0 > 100 ? 1 : 0)} 109H${x1 + (x0 < 100 ? 1 : 0)}`, C.tief, 1.6); };
  tuch(-4, 84, C.rot); tuch(236, 324, C.blau);
  // Links ist das Mittagessen vorbei: Gräte auf dem Teller, leeres Glas
  const teller = x => { fill(`M${x - 23} 103.4H${x + 23}C${x + 18} 107.6 ${x + 10} 108.6 ${x} 108.6S${x - 18} 107.6 ${x - 23} 103.4z`, C.creme); line(`M${x - 23} 103.4H${x + 23}C${x + 18} 107.6 ${x + 10} 108.6 ${x} 108.6S${x - 18} 107.6 ${x - 23} 103.4z`, C.tief, 0.9); };
  teller(28); line('M13 97.6C22 96.4 32 96.4 42 97.8', C.tief, 1.5); for (let k = 0; k < 6; k++) { const a = 18.5 + k * 3.7, h = 5 - Math.abs(k - 2) * 0.7; line(`M${n1(a)} 97L${n1(a + 1.8)} ${n1(97 - h)}M${n1(a)} 97L${n1(a + 1.8)} ${n1(97 + h * 0.85)}`, C.tief, 1); }
  fill('M14.6 92.6C10 93 6.4 95.4 5 98.2C7.4 101 11 102.2 15 101.6C16.6 98.6 16.4 95.4 14.6 92.6z', C.tief); fill(bEl(10.4, 97, 1.1), C.creme); fill('M41 97.8L48.6 92.8C47.4 96 47.6 99.6 49 102.8z', C.tief);
  // Rechts wartet das Abendessen: leerer Teller, Kerze
  teller(278);
  fill('M303 108.4V91.5H308.6V108.4z', C.creme); dots('M303 108.4V91.5H308.6V108.4z', C.grau, a => 0.75 * bildS((a - 304.5) / 4), 2, 0, [302, 90, 310, 110]); line('M303 108.4V91.5H308.6V108.4', C.tief, 0.8); line('M305.8 91.5V89', C.tief, 0.8);
  dots(null, C.gelb, (a, b) => { const d = Math.hypot(a - 305.8, b - 84); return d < 4 ? 0 : 0.6 * Math.exp(-(d - 4) / 7); }, 3, 0, [272, 56, 322, 112]); fill('M305.8 78.4C308.9 82.6 309.2 85.4 307.6 87.6C306.6 88.8 305 88.8 304 87.6C302.4 85.4 302.9 82.6 305.8 78.4z', C.gelb); fill('M305.8 83C307.2 85.2 307.1 86.6 306.4 87.6H305.1C304.4 86.6 304.4 85.2 305.8 83z', C.creme);
  fill('M260 90.4L261.4 102.8', C.tief);
  // Brot: Kruste, Einschnitte, Krume, Schokolade
  const L = (a, b) => licht(a, b), bb = [58, 60, 262, 114];
  vier(F.alles, C.tief, 1); vier(F.alles, C.kruste); p.in4(F.alles, () => { dots(null, C.braun, (a, b) => 0.92 * bildS((0.86 - L(a, b)) / 0.62), 2.6, 0, bb); dots(null, C.gelb, (a, b) => 0.75 * bildS((L(a, b) - 0.8) / 0.16) * (1 - bildS((b - 84) / 8)), 2.6, 0, bb); });
  vier(F.schnitt, C.creme); p.in4(F.schnitt, () => dots(null, C.kruste, (a, b) => 0.15 + 0.8 * bildS((0.84 - L(a, b)) / 0.4), 2.2, 0, bb)); vier(F.schnitt, C.braun, 0.5);
  vier(F.krume, C.creme); p.in4(F.krume, () => dots(null, C.kruste, () => 0.3, 2.2, 0, bb)); vier(F.schoko, C.kaffee); vier(F.stueck, C.braun); vier(F.stueck, C.glut, 0.35);
  // Drei auf dem Heimweg
  bKind(p, C, 108, 66.4, 1.2, C.rot, ['5 -7', '3.6 -.8', '-3.4 -6', '-8.4 -4.6'], ['4.6 -14.6', '7.6 -17.6', '-4 -14', '-1 -11.6'], true);
  bKind(p, C, 154, 64, 1.12, C.gruen, ['4.4 -7', '9.4 -4.4', '-1.6 -5.6', '-3 -.8'], ['-3.6 -14', '-6.6 -15.6', '4.4 -15', '7 -12.4']);
  fill(bEl(177, 59, 4.1), C.creme); line(bEl(177, 59, 4.1), C.tief, 0.9); fill('M177 57.2L178.9 58.6L178.2 60.8H175.8L175.1 58.6z', C.tief);
  bKind(p, C, 203, 65, 1.24, C.himmel, ['2.6 -5.6', '3.4 -.8', '-1.8 -5.4', '-5.4 -1.2'], ['3.6 -14.4', '6.6 -19.4', '2.4 -14', '5.6 -18.6'], true); bAn(p, 213.6, 39.6, -0.35, 1.25, () => { fill('M-3.6 -1.7H4.2C5.2 -1.7 5.2 1.7 4.2 1.7H-3.6C-4.8 1.7 -4.8 -1.7 -3.6 -1.7z', C.kruste); line('M-4 0H4.6', C.kaffee, 0.9); });
  p.aus(136, 160);
} };
/* Sitzen bleiben und reden: Lokal nach Feierabend, die Stühle stehen schon auf den Tischen, nur unter der letzten Lampe sitzen noch vier, der
   Kellner wartet auf den Besen gestützt. Leute aus erzeugten Bildern, Raum, Stühle und Schatten aus einer 3D-Szene (tools/bildwerk). */
BILDER.sobremesa = { grund(p, C){
  const { fill, line, dots, vier } = p, V = BILD_VORLAGE.sobremesa, F = V.f, L = bNetz(V.t.licht), lx = 118, hell = (u, o, m = 0.9) => (a, b) => m * bildS((L(a, b) - u) / (o - u)), wo = [0, 0, 320, 88], un = [0, 110, 320, 162];
  // Wand: Nachtblau, um die Lampe warm
  fill('M0 0H320V162H0z', C.nacht);
  const schein = (y, w, h) => (a, b) => Math.exp(-(((a - lx) / w) ** 2 + ((b - y) / h) ** 2));
  dots(null, C.lila, (a, b) => 0.3 + 0.42 * bildS(L(a, b) / 0.26), 3.2, 0, wo); { const f = schein(60, 88, 44), q = schein(42, 44, 27); dots(null, C.glut, (a, b) => 1.02 * f(a, b) - 0.06, 3.2, 0, wo); dots(null, C.gelb, (a, b) => 0.98 * q(a, b) - 0.05, 3.2, 0, wo); }
  // Fenster: Nacht, Mond, Rahmen
  fill('M239.6 7.2H285.4V57.4H239.6z', C.tief); dots(null, C.himmel, (a, b) => 0.34 * bildS((b - 8) / 60), 2.4, 0, [240, 8, 285, 57]); fill('M276.5 12.5a6.2 6.2 0 1 0 5.2 9.6a5.2 5.2 0 0 1 -5.2 -9.6z', C.creme); [[246, 14], [254, 24], [247, 36], [268, 40], [279, 48]].forEach(([a, b]) => fill(bEl(a, b, 0.55), C.creme));
  line('M237.8 5.8H287.2V58.8H237.8zM262.5 6V58.6M238 28H287', C.tief, 3.4); line('M237.8 5.8H287.2V58.8H237.8zM262.5 6V58.6M238 28H287', C.lila, 1.5);
  // Fliesensockel: Raute in jeder Fliese, Licht und Schatten der Stühle darüber
  fill('M0 86H320V114H0z', C.blau); for (let y = 0; y < 3; y++) for (let x = 0; x < 36; x++) { const a = x * 9, b = 86.4 + y * 9; fill(`M${n1(a + 4.5)} ${n1(b + 1.4)}L${n1(a + 7.6)} ${n1(b + 4.5)}L${n1(a + 4.5)} ${n1(b + 7.6)}L${n1(a + 1.4)} ${n1(b + 4.5)}z`, C.himmel); fill(bEl(a, b, 1.3), C.creme); }
  dots(null, C.tief, (a, b) => 0.16 + 0.42 * (1 - bildS((L(a, b) - 0.08) / 0.3)), 2.4, 0, [0, 86, 320, 114]); dots(null, C.gelb, (a, b) => 0.5 * schein(90, 74, 30)(a, b) * bildS((L(a, b) - 0.12) / 0.2), 2.4, 0, [0, 86, 320, 114]); fill('M0 83.4H320V86.2H0z', C.tief); fill('M0 113H320V162H0z', C.tief);
  // Boden: das Licht der Lampe und die Schatten der vier
  dots(null, C.lila, hell(0.06, 0.3, 0.7), 2.8, 0, un); dots(null, C.braun, hell(0.16, 0.45, 0.95), 2.8, 0, un); dots(null, C.glut, hell(0.42, 0.85, 0.85), 2.8, 0, un);
  // Tische mit Stühlen obendrauf
  for (const q of [F.tisch, F.stuhl]) { vier(q, C.tief, 1); vier(q, C.tief); p.in4(q, () => dots(null, q === F.tisch ? C.braun : C.kruste, hell(0.3, 0.95, 0.8), 1.7, 0, [0, 62, 320, 140])); }
  // Lampe
  line('M118 0V6', C.tief, 1); vier(F.lampe, C.tief); vier(F.schein, C.creme); dots(null, C.gelb, (a, b) => 0.95 * Math.exp(-((Math.hypot((a - lx) / 1.5, b - 22) - 9) / 9)) * bildS((b - 22.5) / 3), 2.4, 0, [70, 20, 166, 60]);
  // Der Kellner, im Halbdunkel
  const K = bNetz(V.t.kellner, 228, 34, 44, 100, 1), N = bNetz(V.t.fein, 42, 58, 150, 92, 1);
  const druck = (l, f, c, u, o, m, g, d = 'tief') => { vier(f, C.tief, 0.8); vier(f, C[c]); p.in4(f, () => dots(null, C[d], (a, b) => m * (1 - bildS((l(a, b) - u) / (o - u))), g, 0, bKasten(f))); };
  for (const q of [F.k_hose, F.k_schuerze]) vier(q, C.lila, 1.5);
  druck(K, F.k_hose, 'nacht', 0.2, 1, 0.95, 1.7); druck(K, F.k_stiel, 'kruste', 0.2, 0.9, 0.7, 1.3); druck(K, F.k_besen, 'gelb', 0.2, 0.9, 0.85, 1.4);
  druck(K, F.k_hemd, 'creme', 0.25, 0.95, 0.9, 1.6, 'lila'); druck(K, F.k_schuerze, 'nacht', 0.1, 0.9, 0.9, 1.7); vier(F.k_naht, C.tief);
  druck(K, F.k_haut, 'haut', 0.2, 0.8, 0.85, 1.2); druck(K, F.k_haar, 'grau', 0.1, 0.8, 0.7, 1.2); vier(F.k_zug, C.tief);
  // Die vier am Tisch
  vier(F.t_hose, C.tief); druck(N, F.t_stuhl, 'braun', 0.2, 0.9, 0.9, 2.2);
  druck(N, F.t_blau, 'nacht', 0.1, 0.8, 0.85, 1.6); p.in4(F.t_blau, () => dots(null, C.himmel, (a, b) => 0.75 * bildS((N(a, b) - 0.5) / 0.45), 1.6, 0, bKasten(F.t_blau)));
  druck(N, F.t_orange, 'glut', 0.15, 0.85, 0.85, 1.6); druck(N, F.t_oliv, 'gruen', 0.15, 0.85, 0.85, 1.6); druck(N, F.t_bord, 'rot', 0.15, 0.85, 0.9, 1.6); vier(F.t_naht, C.tief);
  druck(N, F.t_haut, 'haut', 0.12, 0.7, 0.8, 1.2); druck(N, F.t_grau, 'grau', 0.1, 0.75, 0.75, 1.2); druck(N, F.t_braun, 'braun', 0.1, 0.75, 0.85, 1.2); vier(F.t_zug, C.tief);
  druck(N, F.t_tuch, 'gelb', 0.05, 0.6, 0.75, 2, 'braun'); p.in4(F.t_tuch, () => dots(null, C.creme, (a, b) => 0.95 * bildS((N(a, b) - 0.72) / 0.22), 2, 0, bKasten(F.t_tuch))); druck(N, F.t_tasse, 'creme', 0.1, 0.8, 0.8, 1.2, 'lila');
  p.aus(143, 160);
},
vorn(p, C, t){
  const w = t * 1.9, a = 118 + 23 * Math.cos(w) + 5 * Math.sin(w * 2.3), b = 28 + 5.5 * Math.sin(w * 1.7) + 2 * Math.cos(w * 3.1), f = 0.35 + 0.65 * Math.abs(Math.sin(t * 13)); bAn(p, a, b, 0.5 * Math.sin(w), 1.5, () => p.fill(`M0 -.9Q${n1(-3.4 * f)} -3.6 ${n1(-3.2 * f)} -.2Q${n1(-2 * f)} 1.6 0 .8Q${n1(2 * f)} 1.6 ${n1(3.2 * f)} -.2Q${n1(3.4 * f)} -3.6 0 -.9z`, C.tief));
} };
/* Wer friert, wenn andere baden gehen: Strandstühle von hinten, zwei Leute unterm Schirm, eine mit Mütze, Schal und dampfendem Becher.
   Die drei aus erzeugten Bildern, Schirm, Kap und Licht im Sand aus einer 3D-Szene (tools/bildwerk). Die beiden sind ruhig und dunkel, Rot gehört nur ihr. */
BILDER.friolero = { hz:88, sx:172, sy:56, grund(p, C){
  const { fill, dots, vier } = p, { hz, sx, sy } = BILDER.friolero, V = BILD_VORLAGE.friolero, F = V.f, L = bNetz(V.t.licht), sr = 19, ufer = 127;
  const glanz = (x, y) => Math.exp(-(((x - sx) / 120) ** 2 + ((y - sy) / 62) ** 2));
  // Himmel: Blau, Lila, Glut, um die Sonne Gelb
  fill('M0 0H320V160H0z', C.nacht);
  dots(null, C.himmel, (a, b) => b > hz ? 0 : 0.8 * bildS((b + 26) / 60) * (1 - bildS((b - 36) / 34)), 3.6);
  dots(null, C.lila, (a, b) => b > hz + 2 ? 0 : 0.96 * bildG(b, 47, 17), 3.6);
  dots(null, C.glut, (a, b) => b > hz + 2 ? 0 : Math.min(1, 0.9 * bildS((b - 34) / 46) + 0.75 * glanz(a, b)), 3.6);
  dots(null, C.gelb, (a, b) => { const d = Math.hypot(a - sx, b - sy); return b > hz + 2 || d < sr - 1 ? 0 : 1.1 * Math.exp(-(d - sr) / 26); }, 3.6);
  fill(bEl(sx, sy, sr), C.creme);
  // Meer: Blau, zum Lichtweg hin Glut
  fill(`M0 ${hz}H320V${ufer}H0z`, C.nacht);
  dots(null, C.lila, (a, b) => b < hz + 1 || b > ufer ? 0 : 0.62 * (1 - bildS((b - hz) / 34)), 3, 0, [0, hz, 320, ufer]);
  dots(null, C.glut, (a, b) => b < hz + 1 || b > ufer ? 0 : 0.95 * Math.exp(-Math.pow((a - sx) / (26 + (b - hz) * 1.1), 2)), 3, 0, [0, hz, 320, ufer]);
  vier(F.kap, C.nacht); vier(F.kap, C.tief, 0.4); p.in4(F.kap, () => dots(null, C.lila, (a, b) => 0.55 * bildS((290 - a) / 80), 2.6, 0, [200, 60, 320, 92]));
  // Sand: dunkel, Licht in Punkten
  fill(`M0 ${ufer}H320V162H0z`, C.tief);
  dots(null, C.lila, (a, b) => 0.7 * bildS((L(a, b) - 0.1) / 0.45), 2.8, 0, [0, ufer - 2, 320, 162]);
  dots(null, C.haut, (a, b) => 0.9 * bildS((L(a, b) - 0.3) / 0.42) * (0.66 + 0.34 * Math.exp(-Math.pow((a - sx) / 90, 2))), 2.8, 0, [0, ufer - 2, 320, 162]);
  p.aus(143, 160);
  // Saum am Wasser
  let z = `M0 ${ufer - 0.4}`, u = ''; for (let a = 0; a <= 320; a += 8) { const q = 1.1 * Math.sin(a * 0.05) + 0.7 * Math.sin(a * 0.13 + 1); z += `L${a} ${n1(ufer - 1.2 + q)}`; u = `L${a} ${n1(ufer + 0.3 + q + 0.7 * Math.sin(a * 0.09))}` + u; } fill(z + u + 'z', C.creme);
},
vorn(p, C, t){
  const { fill } = p, { hz, sx } = BILDER.friolero, r = bildRnd(29);
  for (let y = hz + 1.2, i = 0; y < 126; i++) {
    const f = (y - hz) / 46, w = 9 + f * 24, n = 2 + Math.floor(r() * (1.8 + f * 2.4)), h = 0.45 + f * 0.7;
    for (let q = 0; q < n; q++) { const c = sx + (r() + r() - 1) * w, l = (2.4 + r() * 7) * (0.6 + f), s = 0.5 + 0.5 * Math.sin(t * 1.9 + i * 1.3 + q * 2.1); fill(`M${n1(c - l)} ${n1(y)}Q${n1(c)} ${n1(y - h)} ${n1(c + l)} ${n1(y)}Q${n1(c)} ${n1(y + h)} ${n1(c - l)} ${n1(y)}z`, C.creme, t ? 0.3 + 0.7 * s : 1); }
    y += 1.4 + f * 1.9;
  }
  // Dampf über dem Becher
  for (const [x0, y0, h, w] of [[225, 61.6, 17, 0], [229.2, 61.2, 21, 0.8]]) { let l = '', q = ''; for (let i = 0; i <= 10; i++) { const u = i / 10, a = x0 + u * 2 + Math.sin(u * 5.4 - t * 1.7 + w) * 1.9 * bildS(u * 2.5), b = y0 - u * h, e = 1.2 * Math.sin(Math.PI * Math.min(1, u * 0.86 + 0.14)) + 0.1; l += `${i ? 'L' : 'M'}${n1(a - e)} ${n1(b)}`; q = `L${n1(a + e)} ${n1(b)}` + q; } fill(l + q + 'z', C.creme); }
},
davor(p, C){
  const { fill, dots, vier } = p, V = BILD_VORLAGE.friolero, F = V.f, L = bNetz(V.t.licht), N = bNetz(V.t.fein, 206, 42, 82, 90, 1), M = bNetz(V.t.paar, 8, 46, 140, 84, 1), k = (f, u, o, m = 0.86) => (a, b) => m * bildS((f(a, b) - u) / (o - u)), sb = [0, 0, 170, 32];
  // Fläche in Farbe c, Schatten in Punkten aus d; w: Ausschnitt
  const druck = (l, f, c, u, o, m, g, w, d = 'tief') => { vier(f, C.tief, 0.7); vier(f, C[c]); p.in4(f, () => dots(null, C[d], (a, b) => m * (1 - bildS((l(a, b) - u) / (o - u))), g, 0, w)); };
  // Stoff der Stühle: dunkel, wo der Rücken anliegt, an den Rändern scheint die Sonne durch
  const stoff = (l, f, streif, w) => { vier(f, C.tief); p.in4(f, () => dots(null, C.himmel, k(l, 0, 0.8), 2.2, 0, w)); p.in4(streif, () => { fill('M0 80H320V140H0z', C.tief); dots(null, C.creme, k(l, 0, 0.8), 2.2, 0, w); }); };
  for (const q of [F.schirm, F.stange]) { vier(q, C.tief); vier(q, C.tief, 0.35); }
  p.in4(F.schirm, () => dots(null, C.himmel, k(L, 0.12, 0.8), 3, 0, sb)); p.in4(F.bahn, () => { fill('M0 0H170V32H0z', C.tief); dots(null, C.creme, k(L, 0.12, 0.8), 3, 0, sb); }); vier(F.stange, C.tief);
  // Die beiden anderen, ruhig: Blau, Haut und Stroh, tief im Schatten
  druck(M, F.b_haut, 'haut', 0.25, 0.95, 0.92, 1.9, [8, 58, 150, 114]); druck(M, F.b_hemd, 'nacht', 0.2, 0.9, 0.9, 1.9, [8, 74, 76, 134]); p.in4(F.b_hemd, () => dots(null, C.himmel, k(M, 0.55, 1, 0.6), 1.9, 0, [8, 74, 76, 134])); vier(F.b_naht, C.tief);
  druck(M, F.b_kleid, 'himmel', 0.2, 0.9, 0.85, 1.7, [84, 78, 136, 134]); vier(F.b_haar, C.tief); p.in4(F.b_haar, () => dots(null, C.braun, k(M, 0.2, 0.75), 1.6, 0, [28, 46, 128, 86]));
  stoff(M, F.b_stoff, F.b_streif, [14, 92, 140, 126]); vier(F.b_rohr, C.tief);
  druck(M, F.b_stroh, 'gelb', 0.2, 0.85, 0.85, 1.8, [90, 46, 136, 78]); vier(F.b_band, C.tief);
  p.in4(F.b_glas, () => dots(null, C.creme, () => 0.62, 1.5, 0, [134, 62, 148, 84])); vier(F.b_glas, C.tief, 0.5); vier(F.b_tee, C.braun); p.in4(F.b_tee, () => dots(null, C.gelb, (a, b) => 0.2 + 0.7 * bildS((80 - b) / 14), 1.5, 0, [134, 62, 148, 84])); vier(F.b_halm, C.tief, 0.5); vier(F.b_halm, C.creme); druck(M, F.b_hand, 'haut', 0.05, 0.6, 0.7, 1.3, [134, 66, 150, 88]); vier(F.b_finger, C.tief);
  // Sie: volle Farbe, Rot gehört nur ihr
  const fb = [206, 74, 290, 132];
  druck(N, F.a_jacke, 'rot', 0.1, 0.62, 0.8, 1.9, fb); p.in4(F.a_jacke, () => dots(null, C.glut, k(N, 0.62, 1, 0.75), 1.9, 0, fb)); vier(F.a_naht, C.tief);
  stoff(N, F.a_stoff, F.a_streif, [222, 92, 278, 126]); vier(F.a_rohr, C.tief);
  druck(N, F.a_muetze, 'rot', 0.12, 0.7, 0.8, 1.7, [238, 48, 264, 72]); druck(N, F.a_bommel, 'creme', 0.15, 0.8, 0.85, 1.6, [244, 42, 258, 54], 'lila');
  druck(N, F.a_schal, 'creme', 0.15, 0.7, 0.9, 1.7, [230, 66, 268, 118], 'lila'); druck(N, F.a_becher, 'creme', 0.1, 0.6, 0.8, 1.6, [219, 62, 234, 77], 'lila'); druck(N, F.a_hand, 'haut', 0.12, 0.62, 0.8, 1.3, [213, 63, 225, 78]); vier(F.a_finger, C.tief);
  p.aus(143, 160);
} };
// Für Vorleseprogramme
const BILD_DESC = { mangata:'Der Mond legt eine Straße aus Licht aufs Wasser, ein Steg führt darauf zu. Am Ufer Fichten, ein rotes Haus mit hellen Fenstern und ein Ruderboot.', kura:'Jemand sitzt mit einer Tasse in der Fensternische und schaut in die Dämmerung, ohne Licht.', gokotta:'Ein Kuckuck ruft auf einem Birkenast, hinter ihm geht die Sonne über dem Wald auf.', smultron:'Walderdbeeren, auf einen Grashalm gefädelt.',
  solkatt:'Eine Katze sitzt vor der Wand und schaut zu einem Lichtfleck hoch.', tretar:'Drei Tassen Kaffee von oben, beschriftet mit tår, påtår und tretår; die Zimtschnecke dazu wird weniger.', madrugar:'Ein Wetterhahn auf einem Glockengiebel vor der aufgehenden Sonne.', madrugada:'Eine leere Gasse tief in der Nacht, unter der Laterne sitzt eine Katze.', trasnochar:'Eine Hausfront mit geschlossenen Rollläden, nur in einem Fenster liest noch jemand.',
  merendar:'Ein belegtes Brot mit Schokolade liegt als Brücke zwischen zwei Tischen, drei Schulkinder laufen darüber. Links zeigt die Uhr halb drei, rechts halb zehn.', sobremesa:'Lokal spät am Abend, auf allen Tischen stehen schon die Stühle. Nur an einem Tisch unter der letzten Lampe sitzen noch vier Leute bei leeren Kaffeetassen und reden. Der Kellner wartet auf seinen Besen gestützt, vor dem Fenster steht der Mond.', friolero:'Abendsonne am Strand, drei Strandstühle von hinten. Links sitzt ein Mann im T-Shirt, daneben eine Frau mit Sonnenhut und einem Glas Eistee. Rechts sitzt jemand in Daunenjacke, Schal und Bommelmütze und hält einen dampfenden Becher.' };
