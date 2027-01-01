/* ---------- Hördiktat (seit 26.12.10 neu gebaut) ----------
   Hören, aufschreiben, und dann der Teil, der bis dahin fehlte: Was du richtig gehört hast, steht, der Rest wird zur Lücke, und genau
   diese Stelle spielt noch einmal, mit den Wörtern links und rechts. Bis 26.12.9 stand nach dem ersten Versuch gleich die Lösung da,
   und Verhörtes zählte als Fehler im Grammatikthema des Satzes. Jetzt trennt die Prüfung drei Dinge: anders gehört (Lücke), gleich
   gehört und anders geschrieben (tubo und tuvo: noch einmal hinhören hilft da nicht) und nur ein Akzent. Was ein Wort schwer zu hören
   macht, zeigt die Rückmeldung am Klang (de wie dom, va a wie ein langes a), nur nach Regeln, die sicher gelten. */

/* ----- Wörter und Klang (rein rechnerisch) ----- */
// Wörter mit Satzzeichen; ein Gedankenstrich hängt am Wort davor. ch: Nummer des Worts je Stück zwischen Leerzeichen (für das Mitlesen)
function dictWords(text){
  /** @type {any} */
  const W = [], ch = [];
  shChunks(text).forEach(c => {
    if (c.core) W.push({ raw:c.pre + c.core + c.post, pre:c.pre, core:c.core, post:c.post });
    else if (W.length) { const w = W[W.length - 1]; w.raw += ' ' + c.pre + c.post; w.post += ' ' + c.pre + c.post; }
    ch.push(Math.max(0, W.length - 1));
  });
  W.ch = ch;
  return W;
}
// Zusammen oder getrennt ist beides richtig (i dag, idag), sonst zählt jedes Wort, wie es zu hören war: kein Synonym, keine andere Folge
function dictNorm(s, lang){
  const t = unpunct(String(s || '').toLowerCase().replace(/[’`´]/g, "'")).replace(/\s+/g, ' ').trim();
  return lang === 'sv' ? svJoin(t) : t.replace(/(^| )en seguida(?= |$)/g, '$1enseguida').replace(/(^| )sólo(?= |$)/g, '$1solo');
}
// Schwedisch: im Satz anders gesprochen als geschrieben. Zu SV_SAY (Nachsprechen) kommen die Wörter, die am Ende einen Laut verlieren.
const DICT_SAY = Object.assign({ det:'de', jag:'ja', vad:'va', med:'me', mycket:'mycke', är:'e' }, SV_SAY);
// Geschriebene Alltagsformen, die selbst richtig sind (nåt, nån, sen, mej): So darf man es aufschreiben
const DICT_FREE = new Set(['mej', 'dej', 'sej', 'sen', 'nån', 'nåt', 'nåra', 'sån', 'sånt', 'såna', 'sa']);
// att vor der Grundform klingt wie å, vor einem Nebensatz nicht (att gå, att han går)
const svInf = w => !!w && verbReadings('sv', w).some(x => x.t === 'Grundform');
const dictSay = (lang, w, nx) => (lang !== 'sv' ? '' : w === 'att' ? (svInf(nx) ? 'å' : '') : DICT_SAY[w] || '');
// Buchstaben auf Laute, so grob, dass nur sicher Gleiches gleich wird (alle Paare der Satzbank und des Wörterbuchs gelesen: sjön und
// skön, just und ljust, vecka und väcka; vann und van nicht, das a ist verschieden lang)
const SV_KLANG = { hann:'han', än:'en', män:'men' };
const svLaut = w => SV_KLANG[w] || w.replace(/^(hj|gj|dj|lj)/, 'j').replace(/^(skj|stj|sj|sch|ch)/, 'ʃ').replace(/^sk(?=[eiyäö])/, 'ʃ').replace(/(ss|s|t)ion/, 'ʃon').replace(/^(tj|kj)/, 'ç').replace(/^k(?=[eiyäö])/, 'ç').replace(/^g(?=[eiyäö])/, 'j')
  .replace(/igt$/, 'it').replace(/rld/, 'rd').replace(/ck/g, 'kk').replace(/c(?=[eiy])/g, 's').replace(/c/g, 'k').replace(/z/g, 's').replace(/w/g, 'v').replace(/x/g, 'ks').replace(/ä(?=([a-zåäö])\1)/g, 'e');
/** @type {any[][]} */
const ES_LAUT = [['h', w => w.replace(/(?<!c)h/g, '')], ['bv', w => w.replace(/v/g, 'b')], ['lly', w => w.replace(/ll/g, 'y')], ['gj', w => w.replace(/g(?=[eiéí])/g, 'j')],
  ['cz', w => w.replace(/c(?=[eiéí])/g, 'z')], ['kqu', w => w.replace(/qu(?=[eiéí])/g, 'k').replace(/c(?![heiéí])/g, 'k')], ['gu', w => w.replace(/gu(?=[eiéí])/g, 'g')], ['ps', w => w.replace(/^ps/, 's')], ['mn', w => w.replace(/n(?=[bvp])/g, 'm')], ['zs', w => w.replace(/c(?=[eiéí])|z/g, 's')]];
const esBare = w => w.replace(/ñ/g, 'ɲ').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
// z und s klingen in Lateinamerika gleich, in Spanien nicht: Mit einer Stimme aus Spanien ist das Wort dann verhört
const esSeseo = () => { const v = voiceFor('es'); return !(v && voiceHome(v, 'es')); };
const esLaut = w => { const same = esSeseo(); return esBare(ES_LAUT.reduce((x, [k, f]) => (k === 'zs' && !same ? x : f(x)), w)).replace(/y$/, 'i'); };
// Welche Silbe trägt die Betonung, von hinten gezählt (1 letzte)? 0: einsilbig oder unbetont
function esBeat(w){
  const at = esStress(w); if (at == null) return 0;
  const n = esNuclei(w.toLowerCase()), k = n.findIndex(([a, b]) => at >= a && at < b);
  return k < 0 ? 0 : n.length - k;
}
// Wie gut passt ein getipptes Wort y zum gehörten t? 4 genau, 3 nur Akzent oder Punkte, 2 klingt gleich, 1 gleiche Buchstaben, aber
// hörbar anders (hablo und habló, har und här), 0 ein anderes Wort. nx: das Wort danach (für att)
function dictEq(lang, t, y, nx){
  const num = w => String(Object.prototype.hasOwnProperty.call(NUM_EQUIV[lang], w) ? NUM_EQUIV[lang][w] : w);
  if (t === y || num(t) === num(y)) return 4;
  const known = !!lookupWord(lang, y);
  if (deacc(t) === deacc(y) && !(/ñ/.test(t) !== /ñ/.test(y) && known)) {
    if (!known) return 3;
    const a = esBeat(t), b = esBeat(y);
    return lang === 'sv' ? 1 : a && b && a !== b ? 1 : 3;
  }
  if (lang === 'sv') {
    const say = dictSay(lang, t, nx);
    if (say && DICT_FREE.has(y) && y === say) return 4;
    const mine = new Set([svLaut(y), dictSay(lang, y) || svLaut(y)]);
    // de und dem klingen nie, wie sie dastehen: „Det bor där“ ist verhört, „Dem bor där“ nicht
    return [/^dem?$/.test(t) ? '' : svLaut(t), say].some(x => x && mine.has(x)) ? 2 : 0;
  }
  return esLaut(t) === esLaut(y) && esBeat(t) === esBeat(y) && sylOf(lang, t) === sylOf(lang, y) ? 2 : 0;
}
// Mehrere Wörter hintereinander als ein Klang: gleiche Vokale an der Wortgrenze werden im Spanischen einer (va a hablar: bablar)
const dictRunKey = (lang, ws) => (lang === 'es' ? ws.map(esLaut).join('').replace(/([aeiou])\1+/g, '$1') : ws.map(svLaut).join(''));

/* ----- Vergleich ----- */
// Zielsatz gegen Getipptes. st: je Wort 2 gehört, 1 gehört, anders geschrieben, 0 nicht gehört. sp: Stellen zum Nachhören
// { a, b (Wörter von bis), m (getippt), soft: höchstens fast richtig }, near: gleich gehört, anders geschrieben, extra: zu viel
// say (Alltagssprache, part_tal.js): Wort → so gesprochen. Wer das hinschreibt, hat gehört, was da war
function dictAlign(text, typed, lang, say){
  const W = dictWords(text), own = W.map(w => dictNorm(w.core, lang)), T = [];
  let k = 0;
  dictNorm(W.map(w => w.core).join(' '), lang).split(' ').forEach(t => { const a = k; let s = own[k++] || ''; while (s !== t && s.length < t.length && k < own.length) s += own[k++]; T.push({ t, a, b:k - 1 }); });
  const Y = dictNorm(typed, lang).split(' ').filter(Boolean), nx = i => (T[i + 1] ? T[i + 1].t : '');
  const q = T.map((x, i) => Y.map(y => { const e = dictEq(lang, x.t, y, nx(i)); return e < 2 && say && say.get(x.t) === y ? 2 : e; }));
  const pairs = lcsPairsW(T.length, Y.length, (i, j) => (q[i][j] ? 1000 + q[i][j] : 0));
  // Gleich gut passende Wörter lieber dicht beim nächsten gefundenen: „fui a ver a mi abuela“ gegen „visité a mi abuela“ ist eine Stelle
  for (let k = pairs.length - 2; k >= 0; k--) {
    const [i, j] = pairs[k], [i2, j2] = pairs[k + 1], pv = pairs[k - 1];
    if (i2 === i + 1 && j2 > j + 1 && q[i][j2 - 1] === q[i][j] && !(pv && pv[0] === i - 1 && pv[1] === j - 1)) pairs[k] = [i, j2 - 1];
  }
  const st = W.map(() => 0), sp = [], near = [], extra = [], set = (x, v) => { for (let i = x.a; i <= x.b; i++) st[i] = v; };
  let i0 = 0, j0 = 0;
  pairs.concat([[T.length, Y.length]]).forEach(([i, j]) => {
    const m = Y.slice(j0, j).join(' ');
    if (i > i0) {
      /** @type {any} */
      const x = { a:T[i0].a, b:T[i - 1].b, m };
      const run = T.slice(i0, i).map(z => z.t), L = i0 ? T[i0 - 1].t : '', R = i < T.length ? T[i].t : '';
      if (m && dictRunKey(lang, run) === dictRunKey(lang, m.split(' '))) { near.push(x); set(x, 1); }
      else { if (!m && lang === 'es' && (L || R) && dictRunKey(lang, [L, ...run, R]) === dictRunKey(lang, [L, R])) x.soft = 1; sp.push(x); }
    } else if (m) extra.push({ at:i < T.length ? T[i].a : W.length, m });
    if (i < T.length) {
      const e = q[i][j], x = { a:T[i].a, b:T[i].b, m:Y[j] };
      set(x, e === 4 ? 2 : e > 1 ? 1 : 0);
      if (e === 1) sp.push(Object.assign(x, { soft:1, ton:1 })); else if (e < 4) near.push(x);
    }
    i0 = i + 1; j0 = j + 1;
  });
  return { st, sp, near, extra, n:W.length, heard:st.filter(Boolean).length };
}
// Stimmt, was in die Lücke kam? Mitgeschriebene Nachbarwörter stören nicht („va a hablar“ für das a)
function dictHit(text, sp, typed, lang, say){
  const W = dictWords(text);
  return [[0, 0], [1, 0], [0, 1], [1, 1], [2, 2]].some(([l, r]) => {
    const lo = Math.max(0, sp.a - l), al = dictAlign(dictText(W, lo, sp.b + r), typed, lang, say);
    return !al.extra.length && al.st.slice(sp.a - lo, sp.b - lo + 1).every(Boolean) && !al.sp.some(x => x.m);
  });
}
// Noch einmal hinhören lohnt bei bis zu drei Stellen mit höchstens drei Wörtern, wenn mindestens die Hälfte stand
const dictFixable = al => al.sp.length > 0 && al.sp.length <= 3 && al.heard >= al.n / 2 && al.sp.every(x => x.b - x.a < 3);

/* ----- Warum war das schwer zu hören? Ein Satz, nur wo es sicher ist; Zielsprache in ‹…› (ruleHtml) ----- */
const dictText = (W, a, b) => W.slice(Math.max(0, a), b + 1).map(w => w.core).join(' ');
const ES_WHY = { h:'Das h ist stumm.', bv:'b und v klingen gleich.', lly:'ll und y klingen gleich.', gj:'g vor e und i klingt wie j.', cz:'c vor e und i klingt wie z.', kqu:'qu und c klingen hier wie k.', gu:'In gue und gui ist das u stumm.', ps:'Das p am Wortanfang ist stumm.', mn:'n klingt vor b, v und p wie m.', zs:'In Lateinamerika klingen z, c vor e und i und s gleich.' };
const BEAT = ['', 'letzte', 'vorletzte', 'drittletzte', 'viertletzte'];
const dictSayWhy = (w, say) => (w === 'är' ? '‹är› klingt im Satz oft wie ‹e› oder ‹ä›.' : `‹${w}› klingt im Satz meist wie ‹${say}›.`);
// Gleich gehört, anders geschrieben
function dictNearWhy(lang, W, x, talk){
  const w = W.slice(x.a, x.b + 1).map(z => z.core.toLowerCase()).join(' '), y = x.m, one = !/\s/.test(w + y);
  if (talk && talk.get(dictNorm(w, lang)) === y) return `‹${w}› klingt im Gespräch wie ‹${y}›.`;
  if (one && deacc(w) === deacc(y)) return lang === 'sv' ? 'Achte auf å, ä und ö.' : /ñ/.test(w) && !/ñ/.test(y) ? '‹ñ› klingt wie nj.' : 'Achte auf die Akzente.';
  if (lang === 'sv' && one) {
    if (/^dem?$/.test(w) && /^(dem?|dom)$/.test(y)) return '‹de› und ‹dem› klingen beide wie ‹dom›. ‹de› steht als Subjekt und als Artikel, ‹dem› als Objekt.';
    const nx = W[x.b + 1], say = dictSay(lang, w, nx && nx.core.toLowerCase());
    if (say === 'å') return y === 'å' ? dictSayWhy(w, say) : '‹och› und ‹att› vor der Grundform klingen beide wie ‹å›.';
    if (say) return dictSayWhy(w, say);
  }
  if (lang === 'es' && one) {
    // Welche Lautregeln braucht es, damit beide gleich werden? Jede, ohne die sie verschieden blieben
    const f = (x, no) => esBare(ES_LAUT.reduce((z, [k, g]) => (k === no ? z : g(z)), x)), need = ES_LAUT.filter(([k]) => f(w, k) !== f(y, k)).map(([k]) => ES_WHY[k]);
    if (need.length) return need.slice(0, 2).join(' ');
  }
  if (!one && w.replace(/\s/g, '') === y.replace(/\s/g, '')) return `Das schreibt man ${/\s/.test(w) ? 'getrennt' : 'zusammen'}.`;
  return `‹${w}› und ‹${y}› klingen gleich.`;
}
// Unbetonte Wörter. Spanisch steht das fest (más, no, un sind betont und fehlen hier); schwedische Präpositionen sind als Partikel betont
// (tycka om), darum „meist“ und nicht am Satzende
const DICT_WEAK = { sv:new Set('att av den du en er ett för från har han hon hos i kan man med men min mig ni om oss på sin ska som till ur vi vid'.split(' ')),
  es:new Set('a al con de del e el en la las le les lo los me mi mis ni nos o os por que se si sin su sus te tras tu tus u y'.split(' ')) };
// Anders gehört oder überhört
function dictSpotWhy(lang, W, x){
  const ws = W.slice(x.a, x.b + 1).map(z => z.core.toLowerCase()), M = x.m ? x.m.split(' ') : [], w = ws[0], y = M[0] || '', one = ws.length === 1 && M.length <= 1;
  const prev = W[x.a - 1], next = W[x.b + 1], pv = prev && !prev.post ? prev.core.toLowerCase() : '', nx = next && !W[x.b].post ? next.core.toLowerCase() : '', around = dictText(W, pv ? x.a - 1 : x.a, nx ? x.b + 1 : x.b).toLowerCase();
  if (lang === 'es') {
    if (x.ton && one) { const a = esBeat(w), b = esBeat(y); if (a && b && a !== b) return `Die Betonung unterscheidet sie: bei ‹${w}› die ${BEAT[a]} Silbe, bei ‹${y}› die ${BEAT[b]}.`; }
    if (x.soft && !x.m) return `Gleiche Vokale werden einer: ‹${around}› klingt wie ‹${dictMelt(around)}›.`;
    if (one && y && esBare(w) !== esBare(y) && esBare(ES_LAUT.reduce((z, [, f]) => f(z), w)) === esBare(ES_LAUT.reduce((z, [, f]) => f(z), y))) return 'In Spanien klingen z und c vor e und i wie englisches th, das s nicht.';
    if (one && y && esBare(w).replace(/rr/g, 'r') === esBare(y).replace(/rr/g, 'r')) return '‹rr› rollt lang, ‹r› zwischen Vokalen schlägt nur einmal an.';
    if (one && y && pv && esVowelStart(w) && /[snlrdz]$/.test(pv) && esLaut(y) === pv.slice(-1) + esLaut(w)) return `Der Endkonsonant rutscht hinüber: ‹${pv} ${w}› klingt wie ein Wort.`;
    if (!x.m && ws.length === 1 && earSmall(lang, w) && /^h?[aeiouáéíóú]/.test(w) && /[aeiouáéíóú]$/.test(pv)) return `Die Vokale fließen zusammen: ‹${pv} ${w}› klingt wie ein Wort.`;
    if (!x.m && ws.length === 1 && earSmall(lang, w) && /[aeiou]$/.test(w) && /^h?[aeiouáéíóú]/.test(nx)) return `Die Vokale fließen zusammen: ‹${w} ${nx}› klingt wie ein Wort.`;
  } else if (one) {
    const say = dictSay(lang, w, nx);
    if (/^dem?$/.test(w)) return `‹${w}› klingt wie ‹dom›.`;
    if (say) return dictSayWhy(w, say);
    if (y && w === y + 'r' && /^[dtnsl]/.test(nx)) return `Das r am Ende verschmilzt mit dem ${nx[0]} dahinter.`;
    if (/r$/.test(pv) && /^[dtnsl]/.test(w) && (!y || isFunc(lang, w))) return `Das r von ‹${pv}› verschmilzt mit dem ${w[0]} dahinter.`;
  }
  if (one && y && w !== y) {
    let k = 0; while (k < w.length && k < y.length && w[k] === y[k]) k++;
    if (k >= 3 && w.length - k <= 4 && y.length - k <= 4) return y.length === k ? `Am Ende kommt noch ‹${w.slice(k)}›.` : w.length === k ? `Am Ende kommt kein ‹${y.slice(k)}›.` : `Die Endung ist ‹-${w.slice(k)}›, nicht ‹-${y.slice(k)}›.`;
  }
  if (!x.m && ws.every(z => DICT_WEAK[lang].has(z)) && (lang === 'es' || nx)) return `‹${ws.join(' ')}› ist ${lang === 'sv' ? 'meist ' : ''}unbetont und kurz.`;
  return '';
}
// „va a hablar“ → „vablar“: stummes h weg, gleiche Vokale an der Wortgrenze zu einem
const dictMelt = t => t.split(' ').map(w => w.replace(/^h(?=[aeiouáéíóú])/, '')).reduce((a, w) => (a && deacc(a.slice(-1)) === deacc(w[0]) && /[aeiou]/.test(deacc(w[0])) ? a + w.slice(1) : a ? `${a} ${w}` : w), '');

/* ----- Was du überhörst: jedes Wort gehört zu genau einer Gruppe, gezählt beim ersten Hören ----- */
const EAR = { sv:[['a', '‹och› und ‹att› wie ‹å›'], ['dom', '‹de› und ‹dem› wie ‹dom›'], ['kurz', '‹det›, ‹jag›, ‹är›: verkürzt'], ['klein', 'andere kleine Wörter'], ['voll', 'übrige Wörter']],
  es:[['vokal', 'kleine Wörter zwischen Vokalen: ‹va\u00a0a›, ‹de\u00a0él›'], ['klein', 'andere kleine Wörter'], ['ton', 'betont am Ende: ‹habló›, ‹está›'], ['voll', 'übrige Wörter']] };
// Kleines Wort: grammatisch und einsilbig (en, på, se, con); behöver und estaba hört man wie andere Wörter
const earSmall = (lang, w) => isFunc(lang, w) && sylOf(lang, w) === 1;
function earGroup(lang, W, i){
  const w = W[i].core.toLowerCase(), nx = W[i + 1] && W[i + 1].core.toLowerCase(), pv = W[i - 1] && W[i - 1].core.toLowerCase();
  if (lang === 'sv') { const say = dictSay(lang, w, nx); return say === 'å' ? 'a' : /^dem?$/.test(w) ? 'dom' : say ? 'kurz' : earSmall(lang, w) ? 'klein' : 'voll'; }
  if (earSmall(lang, w)) return (/[aeiou]$/.test(w) && nx && esVowelStart(nx)) || (esVowelStart(w) && pv && /[aeiouáéíóú]$/.test(pv)) ? 'vokal' : 'klein';
  return /[áéíó]n?$/.test(w) && esBeat(w) === 1 ? 'ton' : 'voll';
}
// DB.ear je Sprache: h Hörstufe und n Messungen (part_hoer.js), w Gruppe → [gehörte Wörter insgesamt, davon überhört]. Wenige Zahlen, ohne Löschfrist.
function earLog(lang){ const E = DB.ear = DB.ear && typeof DB.ear === 'object' ? DB.ear : {}, L = E[lang] = E[lang] || {}; L.w = L.w || {}; return L; }
function noteEar(item, al){
  const lang = item.lang, W = dictWords(item.target), w = earLog(lang).w;
  W.forEach((_, i) => { const g = earGroup(lang, W, i), v = w[g] = w[g] || [0, 0]; v[0]++; if (!al.st[i]) v[1]++; });
  noteHeard(item, al.heard);
}
// Schwierigkeit eines Satzes: Länge, Tempo, Sprechweise. Ein Alltagssatz, den du deutlich schon verstanden hast, ist verschliffen leichter
const tatVoice = item => !!(item.tat && item.tat.audio && !item.tat.audio.blocked);
const itemDiff = item => { const n = dictWords(item.target).length; return item.tal ? talDiff(item) : sayDiff(n, tatVoice(item) ? 1 : sentRate(item.lang, n), 'klar'); };
const noteHeard = (item, k) => hearNote(item.lang, itemDiff(item), k / dictWords(item.target).length);
const earRows = lang => EAR[lang].map(([g, label]) => { const v = ((DB.ear && DB.ear[lang] && DB.ear[lang].w) || {})[g] || [0, 0]; return { g, label, n:v[0], k:v[1] }; }).filter(x => x.n);
// Anteil je Gruppe als Balken (volle Bahn: alle überhört), das Schwerste zuerst. Ab 60 Wörtern; Gruppen unter zehn sagen noch nichts
function earHtml(lang){
  const rows = earRows(lang), all = rows.reduce((a, x) => a + x.n, 0), show = rows.filter(x => x.n >= 10).sort((a, b) => b.k / b.n - a.k / a.n);
  if (all < 60 || show.length < 2 || !show.some(x => x.k)) return '';
  return `<ul class="ear">${show.map(x => `<li><span class="ear-l">${ruleHtml(x.label, lang)}</span><span class="ear-n">${x.k} von ${x.n}</span><span class="ear-b"><i style="width:${(x.k / x.n * 100).toFixed(1)}%"></i></span></li>`).join('')}</ul>`;
}

/* ----- Stufe und Auswahl ----- */
// Wörter je Satz folgen aus deiner Hörstufe (part_hoer.js), das Tempo aus beidem (sentRate)
const DICT_LV = [null, [3, 5], [4, 7], [6, 9], [8, 12], [10, 20]];
const dictLevel = lang => { const h = hearLvl(lang); return h < 2.75 ? 1 : h < 3.15 ? 2 : h < 3.7 ? 3 : h < 4.4 ? 4 : 5; };
const dictSpan = l => (l === 5 ? 'ab 10 Wörtern' : `${DICT_LV[l][0]} bis ${DICT_LV[l][1]} Wörter`);
const dictCan = i => canSpeak() || !!(i.tat && i.tat.audio && !i.tat.audio.blocked);
// Zehn geübte Sätze der Stufe, zuletzt gehörte nicht; die Hälfte davon enthält besonders viel von dem, was du überhörst.
// not: diese Sätze nicht (dictFill)
function dictPick(lang, n = 10, not = x => false){
  const mem = DB.used.recentPick = DB.used.recentPick || {}, slot = 'dict_' + lang, recent = new Set(mem[slot] || []), len = new Map();
  const all = BANK[lang].filter(i => stOf(i.id) && dictCan(i) && !not(i)); all.forEach(i => len.set(i.id, dictWords(i.target).length));
  let [lo, hi] = DICT_LV[dictLevel(lang)], pool = [];
  const inBand = () => all.filter(i => len.get(i.id) >= lo && len.get(i.id) <= hi && !recent.has(i.id));
  for (pool = inBand(); pool.length < n + 4 && (lo > 3 || hi < 20); pool = inBand()) { lo = Math.max(3, lo - 1); hi++; }
  if (pool.length < n) pool = pool.concat(shuffle(all.filter(i => !pool.includes(i))).sort((a, b) => +recent.has(a.id) - +recent.has(b.id)).slice(0, n - pool.length));
  const rate = Object.fromEntries(EAR[lang].map(([g]) => { const v = earLog(lang).w[g] || [0, 0]; return [g, (v[1] + 0.5) / (v[0] + 10)]; }));
  const hard = i => { const W = dictWords(i.target); return W.reduce((a, _, k) => a + rate[earGroup(lang, W, k)], 0) / W.length; };
  const some = shuffle(pool), first = some.slice(0, Math.max(6, n * 2)).sort((a, b) => hard(b) - hard(a)).slice(0, Math.ceil(n / 2));
  const out = first.concat(some.filter(i => !first.includes(i)).slice(0, n - first.length));
  mem[slot] = [...recent, ...out.map(i => i.id)].slice(-30);
  // Von kurz nach lang, nicht streng
  return out.map(i => [i, len.get(i.id) + Math.random() * 3]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
}
// Hörstufe vor und nach der Runde (r.h0 setzt startRun), für den Satz am Rundenende: nur wenn sich die halbe Stufe geändert hat
function dictAfter(r){
  if (r.h0 == null || !hearShown(r.lang) || !(r.res || []).some(x => x.ty === 'dict')) return;
  const a = levelStep(r.h0), b = levelStep(hearLvl(r.lang)); if (a !== b) r.dl = [a, b];
}
/* ----- Ein Satz im Tagwerk (seit 26.12.11) ----- */
// Nur mit einer Stimme für die Sprache und genug geübten Sätzen. dailyPlan setzt den Platz, der Satz wird erst beim Start gewählt: Die
// Tageskarte rechnet den Plan bei jedem Zeichnen neu.
const dictDaily = lang => canSpeak() && !!voiceFor(lang) && BANK[lang].filter(i => stOf(i.id)).length >= 20;
// Kein Satz, der heute oder in den nächsten drei Tagen wiederkommt: Das Hören frischte ihn auf, und „Behalten“ sähe besser aus, als es ist
function dictFill(lang, queue){
  const here = new Set(queue.map(ex => ex.id).filter(Boolean)), soon = addDays(today(), 3);
  queue.forEach((ex, i) => {
    if (ex.type !== 'dict' || ex.id) return;
    const it = talTurn(lang) ? talPick(lang, 1)[0] : dictPick(lang, 1, x => here.has(x.id) || stOf(x.id).due <= soon)[0];
    if (it) ex.id = it.id; else queue[i] = ex.alt;
  });
}
// „Ohne Ton“: die Übung, die sonst an dieser Stelle stünde; ein zweiter Versuch wird zur Lücke
function dictQuiet(ex){
  if (ex.alt) return ex.alt;
  const it = itemById(ex.id); if (it.tal) return { type:'gen', gen:`spot_${it.lang}` };
  return { type:it.kind === 'order' ? 'tiles' : 'cloze', id:ex.id, requeue:true };
}
const dictSelf = r => r.kind === 'dict' || (!!DB.settings.autoplay && !r.quiet);

/* ----- Ablauf ----- */
// Erster Versuch: vergleichen, dann fertig oder zur ersten Lücke. In der Lücke: festhalten, weiter zur nächsten. true: Aufgabe fertig
function dictCheck(r, ex, c){
  const item = itemById(ex.id), lang = r.lang;
  if (!dictNorm(c.input, lang)) return false;
  if (c.dk) { const sp = c.dk.sp[c.dk.k]; sp.got = c.input.trim().slice(0, 80); sp.ok = dictHit(item.target, sp, c.input, lang, item.say) ? 1 : 0; return dictStep(r, ex, c); }
  const al = c.al = dictAlign(item.target, c.input, lang, item.say);
  if (!ex.requeue) { noteEar(item, al); if (item.tal) talGot(item, al); }
  if (dictFixable(al)) { c.dk = { first:c.input, k:-1, sp:al.sp.map(x => Object.assign({}, x)) }; return dictStep(r, ex, c); }
  c.result = al.sp.some(x => !x.soft) ? 'bad' : al.sp.length || al.near.length || al.extra.length ? 'near' : 'ok';
  return true;
}
function dictStep(r, ex, c){
  const dk = c.dk;
  if (dk.k >= 0) buzz(dk.sp[dk.k].ok ? 'ok' : 'bad');
  if (++dk.k < dk.sp.length) {
    c.input = ''; c.intro = false; S.focus = true; kbHold(); render();
    setTimeout(() => { if (S.run === r && r.cur === c && c.state === 'answer' && dictSelf(r)) dictPlay(); }, 350);
    return false;
  }
  return dictEnd(ex, c);
}
// Mit Lücken richtig: fast richtig, nur im zweiten Durchgang am Ende der Runde ganz richtig. Weiche Stellen (Akzent, verschluckter
// gleicher Vokal) machen den Satz nicht falsch
function dictEnd(ex, c){
  const dk = c.dk;
  c.result = dk.sp.some(x => !x.ok && !x.soft) ? 'bad' : dk.re ? (dk.sp.every(x => x.ok) ? 'ok' : 'near') : 'near';
  c.input = dk.re ? dk.sp.map(x => x.got || '').join(' ').trim() : dk.first;
  dk.k = dk.sp.length;
  return true;
}
// „Weiß ich nicht“ mit angefangenem Satz: was schon dasteht, wird trotzdem verglichen. Für die Stufe zählt, was fehlt, als überhört
function dictPart(r, ex, c){
  if (ex.type !== 'dict' || c.dk) return;
  const it = itemById(ex.id), t = it.target; if (dictNorm(c.input, r.lang)) c.al = dictAlign(t, c.input, r.lang, it.say);
  if (!ex.requeue) noteHeard(it, c.al ? c.al.heard : 0);
}
// „Auflösen“ in der Lücke: Rest bleibt offen
function dictGive(r, ex, c){ c.dk.sp.forEach(x => { if (x.ok == null) x.ok = 0; }); dictEnd(ex, c); finishAnswer(r, ex, c); }
// Falsch: am Ende der Runde noch einmal, als Lücken, wenn es wenige waren, sonst der ganze Satz
function dictAgain(ex, c){
  const al = c.al, few = al && dictFixable(al);
  return Object.assign({ type:'dict', id:ex.id, requeue:true }, few ? { gaps:al.sp.map(x => ({ a:x.a, b:x.b, m:'', soft:x.soft })) } : {});
}

/* ----- Ton ----- */
// ms: gemessene Dauer je Silbe bei Tempo 1, für Stimmen, die beim Sprechen keine Wortgrenzen melden (und Aufnahmen)
// who: welche Taste des Abspielers gerade klingt ('play', 'slow', '' bei einer Stelle aus der Rückmeldung, die hat ihre eigene Taste)
const DP = { tok:0, ms:{ sv:200, es:180 }, head:null, who:'' };
// Was dictSpeak für die Wörter a bis b spricht: den Satz selbst oder die Wörter ohne Satzzeichen am Ende. Die Taste einer Stelle
// trägt denselben Text (data-text), daran erkennt paintSound, dass sie klingt
const dictSaid = (target, W, a, b) => (a <= 0 && b >= W.length - 1 ? target : W.slice(a, b + 1).map(w => w.raw).join(' ').replace(/[,;:–]+$/, ''));
// Wörter von a bis b sprechen. Eine Aufnahme von Tatoeba spielt nur im Ganzen, einzelne Stellen spricht die Stimme
function dictSpeak(item, a, b, rate, auto, who){
  if (item.tal) { a = 0; b = Infinity; } // Aus der Aufnahme nur der ganze Satz: Wo seine Wörter liegen, ist nicht bekannt
  const W = dictWords(item.target), whole = a <= 0 && b >= W.length - 1, tok = ++DP.tok;
  const text = dictSaid(item.target, W, a, b);
  DP.who = who || '';
  const part = whole ? W.ch : dictWords(text).ch, mine = () => tok === DP.tok, lang = item.lang, from = whole ? 0 : a, to = whole ? W.length - 1 : b;
  const syl = W.slice(from, to + 1).reduce((n, w) => n + sylOf(lang, w.core), 0); let t0 = 0, words = 0, kind = '';
  const ev = {
    start(k, ms){ if (!mine()) return; t0 = performance.now(); kind = k; const head = () => { if (mine() && !words) dictHead(from, to, ms || (kind === 'native' && audioEl && audioEl.duration > 0 ? audioEl.duration * 1000 / audioEl.playbackRate : syl * DP.ms[lang] / rate), t0); }; if (k === 'native') head(); else setTimeout(head, 450); },
    end(err){ if (!mine()) return; const ms = performance.now() - t0; if (!err && t0 && kind === 'tts' && syl > 3 && ms > 400) DP.ms[lang] = Math.max(110, Math.min(420, ms * rate / syl)); dictPaint(-1, false); },
    word(ci){ if (!mine()) return; words++; dictPaint(from + (part[shWordAt(text, ci)] || 0), true); }
  };
  if (whole || !canSpeak()) playItemEv(item, rate, ev, auto); else speak(text, lang, rate, ev);
  dictPaint(-1, true);
}
// Zahl oder Uhrzeit hören (seit 26.12.16 im selben Abspieler): Die Taste trägt den Hof über data-text, über die Spur aus einem
// Balken läuft der Strich, so lange die Stimme nach ihrem gemessenen Tempo etwa braucht. Wie viele Wörter die Zahl hat, verrät die Spur nicht
function numSpeak(text, lang, rate){
  const tok = ++DP.tok, syl = tokens(text).reduce((n, w) => n + sylOf(lang, w), 0); let t0 = 0;
  DP.who = ''; dictPaint(-1, false);
  speak(text, lang, rate, {
    start(){ if (tok !== DP.tok) return; t0 = performance.now(); dictHead(0, 0, syl * DP.ms[lang] / rate, t0); },
    // Wie im Hördiktat: Aus der gemessenen Dauer lernt die Spur das Tempo der Stimme
    end(err){ if (tok !== DP.tok) return; const ms = performance.now() - t0; if (!err && t0 && syl > 3 && ms > 400) DP.ms[lang] = Math.max(110, Math.min(420, ms * rate / syl)); dictPaint(-1, false); },
    word(){} });
}
// Dasselbe mit einer Aufnahme (Satzpaare, seit 27.1.8): Ihre Dauer ist bekannt
function numClip(item, rate, auto){
  const tok = ++DP.tok; DP.who = ''; dictPaint(-1, false);
  talPlay(item, rate, { start(_, ms){ if (tok === DP.tok && ms) dictHead(0, 0, ms, performance.now()); }, end(){ if (tok === DP.tok) dictPaint(-1, false); }, word(){} }, auto);
}
// Ohne Wortgrenzen keine Balken, die aufleuchten (sie lägen oft daneben), sondern ein Strich, der über die Spur läuft. Er beginnt immer beim
// ersten Balken: Die Stimme des Geräts meldet erst nach 0,45 s keine Wörter, bis 26.12.72 setzte er dann mitten im Satz ein
function dictHead(a, b, ms, t0){
  const P = document.querySelectorAll('.ex .dp'), box = P[a] && P[a].parentElement, left = ms - (performance.now() - t0);
  if (!box || !P[b] || !box.animate || calmMotion() || left < 200) return;
  const x0 = P[a].offsetLeft, x1 = P[b].offsetLeft + P[b].offsetWidth, el = document.createElement('i');
  el.className = 'dhead'; box.append(el); DP.head = el;
  el.animate([{ transform:`translateX(${x0.toFixed(1)}px)`, opacity:0 }, { opacity:1, offset:0.08 }, { transform:`translateX(${x1.toFixed(1)}px)`, opacity:1 }], { duration:left, easing:'linear', fill:'both' });
}
const dictHere = () => { const r = S.run, ex = r && r.queue[r.idx]; return S.view === 'run' && ex && ex.type === 'dict' ? { r, ex, c:r.cur, item:itemById(ex.id) } : null; };
// Der Satz, in der Lücke die Stelle mit den Wörtern links und rechts. from: ab diesem Wort; all: immer der ganze Satz
function dictPlay(/** @type {any} */ o = {}){
  const h = dictHere(); if (!h || !h.item) return;
  const n = dictWords(h.item.target).length, sp = h.c.dk && h.c.state === 'answer' && !o.all && o.from == null ? h.c.dk.sp[h.c.dk.k] : null;
  dictSpeak(h.item, sp ? Math.max(0, sp.a - 1) : o.from || 0, sp ? Math.min(n - 1, sp.b + 1) : n - 1, o.slow ? VOICE_SLOW : sentRate(h.r.lang, n), o.auto, o.slow ? 'slow' : 'play');
}
// Was gerade klingt: die Taste, die es ausgelöst hat (Abspielen oder Langsam), der Balken (Wort k), nach der Lösung auch das Wort im Satz
function dictPaint(k, on){
  if (DP.head) { DP.head.remove(); DP.head = null; }
  document.querySelectorAll('.dplayer .pbtn:not([data-text])').forEach(e => e.classList.toggle('on', on && DP.who === (e.dataset.slow ? 'slow' : 'play')));
  document.querySelectorAll('.ex .dp').forEach((e, i) => e.classList.toggle('on', on && i === k));
  document.querySelectorAll('.dsent [data-k]').forEach(e => e.classList.toggle('kar', on && Number(e.dataset.k) === k));
}

/* ----- Anzeige ----- */
// Klangspur: ein Balken je Wort, so breit wie seine Silben. Vor dem Prüfen füllt sie sich mit der Zahl deiner Wörter, danach zeigt sie,
// was du beim ersten Mal gehört hast; Antippen spielt ab dort
const sylOf = (lang, w) => (/\d/.test(w) ? Math.ceil(w.replace(/\D/g, '').length * 1.5) : Math.max(1, lang === 'es' ? esNuclei(w.toLowerCase()).length : (w.toLowerCase().match(/[aeiouyåäöé]/g) || []).length));
// Je Wort ein Zeichen: 2 gehört, 1 gehört und anders geschrieben, 3 beim zweiten Hören, 0 nicht. Die Spur sagt nur eins: gefüllt ist,
// was beim ersten Hören ankam (seit 26.12.11; vorher grün, gelb und rot neben dem Urteil)
const dictTr = c => { const st = c.al.st.slice(); if (c.dk) c.dk.sp.forEach(x => { if (x.ok) for (let i = x.a; i <= x.b; i++) st[i] = 3; }); return st.join(''); };
const dictMarks = tr => [...tr].map(c => (c === '3' || c === '0' ? 'miss' : 't'));
const heardAt1 = tr => [...(tr || '')].filter(c => c === '1' || c === '2').length;
function dictTrack(lang, W, cls, tap){
  return `<div class="dtrack">${W.map((w, i) => { const n = sylOf(lang, w.core), at = `class="dp${cls[i] ? ' ' + cls[i] : ''}" style="--n:${n}"`; return tap ? `<button type="button" ${at} data-a="dfrom" data-k="${i}" aria-label="Ab Wort ${i + 1} hören"></button>` : `<i ${at}></i>`; }).join('')}</div>`;
}
const dictTyped = v => tokens(v || '').length;
const dictCount = (k, n, lang, c) => { const T = UI_TL[lang]; return tlTask(c, lang) && T ? `<span lang="${lang}">${T.words(k, n)}</span>` : `${k} von ${plural(n, 'Wort', 'Wörtern')}`; };
// Beim Tippen: Zahl der Wörter und Füllung der Spur
function dictTick(){
  const h = dictHere(); if (!h || h.c.state !== 'answer' || h.c.dk) return;
  const k = dictTyped(h.c.input), P = document.querySelectorAll('.ex .dp'), el = document.querySelector('.dcount');
  P.forEach((e, i) => e.classList.toggle('t', i < k));
  if (el) el.innerHTML = dictCount(k, P.length, h.r.lang, h.c);
}
// Der Satz mit der Lücke: Gehörtes steht, die Stelle ist das Eingabefeld, spätere Stellen bleiben offen
function dictGapHtml(W, dk, c, lang){
  const at = i => dk.sp.findIndex(x => i >= x.a && i <= x.b), out = [];
  W.forEach((w, i) => {
    const k = at(i), x = dk.sp[k];
    if (!x) { out.push(esc(w.raw)); return; }
    if (i > x.a) return;
    const pre = esc(w.pre), post = esc(W[x.b].post), txt = esc(dictText(W, x.a, x.b));
    out.push(pre + (k < dk.k ? `<span class="gapdone fix">${txt}</span>` : k > dk.k ? '<span class="dgap" aria-label="offen"></span>'
      : gapInput(c, lang)) + post);
  });
  return `<p class="cloze dline" lang="${lang}">${out.join(' ')}</p>`;
}
// Nach der Lösung: der Satz, kräftig, was nicht ankam; jedes Wort zum Nachschlagen und beim Abspielen markiert. Was du geschrieben
// hast, steht an der Stelle darunter (dictSpots), nur ohne Liste schon hier
function dictDoneHtml(W, ex, c, lang){
  const word = (i, cls) => `${esc(W[i].pre)}<span class="${cls}" data-a="lookup" data-w="${esc(W[i].core)}" data-k="${i}">${esc(W[i].core)}</span>${esc(W[i].post)}`;
  const al = c.al, dk = c.dk, out = [];
  if (!al) { const miss = dk ? dk.sp : []; return `<p class="dsent" lang="${lang}">${W.map((_, i) => { const x = miss.find(z => i >= z.a && i <= z.b); return word(i, x ? 'w-fix' : ''); }).join(' ')}</p>`; }
  // Zu wenig gehört für eine Zeile: dein Satz gestrichen darüber
  const apart = al.heard < al.n / 2 || al.sp.length > 4, listed = dictListed(al.sp);
  for (let i = 0; i < W.length; i++) {
    const x = al.sp.concat(al.near).find(z => z.a === i), e = al.extra.find(z => z.at === i);
    if (!apart) { if (e) out.push(`<s class="w-extra">${esc(e.m)}</s>`); if (x && x.m && !listed) out.push(`<s class="w-extra">${esc(x.m)}</s>`); }
    out.push(word(i, al.st[i] === 2 ? '' : 'w-fix'));
  }
  const tail = al.extra.find(z => z.at >= W.length); if (tail && !apart) out.push(`<s class="w-extra">${esc(tail.m)}</s>`);
  return `<p class="dsent" lang="${lang}">${apart && String(c.input).trim() ? `<s class="w-extra">${esc(c.input)}</s><br>` : ''}${out.join(' ')}</p>`;
}
function dictBody(ex, c, lang){
  const item = itemById(ex.id), W = dictWords(item.target), done = c.state === 'done', dk = c.dk, gap = dk && !done, sp = gap ? dk.sp[dk.k] : null;
  const kicker = !gap ? 'Hör zu und schreib den Satz auf' : dk.re ? 'Hör zu und ergänze die Lücke' : 'Hör noch einmal genau hin';
  const n = dictTyped(c.input), inSp = (x, i) => i >= x.a && i <= x.b;
  const cls = done ? (c.al ? dictMarks(dictTr(c)) : dk ? W.map((_, i) => { const x = dk.sp.find(z => inSp(z, i)); return x ? 'miss' : 't'; }) : [])
    : gap ? W.map((_, i) => { const k = dk.sp.findIndex(z => inSp(z, i)); return k < 0 ? 't' : k === dk.k ? 'cur' : k < dk.k && dk.sp[k].ok ? 't' : k < dk.k ? 'miss' : 'open'; }) : W.map((_, i) => (i < n ? 't' : ''));
  // Nach der Lösung unter der Spur, wie viele Wörter beim ersten Mal ankamen; so bleibt der Abspieler auch gleich hoch
  const under = done ? (c.al ? (tlTask(c, lang) && UI_TL[lang] ? `<span lang="${lang}">${UI_TL[lang].heard(c.al.heard, W.length)}</span>` : `${c.al.heard} von ${plural(W.length, 'Wort', 'Wörtern')} gehört`) : '&nbsp;') : gap ? (sp.m ? `${ui('Du hattest', lang, c)} ${uiW(sp.m, lang, c)}` : tlTask(c, lang) && UI_TL[lang] ? `<span lang="${lang}">${UI_TL[lang].missing(sp.b - sp.a + 1)}</span>` : sp.b > sp.a ? `${sp.b - sp.a + 1} Wörter fehlen` : 'Ein Wort fehlt') : `<span class="dcount">${dictCount(n, W.length, lang, c)}</span>`, whole = gap ? `<button type="button" class="link" data-a="dall">${ui('Ganzer Satz', lang, c)}</button>` : !done && S.run.kind === 'daily' ? `<button type="button" class="link" data-a="tquiet">${ui('Ohne Ton', lang, c)}</button>` : '';
  const nat = item.tal ? `<span class="hintw">${kick(item.tal.d ? 'Alltag, deutlich' : 'Alltagssprache', lang, c)}</span>` : item.tat && item.tat.audio && !item.tat.audio.blocked ? `<span class="hintw">${kick('echte Aufnahme', lang, c)}</span>` : '';
  const field = done ? dictDoneHtml(W, ex, c, lang) : gap ? dictGapHtml(W, dk, c, lang)
    : `<textarea id="answer" class="tw" lang="${lang}" rows="2" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" enterkeyhint="done" aria-label="Was du hörst">${esc(c.input)}</textarea>`;
  return `<p class="kicker">${kick(kicker, lang, c)}${nat}${gap && dk.sp.length > 1 ? `<span class="hintw">${dk.k + 1}/${dk.sp.length}</span>` : ''}</p>
    <div class="ex-a"><div class="dplayer"><button type="button" class="pbtn play" data-a="play" aria-label="${gap ? 'Stelle hören' : 'Abspielen'}">${PICO.play}</button><div class="dmid">${dictTrack(lang, W, cls, true)}${under ? `<p class="dsub"><span>${under}</span>${whole}</p>` : ''}</div><button type="button" class="pbtn" data-a="play" data-slow="1" aria-label="Langsam">${PICO.slow}</button></div>
    ${field}${done ? '' : dictChars(lang)}</div>`;
}
// Ohne ¿ und ¡: Satzzeichen zählen im Diktat nicht
const dictChars = lang => charbar(lang).replace(/<button[^>]*data-c="[¿¡]"[^>]*>.<\/button>/g, '');
// Eine Stelle in der Rückmeldung: Knopf für genau diese Stelle, die Wörter mit ihren Nachbarn und den Zeichen aus dem Nachsprechen
// (gesprochene Form darüber, Bogen für Bindungen), daneben dein Wort, darunter Bedeutung oder Form und höchstens eine Erklärung
function dictSpotHtml(lang, id, W, x, kind){
  const lo = Math.max(0, x.a - 1), hi = Math.min(W.length - 1, x.b + 1), H = shHints(W.slice(lo, hi + 1).map(w => w.raw).join(' '), lang), w = dictText(W, x.a, x.b);
  if (lang === 'sv') for (let i = lo; i <= hi; i++) if (H.words[i - lo]) H.words[i - lo].say = i >= x.a && i <= x.b ? dictSay(lang, W[i].core.toLowerCase(), W[i + 1] && W[i + 1].core.toLowerCase()) : '';
  // Betonung nur, wo sie den Unterschied macht, Bögen nur, wo etwas zwischen den Wörtern verloren ging
  const why = kind === 'near' ? dictNearWhy(lang, W, x, (itemById(id) || {}).say) : dictSpotWhy(lang, W, x), arcs = !x.m || x.b > x.a || /^(Der Endkonsonant|Das r )/.test(why);
  const words = H.chunks.map((c, k) => { const i = lo + k, on = i >= x.a && i <= x.b, L = arcs && H.links[k] && (on || (i + 1 >= x.a && i + 1 <= x.b));
    const m = on ? Object.assign({}, H.words[k]) : {}; if (!x.ton) delete m.stress; delete m.sj; delete m.tj; if (!/^Das r /.test(why)) delete m.retro;
    const t = shWordHtml(c.core, m, false, false), gap = k === H.chunks.length - 1 ? '' : L ? `\u2060<span class="ph-l ${H.links[k] === 'es' ? 'ph-les' : 'ph-lrx'}"> </span>` : ' ';
    return `<span class="${on ? 'dw' : 'dn'}">${t}</span>${gap}`; }).join('');
  // Wer schreibt, wie es klingt (å, dom, cansao), braucht keine Bedeutung für „å“, die hieße hier „ach“
  const talk = (itemById(id) || {}).say, asSaid = x.m && ((talk && talk.get(dictNorm(w, lang)) === x.m) || dictSay(lang, w.toLowerCase(), W[x.b + 1] && W[x.b + 1].core.toLowerCase()) === x.m);
  const pair = x.m && !asSaid ? pairLabels(lang, { m:x.m, w:w.toLowerCase() }) : null, lab = pair && pair[0] !== pair[1] ? pair : null;
  const mine = x.m ? `<s class="w-extra" lang="${lang}">${esc(x.m)}</s>` : '', de = i => `<span class="dl" lang="de">${esc(lab[i])}</span>`;
  return `<li class="dspot">${canSpeak() ? `<button type="button" class="speak" data-a="dspot" data-id="${esc(id)}" data-k="${lo}" data-z="${hi}" data-text="${esc(dictSaid((itemById(id) || {}).target || '', W, lo, hi))}" aria-label="Stelle hören">${ICON}</button>` : ''}<div><p class="ds-t" lang="${lang}">${words}${mine && !lab ? ` ${mine}` : ''}</p>${lab ? `<p class="ds-m"><span>${mine} ${de(0)}</span> <span><span class="dw" lang="${lang}">${esc(w)}</span> ${de(1)}</span></p>` : ''}${why ? `<p class="ds-w">${ruleHtml(why, lang)}</p>` : ''}</div></li>`;
}
// Stellen eines Satzes, höchstens drei, Verhörtes vor nur anders Geschriebenem; ab vier Stellen sagt der Satz mehr als eine Liste
const dictListed = sp => sp.length <= 3 && sp.every(x => x.b - x.a < 3);
function dictSpots(lang, id, sp, near){
  const item = itemById(id); if (!item || !dictListed(sp)) return '';
  const W = dictWords(item.target), all = sp.map(x => [x, 'sp']).concat(near.map(x => [x, 'near'])).slice(0, 3).sort((a, b) => a[0].a - b[0].a);
  return all.length ? `<ul class="dspots">${all.map(([x, k]) => dictSpotHtml(lang, id, W, x, k)).join('')}</ul>` : '';
}
function dictFeedback(r, ex, c, vrow){
  const lang = r.lang, item = itemById(ex.id), al = c.al;
  // Zweiter Versuch: was auch da nicht stimmte
  const again = !al && c.dk ? c.dk.sp.filter(x => !x.ok && x.got).map(x => Object.assign({}, x, { m:dictNorm(x.got, lang) })) : [];
  const src = item.tat ? `<p class="src">Quelle: Tatoeba${item.tat.owner ? ', ' + esc(item.tat.owner) : ''} (${esc(item.tat.license)})${item.tat.audio ? `. Aufnahme: ${item.tat.audio.attr ? `<a href="${esc(item.tat.audio.attr)}" target="_blank" rel="noopener">${esc(item.tat.audio.author)}</a>` : esc(item.tat.audio.author)}` : ''}</p>` : '';
  return `${vrow}<p class="gloss" lang="de">${esc(item.de)}</p>${talSaid(item)}${dictSpots(lang, ex.id, al ? al.sp : again, al ? al.near : [])}${src}`;
}
/* ----- Rundenende ----- */
// Hörbild: jeder Satz eine Spur, Zeile für Zeile. Darunter die Sätze mit Stellen zum Nachhören, dann über alle Runden, was du überhörst
function dictRoundHtml(r){
  const lang = r.lang, X = (r.res || []).filter(x => x.ty === 'dict' && itemById(x.id));
  if (!X.length) return '';
  const n = X.reduce((a, x) => a + (x.tr || '').length, 0), k = X.reduce((a, x) => a + heardAt1(x.tr), 0);
  const rows = X.map((x, i) => { const W = dictWords(itemById(x.id).target); return `<div class="hb-r" style="--i:${i}">${dictTrack(lang, W, x.tr ? dictMarks(x.tr) : W.map(() => 'open'), false)}</div>`; }).join('');
  const lv = r.dl ? `<p class="hb-l">Dein Hören ist jetzt bei ${LEVELS[r.dl[1]]}, ${r.dl[1] > r.dl[0] ? 'höher' : 'tiefer'} als vor der Runde. Danach richten sich alle Hörübungen.</p>` : '';
  // Im Tagwerk nur, was es zu sagen gibt: der Satz, wenn etwas fehlte, und eine neue Stufe
  const daily = r.kind === 'daily';
  const head = n ? `<p class="hb-n"><b>${k}</b> von ${n} Wörtern beim ersten Hören</p>` : '';
  const off = X.filter(x => !x.good || x.near), ear = earHtml(lang);
  const list = off.sort((a, b) => (a.good ? 1 : 0) - (b.good ? 1 : 0)).map((x, i) => {
    const item = itemById(x.id), kind = x.good ? 'near' : 'bad', again = x.again == null ? '' : `<span class="rk-2 ${x.again ? 'ok' : 'bad'}">${x.again ? 'Im zweiten Versuch richtig' : 'Auch im zweiten Versuch falsch'}</span>`;
    const W = dictWords(item.target), miss = new Set((x.tr ? [...x.tr] : W.map(() => '0')).map((c, j) => (c === '2' ? -1 : j)));
    return `<li class="rk ${kind}" style="--i:${Math.min(i, 8)}"><span class="rk-m ${kind === 'near' ? 'v-mid' : 'v-bad'}" role="img" aria-label="${kind === 'near' ? 'Fast richtig' : 'Falsch'}"></span><div class="rk-b">${speakItemBtn(item)}<span class="rk-q">${esc(item.de)}</span><span class="rk-s" lang="${lang}">${W.map((w, j) => (miss.has(j) && x.tr ? `${esc(w.pre)}<b class="w-fix">${esc(w.core)}</b>${esc(w.post)}` : esc(w.raw))).join(' ')}</span>${x.gu ? '<span class="rk-miss">Weiß ich nicht</span>' : ''}${again ? `<span class="rk-x">${again}</span>` : ''}${dictSpots(lang, x.id, x.sp || [], x.nr || [])}</div></li>`;
  }).join('');
  if (daily) return !list && !lv ? '' : `<h2 class="grp">Diktat</h2>${list ? `<div class="rows rkbox"><ul class="rks">${list}</ul></div>` : ''}${lv}`;
  return `<h2 class="grp">Was du gehört hast</h2><section class="chart hbild">${head}<div class="hb${r.stamped ? '' : ' enter'}" role="img" aria-label="Je Satz eine Zeile, je Wort ein Balken: ${k} von ${n} beim ersten Hören gehört">${rows}</div>${lv}</section>
    ${list ? `<h2 class="grp">Noch einmal hören</h2><div class="rows rkbox"><ul class="rks">${list}</ul></div>` : ''}
    ${ear ? `<h2 class="grp">Was du überhörst</h2><section class="chart">${ear}<p class="legend">Wörter beim ersten Hören, alle Runden zusammen</p></section>` : ''}
    ${r.tal ? `<h2 class="grp">Und jetzt du</h2><div class="rows">${row('shtal', 'Dieselben Sätze nachsprechen', lang === 'es' ? 'Deutlich gesprochen, mit Aussprachehilfen' : 'Mit Aussprachehilfen', '', 'shadow')}</div>` : ''}`;
}
