/* ---------- Alltagssprache: Hördiktat mit verschliffen gesprochenen Sätzen (seit 26.12.53) ----------
   Eine zweite Quelle für das Hördiktat (part_dict.js): Sätze aus ALLTAG, gesprochen von einer Aufnahme, nie von der Stimme des Geräts, die
   jedes Wort ausspricht. Es gibt sie darum erst, wenn die Aufnahme da ist (talReady). Ein Satz tritt auf wie einer aus der Satzbank
   (itemById), hat aber keine Wiederholung und kein Thema. say: Wort → so gesprochen; wer das Gesprochene hinschreibt, hat richtig gehört. */
function talParse(raw, lang){
  const say = new Map(); let target = '', spoken = '', html = '';
  raw.split(/(\{[^}]*\})/).forEach(x => {
    const m = /^\{([^|]*)\|([^}]*)\}$/.exec(x); if (!m) { target += x; spoken += x; html += esc(x); return; }
    target += m[1]; spoken += m[2]; const a = dictNorm(m[1], lang), b = dictNorm(m[2], lang); if (a !== b) say.set(a, b);
    html += a === b ? esc(m[2]) : `<b>${esc(m[2])}</b>`;
  });
  return { target, spoken, say, html };
}
const talKey = (lang, p) => `${lang}:tal-${p + 1}`, talText = (lang, p) => ALLTAG[lang][p].map(x => x[0]).join('\n');
const TAL_ITEMS = new Map();
// tal-sv-1-7: Sprache, Päckchen, Satz (ab 0). Einmal gebaut, dann derselbe
function talItem(id){
  const m = /^tal-(sv|es)-(\d+)-(\d+)$/.exec(id || ''), x = m && (ALLTAG[m[1]][m[2]] || [])[m[3]]; if (!x) return undefined;
  if (!TAL_ITEMS.has(id)) { const P = talParse(x[0], m[1]); TAL_ITEMS.set(id, { id, lang:m[1], target:P.target, de:x[1], kind:'cloze', trap:'', say:P.say, tal:{ p:Number(m[2]), k:Number(m[3]), html:P.spoken === P.target ? '' : P.html } }); }
  return TAL_ITEMS.get(id);
}
const talEntry = (lang, p) => { const e = tonEntry(talKey(lang, p), talText(lang, p)); return e && e.t.length === ALLTAG[lang][p].length + 1 ? e : null; };
const talPacks = lang => ALLTAG[lang].map((_, p) => p).filter(p => talEntry(lang, p));
const talReady = lang => tonCan() && talPacks(lang).length > 0;
// n Sätze, zuletzt gehörte nicht, von kurz nach lang
function talPick(lang, n){
  const mem = DB.used.recentPick = DB.used.recentPick || {}, slot = 'tal_' + lang, recent = mem[slot] || [];
  const all = talPacks(lang).flatMap(p => ALLTAG[lang][p].map((_, k) => `tal-${lang}-${p}-${k}`)), fresh = shuffle(all.filter(id => !recent.includes(id)));
  const out = fresh.concat(recent.filter(id => all.includes(id))).slice(0, n);
  mem[slot] = [...recent.filter(id => !out.includes(id)), ...out].slice(-Math.max(0, all.length - n));
  out.forEach(id => talLoad(lang, talItem(id).tal.p));
  return out.map(id => [id, talItem(id).target.length + Math.random() * 12]).sort((a, b) => a[1] - b[1]).map(x => talItem(x[0]));
}
/* ----- Ton: eine Datei je Päckchen, daraus der Satz von t[k] bis t[k+1] ----- */
const TALP = { tok:0, files:{}, timer:null };
function talLoad(lang, p){
  const e = talEntry(lang, p); if (!e) return Promise.reject(new Error('keine Aufnahme'));
  return TALP.files[e.f] = TALP.files[e.f] || tonBlob(e).then(b => { const el = new Audio(); el.preload = 'auto'; el.src = URL.createObjectURL(b); return { el, t:e.t }; }).catch(err => { delete TALP.files[e.f]; throw err; });
}
// Wie playItemEv, nur aus der Aufnahme. Lädt sie nicht, liest ausnahmsweise die Stimme des Geräts den geschriebenen Satz
function talPlay(item, rate, ev, auto){
  stopSound(); const tok = ++TALP.tok, slow = !!rate && rate < 0.8, off = soundOn(item.target, slow);
  const end = err => { clearInterval(TALP.timer); off(); if (ev) ev.end(err); };
  talLoad(item.lang, item.tal.p).then(({ el, t }) => {
    if (tok !== TALP.tok) { off(); return; }
    const a = t[item.tal.k], b = t[item.tal.k + 1] - 0.03; let on = false;
    clearInterval(TALP.timer); audioEl = el; el.onended = null; el.playbackRate = slow ? 0.7 : 1; el.currentTime = a;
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
// Unter der Übersetzung: wie es klang, kräftig die verschliffenen Wörter
const talSaid = item => (item.tal && item.tal.html ? `<p class="tal-s"><span class="lbl-s">Gesprochen</span> <span lang="${item.lang}">${item.tal.html}</span></p>` : '');
// Jeden zweiten Tag kommt der Diktatsatz des Tagwerks von hier
const talToday = lang => Math.floor(Date.now() / 86400000) % 2 === 0 && talReady(lang);
