// Fortschritt (viewProgress): Lernzeit und Kalender, Minuten je Tag und Monat, Vorschau der Wiederholungen, Behalten je Woche.
// Aus part_views.js ausgelagert in 24.170.0.
// Lernzeit als Kennzahl, Zahl groß, Einheit darunter: bis 10 Stunden in Minuten („81 Minuten“, nie „1 Stunden“),
// dann Stunden mit einer Nachkommastelle, ab 100 Stunden ganz
const bigTime = secs => {
  const m = Math.round(secs / 60); if (m < 600) return [String(m), m === 1 ? 'Minute' : 'Minuten'];
  const h = m / 60; return [h < 100 ? h.toFixed(1).replace('.', ',') : Math.round(h).toLocaleString('de-DE'), 'Stunden'];
};
// Dauer im Fließtext: unter einer Stunde „12 Min.“, sonst „5 Std. 7 Min.“. Mit minsOnly bleibt es bei Minuten, damit in einer
// Karte, deren Summe bigTime in Minuten zeigt, die Teile dieselbe Einheit haben.
function fmtMin(secs, minsOnly){
  const m = Math.round(secs / 60);
  if (secs > 0 && m < 1) return 'unter 1 Min.';
  if (m < 60 || minsOnly) return m.toLocaleString('de-DE') + ' Min.';
  return Math.floor(m / 60) + ' Std.' + (m % 60 ? ' ' + (m % 60) + ' Min.' : '');
}
// Ein Monat („2026-12“) oder Jahr („2026“) in Zahlen, für die Rückblicke auf „Heute“ und am Rundenende: eine Rechnung, damit
// beide dasselbe sagen. Neu gefestigt zählt wie in „Jahr für Jahr“ die erstmals gefestigten Sätze (Protokoll mat).
function spanTotals(prefix){
  const s = { days:0, n:0, secs:0, mat:{ sv:0, es:0 } };
  Object.keys(DB.log || {}).filter(d => d.startsWith(prefix + '-')).forEach(d => {
    if (dayPracticed(d, 'sv') || dayPracticed(d, 'es')) s.days++;
    ['sv', 'es'].forEach(l => { const x = dayLog(d, l); s.n += x.n || 0; s.secs += x.secs || 0; s.mat[l] += x.mat || 0; });
  });
  return s;
}
// „an 31 Tagen geübt, 2.297 Aufgaben, …“ mit genau einem Punkt am Ende, auch nach „Min.“ (mat: Zahl; fehlt in gespeicherten
// Rundenenden vor 27.1.1)
const spanText = s => `an ${plural(s.days, 'Tag', 'Tagen')} geübt, ${s.n.toLocaleString('de-DE')} Aufgaben${s.secs ? `, ${fmtMin(s.secs).replace(/ /g, '\u00a0')}` : ''}${s.mat ? `, ${plural(s.mat, 'Satz', 'Sätze')} neu gefestigt` : ''}`.replace(/\.?$/, '.');
function calendarSvg(){
  const t = today(), first = lifeTotals().first;
  const since = first ? Math.floor(dayDiff(mondayOf(t), mondayOf(first)) / 7) + 1 : 1;
  // Seit Beginn (bis 24.142 höchstens drei Jahre: Danach stand unter dem Kalender eine andere Zahl als „Übungstage“ oben)
  const weeks = Math.max(17, since);
  const cell = 13, gap = 3, top = 14, step = cell + gap;
  const start = addDays(mondayOf(t), -7 * (weeks - 1)), free = streakData().free;
  // Geteilter Rand für „an beiden Sprachen etwas geübt“: oben links Schwedisch, unten rechts Spanisch (wie die gefüllte Kachel)
  let out = '<defs><linearGradient id="calpb" x1="0" y1="0" x2="1" y2="1"><stop offset=".5" style="stop-color:var(--sv)"/><stop offset=".5" style="stop-color:var(--es)"/></linearGradient></defs>', active = 0, total = 0, lastMonth = -1;
  for (let w = 0; w < weeks; w++) {
    const dw = dateOf(addDays(start, w * 7)), mo = dw.getMonth();
    // Beginnt der Monat erst eine Woche nach dem linken Rand, kein Name in der ersten Spalte: sonst standen „JulAug“ ineinander
    if (mo !== lastMonth) { if (w || weeks < 2 || dateOf(addDays(start, 7)).getMonth() === mo) out += `<text x="${w * step}" y="9">${MONTHS[mo]}${mo === 0 ? ' ' + String(dw.getFullYear()).slice(2) : ''}</text>`; lastMonth = mo; }
    for (let k = 0; k < 7; k++) {
      const ds = addDays(start, w * 7 + k);
      if (ds > t) continue;
      const sv = dayPracticed(ds, 'sv'), es = dayPracticed(ds, 'es'), n = sv || es;
      // Heute zählt erst, wenn geübt wurde: Der Tag läuft noch (wie in den Lernminuten)
      if (first && ds >= first && (ds !== t || n)) { total++; if (n) active++; }
      // Form = Einsatz (gefüllt: Tagwerk, Umriss: etwas geübt, gestrichelt: Pausetag), Farbe = Sprache, beide Sprachen geteilt
      const ts = doneIn(ds, 'sv'), te = doneIn(ds, 'es'), kind = DB.done[ds] ? 'd' : n ? 'p' : '';
      const x = w * step, y = top + k * step, lang = kind === 'd' ? (ts && te ? 'b' : ts ? 's' : te ? 'e' : sv && es ? 'b' : sv ? 's' : 'e') : sv && es ? 'b' : sv ? 's' : es ? 'e' : '';
      const state = `${ds === t ? ' now' : ''}${S.calDay === ds ? ' sel' : ''}`;
      if (kind === 'd' && lang === 'b') out += `<g data-a="calday" data-d="${ds}"><rect class="ds" x="${x}" y="${y}" width="${cell}" height="${cell}" rx="3"/><path class="de" d="M${x + cell} ${y + 1.5}V${y + cell - 3}Q${x + cell} ${y + cell} ${x + cell - 3} ${y + cell}H${x + 1.5}Z"/><rect class="ov${state}" x="${x}" y="${y}" width="${cell}" height="${cell}" rx="3"/></g>`;
      // Vor dem ersten Übungstag blass wie bei Lernminuten und Behalten (seit 24.144.0; vorher grau wie „nicht geübt“)
      else if (first && ds < first) out += `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="3" class="c0 pre"/>`;
      else out += `<rect data-a="calday" data-d="${ds}" x="${x}" y="${y}" width="${cell}" height="${cell}" rx="3" class="${kind ? kind + lang : 'c0'}${free.has(ds) && !n ? ' fr' : ''}${state}"/>`;
    }
  }
  const W = weeks * step - gap, H = top + 7 * step - gap;
  const days = ['Mo', 'Mi', 'Fr'].map((l, i) => `<text x="0" y="${top + i * 2 * step + cell - 2}">${l}</text>`).join('');
  return {
    svg:`<div class="calwrap"><svg class="cal cal-days" width="20" height="${H}" viewBox="0 0 20 ${H}" aria-hidden="true">${days}</svg><div class="calscroll" id="calscroll"><svg class="cal" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Übungstage">${out}</svg></div></div>`,
    active, total, first, scrollable:since > 20
  };
}
/* ---------- Lernminuten der letzten 14 Tage; Antippen zeigt, was an dem Tag lief (wie im Kalender) ---------- */
const MIN_LANGS = ['sv', 'es'];
// Summe über Tage je Sprache: Protokoll (Minuten, Aufgaben, neu, Wiederholungen, gefestigt) und Fehlerquellen (erste Versuche, Themen)
function actOf(days, l){
  const o = { n:0, secs:0, fresh:0, rev:0, revOk:0, mat:0, first:0, bad:0, tw:0, topics:{} };
  days.forEach(ds => {
    const x = dayLog(ds, l); ['n', 'secs', 'fresh', 'rev', 'revOk', 'mat'].forEach(k => { o[k] += x[k] || 0; });
    if (doneIn(ds, l)) o.tw++;
    const t = DB.tlog && DB.tlog[ds] && DB.tlog[ds][l]; if (!t) return;
    Object.keys(t).forEach(k => {
      const v = t[k]; if (!Array.isArray(v)) return;
      if (k.startsWith('t:')) { o.first += v[0]; o.bad += v[1]; }
      else if (k.startsWith('p:')) { const c = o.topics[k.slice(2)] = o.topics[k.slice(2)] || [0, 0]; c[0] += v[0]; c[1] += v[1]; }
    });
  });
  return o;
}
function minSpan(){
  const t = today();
  return Array.from({ length:14 }, (_, k) => { const ds = addDays(t, k - 13); return { key:ds, days:[ds] }; });
}
const minSecs = x => MIN_LANGS.reduce((a, l) => a + x.act[l].secs, 0);
// Minuten, wie sie dastehen: je Tag und Sprache gerundet (unter 30 s „<1“, zählt 0). Daraus Tageswert und Summe,
// damit die Zahlen über den Säulen die Summe oben ergeben und die Tageskarte die Zahl über ihrer Säule.
const minRound = secs => (secs >= 30 ? Math.round(secs / 60) : 0);
const minShown = x => MIN_LANGS.reduce((a, l) => a + minRound(x.act[l].secs), 0);
const minTasks = x => MIN_LANGS.reduce((a, l) => a + x.act[l].n, 0);
// Wie im Kalender: nichts vorgewählt; ein Tipp öffnet die Karte, ein zweiter auf dieselbe Säule schließt sie
function minPicked(data){ return S.minDay && data.some(x => x.key === S.minDay) ? S.minDay : null; }
function relDay(ds){ const k = dayDiff(today(), ds); return k === 0 ? 'heute' : k === 1 ? 'gestern' : k === 2 ? 'vorgestern' : ''; }
// Stunden (Anzahl Aufgaben je Stunde) als Zeitspannen: 7, 8, 21 → „7–9 und 21–22 Uhr“
function hourSpans(h){
  const hs = Object.keys(h || {}).map(Number).filter(k => h[k] > 0).sort((a, b) => a - b); if (!hs.length) return '';
  const out = []; let a = hs[0], b = hs[0];
  hs.slice(1).concat(null).forEach(x => { if (x === b + 1) { b = x; return; } out.push(`${a}–${b + 1}`); if (x != null) { a = x; b = x; } });
  return (out.length > 1 ? out.slice(0, -1).join(', ') + ' und ' + out[out.length - 1] : out[0]) + ' Uhr';
}
// Säulen in einer hellen Bahn: Jeder Tag hat seinen Platz, auch ohne Übung. Sprachen übereinander mit Fuge, kleine Anteile
// mindestens 3 px hoch. Pausetag gestrichelt wie im Kalender, Tage vor dem ersten Übungstag blass und nicht antippbar.
function minChart(data, sel, avg){
  const t = today(), H = 96, free = streakData().free;
  const mins = data.map(x => minSecs(x) / 60);
  // Skala mindestens eine Viertelstunde: Sechs Minuten sollen nicht wie eine volle Säule aussehen
  const max = Math.max(15, ...mins);
  const seg = (x, l) => (x.act[l].secs ? `<i class="m-${l}" style="height:${Math.max(3, x.act[l].secs / 60 / max * H).toFixed(1)}px"></i>` : '');
  const cols = data.map((x, i) => {
    const d = dateOf(x.key), mon = i && d.getDay() === 1 ? ' mon' : '', wd = `<span class="mcl">${WDAYS[d.getDay()]}</span>`;
    if (x.pre) return `<span class="mc pre${mon}" aria-hidden="true"><span class="mcv"></span><span class="mcb"></span>${wd}</span>`;
    const m = mins[i], shown = minShown(x), n = minTasks(x), unm = n > 0 && m === 0, fr = free.has(x.key) && !n;
    const what = unm ? 'geübt, ohne Zeitmessung' : shown ? fmtMin(shown * 60) : m ? 'unter 1 Min.' : fr ? 'Pausetag' : x.key === t ? 'noch nicht geübt' : 'nicht geübt';
    const val = unm ? '–' : shown || (m > 0 ? '<1' : '');
    return `<button type="button" class="mc${x.key === sel ? ' sel' : ''}${x.key === t ? ' now' : ''}${unm ? ' unm' : ''}${fr ? ' fr' : ''}${mon}" data-a="mpick" data-k="${x.key}" aria-pressed="${x.key === sel}" aria-label="${fmtDayShort(x.key)}: ${what}"><span class="mcv">${val}</span><span class="mcb">${seg(x, 'es')}${seg(x, 'sv')}</span>${wd}</button>`;
  }).join('');
  // Die Schnittlinie beginnt am ersten Übungstag (Spalten gleich breit, 3 px Abstand)
  const i0 = Math.max(0, data.findIndex(x => !x.pre)), left = i0 ? `left:calc(${i0} * (100% + 3px) / ${data.length});` : '';
  const line = avg ? `<span class="mavg" style="${left}top:${(17 + (1 - avg / max) * H).toFixed(1)}px" aria-hidden="true"></span>` : '';
  return `<div class="mchart" role="group" aria-label="Lernminuten pro Tag, letzte 14 Tage">${line}${cols}</div>`;
}
// Tag im Detail, gleich für Lernminuten und Kalender: Titel, darunter Datum und Uhrzeit,
// dann eine kleine Tabelle je Sprache. Das Quadrat folgt dem Kalender: gefüllt = Tagwerk, Rand = nur geübt.
const minVal = secs => (!secs ? '–' : secs < 30 ? '<1' : String(Math.round(secs / 60)));
function actTable(rows){
  const head = '<thead><tr><th scope="col"><span class="sr-only">Sprache</span></th><th scope="col">Min.</th><th scope="col">Aufgaben</th><th scope="col">richtig</th><th scope="col">neu</th></tr></thead>';
  const body = rows.map(({ l, a, tw }) => `<tr><th scope="row"><i class="sq ${tw ? 'd' : 'p'}${l === 'sv' ? 's' : 'e'}" aria-hidden="true"></i>${LANG[l].deName}${tw ? '<span class="sr-only">, Tagwerk erledigt</span>' : ''}</th><td>${minVal(a.secs)}</td><td>${a.n}</td><td>${!a.first ? '–' : a.first < 10 ? `${a.first - a.bad} von ${a.first}` : pct((a.first - a.bad) / a.first)}</td><td>${a.fresh}</td></tr>`).join('');
  return `<table class="dt">${head}<tbody>${body}</tbody></table>`;
}
// Themen mit den meisten Fehlern, über beide Sprachen; antippen öffnet das Themenblatt in der Sprache des Themas
function errLine(rows){
  const all = [];
  rows.forEach(({ l, a }) => Object.entries(a.topics).forEach(([id, v]) => { if (v[1] > 0) all.push({ l, id, bad:v[1], n:v[0] }); }));
  const top = all.sort((x, y) => y.bad - x.bad || y.n - x.n).slice(0, 2).map(x => { const tr = trapMeta(x.l, x.id); return !tr ? '' : tr.id === 'eigene' ? esc(tr.label) : `<button type="button" class="term" data-a="topic" data-l="${x.l}" data-t="${tr.id}">${esc(keepHyph(tr.label))}</button>`; }).filter(Boolean);
  return top.length ? `<p class="dc-x">Fehler bei ${top.length > 1 ? `${top[0]} und ` : ''}${nobr(`${top[top.length - 1]}.`)}</p>` : '';
}
function detailCard(title, sub, rows, empty, extra){
  return `<div class="dcard" aria-live="polite"><p class="dc-h">${title}</p>${sub ? `<p class="dc-s">${sub}</p>` : ''}${rows.length ? actTable(rows) + errLine(rows) : `<p class="dc-n">${empty}</p>`}${extra || ''}</div>`;
}
function dayCard(ds){
  const rows = MIN_LANGS.filter(l => dayPracticed(ds, l)).map(l => ({ l, a:actOf([ds], l) })).map(r => Object.assign(r, { tw:r.a.tw > 0 }));
  const rel = relDay(ds), hours = rows.length ? hourSpans(DB.tlog && DB.tlog[ds] && DB.tlog[ds].h) : '';
  const title = rel ? rel[0].toUpperCase() + rel.slice(1) : fmtDayLong(ds);
  const sub = [rel ? fmtDayLong(ds) : '', hours].filter(Boolean).join(' · ');
  const empty = ds === today() ? 'Noch nicht geübt.' : streakData().free.has(ds) ? 'Pausetag, die Serie lief weiter.' : 'Nicht geübt.';
  // Etappen dieses Tages, wie in „Dein Weg“
  const ms = wayEvents().done.filter(e => e.d === ds);
  const extra = ms.length ? `<ul class="dc-m">${ms.map(e => `<li><i class="sq rl-${e.l || 'x'}-sq" aria-hidden="true"></i>${esc(e.t)}${e.l ? ` <span class="wl-lang">${LANG[e.l].deName}</span>` : ''}</li>`).join('')}</ul>` : '';
  // Über 400 Tage zurück gibt es nur noch Sprache und Tagwerk, keine Zahlen des Tages
  if (archDay(ds)) return detailCard(title, sub, [], `Geübt: ${rows.map(r => `${LANG[r.l].deName}${doneIn(ds, r.l) ? ' mit Tagwerk' : ''}`).join(', ')}.`, extra);
  return detailCard(title, sub, rows, empty, extra);
}
// Lernzeit je Monat (seit 24.144.0): Protokoll und Monatssummen zusammen, je Sprache Sekunden, Aufgaben, neue Sätze, Übungstage
// (aus den Zeichen je Tag, sonst unbekannt) und Tagwerke; lückenlos vom ersten Monat bis jetzt
function monthStats(){
  const first = lifeTotals().first; if (!first) return [];
  const by = {}, L = () => ({ secs:0, n:0, fresh:0, mat:0, days:0, tw:0 }), M = ym => by[ym] = by[ym] || { ym, days:0, sv:L(), es:L() };
  Object.keys(DB.log).forEach(d => {
    const o = M(d.slice(0, 7)); let any = false;
    ['sv', 'es'].forEach(l => { if (!dayPracticed(d, l)) return; any = true; const x = dayLog(d, l), a = o[l]; a.secs += x.secs || 0; a.n += x.n || 0; a.fresh += x.fresh || 0; a.mat += x.mat || 0; a.days++; });
    if (any) o.days++;
  });
  Object.entries((DB.logArch && DB.logArch.m) || {}).forEach(([ym, A]) => {
    const o = M(ym); o.days += A.days || 0;
    ['sv', 'es'].forEach(l => { const x = A[l] || {}, a = o[l]; a.secs += x.secs || 0; a.n += x.n || 0; a.fresh += x.fresh || 0; a.mat += x.mat || 0; if (A.p) a.days += [...A.p].filter(c => c === 'b' || c === (l === 'sv' ? 's' : 'e')).length; else a.noDays = true; });
  });
  Object.keys(DB.done || {}).forEach(d => { const o = DB.done[d] && by[d.slice(0, 7)]; if (o) ['sv', 'es'].forEach(l => { if (doneIn(d, l)) o[l].tw++; }); });
  const out = [], end = today().slice(0, 7);
  for (let ym = first.slice(0, 7); ym <= end; ym = nextYm(ym)) out.push(by[ym] || M(ym));
  return out;
}
const nextYm = ym => { const y = Number(ym.slice(0, 4)), m = Number(ym.slice(5)); return m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, '0')}`; };
const prevYm = ym => { const y = Number(ym.slice(0, 4)), m = Number(ym.slice(5)); return m === 1 ? `${y - 1}-12` : `${y}-${String(m - 1).padStart(2, '0')}`; };
const ymName = ym => `${MONTHS_FULL[Number(ym.slice(5)) - 1]} ${ym.slice(0, 4)}`;
// Stunden kurz: unter 10 mit einer Stelle hinter dem Komma
const hrsTxt = secs => { const h = secs / 3600; return h >= 9.95 ? Math.round(h).toLocaleString('de-DE') : h.toFixed(1).replace('.', ','); };
function monthChart(data, sel, avg){
  const H = 96, t = today().slice(0, 7), hrs = data.map(o => o.pre ? 0 : (o.sv.secs + o.es.secs) / 3600), max = Math.max(1, ...hrs);
  const seg = (o, l) => (o[l].secs ? `<i class="m-${l}" style="height:${Math.max(3, o[l].secs / 3600 / max * H).toFixed(1)}px"></i>` : '');
  const cols = data.map((o, i) => {
    const m = Number(o.ym.slice(5)), jan = m === 1 && i ? ' mon' : '', lab = `<span class="mcl">${m === 1 ? o.ym.slice(0, 4) : MONTHS[m - 1]}</span>`;
    if (o.pre) return `<span class="mc pre${jan}" aria-hidden="true"><span class="mcv"></span><span class="mcb"></span>${lab}</span>`;
    const h = hrs[i], val = h >= 0.05 ? hrsTxt(h * 3600) : '';
    return `<button type="button" class="mc${o.ym === sel ? ' sel' : ''}${o.ym === t ? ' now' : ''}${jan}" data-a="mopick" data-k="${o.ym}" aria-pressed="${o.ym === sel}" aria-label="${ymName(o.ym)}: ${h >= 0.05 ? fmtMin(h * 3600) : 'nicht geübt'}"><span class="mcv">${val}</span><span class="mcb">${seg(o, 'es')}${seg(o, 'sv')}</span>${lab}</button>`;
  }).join('');
  const i0 = Math.max(0, data.findIndex(o => !o.pre)), left = i0 ? `left:calc(${i0} * (100% + 3px) / ${data.length});` : '';
  const line = avg ? `<span class="mavg" style="${left}top:${(17 + (1 - avg / max) * H).toFixed(1)}px" aria-hidden="true"></span>` : '';
  const chart = `<div class="mchart moc" role="group" aria-label="Lernzeit je Monat"${data.length > 12 ? ` style="width:${(data.length / 9.5 * 100).toFixed(2)}%"` : ''}>${line}${cols}</div>`;
  return data.length > 12 ? `<div class="rtscroll" id="moscroll">${chart}</div>` : chart;
}
function monthDetail(o){
  const langs = ['sv', 'es'].filter(l => o[l].secs || o[l].n || o[l].tw);
  // Seit 27.1.3 Sprachen als Spalten wie in „Jahr für Jahr“, mit Aufgaben und neu gefestigt
  const v = n => (n ? n.toLocaleString('de-DE') : '–');
  /** @type {[string, (a:any) => string][]} */
  const table = [['Übungstage', a => (a.noDays ? '–' : v(a.days))], ['Tagwerke', a => v(a.tw)], ['Aufgaben', a => v(a.n)], ['Stunden', a => (a.secs ? hrsTxt(a.secs) : '–')], ['Neue Sätze', a => v(a.fresh)], ['Neu gefestigt', a => v(a.mat)]];
  const rows = table.map(([lab, f]) => `<tr><th scope="row">${lab}</th>${langs.map(l => `<td>${f(o[l])}</td>`).join('')}</tr>`).join('');
  const sub = o.days ? `${plural(o.days, 'Übungstag', 'Übungstage')}${o.ym === today().slice(0, 7) ? ', der Monat läuft noch' : ''}` : '';
  return `<div class="dcard" aria-live="polite"><p class="dc-h">${ymName(o.ym)}</p>${sub ? `<p class="dc-s">${sub}</p>` : ''}${langs.length ? `<table class="dt yt"><thead><tr><th scope="col"><span class="sr-only">Zahl</span></th>${langs.map(l => `<th scope="col"><i class="sq rl-${l}-sq" aria-hidden="true"></i>${LANG[l].deName}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>` : '<p class="dc-n">Nicht geübt.</p>'}</div>`;
}
function monthsHtml(data){
  const t = today().slice(0, 7), first = data[0].ym;
  // Mindestens sechs Plätze, davor blass wie bei den Lernminuten
  let pad = data.slice(); while (pad.length < 6) { const ym = prevYm(pad[0].ym); pad.unshift({ ym, pre:true, days:0, sv:{ secs:0 }, es:{ secs:0 } }); }
  const sel = S.moMonth && data.some(o => o.ym === S.moMonth) ? S.moMonth : null;
  const total = data.reduce((a, o) => a + o.sv.secs + o.es.secs, 0);
  // Schnitt über volle Monate: ohne den laufenden und ohne einen angefangenen ersten
  const full = data.filter(o => o.ym !== t && !(o.ym === first && lifeTotals().first.slice(8) !== '01'));
  const avg = full.length >= 2 ? full.reduce((a, o) => a + o.sv.secs + o.es.secs, 0) / full.length / 3600 : 0;
  const act = data.filter(o => o.sv.secs + o.es.secs > 0 || o.days > 0).length;
  const kp = [[hrsTxt(total), `Stunden seit ${MONTHS[Number(first.slice(5)) - 1]} ${first.slice(0, 4)}`], [`${act} von ${data.length}`, 'Monaten geübt'], [avg ? hrsTxt(avg * 3600) : '–', 'Stunden pro Monat']];
  const key = `<p class="legend keyrow mkey">${activeLangs().length > 1 ? '<span><i class="sq m-sv"></i>Schwedisch</span><span><i class="sq m-es"></i>Spanisch</span>' : ''}${avg ? '<span><i class="mavgk"></i>Schnitt pro Monat</span>' : ''}</p>`;
  return `<div class="kpis mk">${kp.map(([v, lab]) => `<div><b>${v}</b><span>${lab}</span></div>`).join('')}</div>${monthChart(pad, sel, avg)}${key.includes('<span>') ? key : ''}${sel ? monthDetail(data.find(o => o.ym === sel)) : ''}`;
}
function minutesHtml(){
  const first = lifeTotals().first;
  // Je Monat nach acht Wochen (seit 24.144.0; vorher gab es die Lernzeit über Monate nur als „Stärkster Monat“ in „Jahr für Jahr“)
  const canM = !!first && dayDiff(today(), first) >= 56, mo = canM ? monthStats() : [], modeM = canM && S.minMode === 'm';
  const mseg = canM ? `<div class="seg2 pcr" role="radiogroup" aria-label="Zeitraum">${[['d', 'Letzte 14 Tage'], ['m', 'Je Monat']].map(([v, l]) => `<button type="button" role="radio" aria-checked="${(modeM ? 'm' : 'd') === v}" data-a="minmode" data-v="${v}">${l}</button>`).join('')}</div>` : '';
  if (modeM) return `<h2 class="grp">Lernzeit</h2>${mseg}<div class="chart mins">${monthsHtml(mo)}</div>`;
  const data = minSpan().map(x => Object.assign(x, { pre:!!first && x.key < first, act:Object.fromEntries(MIN_LANGS.map(l => [l, actOf(x.days, l)])) }));
  if (!data.some(x => minTasks(x) > 0) && !Object.keys(DB.log).some(k => MIN_LANGS.some(l => (dayLog(k, l).secs || 0) > 0))) return '';
  const sel = minPicked(data), t = today();
  // Summe aus den angezeigten Tageswerten. Es zählen die Tage ab dem ersten Übungstag (wie im Kalender), heute erst,
  // wenn schon geübt wurde: Der Tag läuft noch. Der Schnitt teilt durch alle diese Tage, auch die ohne Übung.
  const total = data.reduce((a, x) => a + minShown(x), 0) * 60, big = bigTime;
  const span = data.filter(x => !x.pre && (x.key !== t || minTasks(x) > 0 || minShown(x) > 0)).length;
  const prDays = data.filter(x => minTasks(x) > 0 || minShown(x) > 0).length, measured = data.some(x => minSecs(x) > 0);
  const avg = span ? total / span : 0, ch = minChart(data, sel, span >= 3 && total ? avg / 60 : 0);
  const [tv, tu] = big(total), [av, au] = big(avg);
  const none = !prDays && !measured;
  const kp = [[measured || none ? tv : '–', tu], [`${prDays} von ${span}`, span === 1 ? 'Tag geübt' : 'Tagen geübt'], [measured || none ? av : '–', `${au} pro Tag`]];
  // Vergleich mit den 14 Tagen davor, wenn damals schon geübt wurde
  let prevTxt = '';
  const f = first, pStart = addDays(t, -27);
  if (f && f <= pStart) {
    let ps = 0; for (let k = 0; k < 14; k++) MIN_LANGS.forEach(l => { ps += minRound(dayLog(addDays(pStart, k), l).secs || 0) * 60; });
    const [pv, pu] = big(ps);
    prevTxt = ps ? `Die 14 Tage davor: ${pv} ${pu}.` : 'Die 14 Tage davor: nicht geübt.';
  }
  const avgKey = span >= 3 && total ? '<span><i class="mavgk"></i>Schnitt pro Tag</span>' : '';
  // Gestrichelte Säule = Pausetag wie im Kalender; bis 24.73 dort ohne Erklärung
  const free = streakData().free, freeKey = data.some(x => !x.pre && free.has(x.key) && !minTasks(x)) ? '<span><i class="sq c0 fr"></i>Pausetag</span>' : '';
  const key = none ? '' : activeLangs().length > 1 ? `<p class="legend keyrow mkey"><span><i class="sq m-sv"></i>Schwedisch</span><span><i class="sq m-es"></i>Spanisch</span>${avgKey}${freeKey}</p>` : avgKey || freeKey ? `<p class="legend keyrow mkey">${avgKey}${freeKey}</p>` : '';
  const unm = data.some(x => minTasks(x) > 0 && !minSecs(x)) ? '<p class="legend">„–“: geübt, noch ohne Zeitmessung.</p>' : '';
  return `<h2 class="grp">${canM ? 'Lernzeit' : 'Lernzeit, letzte 14 Tage'}</h2>${mseg}<div class="chart mins">
    <div class="kpis mk">${kp.map(([v, lab]) => `<div><b>${v}</b><span>${lab}</span></div>`).join('')}</div>
    ${prevTxt ? `<p class="legend mprev">${prevTxt}</p>` : ''}
    ${ch}${key}${unm}
    ${sel ? dayCard(sel) : none ? '<p class="legend mhint">In den letzten 14 Tagen nicht geübt.</p>' : ''}
  </div>`;
}
// Wiederholungen und neue Sätze je Tag (seit 24.127.0, Gestalt seit 24.128.0 wie die Lernminuten): links die letzten sieben Tage
// aus dem Tageslog (rev: fällige Sätze beim ersten Versuch, revOk: davon gewusst, fresh: neue), rechts die sieben der Vorschau
// (reviewPlan: n kommt dran, fresh neu; wait wartet und steht nicht in der Säule, es kommt an diesem Tag ja nicht dran).
// Gestapelt von unten: wiederholt, davon falsch (rot), neu (heller). Die Zahl darüber zählt die Sätze des Tages.
// Skala: voll ist ein volles Tagwerk, Obergrenze der Wiederholungen und die neuen Sätze der Länge (bei „Normal“ 20 + 6), höher
// nur, wenn ein Tag mehr hatte (Extrarunden). Die Obergrenze als Linie über alle Säulen wie der Schnitt bei den Lernminuten,
// nur wenn ein Tag sie erreicht. Antippen zeigt den Tag als Karte wie bei den Lernminuten; ein zweiter Tipp schließt.
const FC_H = 96;
function pastDays(lang, from){
  return Array.from({ length:7 }, (_, k) => { const ds = addDays(from, k - 7), x = dayLog(ds, lang);
    return { ds, past:true, rev:x.rev || 0, bad:Math.max(0, (x.rev || 0) - (x.revOk || 0)), fresh:x.fresh || 0 }; });
}
const fcDayName = (ds, cap) => { const t = today(), k = dayDiff(ds, t), w = k === 0 ? 'heute' : k === 1 ? 'morgen' : k === -1 ? 'gestern' : '';
  return w ? (cap ? w[0].toUpperCase() + w.slice(1) : w) : Math.abs(k) < 7 && k > 0 ? WDAYS_FULL[dateOf(ds).getDay()] : fmtDayLong(ds); };
function fcDayText(f, first){
  const rev = f.past ? f.rev : f.n, parts = [];
  if (rev) parts.push(`${first || f.past ? '' : 'etwa '}${plural(rev, 'Wiederholung', 'Wiederholungen')}${f.bad ? `, davon ${f.bad} vergessen` : ''}${f.wait ? `, ${f.wait} ${f.wait === 1 ? 'wartet' : 'warten'}` : ''}`);
  else if (f.wait) parts.push(`${f.wait} ${f.wait === 1 ? 'wartet' : 'warten'}`);
  if (f.fresh) parts.push(`${!parts.length && !first && !f.past ? 'etwa ' : ''}${plural(f.fresh, 'neuer Satz', 'neue Sätze')}`);
  return `${fcDayName(f.ds, true)}: ${parts.length ? parts.join('; ') : f.past ? 'nicht geübt' : 'nichts fällig'}`;
}
// Karte zum angetippten Tag, wie dayCard bei den Lernminuten: Titel, Datum, eine Zeile Zahlen
function fcDayCard(f, first){
  const title = fcDayName(f.ds, true), long = fmtDayLong(f.ds), how = f.past ? 'geübt' : 'geplant';
  // Steht der Wochentag schon im Titel, darunter nur das Datum
  const cols = f.past ? [['wiederholt', f.rev], ['davon falsch', f.bad], ['neu', f.fresh]] : [['wiederholt', f.n], ['neu', f.fresh], ['warten', f.wait]];
  const sub = title === long ? how : WDAYS_FULL.includes(title) ? `${fmtDayShort(f.ds)} · ${how}` : `${long} · ${how}`;
  return `<div class="dcard" aria-live="polite"><p class="dc-h">${esc(title)}</p><p class="dc-s">${esc(sub)}</p>${f.past && !f.rev && !f.fresh ? '<p class="dc-n">Nicht geübt.</p>'
    : `<table class="dt"><thead><tr><th scope="col"><span class="sr-only">Sätze</span></th>${cols.map(([l]) => `<th scope="col">${l}</th>`).join('')}</tr></thead><tbody><tr><th scope="row">Sätze</th>${cols.map(([, v]) => `<td>${v}</td>`).join('')}</tr></tbody></table>`}</div>`;
}
function forecastHtml(fc, past){
  past = past || [];
  const cols = past.concat(fc), t = today();
  if (cols.every(f => !(f.n || f.rev || f.wait || f.fresh))) return '<div class="chart"><p class="stat">In den nächsten sieben Tagen ist nichts fällig.</p></div>';
  const cap = fc[0].max, rev = f => (f.past ? f.rev : f.n), sum = f => rev(f) + f.fresh;
  const full = Math.max(cap + size().newPer, ...cols.map(sum)), sel = S.fcDay && cols.some(f => f.ds === S.fcDay) ? S.fcDay : null;
  const seg = (cls, v) => (v > 0 ? `<i class="${cls}" style="height:${Math.max(3, v / full * FC_H).toFixed(1)}px"></i>` : '');
  const html = cols.map((f, i) => {
    // Von oben, damit das oberste Segment gerundet ist (.mcb > i:first-child): neu, vergessen, gewusst
    const bar = seg('k-new', f.fresh) + seg('k-bad', f.bad || 0) + seg('k-rev', rev(f) - (f.bad || 0));
    const cls = `mc${f.ds === sel ? ' sel' : ''}${f.ds === t ? ' now' : ''}${i === past.length && past.length ? ' f0' : ''}`;
    return `<button type="button" class="${cls}" data-a="fcpick" data-k="${f.ds}" aria-pressed="${f.ds === sel}" aria-label="${esc(fcDayText(f, f === fc[0]))}"><span class="mcv">${sum(f) || ''}</span><span class="mcb">${bar}</span><span class="mcl">${WDAYS[dateOf(f.ds).getDay()]}</span></button>`;
  }).join('');
  const capHit = cols.some(f => rev(f) >= cap);
  const line = capHit ? `<span class="mavg" style="top:${(17 + (1 - cap / full) * FC_H).toFixed(1)}px" aria-hidden="true"></span>` : '';
  const anyBad = past.some(f => f.bad), anyNew = cols.some(f => f.fresh), last = fc[fc.length - 1];
  const key = `<p class="legend keyrow mkey"><span><i class="sq k-rev"></i>wiederholt</span>${anyBad ? '<span><i class="sq k-bad"></i>davon falsch</span>' : ''}${anyNew ? '<span><i class="sq k-new"></i>neu</span>' : ''}${capHit ? `<span><i class="mavgk"></i><span class="kt">${termBtn('obergrenze', 'Obergrenze')} ${cap} Wiederholungen</span></span>` : ''}</p>`;
  // Rückstand: was fällig ist und nicht drankommt (über der Obergrenze), am ersten geplanten Tag, am Tag mit dem
  // meisten (wenn er dazwischen liegt) und am letzten.
  const when = f => (f.ds === addDays(t, 7) ? 'in einer Woche' : `am ${WDAYS_FULL[dateOf(f.ds).getDay()]}`);
  const peak = fc.reduce((a, f) => (f.wait > a.wait ? f : a), fc[0]), mid = peak !== fc[0] && peak !== last && peak.wait > last.wait;
  const wait = fc.some(f => f.wait) ? `<p class="legend">Wegen der Obergrenze ${fc[0].wait === 1 ? 'wartet' : 'warten'} ${fcDayName(fc[0].ds)} ${fc[0].wait ? plural(fc[0].wait, 'Satz', 'Sätze') : 'keine Sätze'}, ${mid ? `${when(peak)} etwa ${peak.wait}, ` : ''}${when(last)} ${last.wait ? `${mid ? 'noch ' : ''}etwa ${last.wait}` : 'keine mehr'}.</p>` : '';
  const pick = sel ? cols.find(f => f.ds === sel) : null;
  return `<div class="chart"><div class="mchart fchart" role="group" aria-label="Wiederholungen und neue Sätze, letzte und nächste sieben Tage">${line}${html}</div>${key}${wait}${pick ? fcDayCard(pick, pick === fc[0]) : ''}</div>`;
}
// Die nächsten sieben Tagwerke (reviewPlan): ab heute, ist das heutige erledigt, ab morgen. n kommt dran, wait wartet.
function forecast(lang){
  const t = today(), from = doneIn(t, lang) ? addDays(t, 1) : t;
  return reviewPlan(lang, from, 7).map(p => Object.assign(p, {
    label:p.ds === t ? 'heute' : p.ds === addDays(t, 1) ? 'morgen' : WDAYS[dateOf(p.ds).getDay()],
    long:p.ds === t ? 'Heute' : p.ds === addDays(t, 1) ? 'Morgen' : WDAYS_FULL[dateOf(p.ds).getDay()]
  }));
}
/* ---------- Behalten (neu gegliedert in 24.141.0) ---------- */
// Oben die Quote der letzten 30 Tage mit dem Urteil gegen das Ziel 90 % in einer Zeile, darunter was sie zählt. Dann je Woche
// eine Säule seit Beginn (mehr als acht Wochen: zum Wischen, die jüngste im Bild), mit dem, was der Plan erwartet, als Strich.
// Darunter eine Tabelle: frei übersetzt und Lücke/Wortkästchen, gefestigt und im Aufbau, zusammen; je fällig, gewusst, erwartet.
// Antippen einer Woche zeigt sie in der Tabelle, ein zweiter Tipp wieder die 30 Tage. Bis 24.140 stand unter den Säulen ein Absatz
// mit allgemeinen Gründen („Am Umfang des Tagwerks liegt das kaum …“, „Meine ist auch richtig“); jetzt zeigen die Zahlen, wo es
// hakt. Übungsform und Erwartung zählt die App seit 24.141.0 (revR, revF in DB.log), für frühere Tage fehlen sie.
// Summen über Tage. full: Jeder Tag mit Wiederholungen hat die neuen Felder; sonst stehen Übungsform und Erwartung nicht da,
// statt nur über einen Teil der Tage gerechnet zu werden.
// Seit 26.12.9 nach Lagen (lageOf in part_check.js): Die große Zahl, die Säulen und das Urteil zählen nur Sätze, die beim letzten Mal
// saßen (kn). Bis dahin standen „73 %, deutlich unter dem Ziel“ da, während diese Sätze zu 87 % saßen: Die erste freie Übersetzung
// und der Versuch nach einem Fehler sind schwer, aber kein Vergessen; sie stehen als eigene Zeilen in der Tabelle. Wo die Tage
// keine Lagen haben (ältere Stände), bleibt die Ansicht wie vorher.
function retSum(lang, days){
  /** @type {any} */
  const z = { n:0, ok:0, m:0, mOk:0, R:0, f:0, fOk:0, fR:0, mR:0, full:true, lg:[0, 0, 0, 0, 0, 0], lage:true };
  days.forEach(d => {
    const x = dayLog(d, lang); if (!x.rev) return;
    z.n += x.rev; z.ok += x.revOk || 0; z.m += x.revM || 0; z.mOk += x.revMOk || 0;
    if (x.lg) z.lg = logSum(z.lg, x.lg); else z.lage = false;
    if (x.revR == null) { z.full = false; return; }
    z.R += x.revR; z.f += x.revF || 0; z.fOk += x.revFOk || 0; z.fR += x.revFR || 0; z.mR += x.revMR || 0;
  });
  if (!z.n) z.full = false;
  if (!z.n || !z.full) z.lage = false;
  const [a, aOk, aR, e, eOk, eR] = z.lg;
  z.kn = z.lage ? { n:z.n - a - e, ok:z.ok - aOk - eOk, R:z.R - aR - eR } : { n:z.n, ok:z.ok, R:z.R };
  return z;
}
const last30 = () => daysFrom(addDays(today(), -29), 30);
// Nur Tage mit Lagen: Ein einzelner ohne sie (am Tag des Updates war schon ein Tagwerk offen) zählt nicht mit, statt dass seinetwegen
// die ganze Zeit wieder gemischt dasteht. Unter zehn gewussten Sätzen null.
function retLage(lang, days){
  const has = d => dayLog(d, lang).lg != null, z = retSum(lang, days.filter(has));
  return z.lage && z.kn.n >= RT_MIN ? { z, from:days.find(has), skip:days.filter(d => d > days.find(has) && dayLog(d, lang).rev && !has(d)) } : null;
}
// Letzte 30 Tage nach Lagen, ab dem ersten Tag mit ihnen; sonst wie vor 26.12.9 (ab dem ersten Tag mit der Erwartung)
function retRecent(lang){
  const d30 = last30(), a = retLage(lang, d30), older = from => d30.some(d => d < from && dayLog(d, lang).rev);
  if (a) return { z:a.z, from:older(a.from) ? a.from : null, skip:a.skip };
  const z = retSum(lang, d30), from = d30.find(d => dayLog(d, lang).revR != null), zs = !z.full && from ? retSum(lang, d30.filter(d => d >= from)) : null;
  return zs && zs.full && zs.n >= RT_MIN ? { z:zs, from, skip:[] } : { z, from:null, skip:[] };
}
// Die Zahl für Kopf und Kachel: { n, ok } der gewussten Lage, ohne Lagen alle Wiederholungen der 30 Tage
function retHead(lang){
  const r = retRecent(lang), k = r.z.lage ? r.z.kn : { n:sumLog(lang, 30, 'rev'), ok:sumLog(lang, 30, 'revOk') };
  return { n:k.n, ok:k.ok, lage:r.z.lage };
}
const daysFrom = (from, n) => Array.from({ length:n }, (_, k) => addDays(from, k));
// Wochen seit der ersten Woche mit Wiederholungen im Protokoll (400 Tage), mindestens acht Plätze; davor blass wie bei den Lernminuten
function retWeeks(lang){
  const mo = mondayOf(today()), first = Object.keys(DB.log).filter(d => dayLog(d, lang).rev).sort()[0];
  const start = first ? mondayOf(first) : mo, from = start < addDays(mo, -49) ? start : addDays(mo, -49), out = [];
  for (let w = from; w <= mo; w = addDays(w, 7)) { const days = daysFrom(w, 7), a = retLage(lang, days); out.push({ mon:w, pre:w < start, z:a ? a.z : retSum(lang, days) }); }
  return out;
}
const RT_H = 96, RT_MIN = 10;
const retWeekLabel = mon => { const d = dateOf(mon); return `${d.getDate()}.${d.getMonth() + 1}.`; };
const retWeekName = mon => { const mo = mondayOf(today()); return mon === mo ? 'Diese Woche' : mon === addDays(mo, -7) ? 'Letzte Woche' : `Woche ab ${fmtDM(mon)}`; };
// Säulen je Woche wie bei den Lernminuten (seit 24.128.0 ab 0 %, grün ab 80, darunter gelb, Ziel als Linie); seit 24.141.0 antippbar,
// mit „erwartet“ als Strich in der Säule, und über acht Wochen hinaus zum Wischen statt nur der letzten acht
function retChart(W, sel){
  const mo = mondayOf(today());
  const cols = W.map(w => {
    const lab = retWeekLabel(w.mon), z = Object.assign({ full:w.z.full }, w.z.kn);
    if (w.pre) return `<span class="mc pre" aria-hidden="true"><span class="mcv"></span><span class="mcb"></span><span class="mcl">${lab}</span></span>`;
    const p = z.n ? z.ok / z.n : 0, few = z.n < RT_MIN, E = z.full ? z.R / 1000 / z.n : null;
    const aria = `${retWeekName(w.mon)}: ${few ? (z.n ? `nur ${plural(z.n, 'Wiederholung', 'Wiederholungen')}` : 'keine Wiederholungen') : `${pct(p)} gewusst, ${z.ok} von ${z.n}${E != null ? `, erwartet ${pct(E)}` : ''}`}`;
    const bar = few ? '' : `<i class="${p < 0.8 ? 'k-low' : 'k-ok'}" style="height:${(p * RT_H).toFixed(1)}px"></i>${E != null ? `<b class="rexp" style="bottom:${(E * RT_H).toFixed(1)}px"></b>` : ''}`;
    const tag = z.n ? 'button' : 'span';
    return `<${tag}${z.n ? ` type="button" data-a="rtpick" data-k="${w.mon}" aria-pressed="${w.mon === sel}"` : ''} class="mc${w.mon === sel ? ' sel' : ''}${w.mon === mo ? ' now' : ''}" aria-label="${esc(aria)}"><span class="mcv">${few ? '–' : Math.round(p * 100)}</span><span class="mcb">${bar}</span><span class="mcl">${lab}</span></${tag}>`;
  }).join('');
  // Zum Wischen: achteinhalb Säulen breit im Bild, die halbe links zeigt, dass es weitergeht
  const long = W.length > 8, chart = `<div class="mchart rtchart" role="group" aria-label="Behalten je Woche"${long ? ` style="width:${(W.length / 8.5 * 100).toFixed(2)}%"` : ''}><span class="mavg" style="top:${(17 + 0.1 * RT_H).toFixed(1)}px" aria-hidden="true"></span>${cols}</div>`;
  return long ? `<div class="rtscroll" id="rtscroll">${chart}</div>` : chart;
}
// Tabelle nach Lagen (seit 26.12.9); „davon gefestigt“, sobald gefestigte Sätze fällig waren: ob sie nach drei Wochen wirklich sitzen
function retLageTable(z, title){
  const [a, aOk, aR, e, eOk, eR] = z.lg, row = (label, n, ok, R, cls) => (n ? `<tr${cls ? ` class="${cls}"` : ''}><th scope="row">${label}</th><td>${n}</td><td>${pct(ok / n)}</td><td>${pct(R / 1000 / n)}</td></tr>` : '');
  const body = row('Zuletzt gewusst', z.kn.n, z.kn.ok, z.kn.R) + row(`davon ${termBtn('gefestigt', 'gefestigt')}`, z.m, z.mOk, z.mR, 'rt-in') + row('Nach einem Fehler', e, eOk, eR) + row(termBtn('erstmalsfrei', 'Erstmals frei'), a, aOk, aR) + row('Zusammen', z.n, z.ok, z.R, 'rt-sum');
  return `<div class="rtdet" aria-live="polite"><p class="dc-h">${esc(title)}</p><table class="dt rtt"><thead><tr><th scope="col"><span class="sr-only">Lage</span></th><th scope="col">fällig</th><th scope="col">gewusst</th><th scope="col">${termBtn('erwartet', 'erwartet')}</th></tr></thead><tbody>${body}</tbody></table></div>`;
}
// Ältere Tage ohne Lagen: Zeilen nur mit Wiederholungen; Übungsform und „erwartet“ nur, wenn die Tage vollständig sind
function retTable(z, title, always){
  if (z.lage) return retLageTable(z, title);
  const col = z.full, row = (label, n, ok, R, cls) => (n ? `<tr${cls ? ` class="${cls}"` : ''}><th scope="row">${label}</th><td>${n}</td><td>${pct(ok / n)}</td>${col ? `<td>${pct(R / 1000 / n)}</td>` : ''}</tr>` : '');
  // Je eine Aufteilung nur, wenn beide Teile Wiederholungen haben; sonst stünde dieselbe Zeile zweimal da
  const form = col && z.f && z.n - z.f, stand = z.m && z.n - z.m;
  // Ohne Aufteilung stünde nur „Zusammen“ da, dieselben Zahlen wie oben: dann keine Tabelle (außer für eine gewählte Woche)
  if (!form && !stand && !always) return '';
  const body = (form ? row('Frei übersetzt', z.f, z.fOk, z.fR) + row('Lücke, Wortkästchen', z.n - z.f, z.ok - z.fOk, z.R - z.fR) : '')
    + (stand ? row(termBtn('gefestigt', 'Gefestigt'), z.m, z.mOk, z.mR, form ? 'rt-g' : '') + row('Im Aufbau', z.n - z.m, z.ok - z.mOk, z.R - z.mR) : '')
    + row('Zusammen', z.n, z.ok, z.R, form || stand ? 'rt-sum' : '');
  return `<div class="rtdet" aria-live="polite"><p class="dc-h">${esc(title)}</p><table class="dt rtt"><thead><tr><th scope="col"><span class="sr-only">Wiederholungen</span></th><th scope="col">fällig</th><th scope="col">gewusst</th>${col ? `<th scope="col">${termBtn('erwartet', 'erwartet')}</th>` : ''}</tr></thead><tbody>${body}</tbody></table></div>`;
}
// Urteil (seit 24.135.0): mit der Wahrscheinlichkeit, dass die wahre Quote unter 90 % liegt (pLow, Beta-Verteilung mit
// Jeffreys-Prior), ab 95 % Sicherheit in eine Richtung. Seit 24.141.0 eine Zeile neben der Zahl statt eines Absatzes.
function retVerdict(ret, pLow){
  if (pLow >= 0.95) return `${ret < 0.8 ? 'deutlich ' : ''}unter dem Ziel von 90 %`;
  if (pLow <= 0.05 && ret > 0.95) return 'deutlich über dem Ziel von 90 %';
  if (pLow > 0.05 && (ret < 0.8 || ret > 0.95)) return 'Ziel 90 %, für ein Urteil noch zu wenige';
  return 'im Plan, Ziel 90 %';
}
function retHtml(lang, ret, n, ok, pLow, lage){
  const W = retWeeks(lang), cur = W.find(w => w.mon === S.rtWeek && w.z.n);
  // Tabelle: die gewählte Woche, sonst die letzten 30 Tage; fehlen dort an einem Teil der Tage die neuen Felder, ab dem ersten Tag mit ihnen
  let tab;
  if (cur) tab = retTable(cur.z, retWeekName(cur.mon), true);
  else {
    const r = retRecent(lang), k = r.skip.length, skip = k ? `, ohne ${k > 2 ? `${k} Tage` : r.skip.map(fmtDM).join(' und ')}` : '';
    tab = retTable(r.z, (r.from ? `Seit ${fmtDM(r.from)}` : 'Letzte 30 Tage') + skip);
  }
  const showChart = W.filter(w => !w.pre && w.z.kn.n >= RT_MIN).length >= 2, anyE = W.some(w => !w.pre && w.z.full && w.z.kn.n >= RT_MIN);
  const key = showChart ? `<p class="legend keyrow mkey"><span><i class="mavgk"></i>Ziel 90 %</span>${anyE ? `<span><i class="rexpk"></i>${termBtn('erwartet', 'erwartet')}</span>` : ''}</p>` : '';
  const more = pLow <= 0.05 && ret > 0.95 ? '<p class="legend rtmore">Ein längeres Tagwerk würde dich nicht überfordern.</p>' : '';
  const k = restCount(lang), rest = k ? `<p class="legend">${k === 1 ? 'Ein Satz über deinem Stand ruht' : `${k} Sätze über deinem Stand ruhen`} gerade und ${k === 1 ? 'zählt' : 'zählen'} hier nicht mit.</p>` : '';
  return `<div class="chart rtcard"><p class="pcstat"><b>${pct(ret)}</b> ${retVerdict(ret, pLow)}</p><p class="rtsub">${lage ? `Von ${n} Sätzen, die beim letzten Mal saßen, saßen ${ok} wieder.` : `${ok} von ${n} fälligen Sätzen beim ersten Versuch gewusst.`}</p>${more}${showChart ? retChart(W, cur ? cur.mon : null) + key : ''}${tab}${rest}</div>`;
}
// Neue Sätze, die noch kommen (seit 24.160.0, statt der Minuten der letzten 14 Tage, die „Lernzeit“ im Überblick zeigt): alle
// ungesehenen Sätze, aus denen pickNew wählt, wie bei „Weitere neue Sätze lernen“. Reichweite nach deinem Tempo der letzten
// 28 Tage (neue Sätze je Kalendertag, auch Tage ohne Übung), erst ab 14 Tagen mit Daten; grob, damit es nicht genauer wirkt,
// als es ist: Tage, Wochen, sonst Monat und Jahr.
function newLeft(lang){
  const left = BANK[lang].filter(i => !stOf(i.id)).length, t = today(), first = lifeTotals().first;
  const span = first ? Math.min(28, dayDiff(t, first) + 1) : 0;
  let fresh = 0; for (let k = 0; k < span; k++) fresh += dayLog(addDays(t, -k), lang).fresh || 0;
  if (!left || span < 14 || !fresh) return { left, reach:'' };
  const days = Math.round(left / (fresh / span));
  const end = dateOf(addDays(t, days));
  return { left, days, reach:days < 21 ? `für etwa ${days} Tage` : days < 70 ? `für etwa ${Math.round(days / 7)} Wochen` : `bis etwa ${MONTHS_FULL[end.getMonth()]} ${end.getFullYear()}` };
}
// Zuwachs an gefestigten Sätzen seit dem Tagesstand vor 7 bis 10 Tagen (der nächste, den es gibt): { d, days } oder null
function matureGain(lang){
  const t = today();
  for (let k = 7; k <= 10; k++) { const x = DB.snap && DB.snap[addDays(t, -k)]; if (x && x[lang] && x[lang].m != null) return { d:matureCount(lang) - x[lang].m, days:k }; }
  return null;
}
function viewProgress(){
  const tab = S.ptab || 'all';
  const lang = tab === 'all' ? S.lang : tab, L = LANG[lang];
  const sd = streakData(), tot = lifeTotals();
  const cal = calendarSvg();
  const items = BANK[lang];
  const practiced = items.filter(i => stOf(i.id)).length;
  // Nächstes Ziel wie in Dein Weg und am Rundenende (wayEvents): über dem höchsten erreichten Stand
  const mature = matureCount(lang), hiM = matureHigh(lang), nm = wayEvents().next.find(n => n.k === 'mature' && n.l === lang), nextM = nm ? nm.v : nextMilestone(hiM), prevM = prevMilestone(hiM);
  const known = Math.round(knownEstimate(lang));
  const rh = retHead(lang), rev30 = rh.n, revOk30 = rh.ok;
  const fc = forecast(lang);
  const collected = DB.own[lang].map(o => ({ id:o.id, de:o.de, target:o.target })).concat(DB.tat[lang].filter(o => !o.auto).map(o => ({ id:o.id, de:o.de, target:o.target })));
  const firstDate = tot.first ? dateOf(tot.first) : null;
  const ret = rev30 >= 10 ? revOk30 / rev30 : null;
  // „Deutlich darüber/darunter“ nur, wenn es mit 95 % Wahrscheinlichkeit stimmt: Beta(richtig + ½, falsch + ½) gegen die
  // geplanten 90 % (bis 24.72 schon ab 10 Wiederholungen; 10 von 10 sind mit dem Plan noch gut vereinbar)
  const pLow = ret != null ? ibeta(0.9, revOk30 + 0.5, rev30 - revOk30 + 0.5) : 0.5;
  // Kopf wie auf Heute und Üben: Titel links, rechts Ansicht (Alle, SV, ES) und Zahnrad (seit 24.172.0 statt Reiterleiste)
  const head = `<div class="topline"><h1 class="vt">Fortschritt</h1>${toolsHtml(progSeg(tab))}</div>`;
  if (tab === 'all') {
    const tw = activeLangs().reduce((a, l) => a + tagwerkCount(l), 0);
    const summary = ['sv', 'es'].map(l => {
      const n = BANK[l].filter(i => stOf(i.id)).length; if (!n) return '';
      const { n:r30, ok:ok30 } = retHead(l);
      const lastDay = Object.keys(DB.log).filter(k => dayPracticed(k, l)).sort().pop();
      const ago = lastDay ? dayDiff(today(), lastDay) : null;
      // Zuwachs an gefestigten Sätzen (seit 24.160.0) statt „heute geübt“, das der Kalender darüber schon zeigt; ohne Tagesstand von
      // vor einer Woche (die ersten Tage, lange Pause) wie bisher, wann zuletzt geübt wurde
      const g = matureGain(l), gain = g ? `${g.d > 0 ? `<span class="up">+${g.d}</span>` : g.d < 0 ? `−${-g.d}` : '±0'} in ${g.days} Tagen` : '';
      const when = ago != null ? (ago === 0 ? 'heute geübt' : ago === 1 ? 'gestern geübt' : `vor ${ago} Tagen geübt`) : '';
      return `<button type="button" class="langsum" data-a="ptab" data-t="${l}"><span class="ls-h">${LANG[l].deName}</span><span class="ls-n">${matureCount(l)}</span><span class="ls-l">gefestigte Sätze</span><span class="ls-s">${[gain || when, r30 >= 10 ? `Behalten ${pct(ok30 / r30)}` : `${n} Sätze geübt`].filter(Boolean).join('<br>')}</span></button>`;
    }).filter(Boolean).join('');
    return `${head}${noticeHtml()}
  <section class="today">
    <p class="num">${plural(sd.current, 'Tag', 'Tage')} in Folge</p>
    <p class="breakdown">Längste Serie: ${plural(sd.longest, 'Tag', 'Tage')}.</p>
    ${firstDate ? `<div class="kpis k4"><div><b>${tot.dayCount.toLocaleString('de-DE')}</b><span>${tot.dayCount === 1 ? 'Übungstag' : 'Übungstage'}</span></div><div><b>${tw.toLocaleString('de-DE')}</b><span>${tw === 1 ? 'Tagwerk' : 'Tagwerke'}</span></div><div><b>${tot.n.toLocaleString('de-DE')}</b><span>${tot.n === 1 ? 'Aufgabe' : 'Aufgaben'}</span></div><div><b>${bigTime(tot.secs)[0]}</b><span>${bigTime(tot.secs)[1]}</span></div></div>${activeLangs().length > 1 ? `<p class="kmeta"><span>Tagwerke:</span>${activeLangs().map(l => `<span class="kmi"><i class="sq rl-${l}-sq"></i>${LANG[l].deName} ${tagwerkCount(l).toLocaleString('de-DE')}</span>`).join('')}</p>` : ''}<p class="kmeta">seit ${firstDate.getDate()}. ${MONTHS[firstDate.getMonth()]} ${firstDate.getFullYear()}</p>` : ''}
  </section>
  <h2 class="grp">Übungstage</h2>
  <div class="chart">${cal.svg}
    <p class="legend calleg"><span><i class="sq ds"></i>Tagwerk Schwedisch</span><span><i class="sq de"></i>Tagwerk Spanisch</span><span><i class="sq db"></i>beide Sprachen</span><span><i class="sq pb"></i>nur etwas geübt</span><span><i class="sq c0 fr"></i>Pausetag, Serie hält</span></p>
    ${S.calDay ? dayCard(S.calDay) : `<p class="legend chint">${cal.first ? `${cal.active} von ${cal.total} Tagen geübt.` : 'Noch keine Übungstage.'}</p>`}</div>
  ${minutesHtml()}
  ${hoursHtml()}

  ${summary ? `<h2 class="grp">Sprachen</h2><div class="langsums${(summary.match(/class="langsum"/g) || []).length === 1 ? ' one' : ''}">${summary}</div>` : ''}
  ${wayHtml()}${yearsHtml()}`;
  }
  return `${head}${noticeHtml()}
  <section class="today">
    <p class="eyebrow">${L.deName}</p>
    <p class="num">${mature} <button type="button" class="term" data-a="term" data-k="gefestigt">${mature === 1 ? 'gefestigter Satz' : 'gefestigte Sätze'}</button></p>
    <div class="mbar" aria-hidden="true"><span style="width:${Math.max(0, Math.round((mature - prevM) / Math.max(1, nextM - prevM) * 100))}%"></span></div>
    <p class="hint mt-8">Nächstes Ziel: ${nextM}${mature ? `, ${nm ? nm.rest : `noch ${nextM - mature}`}` : ''}.</p>
    ${practiced ? (() => { const v = vocabCount(lang), ag = snapAgoAt(lang, 30), ago = ag && ag.s, dv = ago && ago.w != null ? v.all - ago.w : null;
      return `<div class="kpis">
        <div><b>${known}</b><span>von ${practiced} <button type="button" class="term" data-a="term" data-k="abrufbar">abrufbar</button></span></div>
        <div><b>${v.all.toLocaleString('de-DE')}</b><span>Wörter${dv > 0 ? `, <span class="up">+${dv}</span> in ${ag.d} Tagen` : ''}</span></div>
        ${(() => { const nl = newLeft(lang); return `<div><b>${nl.left.toLocaleString('de-DE')}</b><span>neue Sätze übrig${nl.reach ? `, ${nl.reach}` : ''}</span></div>`; })()}
      </div>`; })() : ''}
  </section>
  ${progressChart(lang)}
  ${ret != null ? `<h2 class="grp">Behalten, letzte 30 Tage</h2>${retHtml(lang, ret, rev30, revOk30, pLow, rh.lage)}` : ''}
  <h2 class="grp">Wiederholungen und neue Sätze</h2>
  <p class="lead-s grp-lead">Sätze je Tag, links geübt, rechts geplant.</p>
  ${forecastHtml(fc, pastDays(lang, fc[0].ds))}
  ${topicListHtml(lang)}
  ${errorWaysHtml(lang)}
  ${hearLevelsHtml(lang)}
  ${writingTrendHtml(lang)}
  ${(() => { const gl = (DB.genus && DB.genus[lang]) || {}, traps = Object.keys(gl).filter(w => gl[w].last === 0);
    return traps.length ? `<p class="legend below">Genus-Fallen: ${esc(traps.slice(0, 6).map(w => { const it = GENUS[lang].find(x => x[0] === w), g = gl[w].g || (it && it[1]); return g ? `${g} ${w}` : w; }).join(', '))}. <button type="button" class="link inl" data-a="form" data-g="genus_${lang}">Genus üben</button></p>` : ''; })()}
  ${collected.length ? `<h2 class="grp">Gesammelte Sätze (${collected.length})</h2><div class="rows">${collected.slice().reverse().slice(0, S.colAll ? 9999 : 5).map(o => `<div class="row static"><span class="txt"><span class="rt" lang="${lang}">${esc(o.target)}</span><span class="rd">${esc(o.de)}</span></span><button type="button" class="link${S.armed === 'del:' + o.id ? ' armed' : ''}" data-a="coldel" data-id="${o.id}">${S.armed === 'del:' + o.id ? 'Wirklich entfernen?' : 'Entfernen'}</button>${S.armed === 'del:' + o.id ? '<span class="armnote">Der Lernstand geht verloren.</span>' : ''}</div>`).join('')}</div>${collected.length > 5 ? `<div class="btnrow"><button type="button" class="ghost" data-a="colall">${S.colAll ? 'Weniger anzeigen' : `Alle ${collected.length} anzeigen`}</button></div>` : ''}` : ''}

`;
}
