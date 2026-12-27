// Satzgrenzen in einer Aufnahme finden (für tools/vertonen.js, seit 26.12.50). Die Stimme liest den ganzen Text am Stück, damit
// Betonung und Bogen stimmen; die App braucht trotzdem den Anfang jedes Satzes (mitlaufen, „Satz noch einmal“, Antippen).
// Weg: alle Pausen suchen, dann die Auswahl, bei der jeder Satz ungefähr so lange dauert, wie sein Text erwarten lässt, und die
// längere Pause vor der kürzeren gewinnt (dynamische Programmierung). Kein Netz, keine Pakete.
const STEP = 0.01, MIN_PAUSE = 0.11, GAIN = 14;

// Gewicht eines Satzes in gesprochenen Zeichen: „1 300“ sind vier Zeichen, aber „ettusen trehundra“
function weight(s){
  const digits = (s.match(/\d/g) || []).length, letters = (s.match(/\p{L}/gu) || []).length, stops = (s.match(/[,;:–—]/g) || []).length;
  return Math.max(3, letters + digits * 5 + stops * 3);
}
// WAV (16 Bit, mono oder stereo) → { rate, x:Float32Array }
function readWav(buf){
  if (buf.toString('latin1', 0, 4) !== 'RIFF') throw new Error('keine WAV-Datei');
  let p = 12, fmt = null, data = null;
  while (p + 8 <= buf.length && !data) {
    const id = buf.toString('latin1', p, p + 4), n = buf.readUInt32LE(p + 4), from = p + 8;
    if (id === 'fmt ') fmt = { form:buf.readUInt16LE(from), ch:buf.readUInt16LE(from + 2), rate:buf.readUInt32LE(from + 4), bits:buf.readUInt16LE(from + 14) };
    // Im Datenstrom erzeugte Dateien tragen als Länge 0 oder 0xFFFFFFFF
    if (id === 'data') data = buf.subarray(from, n && from + n <= buf.length ? from + n : buf.length);
    p = from + n + (n & 1);
  }
  if (!fmt || !data || fmt.bits !== 16) throw new Error('WAV-Format nicht lesbar');
  const n = Math.floor(data.length / 2 / fmt.ch), x = new Float32Array(n);
  for (let i = 0; i < n; i++) x[i] = data.readInt16LE(i * 2 * fmt.ch) / 32768;
  return { rate:fmt.rate, x };
}
function writeWav({ rate, x }){
  const b = Buffer.alloc(44 + x.length * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + x.length * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(rate, 24); b.writeUInt32LE(rate * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(x.length * 2, 40);
  for (let i = 0; i < x.length; i++) b.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(x[i] * 32767))), 44 + i * 2);
  return b;
}
// Lautstärke je 10 ms in Dezibel und die Grenze zwischen Sprache und Stille
function levels({ rate, x }){
  const w = Math.round(rate * STEP), n = Math.floor(x.length / w), db = new Float32Array(n);
  for (let i = 0; i < n; i++) { let e = 0; for (let k = i * w; k < (i + 1) * w; k++) e += x[k] * x[k]; db[i] = 10 * Math.log10(e / w + 1e-10); }
  const s = Array.from(db).sort((a, b) => a - b), at = q => s[Math.min(s.length - 1, Math.floor(q * s.length))];
  return { db, step:w / rate, limit:Math.min(at(0.85) - 18, Math.max(at(0.85) - 34, at(0.04) + 7)) };
}
function pauses(wav){
  const { db, step, limit } = levels(wav), n = db.length;
  let a = 0, z = n - 1; while (a < n && db[a] < limit) a++; while (z > a && db[z] < limit) z--;
  const list = [];
  for (let i = a; i <= z;) {
    if (db[i] >= limit) { i++; continue; }
    let k = i; while (k <= z && db[k] < limit) k++;
    if ((k - i) * step >= MIN_PAUSE) list.push({ from:i * step, to:k * step });
    i = k;
  }
  return { from:a * step, to:(z + 1) * step, list };
}
// Anfang jedes Satzes und das Ende: { t:[…], z:größte Abweichung eines Satzes von der erwarteten Dauer, in Streuungen }, null ohne Lösung
function cut(wav, sentences){
  const P = pauses(wav), N = sentences.length, M = P.list.length;
  const last = Math.round(P.to * 100) / 100, first = Math.max(0, Math.round((P.from - 0.05) * 100) / 100);
  if (N === 1) return { t:[first, last], z:0 };
  if (M < N - 1) return null;
  const w = sentences.map(weight), sum = w.reduce((a, b) => a + b, 0);
  // Tempo in zwei Durchgängen: erst mit allen Pausen gerechnet, dann ohne die gefundenen Satzpausen
  let perChar = (P.to - P.from - (N - 1) * 0.5) / sum, best = null;
  for (let round = 0; round < 3; round++) {
    const dev = (j, d) => { const e = w[j] * perChar; return (d - e) / (0.17 * e + 0.3); };
    const start = m => (m < 0 ? P.from : P.list[m].to), end = m => (m >= M ? P.to : P.list[m].from);
    let row = Array.from({ length:M }, (_, m) => (m > M - N + 1 ? Infinity : dev(0, end(m) - P.from) ** 2 - gain(P.list[m]))); const from = [];
    for (let j = 1; j < N - 1; j++) {
      const nx = new Array(M).fill(Infinity), bk = new Array(M).fill(-1);
      for (let m = j; m <= M - N + j + 1; m++) for (let k = j - 1; k < m; k++) { const c = row[k] + dev(j, end(m) - start(k)) ** 2 - gain(P.list[m]); if (c < nx[m]) { nx[m] = c; bk[m] = k; } }
      from.push(bk); row = nx;
    }
    let m = -1, c = Infinity; for (let k = 0; k < M; k++) { const v = row[k] + dev(N - 1, P.to - start(k)) ** 2; if (v < c) { c = v; m = k; } }
    if (m < 0) return null;
    const pick = [m]; for (let j = from.length - 1; j >= 0; j--) pick.unshift(m = from[j][m]);
    const dur = w.map((_, j) => end(j < N - 1 ? pick[j] : M) - start(j ? pick[j - 1] : -1));
    best = { pick, z:Math.max(...dur.map((d, j) => Math.abs(dev(j, d)))) };
    perChar = dur.reduce((a, b) => a + b, 0) / sum;
  }
  // Kurz vor dem ersten Laut einsteigen, aber nie noch im Satz davor
  const t = [first, ...best.pick.map(m => { const g = P.list[m]; return Math.round(Math.max(g.from + (g.to - g.from) * 0.5, g.to - 0.09) * 100) / 100; }), last];
  return { t, z:Math.round(best.z * 100) / 100 };
}
// Eine lange Pause ist eher eine Satzgrenze als eine kurze, ab 0,7 s zählt mehr nicht mehr
const gain = g => GAIN * Math.min(0.7, g.to - g.from);
// Gleiche Lautstärke für alle Texte: Mittelwert der Sprache auf −20 dB, Spitzen höchstens −1,5 dB
function level(wav){
  const { db, limit } = levels(wav), w = Math.round(wav.rate * STEP); let e = 0, n = 0, peak = 0;
  for (let i = 0; i < db.length; i++) if (db[i] >= limit) { e += 10 ** (db[i] / 10); n++; }
  for (const v of wav.x) peak = Math.max(peak, Math.abs(v));
  const g = Math.min(10 ** (-20 / 20) / Math.sqrt(e / Math.max(1, n) || 1), 10 ** (-1.5 / 20) / (peak || 1));
  return { rate:wav.rate, x:wav.x.map(v => v * g), w };
}
// Ausschnitt für einen Text aus einer Aufnahme mit mehreren: Stille am Ende auf 0,2 s gekürzt. t: Satzanfänge der ganzen Aufnahme, n Sätze ab a
function part(wav, t, a, n){
  const from = Math.round(t[a] * wav.rate), x = wav.x.slice(from, Math.round(t[a + n] * wav.rate)), end = Math.min(x.length / wav.rate, pauses({ rate:wav.rate, x }).to + 0.2), r2 = v => Math.round(v * 100) / 100;
  return { wav:{ rate:wav.rate, x:x.slice(0, Math.round(end * wav.rate)) }, t:[...t.slice(a, a + n).map(v => r2(v - t[a])), r2(end)] };
}
module.exports = { part, readWav, writeWav, pauses, cut, level, weight };
