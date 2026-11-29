/* ---------- Postkarten (seit 24.114.0) ---------- */
// Je Sprache schreibt ein Absender aus dem Land ab und zu eine Karte (Daten in data/post.js). Sie kommt nur nach dem Tagwerk und
// unabhängig davon, wie die Runde lief.
// Rhythmus: Gezählt werden erledigte Tagwerke je Sprache seit der letzten Karte (n), keine Kalendertage. Pausen schieben also nichts
// an und bringen keine Karte. Ziel: kein erkennbares Muster, auch lange Stille ist erlaubt.
// - Bis zum dritten Tagwerk nach einer Karte kommt keine (POST_MIN).
// - Danach ist die Wahrscheinlichkeit je Tagwerk konstant (gedächtnislos): Wie lange es schon still ist, sagt nichts über morgen.
// - Diese Wahrscheinlichkeit p wird je Abstand neu gezogen, p ~ Beta(4, 27), fest aus Sprache und Tag der letzten Karte
//   („Reiselaune“: mal schreibt sie bald wieder, mal wochenlang nicht). Der Abstand ist damit 4 + beta-geometrisch verteilt:
//   P(Abstand ≥ 4 + k) = Π_{i<k} (27 + i) / (31 + i).
// Abstand in Tagwerken: Mittel 13, Median 9, höchstens 5 in 24 %, 21 oder mehr in 15 %, 30 oder mehr in 7,5 %, 60 oder mehr in
// 1,3 %, 90 oder mehr in 0,4 % (Rand wie k^−4, keine Obergrenze). Aufeinanderfolgende Abstände sind unabhängig. Bei täglichem Üben
// rund 28 Karten im Jahr je Sprache, dazu die Feste. Ein Fest (fest) kommt an seinem Tag, wenn an dem Tag ein Tagwerk erledigt
// wird, sonst im nächsten Jahr. Die erste Karte kommt mit dem ersten Tagwerk, sofern gerade eine passt.
const POST_MIN = 4, POST_A = 4, POST_B = 27;
const postP = (lang, last) => betaQ(postRand(lang, 'p|' + (last || '')), POST_A, POST_B);
const postHazard = (n, p) => (n < POST_MIN ? 0 : p);
// Zufall je Sprache und Tag: fest (dieselbe Antwort bei jedem Aufruf), gleichverteilt in [0, 1). hash ist djb2, darum noch gemischt.
function postRand(lang, t){
  let x = parseInt(hash('post|' + lang + '|' + t), 36) >>> 0;
  x ^= x >>> 16; x = Math.imul(x, 0x85ebca6b); x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35); x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
}
const postCard = (lang, id) => (POST[lang] && POST[lang].cards.find(c => c.id === id)) || null;
const postGot = lang => (DB.post && DB.post[lang] && DB.post[lang].got) || [];
// Liegt der Tag im Zeitraum der Karte? win darf über den Jahreswechsel gehen ('12-14' bis '01-02').
function postInWin(c, t){
  const md = t.slice(5);
  if (c.fest) return md === c.fest;
  if (c.win) { const [a, b] = c.win; return a <= b ? md >= a && md <= b : md >= a || md <= b; }
  if (c.easter) { const d = dayDiff(t, ymd(easter(Number(t.slice(0, 4))))); return d >= c.easter[0] && d <= c.easter[1]; }
  return true;
}
// Nach dem Tagwerk: kommt heute Post? Gibt die Kennung der Karte zurück oder null. Höchstens eine Karte je Sprache und Tag.
function postAfterDaily(lang, t = today()){
  const P = POST[lang]; if (!P) return null;
  DB.post = DB.post || {};
  const s = DB.post[lang] = DB.post[lang] || { n:0, got:[] };
  // Ein Tag zählt einmal, auch bei einem zweiten Tagwerk in derselben Sprache
  if (s.t === t) return null;
  s.t = t;
  const have = new Set(s.got.map(g => g.id)), open = P.cards.filter(c => !have.has(c.id));
  s.n++;
  const fest = open.find(c => c.fest && postInWin(c, t));
  const last = s.got.length ? s.got[s.got.length - 1].d : null;
  const due = fest || (!last || postRand(lang, t) < postHazard(s.n, postP(lang, last)) ? open.find(c => !c.fest && postInWin(c, t)) : null);
  if (!due) return null;
  s.got.push({ id:due.id, d:t }); s.n = 0;
  return due.id;
}

// Bild von Wikimedia Commons: 960 px breit (eine der Standardgrößen), bei kleineren Originalen das Original selbst
const POST_IMG = 'https://upload.wikimedia.org/wikipedia/commons/';
const postFile = f => encodeURIComponent(f.replace(/ /g, '_'));
const postImg = (img, w) => { const f = postFile(img.f), p = `${img.h[0]}/${img.h}/${f}`; return w ? `${POST_IMG}thumb/${p}/${w}px-${f}` : POST_IMG + p; };
const postCredit = img => [img.by, img.t, img.y, img.at].filter(Boolean).join(' · ');
// Kein Bild (offline, Fehler): erst das Original versuchen, dann Ort und Briefmarke statt des Bildes
if (typeof document !== 'undefined' && document.addEventListener) {
  document.addEventListener('error', e => {
    const im = e.target; if (!im || !im.classList || !im.classList.contains('pimg')) return;
    if (im.dataset.full && im.getAttribute('src') !== im.dataset.full) { im.setAttribute('src', im.dataset.full); return; }
    const box = im.closest('.pmat, .ptimg'); if (box) box.classList.add('noimg');
  }, true);
  document.addEventListener('load', e => { const im = e.target; if (im && im.classList && im.classList.contains('pimg')) im.classList.add('on'); }, true);
}

// Briefmarken: Linienzeichnung im 24er Raster wie die Symbole der App
const STAMP_ART = {
  star:'M12 2.5l1.9 5.2 5.2-1.9-1.9 5.2 5.3 1.9-5.3 1.9 1.9 5.2-5.2-1.9-1.9 5.4-1.9-5.4-5.2 1.9 1.9-5.2-5.3-1.9 5.3-1.9-1.9-5.2 5.2 1.9L12 2.5ZM12 12h0',
  lucia:'M5 17h14M6.5 17 7.5 11h9l1 6M8.5 11V7.5M12 11V6.5M15.5 11V7.5M8.5 5.5c.8-.9.3-1.8 0-2.5-.3.7-.8 1.6 0 2.5ZM12 4.5c.8-.9.3-1.8 0-2.5-.3.7-.8 1.6 0 2.5ZM15.5 5.5c.8-.9.3-1.8 0-2.5-.3.7-.8 1.6 0 2.5ZM4 20.5h16',
  aurora:'M3 20l5-6 3 3 4-5 6 8M3 10c3-3 6 1.5 9-1s6-3 9 0M3 6c3-2 6 1 9-1s6-2 9 0',
  tree:'M12 2.5l5 6h-3l4.5 5h-3.5l4.5 5.5h-15L9 13.5H5.5L10 8.5H7l5-6ZM12 19v2.5',
  firework:'M12 10.5v-7M12 13.5v7M10.5 12h-7M13.5 12h7M10.9 10.9 6 6M13.1 13.1 18 18M10.9 13.1 6 18M13.1 10.9 18 6',
  frost:'M12 2.5v19M3.8 7.3l16.4 9.4M20.2 7.3 3.8 16.7M9.5 4l2.5 2 2.5-2M9.5 20l2.5-2 2.5 2M4.5 10.6l2.7-1.2-.5-2.9M19.5 13.4l-2.7 1.2.5 2.9M4.5 13.4l2.7 1.2-.5 2.9M19.5 10.6l-2.7-1.2.5-2.9',
  antler:'M12 21.5V15M12 15c-4 0-6.5-3-6.5-7.5M5.5 7.5V3M5.5 7.5H2.5M8.5 11.5l-3 1.5M12 15c4 0 6.5-3 6.5-7.5M18.5 7.5V3M18.5 7.5h3M15.5 11.5l3 1.5',
  semla:'M3.5 14.5c0 3.6 3.8 6 8.5 6s8.5-2.4 8.5-6M3.5 14.5h17M5 14.5c0-2.8 3-4.8 7-4.8s7 2 7 4.8M7.5 9.7c.5-2.7 3-4.2 4.5-4.2s4 1.5 4.5 4.2M10 4.5c.8-1.2 3.2-1.2 4 0',
  ski:'M5 21 19 3M9 21 21 6M4 7l3.5 3.5M7 4l3.5 3.5M16.5 15.5 20 19M14 18.5l3.5 3.5',
  wreath:'M12 21c-5 0-8.5-4-8.5-9M12 21c5 0 8.5-4 8.5-9M5 16.5l-2.5.8M7.3 19.3l-1 2.2M3.7 12.5H1.5M5 8.5 3 7M19 16.5l2.5.8M16.7 19.3l1 2.2M20.3 12.5h2.2M19 8.5 21 7M12 21v-3',
  tower:'M6 21.5V9.5h12v12M6 9.5V5h2v2h2.5V5h3v2H16V5h2v4.5M10 21.5V17a2 2 0 0 1 4 0v4.5M4 21.5h16',
  ticket:'M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4V7ZM8.5 7v10M11.5 10h6M11.5 14h4',
  grapes:'M12 3v3M12 6c1.5-2 4-2.5 5.5-1.5M9 10a2 2 0 1 0 0-.01M15 10a2 2 0 1 0 0-.01M12 10a2 2 0 1 0 0-.01M10.5 13.5a2 2 0 1 0 0-.01M13.5 13.5a2 2 0 1 0 0-.01M12 17a2 2 0 1 0 0-.01',
  crown:'M4 18.5h16M5 18.5 3.5 8l5 4L12 5l3.5 7 5-4L19 18.5M4.5 21h15',
  pomegranate:'M12 21.5a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15ZM9.5 6.8 8.5 3.5l2.2 1L12 2.5l1.3 2 2.2-1-1 3.3M9 13h0M12 15.5h0M15 13h0M12 11h0',
  drum:'M5 8v8c0 1.7 3.1 3 7 3s7-1.3 7-3V8M5 8c0 1.7 3.1 3 7 3s7-1.3 7-3-3.1-3-7-3-7 1.3-7 3ZM5.5 11.5 18.5 16M18.5 11.5 5.5 16M7 2.5l3.5 4.5M17 2.5l-3.5 4.5',
  orange:'M12 21.5a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15ZM12 6.5V4M12 4c1.5-1.8 3.8-2 5.5-1.2-.9 1.9-3.3 2.6-5.5 1.2ZM9 11.5h0M14.5 15h0M11 16.5h0',
  shell:'M12 20.5 3.5 9a9.5 9.5 0 0 1 17 0L12 20.5ZM12 20.5V4.5M12 20.5 7.8 5.6M12 20.5l4.2-14.9M12 20.5 5 7.5M12 20.5l7-13',
  mask:'M2.5 8c3-1.3 6.3-1.1 9.5 1 3.2-2.1 6.5-2.3 9.5-1 0 5-2 8.5-5.2 8.5-2 0-3-2-4.3-2s-2.3 2-4.3 2C4.5 16.5 2.5 13 2.5 8ZM6.5 11.2l2.5.6M17.5 11.2l-2.5.6',
  film:'M3.5 10h17v10.5h-17V10ZM3.5 10 4.6 5.6 19.4 2.7l1.1 4.2M8 5l2.6 3.8M13.2 4l2.6 3.8'
};
const stampArt = k => `<svg class="pmo" viewBox="0 0 24 24" aria-hidden="true"><path d="${STAMP_ART[k] || STAMP_ART.star}"/></svg>`;
const POST_LAND = { sv:'SVERIGE', es:'ESPAÑA' };
// Briefmarke mit gezähntem Rand: halbe Löcher im Abstand s an allen Kanten, im Uhrzeigersinn gezeichnet
function perfPath(w, h, r = 1.6, s = 5.6){
  const q = x => Math.round(x * 10) / 10;
  const holes = len => { const n = Math.floor((len - s / 2) / s), off = (len - (n - 1) * s) / 2; return Array.from({ length:n }, (_, i) => off + i * s); };
  const arc = (x, y) => `A${r} ${r} 0 0 0 ${q(x)} ${q(y)}`;
  let d = 'M0 0';
  holes(w).forEach(x => { d += `L${q(x - r)} 0${arc(x + r, 0)}`; }); d += `L${w} 0`;
  holes(h).forEach(y => { d += `L${w} ${q(y - r)}${arc(w, y + r)}`; }); d += `L${w} ${h}`;
  holes(w).reverse().forEach(x => { d += `L${q(x + r)} ${h}${arc(x - r, h)}`; }); d += `L0 ${h}`;
  holes(h).reverse().forEach(y => { d += `L0 ${q(y + r)}${arc(0, y - r)}`; });
  return d + 'Z';
}
const PERF = perfPath(52, 62);
const postStampSvg = (lang, c) => `<svg class="pstamp" viewBox="-1 -1 54 64" aria-hidden="true"><path class="pst-p" d="${PERF}"/><rect class="pst-f" x="5" y="5" width="42" height="52" rx="1"/><svg x="12" y="10" width="28" height="28" viewBox="0 0 24 24"><path class="pst-m" d="${STAMP_ART[c.stamp] || STAMP_ART.star}"/></svg><text class="pst-t" x="26" y="50" font-size="6.2" text-anchor="middle">${POST_LAND[lang]}</text></svg>`;
// Poststempel: Ring mit Ort oben und Datum unten, dazu drei Wellenlinien
function postmarkSvg(place, d){
  const [y, m, dd] = d.split('-').map(Number), id = 'pm' + hash(place + d), fs = Math.min(6.6, Math.round(440 / (0.68 * place.length)) / 10);
  return `<svg class="pmark" viewBox="0 0 96 56" aria-hidden="true"><defs><path id="${id}a" d="M22 28a14 14 0 1 1 28 0"/><path id="${id}b" d="M20.5 30a15.5 15.5 0 0 0 31 0"/></defs>
    <circle cx="36" cy="28" r="20"/><circle cx="36" cy="28" r="12.5"/>
    <text font-size="${fs}"><textPath href="#${id}a" startOffset="50%" text-anchor="middle">${esc(place.toUpperCase())}</textPath></text>
    <text font-size="6.6"><textPath href="#${id}b" startOffset="50%" text-anchor="middle">${dd}.${m}.${String(y).slice(2)}</textPath></text>
    <path class="pmw" d="M58 18c5-3 9 3 14 0s9 3 14 0M58 28c5-3 9 3 14 0s9 3 14 0M58 38c5-3 9 3 14 0s9 3 14 0"/></svg>`;
}
// Neigung je Karte, klein und immer gleich
const postTilt = id => ((parseInt(hash(id), 36) % 5) - 2) * 0.35;
const fmtPostDay = d => { const [, m, dd] = d.split('-').map(Number); return `${dd}. ${MONTHS_FULL[m - 1]}`; };
// Die Karte: zuerst die Rückseite mit Text, Briefmarke und Stempel; umgedreht das Bild. Beide Seiten liegen im selben Rasterfeld,
// die Karte ist so hoch wie die längere Seite.
function postcardHtml(lang, c, d, arrive){
  const P = POST[lang], front = !!(S.postSide && S.postSide[c.id] === 'front'), cred = postCredit(c.img);
  const f = `<div class="pf" aria-hidden="${!front}"><div class="pmat"><img class="pimg" src="${postImg(c.img, 960)}" data-full="${postImg(c.img)}" alt="${esc(cred)}" decoding="async"><span class="pnone">${stampArt(c.stamp)}<span>${esc(c.place)}</span></span></div></div>`;
  const b = `<div class="pb" aria-hidden="${front}"><div class="pcorner">${postStampSvg(lang, c)}${postmarkSvg(c.pt, d)}<span class="pto" lang="${lang}">${esc(P.to)}</span></div>
    <p class="ptext wordrow" lang="${lang}">${linkWords(c.text, lang)}</p><p class="psign" lang="${lang}">${esc(P.sign)}</p><p class="pcred">${esc(cred)}</p></div>`;
  return `<div class="pcard${front ? ' flipped' : ''}${arrive ? ' arrive' : ''}" data-id="${c.id}" style="--tilt:${postTilt(c.id)}deg"><div class="pin">${b}${f}</div></div>`;
}
// Unter der Karte: umdrehen, vorlesen, auf Deutsch; der Satz zum Mitnehmen wie in Land & Leute
function postCtlHtml(lang, c){
  const de = !!(S.postDe && S.postDe[c.id]), owned = (DB.own[lang] || []).some(o => o.target === c.ex[0]);
  const add = owned ? '<span class="kadd on">✓ Im Tagwerk</span>' : `<button type="button" class="kadd" data-a="postadd" data-id="${c.id}" aria-label="Satz ins Tagwerk übernehmen">Ins Tagwerk</button>`;
  return `<div class="pctlw"><div class="pctl"><button type="button" class="pflip" data-a="postflip" data-id="${c.id}" aria-label="Karte umdrehen">${POST_FLIP}</button>${speakBtn(c.text, lang)}<button type="button" class="link dim" data-a="postde" data-id="${c.id}" aria-expanded="${de}">Auf Deutsch</button></div>
    ${de ? `<p class="pde" lang="de">${esc(c.de)}</p>` : ''}
    <div class="pex"><div class="pex-s"><span class="wordrow" lang="${lang}">${linkWords(c.ex[0], lang)}</span>${speakBtn(c.ex[0], lang)}</div><div class="pex-g"><span class="find-g">${esc(c.ex[1])}</span>${add}</div></div></div>`;
}
// Im Blatt nur die Leiste unter der Karte neu zeichnen: Das Blatt bleibt stehen, ohne erneutes Einblenden und mit seiner Scrollposition
function postCtlRedraw(b){
  const w = b.closest('.pctlw'), pop = b.closest('.postpop');
  if (!w || !pop || !S.pop) return false;
  const c = postCard(S.pop.lang, S.pop.id); if (!c) return false;
  w.outerHTML = postCtlHtml(S.pop.lang, c);
  return true;
}
const POST_FLIP = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.7M20 4v4.7h-4.7M20 12a8 8 0 0 1-13.7 5.6L4 15.3M4 20v-4.7h4.7"/></svg>';
// Am Ende des Tagwerks, wenn Post kam
function postDoneHtml(r){
  if (!r.post) return '';
  const lang = r.lang, c = postCard(lang, r.post), g = postGot(lang).find(x => x.id === r.post);
  if (!c || !g) return '';
  return `<h2 class="grp">Post von ${esc(POST[lang].from)}</h2><section class="ppost">${postcardHtml(lang, c, g.d, !r.stamped)}${postCtlHtml(lang, c)}</section>`;
}
// Im Album als Blatt über der Seite
function postSheetHtml(P){
  const c = postCard(P.lang, P.id), g = postGot(P.lang).find(x => x.id === P.id);
  if (!c || !g) return '';
  return `<div class="popov" data-a="popclose"></div><div class="pop postpop" role="dialog" aria-label="Postkarte aus ${esc(c.place)}">${postcardHtml(P.lang, c, g.d, false)}${postCtlHtml(P.lang, c)}
    <div class="popfoot"><button type="button" class="ghost" data-a="popclose">Schließen</button></div></div>`;
}

// Reisekarte: Orte der angekommenen Karten, verbunden in der Reihenfolge der Ankunft; der letzte Ort hervorgehoben
function postMapHtml(lang){
  const list = postGot(lang).map(g => postCard(lang, g.id)).filter(c => c && GEO[c.m] && GEO[c.m].pts[c.pt]);
  return [...new Set(list.map(c => c.m))].map(m => {
    const g = GEO[m], cs = list.filter(c => c.m === m), xy = cs.map(c => g.pts[c.pt]);
    // Jede Strecke ein flacher Bogen (abwechselnd links und rechts), ältere blasser: So bleibt die Reise lesbar, auch wenn sie sich kreuzt
    const legs = xy.slice(1).map((q, i) => {
      const p = xy[i], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, dx = q[0] - p[0], dy = q[1] - p[1], k = (i % 2 ? -1 : 1) * 0.16;
      const r1 = v => Math.round(v * 10) / 10, op = xy.length > 2 ? 0.35 + 0.65 * i / (xy.length - 2) : 1;
      return `<path class="proute" d="M${p.join(' ')}Q${r1(mx - dy * k)} ${r1(my + dx * k)} ${q.join(' ')}" style="opacity:${op.toFixed(2)}"/>`;
    }).join('');
    const own = k => (m === 'nord' ? k === 'SWE' : k.startsWith('ES-'));
    const last = cs[cs.length - 1], seen = new Set();
    const pts = cs.filter(c => !seen.has(c.pt) && seen.add(c.pt)).map(c => {
      const [x, y] = g.pts[c.pt], cur = c.pt === last.pt;
      const lab = c.lab === 't' ? `<text x="${x}" y="${y - 6}" text-anchor="middle" class="mlab">${esc(c.pt)}</text>` : `<text x="${x + (c.lab === 'l' ? -6 : 6)}" y="${y + 3.5}" text-anchor="${c.lab === 'l' ? 'end' : 'start'}" class="mlab">${esc(c.pt)}</text>`;
      return `<circle cx="${x}" cy="${y}" r="${cur ? 4 : 2.8}" class="mpt${cur ? ' pcur' : ''}"/>${lab}`;
    }).join('');
    const names = [...seen].join(', ');
    return `<svg class="map pmap map-${m}" viewBox="0 0 ${g.w} ${g.h}" role="img" aria-label="Reise: ${esc(names)}"><path d="${g.base}" class="mland"/>${g.frame ? `<path d="${g.frame}" class="mframe"/>` : ''}${Object.keys(g.c).map(k => `<path d="${g.c[k]}" class="${own(k) ? 'mctx' : 'mland'}"/>`).join('')}${legs}${pts}</svg>`;
  }).join('');
}
// Album: Vorderseiten wie eingeklebt, neueste zuerst; daneben die Reise auf der Karte
function viewPost(back){
  const lang = S.lang, P = POST[lang], got = postGot(lang);
  const tab = S.postTab === 'map' ? 'map' : 'cards';
  const chip = (k, l) => `<button type="button" role="radio" aria-checked="${tab === k}" data-a="posttab" data-t="${k}">${l}</button>`;
  const tiles = got.slice().reverse().map(g => { const c = postCard(lang, g.id); return c ? `<button type="button" class="ptile" data-a="postopen" data-id="${c.id}" style="--tilt:${postTilt(c.id) * 2}deg" aria-label="${esc(c.place)}, ${fmtPostDay(g.d)}"><span class="ptimg"><img class="pimg" src="${postImg(c.img, 960)}" data-full="${postImg(c.img)}" alt="" loading="lazy" decoding="async"><span class="pnone">${stampArt(c.stamp)}</span></span><span class="ptcap"><span>${esc(c.place)}</span><span class="ptd">${fmtPostDay(g.d)}</span></span></button>` : ''; }).join('');
  return backBar('Postkarten', back) + `<p class="lead-s">${plural(got.length, 'Karte', 'Karten')} von ${esc(P.from)}.</p>
    <div class="kchips" role="radiogroup" aria-label="Ansicht">${chip('cards', 'Karten')}${chip('map', 'Reise')}</div>
    ${tab === 'map' ? `<div class="pmaps">${postMapHtml(lang)}</div>` : `<div class="palbum">${tiles}</div>`}`;
}
