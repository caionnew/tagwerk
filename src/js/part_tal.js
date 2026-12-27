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
const talOther = item => { const x = item.tal, id = `tal-${item.lang}-${x.p}-${x.k}${x.d ? '' : 'd'}`; return talEntry(item.lang, x.p, !x.d) ? talItem(id) : null; };
// n Sätze, zuletzt gehörte nicht, von kurz nach lang
function talPick(lang, n){
  const mem = DB.used.recentPick = DB.used.recentPick || {}, slot = 'tal_' + lang, recent = mem[slot] || [];
  const all = talPacks(lang).flatMap(p => ALLTAG[lang][p].map((_, k) => `tal-${lang}-${p}-${k}`)), fresh = shuffle(all.filter(id => !recent.includes(id)));
  const out = fresh.concat(recent.filter(id => all.includes(id))).slice(0, n);
  mem[slot] = [...recent.filter(id => !out.includes(id)), ...out].slice(-Math.max(0, all.length - n));
  const got = new Set(earLog(lang).t || []), pick = out.map(id => { const x = talItem(id).tal, d = !got.has(talNum(x)) && talEntry(lang, x.p, true) && talItem(id + 'd'); return d && hearFit(lang, talDiff(d)) < hearFit(lang, talDiff(talItem(id))) ? id + 'd' : id; });
  pick.forEach(id => talLoad(lang, talItem(id).tal.p, talItem(id).tal.d).catch(() => {}));
  return pick.map(id => [id, talItem(id).target.length + Math.random() * 12]).sort((a, b) => a[1] - b[1]).map(x => talItem(x[0]));
}
/* ----- Ton: eine Datei je Päckchen, daraus der Satz von t[k] bis t[k+1] ----- */
const TALP = { tok:0, files:{}, timer:null };
const clipLoad = e => TALP.files[e.f] = TALP.files[e.f] || tonBlob(e).then(b => { const el = new Audio(); el.preload = 'auto'; el.src = URL.createObjectURL(b); return { el, t:e.t }; }).catch(err => { delete TALP.files[e.f]; throw err; });
const talLoad = (lang, p, clear) => { const e = talEntry(lang, p, clear); return e ? clipLoad(e) : Promise.reject(new Error('keine Aufnahme')); };
// Ausschnitt einer Aufnahme zu einem Satz: aus einem Päckchen oder aus einem Dialog (part_dialog.js). a, b in Sekunden
const clipOf = item => { const e = !item ? null : item.tal ? talEntry(item.lang, item.tal.p, item.tal.d) : item.dlg ? dlgEntry(item.lang, item.dlg.d) : null, k = e && (item.tal ? item.tal.k : item.dlg.i); return e ? { e, a:e.t[k], b:e.t[k + 1] } : null; };
// Wie playItemEv, nur aus der Aufnahme. Lädt sie nicht, liest ausnahmsweise die Stimme des Geräts den geschriebenen Satz
// mark: Text der Taste, die dabei leuchtet, wenn es nicht die Lösung ist
function talPlay(item, rate, ev, auto, mark){
  stopSound(); const tok = ++TALP.tok, slow = !!rate && rate < 0.8, off = soundOn(mark || item.target, slow);
  const end = err => { clearInterval(TALP.timer); off(); if (ev) ev.end(err); };
  const c = clipOf(item); (c ? clipLoad(c.e) : Promise.reject(new Error('keine Aufnahme'))).then(({ el }) => {
    if (tok !== TALP.tok) { off(); return; }
    const a = c.a, b = c.b - 0.03; let on = false;
    clearInterval(TALP.timer); audioEl = el; el.onended = null; el.playbackRate = slow ? TON_SLOW : 1; el.currentTime = a;
    el.onpause = () => { if (el.paused && tok === TALP.tok && on) { on = false; end(false); } };
    return el.play().then(() => {
      on = true; if (ev) ev.start('native', (b - a) * 1000 / el.playbackRate);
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
// Jeden zweiten Tag kommt der Diktatsatz des Tagwerks von hier
const talToday = lang => Math.floor(Date.now() / 86400000) % 2 === 0 && talReady(lang);
