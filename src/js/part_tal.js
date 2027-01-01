/* ---------- Alltagssprache: Hördiktat mit verschliffen gesprochenen Sätzen (seit 26.12.53) ----------
   Eine zweite Quelle für das Hördiktat (part_dict.js): Sätze aus ALLTAG, gesprochen von einer Aufnahme, nie von der Stimme des Geräts, die
   jedes Wort ausspricht. Es gibt sie darum erst, wenn die Aufnahme da ist (talReady). Ein Satz tritt auf wie einer aus der Satzbank
   (itemById), hat aber keine Wiederholung und kein Thema. say: Wort → so gesprochen; wer das Gesprochene hinschreibt, hat richtig gehört.
   Zwei Fassungen (seit 26.12.55, wo es beide gibt, Spanisch): Ein Satz kommt erst deutlich (Kennung mit d am Ende), und wenn du ihn beim
   ersten Hören ganz verstanden hast, beim nächsten Mal wie unter Freunden. Passt das ohnehin schon besser zu deiner Hörstufe, kommt er gleich so (part_hoer.js). */
function talParse(raw, lang){
  const say = new Map(); let target = '', spoken = '', html = '';
  raw.split(/(\{[^}]*\})/).forEach(x => {
    const m = /^\{([^|~]*)([|~])([^}]*)\}$/.exec(x); if (!m) { target += x; spoken += x; html += esc(x); return; }
    target += m[1]; spoken += m[2] === '|' ? m[3] : m[1]; const a = dictNorm(m[1], lang), b = dictNorm(m[3], lang); if (a !== b) say.set(a, b);
    html += a === b ? esc(m[3]) : `<b>${esc(m[3])}</b>`;
  });
  return { target, spoken, say, html };
}
const talKey = (lang, p, clear) => `${lang}:tal${clear ? 'd' : ''}-${p + 1}`, talText = (lang, p, clear) => ALLTAG[lang][p].map(x => (clear ? talParse(x[0], lang).target : x[0])).join('\n');
const TAL_ITEMS = new Map();
// tal-sv-1-7: Sprache, Päckchen, Satz (ab 0), mit d dahinter deutlich gesprochen. Einmal gebaut, dann derselbe
function talItem(id){
  const m = /^tal-(sv|es)-(\d+)-(\d+)(d?)$/.exec(id || ''), x = m && (ALLTAG[m[1]][m[2]] || [])[m[3]]; if (!x) return undefined;
  if (!TAL_ITEMS.has(id)) { const P = talParse(x[0], m[1]); TAL_ITEMS.set(id, { id, lang:m[1], target:P.target, de:x[1], kind:'cloze', trap:'', say:P.say, tal:{ p:Number(m[2]), k:Number(m[3]), d:!!m[4], html:P.say.size ? P.html : '' } }); }
  return TAL_ITEMS.get(id);
}
const talEntry = (lang, p, clear) => { const e = tonEntry(talKey(lang, p, clear), talText(lang, p, clear)); return e && e.t.length === ALLTAG[lang][p].length + 1 ? e : null; };
/* Nicht jeder Satz einer Aufnahme taugt (seit 26.12.79): Mal klingt ein Wort wie ein anderes. Dann kommt er nur in der anderen Fassung. Je Datei,
   denn eine neue Aufnahme hat andere Fehler. Gefunden mit tools/gegenhoeren.py, am Klang nachgemessen. Aufnahme vom 1.1.2027: echao wie echo (nach dem ch nur ein o,
   also „Ich tue …“ statt „Ich habe … getan“) und ha llamao wie llamó; die vom 27.12. hatte drei andere, die deutliche ist jetzt ohne Fund. */
const TAL_AUS = { 'es-tal-2.531abbdd.ogg':[6, 15] };
const talHas = (lang, p, k, clear) => { const e = talEntry(lang, p, clear); return !!e && !(TAL_AUS[e.f] || []).includes(k); };
const talPacks = lang => ALLTAG[lang].map((_, p) => p).filter(p => talEntry(lang, p));
const talReady = lang => tonCan() && talPacks(lang).length > 0;
// Deutlich beim ersten Hören ganz verstanden: DB.ear[Sprache].t, je Satz eine Zahl
const talNum = x => x.p * 100 + x.k;
function talGot(item, al){ const L = earLog(item.lang), t = L.t = L.t || [], n = talNum(item.tal); if (item.tal.d && al.heard === dictWords(item.target).length && !t.includes(n)) t.push(n); }
// Tempo: das gemessene des ganzen Päckchens. Deutlich schon verstanden: verschliffen eine halbe Stufe leichter
function talDiff(item){
  const x = item.tal, e = talEntry(item.lang, x.p, x.d), known = !x.d && (earOf(item.lang).t || []).includes(talNum(x));
  const d = sayDiff(dictWords(item.target).length, e ? tonTempo(item.lang, talText(item.lang, x.p, true), e) : 1, x.d ? 'klar' : item.lang === 'es' ? 'frei' : 'locker'); if (known) d.s -= 0.5; return d;
}
// Derselbe Satz in der anderen Fassung, wenn es sie gibt
const talOther = item => { const x = item.tal, id = `tal-${item.lang}-${x.p}-${x.k}${x.d ? '' : 'd'}`; return talHas(item.lang, x.p, x.k, !x.d) ? talItem(id) : null; };
// n Sätze, zuletzt gehörte nicht, von kurz nach lang
function talPick(lang, n){
  const mem = DB.used.recentPick = DB.used.recentPick || {}, slot = 'tal_' + lang, recent = mem[slot] || [];
  const all = talPacks(lang).flatMap(p => ALLTAG[lang][p].map((_, k) => (talHas(lang, p, k) || talHas(lang, p, k, true) ? `tal-${lang}-${p}-${k}` : '')).filter(Boolean)), fresh = shuffle(all.filter(id => !recent.includes(id)));
  const out = fresh.concat(recent.filter(id => all.includes(id))).slice(0, n);
  mem[slot] = [...recent.filter(id => !out.includes(id)), ...out].slice(-Math.max(0, all.length - n));
  const got = new Set(earLog(lang).t || []), pick = out.map(id => { const x = talItem(id).tal; if (!talHas(lang, x.p, x.k)) return id + 'd'; const d = !got.has(talNum(x)) && talHas(lang, x.p, x.k, true) && talItem(id + 'd'); return d && hearFit(lang, talDiff(d)) < hearFit(lang, talDiff(talItem(id))) ? id + 'd' : id; });
  pick.forEach(id => talLoad(lang, talItem(id).tal.p, talItem(id).tal.d).catch(() => {}));
  return pick.map(id => [id, talItem(id).target.length + Math.random() * 12]).sort((a, b) => a[1] - b[1]).map(x => talItem(x[0]));
}
/* ----- Ton: eine Datei je Päckchen, daraus der Satz von t[k] bis t[k+1] ----- */
const TALP = { tok:0, files:{}, timer:null, pcm:new Map(), cuts:new Map() };
const clipLoad = e => TALP.files[e.f] = TALP.files[e.f] || tonBlob(e).then(b => { const el = new Audio(); el.preload = 'auto'; el.src = URL.createObjectURL(b); return { el, t:e.t }; }).catch(err => { delete TALP.files[e.f]; throw err; });
/* Jeder Ausschnitt ist ein eigener kleiner Ton (seit 26.12.71). Vorher lief die ganze Datei und wurde an der Grenze angehalten. Die Grenze
   liegt richtig, in der Pause, aber der nächste Satz fängt schon 0,09 s danach an, und ein Handy hält oft später an: Dann klang sein
   erstes Wort noch mit. Geht das Zerlegen nicht, läuft es wie früher, nur mit mehr Abstand: Vor jeder Grenze liegen mindestens 0,31 s
   Pause (gemessen an 76 Sätzen). */
const CLIP_SR = 24000, CLIP_EARLY = 0.28;
const keepFew = (map, k, make, n) => { if (!map.has(k)) { map.set(k, make().catch(err => { map.delete(k); throw err; })); while (map.size > n) { const old = map.keys().next().value; map.get(old).then(x => { if (x.el) URL.revokeObjectURL(x.el.src); }).catch(() => {}); map.delete(old); } } return map.get(k); };
const clipPcm = e => keepFew(TALP.pcm, e.f, () => tonBlob(e).then(b => b.arrayBuffer()).then(ab => shDecode(ab, CLIP_SR)).then(buf => buf.getChannelData(0)), 2);
function wavBlob(x, sr){
  const v = new DataView(new ArrayBuffer(44 + x.length * 2)), txt = (o, t) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  txt(0, 'RIFF'); v.setUint32(4, 36 + x.length * 2, true); txt(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); txt(36, 'data'); v.setUint32(40, x.length * 2, true);
  for (let i = 0; i < x.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 32767, true);
  return new Blob([v], { type:'audio/wav' });
}
/* Wo in einem Ausschnitt gesprochen wird, in Hundertsteln: [Anfang, Ende]. Die schwedische Stimme atmet vor den meisten Sätzen hörbar ein, 0,1
   bis 0,7 s lang (gemessen an 40 Sätzen, seit 26.12.73 weggeschnitten). Laut kann der Atem sein wie ein s, aber er ist Rauschen, die Stimme
   schwingt: Gesucht wird die erste Stelle, die sich nach 2,5 bis 13 ms wiederholt oder laut ist und wenig Nulldurchgänge hat (knarrend). Beginnt der Satz (text) stimmhaft (V, J, D, N, Vokal), fängt er
   dort an. Bei H, S, K, T, P, F gehört ein Geräusch davor zum Wort; Atem ist es, wenn es länger als 0,22 s dauert oder eine Stille folgt. */
function speechEdge(x, sr, text = ''){
  const h = Math.round(sr / 100), n = Math.floor(x.length / h), p = [...Array(n).keys()].map(i => { let q = 0; for (let k = i * h; k < (i + 1) * h; k++) q += x[k] * x[k]; return 10 * Math.log10(q / h + 1e-9); });
  const laut = p.slice().sort((a, b) => a - b)[Math.floor(n * 0.9)], w = Math.round(sr / 40), l1 = Math.round(sr / 400), l2 = Math.round(sr / 75);
  const summt = i => {
    const o = i * h; if (p[i] <= laut - 38 || o + w + l2 > x.length) return false;
    if (p[i] > laut - 20) { let z = 0; for (let k = 1; k < 2 * h; k++) if (x[o + k] * x[o + k - 1] < 0) z++; if (z < 40) return true; }
    let e0 = 1e-9; for (let k = 0; k < w; k++) e0 += x[o + k] * x[o + k];
    for (let l = l1; l <= l2; l += 2) { let c = 0, e1 = 1e-9; for (let k = 0; k < w; k++) { c += x[o + k] * x[o + k + l]; e1 += x[o + k + l] * x[o + k + l]; } if (c > 0.6 * Math.sqrt(e0 * e1)) return true; }
    return false;
  };
  let s = 0; while (s < n && !([0, 1, 2, 3].every(k => p[s + k] > laut - 8) || (summt(s) && summt(s + 1)))) s++;
  if (s >= n) return [0, n];
  let e = n - 1; while (e > s && p[e] < laut - 30) e--;
  const back = (i, on) => { while (i > 0 && (p[i - 1] > laut - 38) === on) i--; return i; };
  let a = s;
  // Estaba, Es, Espere: Das kurze e vor s klingt kaum, es gehört wie ein Geräusch zum Wort (seit 27.1.8, sonst hieße es „stá“)
  if (/^[^\p{L}]*(?!es(?![aeiouáéíóú]))[aeiouyåäöáéíóúvjdbgmnlr]/iu.test(text)) { while (a > 0 && s - a < 10 && p[a - 1] > laut - 20) a--; return [Math.max(0, a - 2), Math.min(n, e + 21)]; }
  a = back(s, true);
  for (;;) { const gap = back(a, false), v = back(gap, true); if (v === gap || a - gap >= 11 || gap - v >= 22) break; a = v; }
  // Atem geht ohne Stille in das Wort über: an der leisesten Stelle kurz davor
  if (s - a >= 25) { let m = s - 3; for (let i = s - 3; i >= Math.max(a, s - 20); i--) if (p[i] < p[m]) m = i; a = m; }
  return [Math.max(0, a - 3), Math.min(n, e + 21)];
}
// Satz i bis vor Satz j, von der ersten bis zur letzten gesprochenen Stelle: x der Ton, from wo er in der Aufnahme beginnt (s)
const clipCut = (e, i, j, text) => clipPcm(e).then(all => {
  const at = Math.round(e.t[i] * CLIP_SR), y = all.subarray(at, Math.round(e.t[j] * CLIP_SR)), h = CLIP_SR / 100, [a, b] = speechEdge(y, CLIP_SR, text), x = y.slice(a * h, b * h);
  for (let k = 0; k < 2 * h && k < x.length; k++) x[k] *= k / h / 2; // weich hinein, sonst knackt es
  return { x, from:e.t[i] + a / 100 };
});
// el spielt von a bis b (Infinity: bis zum Ende), off: was zur Zeit in der ganzen Aufnahme fehlt, ms: wie lange gesprochen wird
const clipPart = (e, i, j, text) => keepFew(TALP.cuts, `${e.f}:${i}-${j}`, () => clipCut(e, i, j, text).then(({ x, from }) => { const el = new Audio(); el.preload = 'auto'; el.src = URL.createObjectURL(wavBlob(x, CLIP_SR)); return { el, a:0, b:Infinity, off:from, ms:x.length / CLIP_SR * 1000 - 200 }; }), 6)
  .catch(() => clipLoad(e).then(({ el, t }) => ({ el, a:t[i], b:t[j] - (j < t.length - 1 ? CLIP_EARLY : 0.03), off:0, ms:(t[j] - t[i]) * 1000 })));
const talLoad = (lang, p, clear) => { const e = talEntry(lang, p, clear); return e ? clipLoad(e).then(x => { clipPcm(e).catch(() => {}); return x; }) : Promise.reject(new Error('keine Aufnahme')); };
// Ausschnitt einer Aufnahme zu einem Satz: aus einem Päckchen, aus einem Dialog (part_dialog.js) oder aus einem Satzpaar (paare.js). a, b in Sekunden
const clipOf = item => { const e = !item ? null : item.tal ? talEntry(item.lang, item.tal.p, item.tal.d) : item.dlg ? dlgEntry(item.lang, item.dlg.d) : item.par ? (parClip(item) || {}).e : null, k = e && (item.tal ? item.tal.k : item.dlg ? item.dlg.i : parClip(item).k); return e ? { e, k, a:e.t[k], b:e.t[k + 1] } : null; };
// Wie playItemEv, nur aus der Aufnahme. Lädt sie nicht, liest ausnahmsweise die Stimme des Geräts den geschriebenen Satz
// mark: Text der Taste, die dabei leuchtet, wenn es nicht die Lösung ist
function talPlay(item, rate, ev, auto, mark){
  stopSound(); const tok = ++TALP.tok, slow = !!rate && rate < 0.8, off = soundOn(mark || item.target, slow);
  const end = err => { clearInterval(TALP.timer); off(); if (ev) ev.end(err); };
  const c = clipOf(item); (c ? clipPart(c.e, c.k, c.k + 1, item.target) : Promise.reject(new Error('keine Aufnahme'))).then(({ el, a, b, ms }) => {
    if (tok !== TALP.tok) { off(); return; }
    let on = false;
    clearInterval(TALP.timer); audioEl = el; el.onended = null; el.playbackRate = slow ? TON_SLOW : 1; el.currentTime = a;
    el.onpause = () => { if (el.paused && tok === TALP.tok && on) { on = false; end(false); } };
    return el.play().then(() => {
      on = true; if (ev) ev.start('native', ms / el.playbackRate);
      TALP.timer = setInterval(() => { if (tok !== TALP.tok) { clearInterval(TALP.timer); return; } if (el.currentTime >= b || el.ended) { el.pause(); if (on) { on = false; end(false); } } }, 30);
    });
  }).catch(err => {
    if (tok !== TALP.tok) { off(); return; }
    if (err && err.name === 'NotAllowedError' && auto) { end(true); return; }
    if (err && err.name === 'AbortError') { off(); return; }
    off(); speak(item.target, item.lang, rate, ev);
  });
}
// Unter der Übersetzung: wie es klang oder unter Freunden klingt, kräftig die verschliffenen Wörter; zum Vergleich die andere Fassung
function talSaid(item){
  if (!item.tal) return '';
  const o = talOther(item), said = item.tal.html ? ` <span lang="${item.lang}">${item.tal.html}</span>` : '', line = (l, t, btn) => `<p class="tal-s">${btn ? `<button type="button" class="speak" data-a="talsay" data-id="${o.id}" data-text="${o.id}" aria-label="${l} anhören">${ICON}</button>` : ''}<span><span class="lbl-s">${l}</span>${t}</span></p>`;
  if (item.tal.d) return o ? line('Unter Freunden', said, true) : '';
  return (said ? line('Gesprochen', said, false) : '') + (o ? line('Deutlich gesprochen', '', true) : '');
}
// Jeder zweite Diktatsatz des Tagwerks kommt von hier, je Sprache gezählt (DB.ear[Sprache].q: Der letzte war von hier). Bis 26.12.75 hing es am
// geraden Tag. Hörstücke kommen auch alle zwei Tage und ersetzen das Diktat: Wer täglich übt, bekam in einer Sprache nur Alltagssprache, in der anderen nie
function talTurn(lang){ if (!talReady(lang)) return false; const L = earLog(lang); L.q = L.q ? 0 : 1; return !!L.q; }
