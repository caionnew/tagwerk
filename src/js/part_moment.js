/* ---------- Zum Moment: Land & Leute, Himmel heute, zwölf Trauben (seit 26.12.30) ---------- */
// Land & Leute auf „Heute“ richtet sich nach dem Augenblick: mångata, wenn der Mond über Stockholm steht, merendar am Nachmittag.
// Je Karte [Vorrang, Bedingung]; die Bedingung gibt den Grund zurück, der über der Karte steht, sonst etwas Falsches. Er sagt nur, was
// sicher stimmt (Uhrzeit, Datum, Stand von Sonne und Mond), nie das Wetter. Vorrang 1: selten (Jahreszeit, Himmel), 2: Tageszeit.
// c: hr Stunde mit Bruchteil, wd Wochentag (0 Sonntag), m Monat, d Tag, sun und moon wie in part_sky.js, down: Die Sonne sinkt.
const KULTUR_WANN = {
  mangata:[1, c => c.sun.h < -4 && c.moon.h > 5 && c.moon.lit > 0.6 && 'Mond über Stockholm'],
  kura:[1, c => c.down && c.sun.h < -0.5 && c.sun.h > -6.5 && 'Dämmerung in Stockholm'],
  gokotta:[1, c => c.m === 5 && 'Mai'],
  smultron:[1, c => ((c.m === 6 && c.d >= 20) || c.m === 7) && 'Walderdbeerzeit'],
  norrland:[1, c => (c.m === 6 || (c.m === 5 && c.d >= 28) || (c.m === 7 && c.d <= 14)) && 'Mitternachtssonne in Kiruna'],
  allemans:[1, c => ((c.m === 8 && c.d >= 10) || c.m === 9) && 'Pilz- und Beerenzeit'],
  vabba:[1, c => c.m === 2 && 'Februar, auch „vabruari“ genannt'],
  hinna:[1, c => c.m === 12 && c.d >= 19 && c.d <= 24 && 'kurz vor Weihnachten'],
  solkatt:[2, c => c.sun.h > 30 && 'Sonne hoch über Stockholm'],
  systemet:[2, c => c.wd === 6 && c.hr >= 9 && c.hr < 15 && 'Samstag'],
  fredagsmys:[2, c => c.wd === 5 && c.hr >= 16 && 'Freitagabend'],
  senast:[2, c => c.wd === 1 && 'nach dem Wochenende'],
  fika:[2, c => c.wd >= 1 && c.wd <= 5 && ((c.hr >= 9 && c.hr < 10.5) || (c.hr >= 14 && c.hr < 15.5)) && 'Zeit für die Fika'],
  tretar:[2, c => ((c.hr >= 10.5 && c.hr < 12) || (c.hr >= 15.5 && c.hr < 17)) && 'Kaffeezeit'],
  orka:[2, c => c.wd >= 1 && c.wd <= 4 && c.hr >= 19 && 'Feierabend'],
  mysa:[2, c => (c.m >= 10 || c.m <= 3) && c.hr >= 18 && 'Winterabend'],
  dygn:[2, c => (c.hr >= 23 || c.hr < 1) && 'um Mitternacht'],
  puente:[1, c => c.bridge && 'bald Brückentag in Spanien'],
  estrenar:[1, c => c.m === 1 && c.d >= 6 && c.d <= 9 && 'nach den Geschenken am 6. Januar'],
  empalagar:[1, c => ((c.m === 12 && c.d >= 18) || (c.m === 1 && c.d <= 6)) && 'Turrónzeit'],
  rodriguez:[1, c => c.m === 8 && 'August'],
  guiri:[1, c => c.m === 7 && 'Hochsaison'],
  friolero:[1, c => (c.m === 12 || c.m <= 2) && 'Winter'],
  pereza:[2, c => ((c.wd === 0 && c.hr >= 17) || (c.wd === 1 && c.hr < 12)) && (c.wd ? 'Montagmorgen' : 'Sonntagabend')],
  madrugar:[2, c => ((c.hr >= 5 && c.hr < 8.5) || (c.wd === 0 && c.hr >= 20)) && (c.hr < 9 ? 'früh am Morgen' : 'morgen ist Montag')],
  madrugada:[2, c => c.hr < 5 && 'nach Mitternacht'],
  trasnochar:[2, c => c.hr >= 22.5 && 'spät am Abend'],
  desvelarse:[2, c => (c.hr < 4 || (c.hr >= 16 && c.hr < 17.5)) && (c.hr < 4 ? 'mitten in der Nacht' : 'Kaffee am Nachmittag')],
  menu:[2, c => c.wd >= 1 && c.wd <= 5 && c.hr >= 13 && c.hr < 15 && 'Mittagszeit'],
  sobremesa:[2, c => c.hr >= 14.5 && c.hr < 17 && 'nach dem Mittagessen'],
  merendar:[2, c => c.hr >= 17 && c.hr < 19.5 && 'Zeit für die Merienda'],
  horario:[2, c => c.hr >= 20.5 && c.hr < 22.5 && 'Abendessenszeit in Spanien']
};
// Feste Feiertage in ganz Spanien; steht einer in den nächsten sechs Tagen an einem Dienstag oder Donnerstag, ist bald Brückentag
const FESTIVOS = ['01-01', '01-06', '05-01', '08-15', '10-12', '11-01', '12-06', '12-08', '12-25'];
function momentNow(lang, now){
  const ms = now.getTime(), [lat, lon] = SKY_CITY[lang], sun = sunAt(ms, lat, lon), t = fmt(now);
  return { lang, hr:now.getHours() + now.getMinutes() / 60, wd:now.getDay(), m:now.getMonth() + 1, d:now.getDate(), sun, down:sunAt(ms + 6e5, lat, lon).h < sun.h, moon:moonAt(ms, lat, lon, sun),
    bridge:[1, 2, 3, 4, 5, 6].some(k => { const x = addDays(t, k); return FESTIVOS.includes(x.slice(5)) && [2, 4].includes(dateOf(x).getDay()); }) };
}
// Passende Karte oder null. Dieselbe kommt als Moment erst nach sechs Wochen wieder (DB.used.kw: Karte und Tag, höchstens eine Zeile je
// Karte), und nicht, wenn sie in den letzten sechs Tagen ohnehin an der Reihe war. Was heute schon kam, bleibt den Tag über stehen,
// auch wenn der Moment vorbei ist, dann ohne Grund. Sonst erst Seltenes, dann, was am längsten nicht da war.
const KULTUR_GAP = 42;
function kulturMoment(lang, now){
  const c = momentNow(lang, now), t = fmt(now), di = dayIndex(t), kw = (DB.used && DB.used.kw) || {}, ago = id => (kw[id] ? dayDiff(t, kw[id]) : 999);
  const all = KULTUR[lang].filter(e => KULTUR_WANN[e.id]).map(e => ({ e, why:KULTUR_WANN[e.id][1](c) || '', p:KULTUR_WANN[e.id][0], a:ago(e.id) }));
  const stay = all.find(x => x.a === 0); if (stay) return stay;
  const turns = [1, 2, 3, 4, 5, 6].map(k => kulturTurn(lang, di - k));
  return all.filter(x => x.why && x.a >= KULTUR_GAP && !turns.includes(x.e)).sort((a, b) => a.p - b.p || b.a - a.a)[0] || null;
}
// Karte nach der Reihe; war sie in den letzten acht Tagen schon als Moment da, die nächste
function kulturPlain(lang, e, t){
  const k = KULTUR[lang], kw = (DB.used && DB.used.kw) || {}; let i = k.indexOf(e);
  for (let n = 0; n < k.length && kw[k[i].id] && dayDiff(t, kw[k[i].id]) <= 8; n++) i = (i + 1) % k.length;
  return k[i];
}
function kulturSeen(id){ DB.used = DB.used || {}; const kw = DB.used.kw = DB.used.kw || {}; if (kw[id] !== today()) { kw[id] = today(); save(); } }
// Mond für das Bild zur mångata: Anteil hell und Richtung des Lichts, wie er gerade steht. Unter 60 % (der Grenze oben) Vollmond:
// Eine Sichel legt keinen solchen Streifen aufs Wasser
function bildMond(now = new Date()){ const m = moonAt(now.getTime(), ...SKY_CITY.sv); return m.lit > 0.6 ? { lit:m.lit, a:Math.atan2(m.L[1], m.L[0]) * 180 / Math.PI } : null; }

/* ---------- Himmel heute: Tipp auf Sonne oder Mond neben dem Gruß ---------- */
// Nur Angaben, keine Sätze: Wörter in der Sprache (antippbar) mit den Zahlen von heute. Gerechnet mit sunAt und moonAt, Aufgang bei
// −0,83° (Lichtbrechung und halber Durchmesser), auf etwa zwei Minuten genau.
const HIMMEL_TL = {
  sv:{ h:'Stockholm just nu', up:'Soluppgång', down:'Solnedgång', len:'Dagens längd', month:'Om en månad', mup:'Månuppgång', mdown:'Månnedgång', moon:'Månen', june:'juni', dec:'december', ph:['nymåne', 'tilltagande', 'fullmåne', 'avtagande'] },
  es:{ h:'Madrid ahora mismo', up:'Salida del sol', down:'Puesta de sol', len:'Duración del día', month:'Dentro de un mes', mup:'Salida de la luna', mdown:'Puesta de la luna', moon:'La luna', june:'junio', dec:'diciembre', ph:['luna nueva', 'creciente', 'luna llena', 'menguante'] }
};
const skyTz = { sv:'Europe/Stockholm', es:'Europe/Madrid' };
const skyClock = (ms, lang) => { const [h, m] = new Intl.DateTimeFormat('en-GB', { timeZone:skyTz[lang], hour:'2-digit', minute:'2-digit', hourCycle:'h23' }).format(ms).split(':'); return `${Number(h)}${lang === 'sv' ? '.' : ':'}${m}`; };
// Nullstellen von f in Schritten von zehn Minuten, dann halbiert: at Zeit, up steigt?
function skyCross(f, from, hours, back){
  const S10 = 6e5 * (back ? -1 : 1), out = []; let a = from, fa = f(a);
  for (let i = 0; i < hours * 6; i++) { const b = a + S10, fb = f(b); if ((fa < 0) !== (fb < 0)) { let x = a, y = b, fx = fa; for (let k = 0; k < 12; k++) { const z = (x + y) / 2, fz = f(z); if ((fz < 0) === (fx < 0)) { x = z; fx = fz; } else y = z; } out.push({ at:(x + y) / 2, up:back ? fb < 0 : fb >= 0 }); } a = b; fa = fb; }
  return out;
}
// Datum und Mitternacht am Ort, nicht auf dem Handy: Unterwegs stimmen Bild und Uhrzeiten so weiter überein
const skyDate = (ms, lang) => new Intl.DateTimeFormat('en-CA', { timeZone:skyTz[lang], year:'numeric', month:'2-digit', day:'2-digit' }).format(ms);
function skyMidnight(ds, lang){ const u = Date.parse(ds + 'T00:00:00Z'); return u - Number(skyClock(u, lang).split(/[.:]/)[0]) * 36e5; }
function sunDay(ds, lang){
  const [lat, lon] = SKY_CITY[lang], f = ms => sunAt(ms, lat, lon).h + 0.833, n = skyMidnight(ds, lang) + 12 * 36e5;
  const up = skyCross(f, n, 12, true)[0].at, down = skyCross(f, n, 12, false)[0].at;
  return { up, down, min:Math.round((down - up) / 6e4) };
}
function moonSpan(ms, lang){
  const [lat, lon] = SKY_CITY[lang], f = x => moonAt(x, lat, lon).h + 0.833, next = skyCross(f, ms, 50, false), prev = skyCross(f, ms, 30, true);
  const up = (f(ms) >= 0 ? prev : next).find(x => x.up), down = next.find(x => !x.up && (!up || x.at > up.at));
  return { up:up && up.at, down:down && down.at };
}
function moonPhase(ms){
  const lit = moonAt(ms, 0, 0).lit, wax = moonAt(ms + 216e5, 0, 0).lit > lit;
  return { lit, k:lit < 0.03 ? 0 : lit > 0.97 ? 2 : wax ? 1 : 3 };
}
// Bild: Höhe von Sonne und Mond über den Tag, waagerecht der Horizont; gepunktet die Sonne zur anderen Sonnenwende
function skyFigure(ms, ds, lang){
  const [lat, lon] = SKY_CITY[lang], t0 = skyMidnight(ds, lang), X = x => 4 + (x - t0) / 864e5 * 312, Y = h => 98 - h * 1.12, T = HIMMEL_TL[lang];
  const path = (f, off = 0) => Array.from({ length:97 }, (_, i) => `${i ? 'L' : 'M'}${n1(4 + i * 3.25)} ${n1(Y(f(t0 + off + i * 9e5)))}`).join('');
  const m = Number(ds.slice(5, 7)), june = m <= 3 || m >= 10, other = skyMidnight(`${ds.slice(0, 4)}-${june ? '06' : '12'}-21`, lang) - t0, sun = x => sunAt(x, lat, lon).h, moon = x => moonAt(x, lat, lon).h;
  const top = Math.max(...Array.from({ length:97 }, (_, i) => sun(t0 + other + i * 9e5))), s = sun(ms), mo = moonAt(ms, lat, lon), a = Math.atan2(mo.L[1], mo.L[0]) * 180 / Math.PI, x = n1(X(ms));
  const arc = path(sun);
  return `<svg class="hfig" viewBox="0 0 320 146" aria-hidden="true"><defs><linearGradient id="hfd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2B34C" stop-opacity=".6"/><stop offset="1" stop-color="#F2B34C" stop-opacity=".12"/></linearGradient><linearGradient id="hfm" x1="0" y1="0" x2="0" y2="1"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="hfk"><path fill="url(#hfm)" d="M0 0h320v134H0z"/></mask><clipPath id="hfc"><path d="M0 0h320v98H0z"/></clipPath></defs>
    <g mask="url(#hfk)"><path class="hf-o" d="${path(sun, other)}"/><path clip-path="url(#hfc)" fill="url(#hfd)" d="${arc}V98H4z"/><path class="hf-m" d="${path(moon)}"/><path class="hf-s" d="${arc}"/></g>
    <text class="hf-t" x="160" y="${n1(Y(top) + (june ? -6 : 15))}" text-anchor="middle">${june ? T.june : T.dec}</text><path class="hf-h" d="M0 98h320"/>${[6, 12, 18].map(h => `<path class="hf-h" d="M${4 + h * 13} 98v4"/><text class="hf-t" x="${4 + h * 13}" y="144" text-anchor="middle">${h}</text>`).join('')}
    <circle class="hf-sun${s > -0.8 ? ' on' : ''}" cx="${x}" cy="${n1(Math.min(128, Y(s)))}" r="7"/>${moonGlyph(X(ms), Math.min(128, Y(mo.h)), 6, mo.lit, a, 'hf-moon')}</svg>`;
}
// Mond als Zeichen: Umriss, der helle Teil gefüllt
function moonGlyph(x, y, r, lit, a, cls){
  const k = 1 - 2 * lit, rx = Math.abs(k) * r;
  return `<g class="${cls}" transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(-a)})"><circle r="${r}"/><path d="M0-${r}a${r} ${r} 0 0 1 0 ${2 * r}a${n1(rx)} ${r} 0 0 ${k > 0 ? 0 : 1} 0-${2 * r}z"/></g>`;
}
function skyBtn(lang, orn, now = new Date()){
  const ms = now.getTime(), [lat, lon] = SKY_CITY[lang], sun = sunAt(ms, lat, lon), mo = moonAt(ms, lat, lon, sun);
  const icon = orn || (sun.h > -0.833 ? `<svg class="orn" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.4"/><path d="${ORN_RAYS(7.6, 10.4)}"/></svg>`
    : `<svg class="orn" viewBox="0 0 24 24" aria-hidden="true">${moonGlyph(12, 12, 8.6, mo.lit, Math.atan2(mo.L[1], mo.L[0]) * 180 / Math.PI, 'orn-mo')}</svg>`);
  return `<button type="button" class="skyb" data-a="himmel" aria-label="Sonne und Mond über ${lang === 'sv' ? 'Stockholm' : 'Madrid'}">${icon}</button>`;
}
function skySheetHtml(P){
  const lang = P.lang, T = HIMMEL_TL[lang], ms = Date.now(), ds = skyDate(ms, lang), s = sunDay(ds, lang), next = sunDay(addDays(ds, 30), lang), mo = moonSpan(ms, lang), ph = moonPhase(ms);
  const len = min => `${Math.floor(min / 60)} ${lang === 'sv' ? 'tim' : 'h'} ${min % 60} min`, at = x => (x ? skyClock(x, lang) : '–');
  const row = (l, v) => `<tr><th scope="row"><span class="wordrow" lang="${lang}">${linkWords(l, lang)}</span></th><td>${v}</td></tr>`;
  const moonV = ph.k === 0 || ph.k === 2 ? linkWords(T.ph[ph.k], lang) : `${linkWords(T.ph[ph.k], lang)}, ${pct(ph.lit)}`;
  return sheetHtml('', 'Sonne und Mond', `<p class="find-k">Sonne und Mond</p><p class="pop-h"><span class="wordrow" lang="${lang}">${linkWords(T.h, lang)}</span></p>${skyFigure(ms, ds, lang)}
    <table class="dt htab"><tbody>${row(T.up, at(s.up))}${row(T.down, at(s.down))}${row(T.len, len(s.min))}${row(T.month, len(next.min))}</tbody><tbody>${row(T.mup, at(mo.up))}${row(T.mdown, at(mo.down))}${row(T.moon, `<span class="wordrow" lang="${lang}">${moonV}</span>`)}</tbody></table>`);
}

/* ---------- Las doce uvas: zwölf Trauben an Silvester (Spanisch) ---------- */
// Nur am 31. Dezember und in den ersten Stunden danach. Jede Traube steht für einen Monat und bekommt einen Wunsch: zuerst Wörter aus
// deinen geübten Sätzen, dann die übrigen, jedes Jahr anders gemischt. DB.used.uvas = Jahr, sobald alle zwölf gegessen sind.
const UVAS = [['salud', 'Gesundheit'], ['suerte', 'Glück'], ['amor', 'Liebe'], ['paz', 'Frieden'], ['calma', 'Ruhe'], ['tiempo', 'Zeit'], ['viajes', 'Reisen'], ['amigos', 'Freunde'], ['risas', 'Lachen'], ['trabajo', 'Arbeit'], ['dinero', 'Geld'], ['música', 'Musik'],
  ['sol', 'Sonne'], ['libros', 'Bücher'], ['paciencia', 'Geduld'], ['valor', 'Mut'], ['fiestas', 'Feste'], ['descanso', 'Erholung'], ['playa', 'Strand'], ['sorpresas', 'Überraschungen'], ['ganas', 'Lust auf mehr'], ['familia', 'Familie'], ['sueños', 'Träume'], ['aventuras', 'Abenteuer'], ['ideas', 'Ideen'], ['luz', 'Licht']];
const UVA_POS = [[20, 26], [38, 20], [56, 20], [74, 25], [12, 48], [29, 46], [47, 44], [65, 45], [83, 48], [30, 71], [48, 69], [66, 70]];
const uvasOn = (now = new Date()) => { const t = fmt(now).slice(5); return t === '12-31' || (t === '01-01' && now.getHours() < 4); };
const uvasYear = (now = new Date()) => now.getFullYear() - (now.getMonth() ? 0 : 1);
function uvaWords(year){
  const has = new Set(); BANK.es.forEach(i => { if (stOf(i.id)) String(i.target).toLowerCase().split(/[^a-záéíóúüñ]+/).forEach(w => has.add(w)); });
  const rnd = rng32(year), mix = UVAS.map(u => ({ u, k:rnd() })).sort((a, b) => a.k - b.k).map(x => x.u), known = u => u[0].split(' ').some(w => has.has(w) || has.has(w.replace(/s$/, '')));
  return mix.filter(known).concat(mix.filter(u => !known(u))).slice(0, 12);
}
const uvasDone = () => !!(DB.used && DB.used.uvas === uvasYear());
function uvasHtml(){
  return `<section class="find uvas-c"><p class="find-k">Silvester</p><p class="find-h"><span class="wordrow" lang="es">${linkWords('Nochevieja', 'es')}</span></p><p class="find-t">Um Mitternacht isst man in Spanien zwölf Trauben, eine bei jedem Glockenschlag.</p>
    <button type="button" class="${uvasDone() ? 'link' : 'primary'}" data-a="uvas">${uvasDone() ? 'Deine zwölf Wünsche' : 'Zwölf Trauben essen'}</button></section>`;
}
function uvasSheetHtml(P){
  const W = uvaWords(uvasYear()), M = DATE_MON.es, eaten = P.eat || [], n = eaten.length, all = n >= 12, cur = n ? W[n - 1] : null;
  // Wie ein Jahresblatt: drei Monate je Zeile, der Wunsch unter dem Monat; passt so auch in breiten Schriften auf schmale Geräte
  const list = `<dl class="uvl" lang="es">${W.map((w, k) => `<div><dt>${M[k]}</dt><dd>${linkWords(w[0], 'es')}</dd></div>`).join('')}</dl>`;
  const body = all ? `<div class="uvfw${P.fresh ? ' fresh' : ''}" aria-hidden="true">${Array.from({ length:12 }, (_, i) => `<i style="--a:${i * 30}deg"></i>`).join('')}</div><p class="uv-w" lang="es">${hangLead(linkWords('¡Feliz Año Nuevo!', 'es'))}</p>${list}`
    : `<div class="uvb"><svg viewBox="0 0 300 160" aria-hidden="true"><path class="uv-l" d="M146 20c22-16 48-12 64 3-18 13-44 14-64-3z"/><path class="uv-s" d="M140 34c-3-12 1-20 9-27"/></svg>${UVA_POS.map(([x, y], i) => `<button type="button" class="uva${eaten.includes(i) ? ' ate' : ''}${P.now === i ? ' now' : ''}" data-a="uva" data-i="${i}" style="left:${x}%;top:${y}%" aria-label="Traube ${i + 1}"${eaten.includes(i) ? ' disabled' : ''}></button>`).join('')}</div>
      <p class="uv-w${P.now != null ? ' now' : ''}" lang="es" aria-live="polite">${cur ? `${M[n - 1]}: ${linkWords(cur[0], 'es')}` : '&nbsp;'}</p><p class="uv-d">${cur ? esc(cur[1]) : '&nbsp;'}</p>`;
  return sheetHtml('', 'Las doce uvas', `<p class="find-k">Silvester</p><p class="pop-h"><span class="wordrow" lang="es">${linkWords('Las doce uvas', 'es')}</span></p>${all ? '' : '<p class="pop-t">Jede Traube steht für einen Monat des neuen Jahres.</p>'}${body}`, all ? '<button type="button" class="link" data-a="textopen" data-id="uvas">Lesetext dazu</button>' : '');
}
function uvaEat(i){
  const P = S.pop; if (!P || P.type !== 'uvas' || (P.eat || []).includes(i)) return;
  P.eat = (P.eat || []).concat(i); P.now = i;
  if (P.eat.length >= 12) { P.fresh = true; DB.used = DB.used || {}; DB.used.uvas = uvasYear(); save(); }
  renderPopup(); P.now = null; P.fresh = false;
}
