/* ---------- Rückblick: Monate und Jahre (seit 27.1.4 alles an einer Stelle) ---------- */
// Ein Zeitraum ist ein Jahr („2026“) oder ein Monat („2026-12“). Dasselbe Blatt für beide (spanSheetHtml), erreichbar aus „Jahr für
// Jahr“, „Lernzeit je Monat“, der Zeile auf „Heute“ in der ersten Woche eines Monats und der Bilanz am Rundenende.
// Bis 27.1.3 stand jedes Jahr als eigene, zugeklappte Tabelle da, mit den Sprachen als Spalten: Jahre ließen sich nicht vergleichen,
// und nach fünf Jahren waren es 58 Säulen zum Wischen. Jetzt vergleicht die Übersicht (eine Zeile je Jahr, zwölf Säulen auf gemeinsamer
// Skala), und das Blatt erzählt den einen Zeitraum.
const nextYm = ym => { const y = Number(ym.slice(0, 4)), m = Number(ym.slice(5)); return m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, '0')}`; };
const prevYm = ym => { const y = Number(ym.slice(0, 4)), m = Number(ym.slice(5)); return m === 1 ? `${y - 1}-12` : `${y}-${String(m - 1).padStart(2, '0')}`; };
const ymName = ym => `${MONTHS_FULL[Number(ym.slice(5)) - 1]} ${ym.slice(0, 4)}`;
const isYear = k => k.length === 4;
const spanPrev = k => (isYear(k) ? String(Number(k) - 1) : prevYm(k)), spanNext = k => (isYear(k) ? String(Number(k) + 1) : nextYm(k));
const spanFrom = k => (isYear(k) ? `${k}-01-01` : `${k}-01`), spanTo = k => addDays(spanFrom(spanNext(k)), -1);
const spanNow = k => k === today().slice(0, k.length);
// Stunden kurz: unter 10 mit einer Stelle hinter dem Komma
const hrsTxt = secs => { const h = secs / 3600; return h >= 9.95 ? Math.round(h).toLocaleString('de-DE') : h.toFixed(1).replace('.', ','); };
// Zahl und Einheit einer Lernzeit: unter einer Stunde Minuten, sonst Stunden
const timeParts = secs => (secs < 3570 ? [String(Math.round(secs / 60)), 'Min.'] : [hrsTxt(secs), 'Std.']);

/* ---------- Summen ---------- */
const SPAN_KEYS = ['n', 'secs', 'fresh', 'mat'];
// Zahlen von Tag a bis Tag b, aus Protokoll und Monatssummen. Herausgefallene Tage gibt es nur als Summe ihres Monats: Genau ist die
// Rechnung, wenn b ein Monatsende ist oder noch im Protokoll liegt. Es hält 400 Übungstage, „derselbe Tag im Vorjahr“ liegt also immer darin.
// Gezählt wird wie in lifeTotals: an jedem Tag, an dem geübt wurde, beide Sprachen.
function spanSum(a, b){
  const L = () => ({ n:0, secs:0, fresh:0, mat:0, days:0, tw:0, noDays:false });
  /** @type {any} */
  const o = { days:0, n:0, secs:0, mat:0, sv:L(), es:L() };
  const add = (l, x) => SPAN_KEYS.forEach(k => { o[l][k] += (x && x[k]) || 0; });
  Object.keys(DB.log || {}).forEach(d => {
    if (d < a || d > b) return;
    const on = ['sv', 'es'].filter(l => dayPracticed(d, l)); if (!on.length) return;
    o.days++; on.forEach(l => { o[l].days++; }); ['sv', 'es'].forEach(l => add(l, dayLog(d, l)));
  });
  Object.entries((DB.logArch && DB.logArch.m) || {}).forEach(([ym, M]) => {
    if (ym < a.slice(0, 7) || ym > b.slice(0, 7)) return;
    o.days += M.days || 0;
    ['sv', 'es'].forEach(l => { add(l, M[l]); if (M.p) o[l].days += [...M.p].filter(c => c === 'b' || c === (l === 'sv' ? 's' : 'e')).length; else if (M[l]) o[l].noDays = true; });
  });
  Object.keys(DB.done || {}).forEach(d => { if (DB.done[d] && d >= a && d <= b) ['sv', 'es'].forEach(l => { if (doneIn(d, l)) o[l].tw++; }); });
  ['n', 'secs', 'mat'].forEach(k => { o[k] = o.sv[k] + o.es[k]; });
  return o;
}
// Je Monat lückenlos vom ersten bis jetzt, in einem Durchgang
function monthStats(){
  const first = lifeTotals().first; if (!first) return [];
  const by = {}, L = () => ({ n:0, secs:0, fresh:0, mat:0 }), M = ym => by[ym] = by[ym] || { ym, days:0, sv:L(), es:L() };
  Object.keys(DB.log || {}).forEach(d => {
    if (!dayPracticed(d, 'sv') && !dayPracticed(d, 'es')) return;
    const o = M(d.slice(0, 7)); o.days++; ['sv', 'es'].forEach(l => { const x = dayLog(d, l); SPAN_KEYS.forEach(k => { o[l][k] += x[k] || 0; }); });
  });
  Object.entries((DB.logArch && DB.logArch.m) || {}).forEach(([ym, A]) => { const o = M(ym); o.days += A.days || 0; ['sv', 'es'].forEach(l => { const x = A[l] || {}; SPAN_KEYS.forEach(k => { o[l][k] += x[k] || 0; }); }); });
  const out = [], end = today().slice(0, 7);
  for (let ym = first.slice(0, 7); ym <= end; ym = nextYm(ym)) out.push(by[ym] || M(ym));
  return out;
}
const both = (o, k) => o.sv[k] + o.es[k];
// Je Jahr die Summen und zwölf Monate (null: vor dem ersten Monat oder noch nicht da), das jüngste zuerst
function yearList(){
  const by = {};
  monthStats().forEach(o => { const y = o.ym.slice(0, 4), Y = by[y] = by[y] || { y, days:0, secs:0, n:0, mat:0, m:Array(12).fill(null) }; Y.m[Number(o.ym.slice(5)) - 1] = o; Y.days += o.days; ['secs', 'n', 'mat'].forEach(k => { Y[k] += both(o, k); }); });
  return Object.values(by).sort((a, b) => b.y - a.y);
}

/* ---------- Können: Stand, Fehlerquote, Behalten ---------- */
// Bestand am Ende eines Tages: heute gerechnet, sonst der letzte Tagesstand davor (compactSnaps behält Sonntage und Monatsenden)
function standAt(lang, ds){
  if (ds >= today()) { const v = vocabCount(lang); return { m:matureCount(lang), a:anchoredCount(lang), w:v.all, hl:hearShown(lang) ? earOf(lang).h : null }; }
  const d = Object.keys(DB.snap || {}).filter(k => k <= ds && DB.snap[k][lang]).sort().pop();
  return d ? DB.snap[d][lang] : null;
}
// Fehlerquote (dasselbe Modell wie „Fehlerquote“) am Ende eines Tages; frühestens vier Wochen nach der ersten Aufgabe, davor trägt sie nicht
function errFrom(lang){
  const d = Object.keys(DB.tweek || {}).filter(k => DB.tweek[k][lang]).concat(Object.keys(DB.tlog || {}).filter(k => DB.tlog[k] && DB.tlog[k][lang])).sort()[0];
  return d ? addDays(d, 27) : null;
}
// Behalten von a bis b: nur Sätze, die beim letzten Mal saßen (Lagen lg wie in „Behalten“); unter 30 Wiederholungen null
function retOver(lang, a, b){
  let n = 0, ok = 0; const add = x => { if (!x || !x.rev || !x.lg) return; n += x.rev - x.lg[0] - x.lg[3]; ok += (x.revOk || 0) - x.lg[1] - x.lg[4]; };
  Object.entries((DB.logArch && DB.logArch.m) || {}).forEach(([ym, M]) => { if (ym >= a.slice(0, 7) && ym <= b.slice(0, 7)) add(M[lang]); });
  Object.keys(DB.log || {}).forEach(d => { if (d >= a && d <= b) add(dayLog(d, lang)); });
  return n >= 30 ? ok / n : null;
}
// Themen, deren Fehlerquote sich im Jahr klar bewegt hat: die ersten 13 Wochen gegen die letzten 13, je mindestens 20 Aufgaben, P ≥ 99 %
// (pLess, Vorverteilung wie bei den Pfeilen). Ohne jede Veränderung meldet das je Thema in rund 1 % der Fälle etwas, bei 20 Themen also
// 0,2-mal im Jahr; von 30 auf 15 % wird bei 1,2 Aufgaben am Tag in 62 % erkannt (tools/jahresthemen.js, docs/RESEARCH.md).
const MOVE = { DAYS:91, MIN:20, P:0.99 };
function topicMoves(lang, a, b){
  const ent = []; const push = (d, L) => { if (L && d >= a && d <= b) ent.push([d, L]); };
  Object.keys(DB.tweek || {}).forEach(mon => push(addDays(mon, 3), DB.tweek[mon][lang]));
  Object.keys(DB.tlog || {}).forEach(d => push(d, DB.tlog[d] && DB.tlog[d][lang]));
  if (!ent.length) return [];
  const ds = ent.map(e => e[0]).sort(), lo = ds[0], hi = ds[ds.length - 1];
  if (dayDiff(hi, lo) < 2 * MOVE.DAYS - 7) return [];
  const T = {};
  ent.forEach(([d, L]) => { const i = dayDiff(d, lo) < MOVE.DAYS ? 0 : dayDiff(hi, d) < MOVE.DAYS ? 1 : -1; if (i < 0) return;
    Object.keys(L).forEach(k => { if (!k.startsWith('p:') || !Array.isArray(L[k])) return; const id = k.slice(2), t = T[id] = T[id] || [[0, 0], [0, 0]]; t[i][0] += L[k][0]; t[i][1] += L[k][1]; }); });
  return Object.entries(T).filter(([id, [A, B]]) => id !== 'eigene' && trapMeta(lang, id) && A[0] >= MOVE.MIN && B[0] >= MOVE.MIN).map(([id, [A, B]]) => {
    const q = (A[1] + B[1] + 1) / (A[0] + B[0] + 2), p = pLess(2 * q + B[1], 2 * (1 - q) + B[0] - B[1], 2 * q + A[1], 2 * (1 - q) + A[0] - A[1]);
    return { l:lang, id, a:A[1] / A[0], b:B[1] / B[0], p };
  }).filter(x => x.p >= MOVE.P || x.p <= 1 - MOVE.P);
}

/* ---------- Hart erarbeitet: der Satz mit den meisten Fehlversuchen, der im Monat gefestigt wurde ---------- */
// DB.hard[sprache][monat] = [Satz, Fehlversuche bis dahin], ab drei; seit 27.1.4 mitgeschrieben, wenn ein Satz zum ersten Mal gefestigt ist
const HARD_MIN = 3;
function noteHard(lang, id, bad, ym){
  if (!DB.hard) seedHard(); // Backup aus einer älteren Version, in dieser Sitzung eingespielt
  const it = bad >= HARD_MIN && itemById(id); if (!it || it.own || it.tat) return;
  const H = DB.hard, L = H[lang] = H[lang] || {}, m = ym || today().slice(0, 7);
  if (!L[m] || bad > L[m][1]) L[m] = [id, bad];
}
// Einmal beim ersten Start mit dieser Version: Monate davor aus dem Stand. Ein gefestigter Satz ruht mindestens drei Wochen; war er zuletzt in einem früheren
// Monat dran, ist das so gut wie immer der, in dem er gefestigt wurde.
function seedHard(){
  if (DB.hard) return;
  DB.hard = {};
  const ym = today().slice(0, 7);
  ['sv', 'es'].forEach(l => BANK[l].forEach(i => { const st = stOf(i.id); if (st && st.matured && (st.ivl || 0) >= MATURE && st.last && st.last.slice(0, 7) < ym) noteHard(l, i.id, st.bad || 0, st.last.slice(0, 7)); }));
}
// „dreimal“, „siebenmal“, ab 13 „13-mal“
const timesWord = n => (['', 'einmal', 'zweimal', 'dreimal', 'viermal', 'fünfmal', 'sechsmal', 'siebenmal', 'achtmal', 'neunmal', 'zehnmal', 'elfmal', 'zwölfmal'][n] || `${n}-mal`);
function hardOf(lang, k){
  const L = (DB.hard && DB.hard[lang]) || {}, x = Object.keys(L).filter(m => m.startsWith(k)).map(m => L[m]).filter(v => itemById(v[0])).sort((a, b) => b[1] - a[1])[0];
  return x ? { it:itemById(x[0]), bad:x[1] } : null;
}

/* ---------- Bilder: Säulen und Kalender ---------- */
// Säulen einer Zeile: je Monat (Jahr) oder je Tag (Monat), gestapelt nach Sprache, leere Plätze ohne Bahn
function miniBars(list, max, cls){
  const seg = (x, l) => (x[l] > 0 ? `<i class="m-${l}" style="height:${Math.max(5, x[l] / max * 100).toFixed(1)}%"></i>` : '');
  return `<span class="yb${cls || ''}" aria-hidden="true">${list.map(x => (x ? `<span>${seg(x, 'es')}${seg(x, 'sv')}</span>` : '<span class="no"></span>')).join('')}</span>`;
}
// Messgröße in „Jahr für Jahr“: Wert und Einheit am Ende der Zeile
const YEAR_MEAS = { secs:['Lernzeit', timeParts], n:['Aufgaben', v => [v.toLocaleString('de-DE'), 'Aufgaben']], mat:['Gefestigt', v => [v ? v.toLocaleString('de-DE') : '–', 'Sätze']] };
const daysWord = n => `${n.toLocaleString('de-DE')} ${n === 1 ? 'Tag' : 'Tage'}`;
// Eine Zeile je Zeitraum, antippen öffnet das Blatt: links Name und Übungstage, in der Mitte die Säulen, rechts die Summe
function spanRow(k, name, days, bars, total, label){
  const [v, unit] = total;
  return `<button type="button" class="yr" data-a="span" data-k="${k}" aria-label="${esc(`${name}: ${plural(days, 'Übungstag', 'Übungstage')}, ${label || `${v} ${unit}`}`)}"><span class="yr-y"><b>${name}</b><span>${daysWord(days)}</span></span>${bars}<span class="yr-t"><b>${v}</b><span>${unit}</span></span></button>`;
}
function yearRow(Y, meas, max){
  const m = max || Math.max(1, ...Y.m.map(o => (o ? both(o, meas) : 0)));
  return spanRow(Y.y, Y.y, Y.days, miniBars(Y.m.map(o => o && { sv:o.sv[meas], es:o.es[meas] }), m), YEAR_MEAS[meas][1](Y[meas]), `${YEAR_MEAS[meas][0]} ${YEAR_MEAS[meas][1](Y[meas]).join(' ')}`);
}
// Minuten je Tag eines Monats; null, wenn Tage vor 27.1.6 aus dem Protokoll gefallen sind (ohne Minuten je Tag, qPut)
function monthDays(ym){
  const a = spanFrom(ym), n = Number(spanTo(ym).slice(8)), first = lifeTotals().first || a, t = today();
  const M = DB.logArch && DB.logArch.m && DB.logArch.m[ym]; if (M && ['sv', 'es'].some(l => M[l] && qSum(M[l].q) * 60 < 0.8 * (M[l].secs || 0) - 120)) return null;
  return Array.from({ length:n }, (_, i) => { const ds = addDays(a, i); return ds < first || ds > t ? null : { sv:daySecs(ds, 'sv'), es:daySecs(ds, 'es') }; });
}
// Die Tage eines Monats als Kacheln in einer Reihe, dieselben wie im Wochenstreifen darunter auf „Heute“
function dayRow(ym, enter){
  const first = lifeTotals().first || spanFrom(ym), free = streakData().free, n = Number(spanTo(ym).slice(8)), W = 31 * 11 - 2;
  return `<svg class="cal dayrow${enter ? ' enter' : ''}" viewBox="0 0 ${W} 9" aria-hidden="true">${CAL_DEFS}<g class="cr">${Array.from({ length:n }, (_, i) => { const ds = addDays(spanFrom(ym), i); return ds < first ? '' : calCell(ds, i * 11, 0, 9, 2.4, { free }); }).join('')}</g></svg>`;
}
// Ein Zeitraum in drei Zahlen, antippen öffnet das Blatt: auf „Heute“ am Monats- und Jahreswechsel und am Rundenende (seit 27.1.5; in 27.1.4
// standen dort Säulen ohne Angabe, was sie zählen, und nichts zum Können). Ist die Satzbank durch und nichts neu gefestigt, die Aufgaben
function recapRow(k, s, pic, enter){
  const [v, u] = timeParts(s.secs), de = x => x.toLocaleString('de-DE'), name = isYear(k) ? `Dein Jahr ${k}` : `Dein ${MONTHS_FULL[Number(k.slice(5)) - 1]}`;
  const facts = [[de(s.days), s.days === 1 ? 'Tag' : 'Tage'], [v, u === 'Min.' ? (v === '1' ? 'Minute' : 'Minuten') : 'Stunden'], s.mat ? [de(s.mat), `${s.mat === 1 ? 'Satz' : 'Sätze'} gefestigt`] : [de(s.n), s.n === 1 ? 'Aufgabe' : 'Aufgaben']];
  return `<button type="button" class="rcr" data-a="span" data-k="${k}"><span class="rcr-t">${name}</span><span class="rcr-f">${facts.map(([b, l]) => `<span><b>${b}</b> ${l}</span>`).join(' ')}</span>${pic ? dayRow(k, enter) : ''}</button>`;
}
// Kalender eines Zeitraums in derselben Kodierung wie „Übungstage“. Monat: Wochen als Zeilen; Jahr: Wochen als Spalten, auf einen Blick.
// W: Breite im Blatt; ohne sie (Rundenende) der Monat in kleineren Kacheln. sel: gewählter Tag, im Blatt sind die Tage eines Monats
// antippbar. enter: füllt sich einmal Woche für Woche (armReveal, style.css)
function spanCal(k, W = 0, { sel = null, enter = false } = {}){
  const a = spanFrom(k), b = spanTo(k), first = lifeTotals().first || a, t = today(), free = streakData().free;
  const pos = ds => (ds < first || ds > t ? 'pre' : ''), f = v => +v.toFixed(2);
  let out = CAL_DEFS;
  if (!isYear(k)) {
    const cell = W ? 24 : 20, step = cell + 4, top = 16, lead = (dateOf(a).getDay() + 6) % 7, n = Number(b.slice(8));
    out += ['M', 'D', 'M', 'D', 'F', 'S', 'S'].map((w, i) => `<text x="${i * step + cell / 2}" y="10" text-anchor="middle">${w}</text>`).join('');
    for (let r = 0; r < Math.ceil((lead + n) / 7); r++) {
      out += `<g class="cr" style="--i:${r}">`;
      for (let p = Math.max(lead, r * 7); p < Math.min(lead + n, r * 7 + 7); p++) { const ds = addDays(a, p - lead); out += calCell(ds, (p % 7) * step, top + r * step, cell, 4, { free, act:W ? 'spday' : '', pre:pos(ds), state:`${W && ds === t ? ' now' : ''}${ds === sel ? ' sel' : ''}` }); }
      out += '</g>';
    }
    const w = 7 * step - 4, h = top + Math.ceil((lead + n) / 7) * step - 4;
    return `<svg class="cal mcal${enter ? ' enter' : ''}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Übungstage im ${ymName(k)}">${out}</svg>`;
  }
  // Ab der Woche des ersten Übungstags, wenn er in dieses Jahr fällt: Wenige Wochen bekommen größere Kacheln statt eines leeren Jahrs.
  // Ein ganzes Jahr steht in zwei Halbjahren untereinander; in einer Reihe wären die Kacheln 5 px groß und die Farben Rauschen.
  const from = first > a ? first : a, wk = (x, y) => Math.floor(dayDiff(mondayOf(y), mondayOf(x)) / 7) + 1, half = `${k}-07-01`;
  const parts = wk(from, b) <= 30 ? [[from, b]] : from >= half ? [[from, b]] : [[from, addDays(half, -1)], [half, b]], cols = Math.max(...parts.map(q => wk(q[0], q[1])), 27);
  const step = Math.min(16, (W + 2) / cols), gap = step > 14 ? 3 : 2, cell = step - gap, rx = step > 14 ? 3 : 2.4, top = 14, rowH = top + 7 * step + 6;
  parts.forEach(([x0, x1], r) => {
    const mon = mondayOf(x0), weeks = wk(x0, x1), y0 = r * rowH; let last = -1;
    out += `<g class="cr" style="--i:${r}">`;
    for (let w = 0; w < weeks; w++) {
      const x = w * step, mo = dateOf(addDays(mon, w * 7 + 6)).getMonth();
      if (mo !== last && (w || dateOf(addDays(mon, 13)).getMonth() === mo) && x + 20 <= weeks * step) out += `<text x="${f(x)}" y="${f(y0 + 9)}">${MONTHS[mo]}</text>`;
      last = mo;
      for (let d = 0; d < 7; d++) { const ds = addDays(mon, w * 7 + d); if (ds < x0 || ds > x1) continue; out += calCell(ds, f(x), f(y0 + top + d * step), f(cell), rx, { free, pre:pos(ds) }); }
    }
    out += '</g>';
  });
  const w = f(Math.max(...parts.map(q => wk(q[0], q[1]))) * step - gap), h = f(parts.length * rowH - 6 - gap);
  return `<svg class="cal ycal${enter ? ' enter' : ''}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Übungstage ${k}">${out}</svg>`;
}
// Säulen je Monat wie bei den Lernminuten: Bahn ab 0, Wert darüber; ein Strich zeigt denselben Monat im Jahr davor. Antippen öffnet den Monat.
// list: { ym, pre, sv, es } (secs), was: Sekunden ein Jahr davor je Monat oder null
function monthChart(list, { avg = 0, was = null, h = 96, years = true } = {}){
  const t = today().slice(0, 7), hrs = list.map(o => (o.pre ? 0 : both(o, 'secs') / 3600)), old = ym => (was && was[ym] ? was[ym] / 3600 : 0);
  const max = Math.max(1, ...hrs, ...list.map(o => old(o.ym)));
  const seg = (o, l) => (o[l].secs ? `<i class="m-${l}" style="height:${Math.max(3, o[l].secs / 3600 / max * h).toFixed(1)}px"></i>` : '');
  const cols = list.map((o, i) => {
    const m = Number(o.ym.slice(5)), jan = years && m === 1 && i ? ' mon' : '', lab = `<span class="mcl">${years && m === 1 && list.length < 10 ? o.ym.slice(0, 4) : MONTHS[m - 1]}</span>`, w = old(o.ym);
    const tick = w ? `<b class="rexp" style="bottom:${(w / max * h).toFixed(1)}px"></b>` : '';
    if (o.pre) return `<span class="mc pre${jan}" aria-hidden="true"><span class="mcv"></span><span class="mcb">${tick}</span>${lab}</span>`;
    const val = hrs[i] >= 0.05 ? hrsTxt(hrs[i] * 3600) : '';
    return `<button type="button" class="mc${o.ym === t ? ' now' : ''}${jan}" data-a="span" data-k="${o.ym}" aria-label="${ymName(o.ym)}: ${val ? fmtMin(hrs[i] * 3600) : 'nicht geübt'}${w ? `, ein Jahr davor ${fmtMin(w * 3600)}` : ''}"><span class="mcv">${val}</span><span class="mcb">${seg(o, 'es')}${seg(o, 'sv')}${tick}</span>${lab}</button>`;
  }).join('');
  const i0 = Math.max(0, list.findIndex(o => !o.pre)), left = i0 ? `left:calc(${i0} * (100% + 3px) / ${list.length});` : '';
  const line = avg ? `<span class="mavg" style="${left}top:${(17 + (1 - avg / max) * h).toFixed(1)}px" aria-hidden="true"></span>` : '';
  return `<div class="mchart moc${h < 96 ? ' low' : ''}" role="group" aria-label="Lernzeit je Monat">${line}${cols}</div>`;
}
const secsByYm = data => Object.fromEntries(data.map(o => [nextYearYm(o.ym), both(o, 'secs')]));
const nextYearYm = ym => `${Number(ym.slice(0, 4)) + 1}${ym.slice(4)}`;
const langKey = extra => `<p class="legend keyrow mkey">${activeLangs().length > 1 ? '<span><i class="sq m-sv"></i>Schwedisch</span><span><i class="sq m-es"></i>Spanisch</span>' : ''}${extra}</p>`.replace(/^<p[^>]*><\/p>$/, '');

/* ---------- Lernzeit je Monat (Reiter in „Lernzeit“) ---------- */
// Höchstens die letzten zwölf Monate, ohne Wischen; was davor war, steht als Strich daneben und in „Jahr für Jahr“
function monthsHtml(data){
  const t = today().slice(0, 7), first = data[0].ym, long = data.length > 12, win = data.slice(-12), sum = list => list.reduce((a, o) => a + both(o, 'secs'), 0);
  // Mindestens sechs Plätze, davor blass wie bei den Lernminuten
  const pad = win.slice(); while (pad.length < 6) { const ym = prevYm(pad[0].ym); pad.unshift({ ym, pre:true, days:0, sv:{ secs:0 }, es:{ secs:0 } }); }
  // Schnitt über volle Monate: ohne den laufenden und ohne einen angefangenen ersten
  const full = win.filter(o => o.ym !== t && !(o.ym === first && lifeTotals().first.slice(8) !== '01')), avg = full.length >= 2 ? sum(full) / full.length : 0;
  const since = [hrsTxt(sum(data)), `Stunden seit ${MONTHS[Number(first.slice(5)) - 1]} ${first.slice(0, 4)}`], per = avg ? [[hrsTxt(avg), 'Stunden pro Monat']] : [];
  const act = data.filter(o => o.days > 0).length;
  const kp = long ? [[hrsTxt(sum(win)), 'Stunden in zwölf Monaten'], ...per, since] : [since, ...(act < data.length ? [[`${act} von ${data.length}`, 'Monaten geübt']] : []), ...per];
  // Der laufende Monat gegen den davor bis zum selben Tag, wie „Die 14 Tage davor“ im anderen Reiter
  const cur = data[data.length - 1], pm = prevYm(t), dd = Number(today().slice(8)), pe = `${pm}-${today().slice(8)}`, all = pe >= spanTo(pm), ps = cur.days ? spanSum(spanFrom(pm), all ? spanTo(pm) : pe) : null, mn = ym => MONTHS_FULL[Number(ym.slice(5)) - 1], tx = v => fmtMin(v).replace(/ /g, '\u00a0');
  const pace = ps && ps.days ? `<p class="legend mprev">${mn(t)} bisher ${tx(both(cur, 'secs'))}, im ${all ? 'ganzen ' : ''}${mn(pm)}${all ? '' : ` bis zum ${dd}.`} ${tx(ps.secs)}</p>`.replace(/\.?<\/p>$/, '.</p>') : '';
  const was = long ? secsByYm(data) : null, ticks = !!was && win.some(o => was[o.ym]);
  const key = langKey(ticks ? '<span><i class="rexpk"></i>ein Jahr davor</span>' : avg ? '<span><i class="mavgk"></i>Schnitt pro Monat</span>' : '');
  return `<div class="kpis mk">${kp.map(([v, lab]) => `<div><b>${v}</b><span>${lab}</span></div>`).join('')}</div>${pace}${monthChart(pad, { was, avg:ticks ? 0 : avg / 3600 })}${key}`;
}

/* ---------- Jahr für Jahr ---------- */
// Im Überblick eine Zeile je Jahr; ab dem zweiten Kalenderjahr, auch am 1. Januar vor dem ersten Üben
function yearsHtml(){
  const ys = yearList().filter((Y, i) => Y.days || i), cy = today().slice(0, 4);
  if (!ys.length || (ys.length === 1 && ys[0].y === cy)) return '';
  const meas = YEAR_MEAS[S.yrTab] ? S.yrTab : 'secs', max = Math.max(1, ...ys.flatMap(Y => Y.m.map(o => (o ? both(o, meas) : 0))));
  const seg = `<div class="minseg" role="radiogroup" aria-label="Zahl">${Object.entries(YEAR_MEAS).map(([k, [l]]) => `<button type="button" role="radio" aria-checked="${meas === k}" data-a="yrtab" data-k="${k}">${l}</button>`).join('')}</div>`;
  // Fairer Vergleich im laufenden Jahr: bis zum selben Tag im Vorjahr, nicht gegen ein ganzes
  let cmp = '';
  if (ys[0].y === cy && ys[0].days) {
    const py = spanPrev(cy), p = spanSum(`${py}-01-01`, `${py}${today().slice(4)}`), w = v => (meas === 'secs' ? fmtMin(v) : v.toLocaleString('de-DE')).replace(/ /g, '\u00a0');
    if (p.days) cmp = `<p class="legend">Bis ${fmtDayShort(today()).replace(' ', '\u00a0')}: ${nobr(`${w(ys[0][meas])} in ${cy},`)} ${nobr(`${w(p[meas])} in ${py}.`)}</p>`;
  }
  return `<h3 class="grp" id="jahre">Jahr für Jahr</h3><div class="chart yrs">${seg}<div class="yr-ax" aria-hidden="true"><span>${MONTHS.map(m => `<i>${m[0]}</i>`).join('')}</span></div>${ys.map(Y => yearRow(Y, meas, max)).join('')}${cmp}${langKey('')}</div>`;
}
// Im Sprach-Tab das Können am Ende jedes Jahrs untereinander; das laufende ab der vierten Woche, vorher stünde zweimal dasselbe da
function yearSkillHtml(lang){
  const t = today(), cy = t.slice(0, 4), first = Object.keys(DB.snap || {}).filter(d => DB.snap[d][lang]).sort()[0]; if (!first) return '';
  const ys = []; for (let y = first.slice(0, 4); y <= cy; y = spanNext(y)) ys.unshift(y);
  const rows = ys.filter(y => y !== cy || t.slice(5) >= '01-28');
  if (rows.length < 2) return '';
  const ef = errFrom(lang), n = v => (v ? v.toLocaleString('de-DE') : '–'), q = v => (v == null ? '–' : pct(v));
  const data = rows.map(y => { const end = y === cy ? t : `${y}-12-31`, s = standAt(lang, end) || {}; return [y, n(s.m), n(s.a), n(s.w), q(ef && end >= ef ? errAt(lang, end) : null), q(retOver(lang, `${y}-01-01`, end))]; });
  const keep = [1, 2, 3, 4, 5].filter(i => data.some(r => r[i] !== '–')), head = ['', termBtn('gefestigt', 'gefestigt'), termBtn('verankert', 'verankert'), 'Wörter', 'Fehler', 'Behalten'];
  return `<h3 class="grp">Jahr für Jahr</h3><div class="chart"><table class="dt ys"><thead><tr><th scope="col"><span class="sr-only">Stand am Jahresende</span></th>${keep.map(i => `<th scope="col">${head[i]}</th>`).join('')}</tr></thead><tbody>${data.map(r => `<tr><th scope="row">${r[0] === cy ? 'heute' : r[0]}</th>${keep.map(i => `<td>${r[i]}</td>`).join('')}</tr>`).join('')}</tbody></table><p class="legend">Sätze, Wörter und Fehlerquote am Jahresende${keep.includes(5) ? ', Behalten über das Jahr' : ''}.</p></div>`;
}

/* ---------- Das Blatt ---------- */
// Wann geübt wurde: die zwei häufigsten Stunden eines Zeitraums aus Fehlerprotokoll und Monatssummen; unter 50 Aufgaben null
function spanHours(a, b){
  const h = new Array(24).fill(0), add = H => Object.keys(H || {}).forEach(k => { h[Number(k)] += H[k]; });
  Object.keys(DB.tlog || {}).forEach(d => { if (d >= a && d <= b) add(DB.tlog[d].h); });
  Object.entries(DB.hrs || {}).forEach(([ym, H]) => { if (ym >= a.slice(0, 7) && ym <= b.slice(0, 7)) add(H); });
  return h.reduce((x, y) => x + y, 0) >= 50 ? hourPeak(h) : null;
}
const SPAN_TOP = 6;
// Die höchste Etappe je Art und Sprache (500 gefestigte Sätze, nicht dazu 100, 200, 300), die sechs wichtigsten (WAY_PRIO), das Jüngste oben wie in „Dein Weg“
function spanMiles(k){
  const all = wayEvents().done.filter(e => e.d.startsWith(k)), by = new Map();
  all.forEach(e => { const id = e.k === 'topic' ? wayKey(e) : `${e.k}|${e.l || ''}`, o = by.get(id); if (!o || (e.v || 0) > (o.v || 0)) by.set(id, e); });
  const late = (a, b) => (a.d < b.d ? 1 : a.d > b.d ? -1 : 0);
  return { n:all.length, top:[...by.values()].sort((a, b) => wayPrio(a) - wayPrio(b) || late(a, b)).slice(0, SPAN_TOP).sort(late) };
}
function spanSheetHtml(P){
  const k = P.k, yr = isYear(k), now = spanNow(k), a = spanFrom(k), b = now ? today() : spanTo(k), s = spanSum(a, b);
  const first = lifeTotals().first || a, from = first > a ? first : a, name = yr ? k : ymName(k);
  const nav = (to, ok, d, l) => `<button type="button" class="iconbtn" data-a="span" data-k="${to}" aria-label="${l}"${ok ? '' : ' disabled'}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></button>`;
  // Nach vorn nur, wo schon etwas steht: Am 1. Januar ist das neue Jahr vor dem ersten Üben leer
  const nx = spanNext(k), fwd = !now && (!spanNow(nx) || spanSum(spanFrom(nx), today()).days > 0);
  const lbl = x => (yr ? x : ymName(x)), head = `<div class="sp-h"><p class="pop-h">${name}${now ? ' <span class="dim">bisher</span>' : ''}</p>${nav(spanPrev(k), spanPrev(k) >= first.slice(0, k.length), 'M15 5l-7 7 7 7', lbl(spanPrev(k)))}${nav(nx, fwd, 'M9 5l7 7-7 7', lbl(nx))}</div>`;
  const foot = yr ? '' : `<span class="poplinks"><button type="button" class="link" data-a="span" data-k="${k.slice(0, 4)}">Ganzes Jahr ${k.slice(0, 4)}</button></span>`;
  // Heute zählt erst, wenn geübt wurde: Der Tag läuft noch (wie im Kalender)
  const span = dayDiff(b, from) + (b === today() && !dayPracticed(b, 'sv') && !dayPracticed(b, 'es') ? 0 : 1), run = longestRun(a, b);
  if (!s.days) return sheetHtml('spanpop', `Rückblick ${name}`, `${head}${spanCal(k, 326)}<p class="legend">${now ? 'Noch nicht geübt.' : 'Nicht geübt.'}</p>`, foot);
  // Vergleich: das Jahr davor; beim Monat der davor und derselbe im Jahr davor. Läuft der Zeitraum noch, bis zum selben Tag
  const cut = x => { const e = spanTo(x); if (!now) return e; const d = yr ? `${x}${b.slice(4)}` : `${x}-${b.slice(8)}`; return d < e ? d : e; };
  const cmp = (yr ? [spanPrev(k)] : [spanPrev(k), `${Number(k.slice(0, 4)) - 1}${k.slice(4)}`]).map(x => ({ x, t:yr ? x : x.slice(0, 4) === k.slice(0, 4) || x === spanPrev(k) ? MONTHS_FULL[Number(x.slice(5)) - 1] : `${MONTHS[Number(x.slice(5)) - 1]} ${x.slice(0, 4)}`, s:spanSum(spanFrom(x), cut(x)) })).filter(c => c.s.days);
  const stat = (v, l, f) => `<div><b>${v}</b><span>${l}</span>${cmp.map(c => `<small>${c.t}: ${f(c.s)}</small>`).join('')}</div>`, de = v => v.toLocaleString('de-DE');
  const unit = s.secs < 3570 ? 'Min.' : 'Std.', tm = x => (unit === 'Min.' ? de(Math.round(x / 60)) : hrsTxt(x));
  // Zuletzt das Können; ist die Satzbank durch und nichts mehr neu gefestigt, die Aufgaben
  const grew = s.mat || cmp.some(c => c.s.mat), stats = [stat(`${de(s.days)} von ${de(span)}`, `${span === 1 ? 'Tag' : 'Tagen'} geübt`, x => de(x.days)), stat(tm(s.secs), unit === 'Min.' ? 'Minuten' : 'Stunden', x => tm(x.secs)),
    grew ? stat(de(s.mat), 'neu gefestigt', x => de(x.mat)) : stat(de(s.n), s.n === 1 ? 'Aufgabe' : 'Aufgaben', x => de(x.n))].join('');
  // Die längste Serie gilt für beide Sprachen zusammen; eine aus dem Vorjahr zählt weiter
  const notes = [now && cmp.length ? `Verglichen bis zum ${yr ? fmtDayShort(b).replace(' ', '\u00a0') : `${Number(b.slice(8))}. des Monats`}.` : '', yr && run > 1 ? `Längste Serie: ${plural(run, 'Tag', 'Tage')}.` : ''].filter(Boolean).join(' ');
  const upTo = notes ? `<p class="legend sp-cut">${notes}</p>` : '';
  // Wenige Wochen (das erste Jahr, ein Monat): Kalender links, Zahlen daneben
  const side = !yr || dayDiff(spanTo(k), from) < 7 * 11;
  const day = !yr && P.day && P.day.startsWith(k) ? P.day : null, hp = spanHours(a, b), when = hp == null ? '' : `<p class="legend sp-when">Am häufigsten zwischen ${hp} und ${(hp + 2) % 24} Uhr.</p>`;
  const top = !side ? `${spanCal(k, 326, { enter:P.enter })}<div class="kpis sp-k">${stats}</div>${upTo}` : `<div class="sp-m">${spanCal(k, 326, { sel:day, enter:P.enter })}<div class="sp-k">${stats}</div></div>${upTo}${day ? dayCard(day, true) : ''}`;
  // Säulen: im Jahr je Monat mit dem Strich für das Jahr davor, im Monat je Tag
  let bars = '';
  if (yr) {
    const data = monthStats(), by = Object.fromEntries(data.map(o => [o.ym, o])), was = secsByYm(data), i0 = k === first.slice(0, 4) ? Math.min(6, Number(first.slice(5, 7)) - 1) : 0, list = MONTHS.slice(i0).map((_, j) => { const ym = `${k}-${String(i0 + j + 1).padStart(2, '0')}`; return by[ym] || { ym, pre:true, sv:{ secs:0 }, es:{ secs:0 } }; });
    if (s.secs) bars = `<p class="pop-sub sp-tick"><span>Stunden je Monat</span>${list.some(o => was[o.ym]) ? `<span><i class="rexpk"></i>${spanPrev(k)}</span>` : ''}</p>${monthChart(list, { was, h:64, years:false })}${when}`;
  } else {
    // Über der höchsten Säule steht ihr Wert („Minuten je Tag, höchstens 18“ war zu raten, Frage vom 1.1.2027)
    const d = monthDays(k), day = d && d.map(x => (x ? x.sv + x.es : 0)), top = d ? Math.max(...day) : 0;
    if (top >= 30) bars = `<p class="pop-sub">Minuten je Tag</p><div class="yd-max" aria-hidden="true"><span style="left:${((day.indexOf(top) + 0.5) / d.length * 100).toFixed(1)}%">${Math.round(top / 60)}</span></div>${miniBars(d, Math.max(600, top), ' yd big')}<div class="yd-ax" aria-hidden="true">${d.map((_, i) => `<i>${i % 7 ? '' : i + 1}</i>`).join('')}</div>${when}`;
  }
  // Je Sprache: was getan, und der Stand vorher und nachher
  const langs = ['sv', 'es'].filter(l => s[l].n || s[l].secs || s[l].tw), n0 = v => (v ? de(v) : '–');
  const row = (lab, f) => { const v = langs.map(f); return v.some(x => x !== '–') ? `<tr><th scope="row">${lab}</th>${v.map(x => `<td>${x}</td>`).join('')}</tr>` : ''; };
  const st0 = Object.fromEntries(langs.map(l => [l, standAt(l, addDays(a, -1))])), st1 = Object.fromEntries(langs.map(l => [l, standAt(l, b)]));
  // „40 → 88“: vorher und danach. Gab es vorher schon einen Stand, zählt Fehlendes als 0 („0 → 40“), nur bei Wörtern nicht: Alte Stände kennen sie nicht
  const arrow = (x, y, f) => (y == null ? '–' : x == null || f(x) === f(y) ? f(y) : `${f(x).replace(/\u00a0%$/, '')} → ${f(y)}`);
  const stand = (key, zero) => l => { const x = st0[l], y = st1[l]; if (!y || (!y[key] && !(x && x[key]))) return '–'; return arrow(x ? (x[key] != null ? x[key] : zero ? 0 : null) : null, y[key] || 0, de); };
  const err = l => { const ef = errFrom(l); if (!ef || b < ef) return '–'; const e0 = addDays(a, -1) > ef ? addDays(a, -1) : ef; return arrow(yr && dayDiff(b, e0) >= 56 ? errAt(l, e0) : null, errAt(l, b), pct); };
  const table = (rows, lab) => `<table class="dt yt"><thead><tr><th scope="col">${lab}</th>${langs.map(l => `<th scope="col"><i class="sq rl-${l}-sq" aria-hidden="true"></i>${LANG[l].deName}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>`;
  // Können vor Fleiß, wie bei den Etappen (WAY_PRIO): erst der Stand, dann Themen und Satz, danach Säulen und was du dafür getan hast
  const known = row(termBtn('gefestigt', 'Gefestigt'), stand('m', true)) + row(termBtn('verankert', 'Verankert'), stand('a', true)) + row('Wörter', stand('w')) + row('Fehlerquote', err) + row(termBtn('anhieb', 'Neu auf Anhieb'), l => { const z = anhiebSpan(l, a, b); return z ? arrow(yr ? z.x : null, z.y, pct) : '–'; }) + row('Hören', l => arrow(st0[l] && st0[l].hl, st1[l] && st1[l].hl, levelName));
  const standHtml = known ? table(known, langs.some(l => st0[l]) ? `Vorher → ${now ? 'heute' : 'danach'}` : now ? 'Heute' : yr ? 'Am Jahresende' : 'Am Monatsende') : '';
  const doneHtml = table(row('Übungstage', l => (s[l].noDays ? '–' : n0(s[l].days))) + row('Tagwerke', l => n0(s[l].tw)) + row('Aufgaben', l => n0(s[l].n)) + row('Lernzeit', l => (s[l].secs ? `${tm(s[l].secs)}\u00a0${unit}` : '–')) + row('Neue Sätze', l => n0(s[l].fresh)) + row('Behalten', l => { const r = retOver(l, a, b); return r == null ? '–' : pct(r); }), 'Geübt');
  // Themen, die sich klar bewegt haben (nur im Jahr)
  const mv = yr ? langs.flatMap(l => topicMoves(l, a, b)) : [], dot = l => `<i class="sq rl-${l || 'x'}-sq" aria-hidden="true"></i>`;
  const move = (lab, list) => (list.length ? `<p class="pop-sub">${lab}</p><p class="legend sp-why">Fehlerquote in den ersten und den letzten 13 Wochen</p><ul class="sp-l">${list.slice(0, SPAN_TOP).map(x => `<li>${dot(x.l)}<button type="button" class="term" data-a="topic" data-l="${x.l}" data-t="${x.id}" data-z="1">${esc(keepHyph(trapLabel(x.l, x.id)))}</button><span>${Math.round(x.a * 100)} → ${pct(x.b)}</span></li>`).join('')}</ul>` : '');
  const moves = move('Klar besser geworden', mv.filter(x => x.b < x.a).sort((x, y) => x.b / x.a - y.b / y.a)) + move('Klar schlechter geworden', mv.filter(x => x.b > x.a).sort((x, y) => y.b / y.a - x.b / x.a));
  const hard = langs.map(l => ({ l, h:hardOf(l, k) })).filter(x => x.h).map(({ l, h }) => `<div class="ms"><span class="txt"><span class="rt wordrow" lang="${l}">${linkWordsIn(h.it.target, l)}</span><span class="rd">${esc(h.it.de)}</span><span class="ms-tag">${timesWord(h.bad)} falsch, dann gefestigt</span></span>${speakBtn(h.it.target, l)}</div>`).join('');
  const M = spanMiles(k), more = M.n - M.top.length;
  const miles = M.n ? `<p class="pop-sub">${M.n === 1 ? 'Etappe' : `${M.n} Etappen`}</p><ul class="sp-l">${M.top.map(e => `<li>${dot(e.l)}<span class="sp-t">${esc(e.t)}${e.l ? ` <span class="wl-lang">${LANG[e.l].deName}</span>` : ''}</span><span>${fmtDayShort(e.d).replace(/\. (\S{3})\S*$/, '. $1')}</span></li>`).join('')}</ul>${more > 0 ? '<button type="button" class="link sp-way" data-a="toway">Alle in „Dein Weg“</button>' : ''}` : '';
  return sheetHtml('spanpop', `Rückblick ${name}`, `${head}${top}${standHtml}${moves}${hard ? `<p class="pop-sub">Hart erarbeitet</p><div class="msents">${hard}</div>` : ''}${bars}${doneHtml}${miles}`, foot);
}
// Wörter zum Nachschlagen mit der Sprache des Satzes: Das Blatt zeigt beide Sprachen
const linkWordsIn = (text, l) => linkWords(text, l).replace(/data-a="lookup"/g, `data-a="lookup" data-l="${l}"`);

/* ---------- „Heute“ und Rundenende ---------- */
// In der ersten Woche eines Monats der Vormonat auf „Heute“, im neuen Jahr dazu das alte; nach dem ersten Tagwerk steht beides am Rundenende
// (monthCard) und hier nicht noch einmal. Das Vorjahr kommt, solange dieses Jahr noch keine Bilanz hatte, auch ohne Übung im Dezember.
function monthRecap(){
  const t = today(), shown = (DB.used && DB.used.monthShown) || '';
  if (Number(t.slice(8)) > 7 || shown >= t.slice(0, 7)) return '';
  const pm = prevYm(t.slice(0, 7)), py = spanPrev(t.slice(0, 4)), m = spanSum(spanFrom(pm), spanTo(pm)), Y = shown < `${t.slice(0, 4)}-01` ? yearList().find(x => x.y === py && x.days) : null;
  if (!m.days && !Y) return '';
  // Die Tage füllen sich beim ersten Mal, danach stehen sie da
  const enter = S.recapIn !== t; S.recapIn = t;
  return `<section class="chart recap" aria-label="Rückblick">${Y ? recapRow(py, Y) : ''}${m.days ? recapRow(pm, m, true, enter) : ''}</section>`;
}
// Monatsbilanz beim ersten Tagwerk eines Monats, einmal je Monat; einmal im Jahr dazu das Vorjahr
function monthCard(){
  const t = today(), ym = t.slice(0, 7), pm = prevYm(ym), py = spanPrev(t.slice(0, 4));
  DB.used = DB.used || {};
  const shown = DB.used.monthShown || '';
  if (shown >= ym) return null;
  if (Object.keys(DB.done || {}).some(d => DB.done[d] && d.slice(0, 7) === ym && d < t)) return null;
  const m = spanSum(spanFrom(pm), spanTo(pm)), s = shown < `${t.slice(0, 4)}-01` ? spanSum(spanFrom(py), spanTo(py)) : null;
  // Das Vorjahr auch ohne Übung im Dezember oder Januar: beim ersten Tagwerk, das im neuen Jahr eine Bilanz zeigen kann
  if (!m.days && !(s && s.days)) return null;
  DB.used.monthShown = ym;
  const tw = Object.keys(DB.done || {}).filter(d => DB.done[d] && d.slice(0, 7) === pm).length;
  /** @type {any} */
  const out = { ym:pm, tw, days:m.days, gain:{ sv:m.sv.mat, es:m.es.mat }, et:wayEvents().done.filter(e => e.d.slice(0, 7) === pm).length };
  if (s && s.days) out.year = { y:Number(py) };
  return out;
}
function monthHtml(mo, enter){
  if (!mo) return '';
  const Y = mo.year && yearList().find(x => x.y === String(mo.year.y)), year = Y ? recapRow(Y.y, Y) : '';
  // Vormonat ohne Übung: nur das Vorjahr
  if (!mo.days) return year ? `<section class="month" aria-label="Rückblick ${Y.y}">${year}</section>` : '';
  const M = Number(mo.ym.slice(5)), nDays = Number(spanTo(mo.ym).slice(8)), g = mo.gain.sv + mo.gain.es, two = mo.gain.sv && mo.gain.es;
  const kp = [[mo.tw, mo.tw === 1 ? 'Tagwerk' : 'Tagwerke'], [g ? `+${g}` : 0, two ? 'gefestigt, beide Sprachen' : 'neu gefestigt'], [mo.et, mo.et === 1 ? 'Etappe' : 'Etappen']];
  return `<section class="month" aria-label="Rückblick ${MONTHS_FULL[M - 1]}"><p class="mile-eb">Dein ${MONTHS_FULL[M - 1]}</p>
    <div class="kpis month-kpis">${kp.map(([v, l]) => `<div><b>${esc(String(v))}</b><span>${l}</span></div>`).join('')}</div>
    ${spanCal(mo.ym, 0, { enter })}
    <p class="legend">${mo.days} von ${nDays} Tagen geübt. <button type="button" class="link inl" data-a="span" data-k="${mo.ym}">Ganzer Rückblick</button></p>
    ${year ? `<div class="month-year">${year}</div>` : ''}</section>`;
}
