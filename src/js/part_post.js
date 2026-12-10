/* ---------- Postkarten (seit 24.114.0, als Geschichte seit 24.115.0) ---------- */
// Je Sprache schreibt eine Absenderin eine Geschichte in Postkarten (Daten in data/post.js): story in fester Reihenfolge, dazu
// Festkarten (fests) als seltene Extras. Eine Karte kommt nur nach dem Tagwerk und unabhängig davon, wie die Runde lief.
// Gezählt werden erledigte Tagwerke je Sprache (n), keine Kalendertage: Pausen schieben nichts an und bringen keine Karte.
// - Beginn: Die Geschichte hat noch nicht angefangen. Ab dem dritten Tagwerk (seit dem ersten nach dem Update) beginnt sie mit
//   Wahrscheinlichkeit 0,1 je Tagwerk, im Mittel nach 12. Beide Sprachen unabhängig.
// - Danach Etappe für Etappe: Bis zum dritten Tagwerk nach der letzten Karte kommt keine (POST_MIN), dann mit konstanter
//   Wahrscheinlichkeit p je Tagwerk (gedächtnislos). p wird je Etappe gezogen, p ~ Beta(4, b), fest aus Sprache und Tag der letzten
//   Karte. b folgt aus dem Gewicht w der nächsten Karte (Entfernung, Aufenthalt, Umweg): Abstand im Mittel 45·w Tagwerke,
//   b = (45·w − 4)·3, denn der Abstand ist 4 + beta-geometrisch mit Erwartung 4 + b/3. Über die ganze Geschichte ist w im Mittel
//   etwa 1. Bei w = 1: Median 23, 90 und mehr in 11 % (Rand wie k^−4, keine Obergrenze). Aufeinanderfolgende Etappen sind unabhängig.
// - Festkarten: am Tag des Festes, nur während die Geschichte läuft, mit Wahrscheinlichkeit 0,4, jede höchstens einmal. Sie
//   ändern den Abstand der Geschichte nicht. Ihr Poststempel zeigt den Ort der letzten Karte.
// - Jahreszeit: Eine Karte kann im Text eine Stelle {} haben, die je nach Monat der Ankunft anders lautet (s, Deutsch in sd;
//   Schlüssel 'MM-MM', auch über Neujahr), ebenso das Bild (imgs). Die Fassungen laufen auf dieselbe Lage zu, der feste Teil knüpft
//   daran an. So stimmt jede Karte, egal wann die Geschichte beginnt und wie lange Pausen dauern.
// - Höchstens eine Karte je Sprache und Tag. Ist die nächste Karte noch nicht geschrieben, wartet die Geschichte.
// Stand je Sprache: DB.post[lang] = { v:2, n, t, got:[{ id, d, at }] } (at: Ort einer Festkarte). Stände aus 24.114 (ohne v)
// werden zurückgesetzt, weil es ihre Karten nicht mehr gibt.
const POST_MIN = 4, POST_A = 4, POST_MEAN = 45, POST_START_MIN = 3, POST_START_P = 0.1, POST_FEST_P = 0.4;
const postP = (lang, last, w = 1) => betaQ(postRand(lang, 'p|' + last), POST_A, (POST_MEAN * w - POST_MIN) * (POST_A - 1));
const postHazard = (n, p) => (n < POST_MIN ? 0 : p);
// Zufall je Sprache und Tag: fest (dieselbe Antwort bei jedem Aufruf), gleichverteilt in [0, 1). hash ist djb2, darum noch gemischt.
function postRand(lang, t){
  let x = parseInt(hash('post|' + lang + '|' + t), 36) >>> 0;
  x ^= x >>> 16; x = Math.imul(x, 0x85ebca6b); x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35); x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
}
const postCard = (lang, id) => (POST[lang] && (POST[lang].story.find(c => c.id === id) || POST[lang].fests.find(c => c.id === id))) || null;
const postIsStory = (lang, id) => !!(POST[lang] && POST[lang].story.some(c => c.id === id));
const postGot = lang => { const s = DB.post && DB.post[lang]; return (s && s.v === 2 && s.got) || []; };
const postGotOf = (lang, id) => postGot(lang).find(g => g.id === id) || null;
function postState(lang){
  DB.post = DB.post || {};
  if (!DB.post[lang] || DB.post[lang].v !== 2) DB.post[lang] = { v:2, n:0, got:[] };
  return DB.post[lang];
}
// Ist heute das Fest? when: 'MM-TT', 'E-46' (Tage um Ostersonntag) oder 'midsommar' (Freitag zwischen 19. und 25. Juni)
function postFestOn(c, t){
  const w = c.when, md = t.slice(5);
  if (/^\d\d-\d\d$/.test(w)) return md === w;
  if (w[0] === 'E') return dayDiff(t, ymd(easter(Number(t.slice(0, 4))))) === Number(w.slice(1));
  if (w === 'midsommar') return md >= '06-19' && md <= '06-25' && new Date(t + 'T12:00:00Z').getUTCDay() === 5;
  return false;
}
// Fassung nach Monat: Schlüssel 'MM-MM' (von, bis; darf über Neujahr gehen)
function postSeason(map, d){
  const m = Number(d.slice(5, 7));
  for (const k of Object.keys(map)) { const [a, b] = k.split('-').map(Number); if (a <= b ? m >= a && m <= b : m >= a || m <= b) return map[k]; }
  return '';
}
const postText = (c, d) => (c.s ? c.text.replace('{}', postSeason(c.s, d)) : c.text);
const postImgOf = (c, d) => (c.imgs ? postSeason(c.imgs, d) : c.img);
// Nach dem Tagwerk: kommt heute Post? Gibt die Kennung der Karte zurück oder null.
function postAfterDaily(lang, t = today()){
  const P = POST[lang]; if (!P) return null;
  const s = postState(lang);
  // Ein Tag zählt einmal, auch bei einem zweiten Tagwerk in derselben Sprache
  if (s.t === t) return null;
  s.t = t; s.n++;
  const have = new Set(s.got.map(g => g.id)), last = s.got.slice().reverse().find(g => postIsStory(lang, g.id));
  const i = last ? P.story.findIndex(c => c.id === last.id) : -1, cur = P.story[i];
  if (cur && !cur.end) {
    const f = P.fests.find(c => !have.has(c.id) && postFestOn(c, t));
    if (f && postRand(lang, 'f|' + t) < POST_FEST_P) { s.got.push({ id:f.id, d:t, at:cur.pt }); return f.id; }
  }
  const next = P.story[i + 1];
  if (!next || (cur && cur.end)) return null;
  const go = cur ? postRand(lang, t) < postHazard(s.n, postP(lang, last.d, next.w)) : s.n >= POST_START_MIN && postRand(lang, 's|' + t) < POST_START_P;
  if (!go) return null;
  s.got.push({ id:next.id, d:t }); s.n = 0;
  return next.id;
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
  film:'M3.5 10h17v10.5h-17V10ZM3.5 10 4.6 5.6 19.4 2.7l1.1 4.2M8 5l2.6 3.8M13.2 4l2.6 3.8',
  anchor:'M12 7.5a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4ZM12 7.5V21M8 10.5h8M4.5 14c0 4 3.4 7 7.5 7s7.5-3 7.5-7M4.5 14 3 16M4.5 14l2.2.9M19.5 14l1.5 2M19.5 14l-2.2.9',
  letter:'M3 6h18v12H3V6ZM3 6l9 7 9-7M3 18l6.6-6.1M21 18l-6.6-6.1',
  record:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM6.5 12A5.5 5.5 0 0 1 12 6.5M17.5 12a5.5 5.5 0 0 1-5.5 5.5',
  photo:'M3 8h4l1.6-2.5h6.8L17 8h4v11H3V8ZM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM18.2 10.5h0',
  lighthouse:'M9.2 21 10.6 9h2.8l1.4 12M9.5 9h5M10.5 9V6.2L12 5l1.5 1.2V9M10.3 13.5h3.4M9.8 17.5h4.4M5 21h14M16.5 6.5l4-1.5M16.5 8l4 1.5M7.5 6.5l-4-1.5M7.5 8l-4 1.5',
  flower:'M12 21v-9M12 12c-3.5 0-5.2-2.6-4.6-5 1.5 1 2.6.5 3.1-1 .4 1.4 1.5 2.4 1.5 2.4s1.1-1 1.5-2.4c.5 1.5 1.6 2 3.1 1 .6 2.4-1.1 5-4.6 5ZM12 17c-1.8-1.6-3.8-1.8-5.5-.8M12 18.5c1.8-1.6 3.8-1.8 5.5-.8',
  wave:'M2.5 15.5c2.4 0 2.4-2 4.8-2s2.4 2 4.8 2 2.4-2 4.8-2 2.4 2 4.6 2M2.5 19.5c2.4 0 2.4-2 4.8-2s2.4 2 4.8 2 2.4-2 4.8-2 2.4 2 4.6 2M5.5 11c0-4 3-6.5 6.8-6.5 2.4 0 3.9 1.4 3.9 3.3s-1.4 3-2.9 3-2.4-1-2.4-2.1',
  fire:'M12 3c1 3 4 4.5 4 8.5a4 4 0 0 1-8 0c0-2 1-3.2 2-4 0 1.5.5 2.5 1.5 3 0-3 .5-5.5.5-7.5ZM5 21.5l14-4M19 21.5 5 17.5',
  train:'M7.5 3h9A2.5 2.5 0 0 1 19 5.5V15a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5.5A2.5 2.5 0 0 1 7.5 3ZM5 10.5h14M9 13.8h0M15 13.8h0M8.5 17 6 21M15.5 17l2.5 4M7 19.5h10M10 6h4',
  note:'M8.5 18a2.5 2 0 1 1-5 0 2.5 2 0 0 1 5 0ZM20.5 15.5a2.5 2 0 1 1-5 0 2.5 2 0 0 1 5 0ZM8.5 18V6l12-2.5v12M8.5 9.5l12-2.5',
  wind:'M3 9h10.5A2.5 2.5 0 1 0 11 6.5M3 13h15a2.5 2.5 0 1 1-2.5 2.5M3 17h7',
  heart:'M12 20.5S3.5 15.2 3.5 9.3A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 8.5 2.1c0 5.9-8.5 11.2-8.5 11.2Z',
  compass:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM15.5 8.5l-2 5-5 2 2-5 5-2ZM12 3v1.8M12 19.2V21M3 12h1.8M19.2 12H21',
  moon:'M19.5 15.2A8 8 0 1 1 9.8 4a6.5 6.5 0 0 0 9.7 11.2ZM16.5 4.5v3M15 6h3M20 9.5h0',
  ship:'M3 16h18l-2.6 4.5H5.6L3 16ZM12 16V2.8M12 4.2c3.6 1.6 5.4 4.6 5.4 9H12M12 6.2c-2.6 1.4-4 3.6-4 7H12M12 2.8l2.8 1-2.8 1'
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
const postYear = d => d.slice(0, 4);
// Die Karte: zuerst die Rückseite mit Text, Briefmarke und Stempel; umgedreht das Bild. Beide Seiten liegen im selben Rasterfeld,
// die Vorderseite ist so groß wie die Rückseite. g: Ankunft { id, d, at } (Jahreszeit, Ort im Stempel).
function postcardHtml(lang, c, g, arrive){
  const P = POST[lang], front = !!(S.postSide && S.postSide[c.id] === 'front'), img = postImgOf(c, g.d), cred = postCredit(img);
  const f = `<div class="pf" aria-hidden="${!front}" data-a="postflip" data-id="${c.id}"><div class="pmat"><img class="pimg" src="${postImg(img, 960)}" data-full="${postImg(img)}" alt="${esc(cred)}" decoding="async"><span class="pnone">${stampArt(c.stamp)}<span>${esc(c.place)}</span></span></div></div>`;
  const b = `<div class="pb" aria-hidden="${front}"><div class="pcorner">${postStampSvg(lang, c)}${postmarkSvg(c.pt || g.at || c.place, g.d)}<span class="pto" lang="${lang}">${esc(P.to)}</span></div>
    <p class="ptext wordrow" lang="${lang}" data-here="post:${c.id}">${linkWords(postText(c, g.d), lang)}</p><p class="psign" lang="${lang}">${esc(c.sign || P.sign)}</p><p class="pcred">${esc(cred)}</p></div>`;
  return `<div class="pcard${front ? ' flipped' : ''}${arrive ? ' arrive' : ''}" data-id="${c.id}" style="--tilt:${postTilt(c.id)}deg"><div class="pin">${b}${f}</div></div>`;
}
// Unter der Karte: umdrehen (vorn umgedreht tippt man auch aufs Bild) und vorlesen; der Satz zum Mitnehmen wie in Land & Leute.
// Übersetzt wird nicht: Jedes Wort lässt sich antippen.
function postCtlHtml(lang, c, g){
  const owned = (DB.own[lang] || []).some(o => o.target === c.ex[0]), front = !!(S.postSide && S.postSide[c.id] === 'front');
  const add = owned ? '<span class="kadd on">✓ Im Tagwerk</span>' : `<button type="button" class="kadd" data-a="postadd" data-id="${c.id}" aria-label="Satz ins Tagwerk übernehmen">Ins Tagwerk</button>`;
  return `<div class="pctlw"><div class="pctl"><button type="button" class="pflip" data-a="postflip" data-id="${c.id}" aria-label="Karte umdrehen" aria-pressed="${front}">${POST_FLIP}</button>${speakBtn(postText(c, g.d), lang)}</div>
    <div class="pex"><div class="pex-s"><span class="wordrow" lang="${lang}" data-here="post:${c.id}">${linkWords(c.ex[0], lang)}</span>${speakBtn(c.ex[0], lang)}</div><div class="pex-g"><span class="find-g">${esc(c.ex[1])}</span>${add}</div></div></div>`;
}
// Im Blatt nur die Leiste unter der Karte neu zeichnen: Das Blatt bleibt stehen, ohne erneutes Einblenden und mit seiner Scrollposition
function postCtlRedraw(b){
  const w = b.closest('.pctlw'), pop = b.closest('.postpop');
  if (!w || !pop || !S.pop) return false;
  const c = postCard(S.pop.lang, S.pop.id), g = postGotOf(S.pop.lang, S.pop.id); if (!c || !g) return false;
  w.outerHTML = postCtlHtml(S.pop.lang, c, g);
  return true;
}
const POST_FLIP = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.7M20 4v4.7h-4.7M20 12a8 8 0 0 1-13.7 5.6L4 15.3M4 20v-4.7h4.7"/></svg>';
// Ankunft erst, wenn die Karte ins Bild kommt: Steht sie am Rundenende weiter unten, liefe die Bewegung sonst ungesehen ab
function armPost(){
  const els = document.querySelectorAll('.pcard.arrive:not(.go)');
  if (!els.length) return;
  if (typeof IntersectionObserver === 'undefined') { els.forEach(el => el.classList.add('go')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('go'); io.unobserve(e.target); } }), { threshold:0.35 });
  els.forEach(el => io.observe(el));
}
// Auf „Heute“, am Tag der Ankunft: der Weg zurück zur Karte, falls das Rundenende schnell weggetippt wurde
function postHomeHtml(lang){
  const g = postGot(lang).slice().reverse().find(x => x.d === today()), c = g && postCard(lang, g.id);
  return c ? `<div class="choices ptoday">${row('postopen', `Post von ${POST[lang].from}`, c.place, ` data-id="${c.id}"`, 'post')}</div>` : '';
}
// Am Ende des Tagwerks, wenn Post kam
function postDoneHtml(r){
  if (!r.post) return '';
  const lang = r.lang, c = postCard(lang, r.post), g = postGotOf(lang, r.post);
  if (!c || !g) return '';
  return `<h2 class="grp">Post von ${esc(POST[lang].from)}</h2><section class="ppost">${postcardHtml(lang, c, g, !r.stamped)}${postCtlHtml(lang, c, g)}</section>`;
}
// Im Album als Blatt über der Seite
function postSheetHtml(P){
  const c = postCard(P.lang, P.id), g = postGotOf(P.lang, P.id);
  if (!c || !g) return '';
  return `<div class="popov" data-a="popclose"></div><div class="pop postpop" role="dialog" aria-label="Postkarte, ${esc(c.place)}">${postcardHtml(P.lang, c, g, false)}${postCtlHtml(P.lang, c, g)}
    <div class="popfoot"><button type="button" class="ghost" data-a="popclose">Schließen</button></div></div>`;
}

// Reisekarte: Orte der Geschichte, verbunden in der Reihenfolge der Ankunft; der letzte Ort hervorgehoben (Festkarten ohne Ort)
function postMapHtml(lang){
  const list = postGot(lang).filter(g => postIsStory(lang, g.id)).map(g => postCard(lang, g.id)).filter(c => c && GEO[c.m] && GEO[c.m].pts[c.pt]);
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
// Album: Vorderseiten wie eingeklebt, neueste zuerst, über mehrere Jahre je Jahr eine Seite; daneben die Reise auf der Karte
function viewPost(back){
  const lang = S.lang, P = POST[lang], got = postGot(lang), list = got.slice().reverse();
  const tab = S.postTab === 'map' ? 'map' : 'cards';
  const chip = (k, l) => `<button type="button" role="radio" aria-checked="${tab === k}" data-a="posttab" data-t="${k}">${l}</button>`;
  const tile = g => { const c = postCard(lang, g.id), img = c && postImgOf(c, g.d); return c ? `<button type="button" class="ptile" data-a="postopen" data-id="${c.id}" style="--tilt:${postTilt(c.id) * 2}deg" aria-label="${esc(c.place)}, ${fmtPostDay(g.d)} ${postYear(g.d)}"><span class="ptimg"><img class="pimg" src="${postImg(img, 960)}" data-full="${postImg(img)}" alt="" loading="lazy" decoding="async"><span class="pnone">${stampArt(c.stamp)}</span></span><span class="ptcap"><span>${esc(c.place)}</span><span class="ptd">${fmtPostDay(g.d)}</span></span></button>` : ''; };
  const years = [...new Set(list.map(g => postYear(g.d)))];
  const album = years.length > 1 ? years.map(y => `<h2 class="grp">${y}</h2><div class="palbum">${list.filter(g => postYear(g.d) === y).map(tile).join('')}</div>`).join('') : `<div class="palbum">${list.map(tile).join('')}</div>`;
  return backBar('Postkarten', back) + `<p class="lead-s">${plural(got.length, 'Karte', 'Karten')} von ${esc(P.from)}.</p>
    <div class="kchips" role="radiogroup" aria-label="Ansicht">${chip('cards', 'Karten')}${chip('map', 'Reise')}</div>
    ${tab === 'map' ? `<div class="pmaps">${postMapHtml(lang)}</div>` : album}`;
}
